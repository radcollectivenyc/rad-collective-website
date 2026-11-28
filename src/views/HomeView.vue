<template>
  <div id="home">
    <div class="home-section" id="learn-more">
      <div class="home-section-heading">A little bit about us...</div>
      <div class="doodle-box" style="display: flex; flex-direction: column;">
        <p>Whattup peeps!</p>
        <p>We are a new NYC-based grassroots community for <span class="orange-light">Resisting Automated Disempowerment (RAD)</span> caused by AI and Big Tech. We just launched on July 11, 2026. If you want to check out the vibes firsthand, please register for one of our upcoming events on the Luma calendar below and pull up!</p>
        <p><strong>Join us to help shape a future worth living in!</strong></p>
        <p style="text-align: center;">You can read more about us <a href="/about">here</a>.</p>
        <img class="doodle-divider" src="/hr-doodle.svg" alt=""/>
        <p>Also, not to get political, but... well... actually, that's kinda the whole point...</p>
        <p><strong>...Because we've just released our policy platform!</strong></p>
        <p style="text-align: center;">You can read up on that on our <a href="/policy">brand-new policy page</a>!</p>
        
      </div>
    </div>
    
    <div class="home-section" id="get-involved">
      <div class="home-section-heading">Upcoming events</div>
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

    <div class="home-section" id="mailing-list">
      <div class="home-section-heading">Keep in touch!</div>
      <div class="doodle-box">
        <form id="mailing-list-form" @submit.prevent="subscribeToMailingList(email,first,last)">
          <div>Subscribe to our mailing list :)</div>
          <div class="input-container">
            <input id="first" name="first" v-model="first" placeholder="First Name"></input>
            <div class="form-error" v-show="attemptedSubmit && first === ''">Please let us know who you are!</div>
          </div>
          <div class="input-container">
            <input id="last" name="last" v-model="last" placeholder="Last Name"></input>
            <div class="form-error" v-show="attemptedSubmit && first && last === ''">Please give us your last name!</div>
          </div>
          <div class="input-container">
            <input id="email" name="email" v-model="email" placeholder="Email Address" type="email"></input>
            <div class="form-error" v-show="attemptedSubmit && first && last && email === ''">We need your email to email you!</div>
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
    
    <div class="home-section">
      <img style="margin: auto;" src="@/assets/hammer.gif" alt=""/>
      <p style="max-width: 320px; text-align: center; margin: auto">Our website is <i>always</i> under construction! We are continuing to add content to the site as we grow this community.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  const email = ref('')
  const first = ref('')
  const last = ref('')

  const attemptedSubmit = ref(false)

  const subscribeToMailingList = (emailAddress: string, firstName: string, lastName: string) => {
    attemptedSubmit.value = true;
    if (emailAddress && firstName && lastName) {
      window.location.href = `https://radnyc.us16.list-manage.com/subscribe/post?u=9018387db6724adec5c864ae6&id=f15ad2ec50&f_id=00351be1f0&EMAIL=${emailAddress}&FNAME=${firstName}&LNAME=${lastName}`
    }
  }
</script>

<style scoped lang="scss">
#home {
  max-width: 800px;
  margin: 0 auto;
  text-align: left;
  line-height: 1.6;
  display: flex;
  flex-direction: column;
  gap: 64px;
}
.home-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  .home-section-heading {
    font-size: 24px;
  }
}
#mailing-list-form {
  width: 100%;
  max-width: 400px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  .input-container {
    width: 100%;
    input {
      width: 100%;
      border-radius: 4px;
      border: 1px solid black;
      height: 32px;
      padding: 8px;
    }
    .form-error {
      font-size: 14px;
      color: red;
    }
  }
  
  button {
    width: fit-content;
    height: 36px;
    font-size: 16px;
    font-weight: bold;
    text-align: center;
    color: black;
    background: var(--color-orange-light);
    padding: 4px 16px;
    border: none;
    border-bottom: 2px solid rgba(0,0,0,0.1);
    border-radius: 18px;
    margin-top: 8px;
    cursor: pointer;
    &:hover {
      filter: brightness(0.95)
    }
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


p {
  color: #333;
  margin-bottom: none;
  font-size: 1em;
}
.proposal {
  color: #e74c3c;
  font-size: 1.1em;
  margin-bottom: 20px;
}
.proposal strong {
  font-weight: 600;
}

@media (max-width: 768px) {
  .home-top {
    flex-direction: column;
  }
  .home-section {
    .home-section-heading {
      font-size: 18px;
    }
  }
  .follow-message {
    font-size: 16px;
  }
}
</style>
