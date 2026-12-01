import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import PolicyView from '@/views/PolicyView.vue'
import LetterToCityCouncil from '@/views/policy/LetterToCityCouncil.vue'
import EmailCouncilMember from '@/views/policy/EmailCouncilMember.vue'
import CallYourReps from '@/views/policy/CallYourReps.vue'
import Event20261005Testimony from '@/views/policy/Event20261005Testimony.vue'
import Event20261016Testimony from '@/views/policy/Event20261016Testimony.vue'
import BlogView from '@/views/BlogView.vue'
import CallingAllMembersArticle from '@/views/blog/CallingAllMembersArticle.vue'
import NycGrassrootsAiSafetyArticle from '@/views/blog/NycGrassrootsAiSafetyArticle.vue'
import HtmlDay2026 from '@/views/HtmlDay2026.vue'
import PowerMapView from '@/views/PowerMapView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/policy',
      children: [
        {
          path: '',
          name: 'policy',
          component: PolicyView,
        },
        {
          path: 'letter-to-city-council',
          name: 'letter-to-city-council',
          component: LetterToCityCouncil,
        },
        {
          path: 'email-your-council-member',
          name: 'email-your-council-member',
          component: EmailCouncilMember,
        },
        {
          path: 'call-your-reps',
          name: 'call-your-reps',
          component: CallYourReps,
        },
        {
          path: '2026-10-05-testimony',
          name: '2026-10-05-testimony',
          component: Event20261005Testimony,
        },
        {
          path: '2026-10-16-testimony',
          name: '2026-10-16-testimony',
          component: Event20261016Testimony,
        }
      ],
    },
    {
      path: '/blog',
      children: [
        {
          path: '',
          name: 'blog',
          component: BlogView,
        },
        {
          path: 'calling-all-members',
          name: 'calling-all-members',
          component: CallingAllMembersArticle,
        },
        {
          path: 'nyc-grassroots-ai-safety',
          name: 'nyc-grassroots-ai-safety',
          component: NycGrassrootsAiSafetyArticle,
        },
      ],
    },
    // {
    //   path: '/power-map',
    //   name: 'power-map',
    //   component: PowerMapView,
    // },
    {
      path: '/htmlDay2026',
      name: 'html-day-2026',
      component: HtmlDay2026,
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { 
        el: to.hash,
        behavior: 'smooth' 
      }
    } else if (savedPosition) {
      return savedPosition
    } else {
      return {
        top: 0,
        left: 0
      }
    }
  }
})

export default router
