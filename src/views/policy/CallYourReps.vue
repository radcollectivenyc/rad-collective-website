<template>
  <div id="call-reps">
    <div class="section">
      <div class="section-heading">Call your representative (US residents)</div>
      <div class="section-content">
        <p>A quick phone call to your representative's office is one of the most effective ways to make your voice heard. Enter your name and address below and we'll find your rep and give you a script to read. It only takes a couple of minutes!</p>
        <div class="input-container">
          <input v-model="name" placeholder="Your Full Name">
        </div>
        <div class="input-container" v-click-outside="hideSuggestions">
          <input v-model="address" placeholder="Your Address" autocomplete="off" @input="onAddressInput()">
          <div v-if="suggestions.length" class="suggestions">
            <button v-for="(s, i) in suggestions" :key="i" type="button" @click="pickAddress(s)">{{ addressLabel(s) }}</button>
          </div>
          <div class="note">Your address is only used to find your district. We don't store it.</div>
        </div>

        <div v-if="lookupFailed" class="input-container">
          <div>Sorry, we couldn't find your rep. Pick your state and district below, or <a href="https://www.house.gov/representatives/find-your-representative" target="_blank">look up your rep</a>.</div>
          <select v-model="state">
            <option v-for="s in states" :key="s" :value="s">{{ s }}</option>
          </select>
          <select v-if="state" v-model="member">
            <option v-for="m in houseMembers.filter(m => m.state === state)" :key="m.district" :value="m">{{ districtLabel(m) }}: {{ m.name }}</option>
          </select>
        </div>

        <template v-if="member">
          <p>Your representative: <strong>{{ member.name }}</strong>, {{ districtLabel(member) }}</p>
          <a class="orange-button" :href="`tel:${member.phone}`">Call {{ member.phone }}</a>
          <div class="doodle-box">
            <div class="note">Here's a script we wrote if you'd like to use it, but feel free to say it in your own words! You'll most likely talk to a staffer or leave a voicemail, and that's totally fine. Nervous about calling? Call after 5 PM Eastern and you'll most likely just leave a voicemail.</div>
            <p v-for="line in script" :key="line">{{ line }}</p>
          </div>
        </template>
      </div>
    </div>
    <div v-if="member" class="section">
      <div class="section-heading">Thanks for calling!</div>
      <div class="section-content">
        <p>Want to learn more about what we're about? Check out our <RouterLink to="/">home page</RouterLink>, or come to one of our upcoming events!</p>
      </div>
    </div>
    <div v-if="member" class="section">
      <div class="section-heading">Upcoming events in New York City</div>
      <div class="section-content">
        <div class="events-calendar-container animated-border">
          <iframe id="calendar"
            src="https://luma.com/embed/calendar/cal-sw8QA8WDE2Uz9J4/events?lt=light"
            frameborder="0"
            style="border: 1px solid #bfcbda88; border-radius: 4px;"
            aria-hidden="false"
            tabindex="0"
          ></iframe>
          <div class="follow-message">
            Follow our events calendar <a href="https://luma.com/radcollectivenyc" target="_blank">here</a>!
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { houseMembers, type HouseMember } from '@/data/houseMembers'

const name = ref('')
const address = ref('')
const suggestions = ref<any[]>([])
const member = ref<HouseMember>()
const city = ref('')
const lookupFailed = ref(false)
const state = ref('')

const states = [...new Set(houseMembers.map(m => m.state))]

let typingTimer: ReturnType<typeof setTimeout>

// Longer wait than the council tool, to go easy on the free geocoder
const onAddressInput = () => {
  member.value = undefined
  lookupFailed.value = false
  clearTimeout(typingTimer)
  typingTimer = setTimeout(getSuggestions, 800)
}

const getSuggestions = async () => {
  if (address.value.length < 5) {
    suggestions.value = []
    return
  }
  try {
    const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(address.value)}&limit=10&lang=en`)
    const data = await res.json()
    suggestions.value = data.features.filter((f: any) => f.properties.countrycode === 'US').slice(0, 5)
  } catch {
    lookupFailed.value = true
  }
}

const hideSuggestions = () => {
  suggestions.value = []
}

const addressLabel = (suggestion: any) => {
  const p = suggestion.properties
  const street = [p.housenumber, p.street || p.name].filter(Boolean).join(' ')
  return [street, p.city, `${p.state || ''} ${p.postcode || ''}`.trim()].filter(Boolean).join(', ')
}

const pickAddress = async (suggestion: any) => {
  address.value = addressLabel(suggestion)
  city.value = suggestion.properties.city || ''
  suggestions.value = []
  const [lng, lat] = suggestion.geometry.coordinates
  try {
    const res = await fetch(`https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/USA_119th_Congressional_Districts/FeatureServer/0/query?geometry=${lng},${lat}&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=STATE_ABBR,CDFIPS&returnGeometry=false&f=json`)
    const data = await res.json()
    const { STATE_ABBR, CDFIPS } = data.features[0].attributes
    // 98 is DC's non-voting delegate, which our data lists as district 0
    const district = CDFIPS === '98' ? 0 : Number(CDFIPS)
    member.value = houseMembers.find(m => m.state === STATE_ABBR && m.district === district)
  } catch {
    member.value = undefined
  }
  lookupFailed.value = !member.value
}

const districtLabel = (m: HouseMember) => m.district ? `${m.state}-${m.district}` : `${m.state} At-Large`

const script = computed(() => [
  `Hi, my name is ${name.value || '[Your Name]'} and I'm a constituent from ${city.value || '[Your City]'}.`,
  `I'm calling to ask Representative ${member.value?.name} to join Representative Greg Casar in pressing Anthropic for transparency, and to call on Anthropic to release the full, unredacted METR report.`,
  `An independent evaluator found that Anthropic's AI is likely already speeding up its own development, but Anthropic redacted most of the evidence before the report was published. I'm concerned about the risks this poses to myself and my community, and the public deserves to see that evidence.`,
  // `I'd also like Representative ${member.value?.name} to cosponsor the Ban Artificial Superintelligence Act, H.R. 10538.`,
  `Thank you for your time!`,
])
</script>

<style scoped lang="scss">
#call-reps {
  max-width: 800px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  text-align: left;
  line-height: 1.6;
  margin: 0 auto;
}
.section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  .section-heading {
    font-size: 24px;
  }
  .section-content {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
}
.input-container {
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  input, select {
    width: 100%;
    border-radius: 4px;
    border: 1px solid black;
    height: 40px;
    padding: 8px;
    font-size: 16px;
    background: white;
  }
}
.suggestions {
  width: 100%;
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid black;
  border-radius: 4px;
  button {
    text-align: left;
    font-size: 14px;
    padding: 8px;
    background: none;
    border: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    cursor: pointer;
    &:hover {
      background: rgba(255, 148, 43, 0.2);
    }
  }
}
.note {
  font-size: 14px;
  color: #666;
}
.orange-button {
  width: fit-content;
  height: 44px;
  font-size: 18px;
  font-weight: bold;
  line-height: 36px;
  color: black;
  text-decoration: none;
  background: var(--color-orange-light);
  padding: 4px 20px;
  border-bottom: 2px solid rgba(0, 0, 0, 0.1);
  border-radius: 22px;
  &:hover {
    background: var(--color-orange-light);
    filter: brightness(0.95)
  }
}
#calendar {
  width: 100%;
  height: 400px;
  background: white;
  margin-bottom: -7px;
}
.follow-message {
  background: white;
  font-size: 20px;
  font-weight: bold;
  text-align: center;
  padding: 16px;
}

@media (max-width: 768px) {
  .section {
    .section-heading {
      font-size: 18px;
    }
  }
  .follow-message {
    font-size: 16px;
  }
}
</style>
