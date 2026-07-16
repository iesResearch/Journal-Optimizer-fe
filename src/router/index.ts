import Nprogress from 'nprogress'
import { createRouter, createWebHistory, type RouterOptions } from 'vue-router'
import { useJournalComparisonStore } from '@/stores/journalComparison'
import { useJournalDetail } from '@/stores/journalDetail'
import 'nprogress/nprogress.css'

const routes: RouterOptions['routes'] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    // 自動載一頁資料，HW 說先不要
    // async beforeEnter(to) {
    //   const journalSearchStore = useJournalSearchStore()
    //   const searchFilterStore = useSearchFilterStore()
    //   const searchPaginationStore = useSearchPaginationStore()

    //   if (journalSearchStore.hasSearchResult) {
    //     return
    //   }

    //   const result = await journalSearchStore.getSearchResult({
    //     keyword: '*',
    //     pagination: searchPaginationStore.apiPagination,
    //     filters: searchFilterStore.getApiFilterPayload([]),
    //   })

    //   if (result) {
    //     journalSearchStore.updateSearchResult({ ...result, shouldUpdateFilterList: true })
    //   }
    // },
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/components/About.vue'),
  },
  // {
  //   path: '/ai_search',
  //   name: 'AdvancedSearch',
  //   component: () => import('@/views/AISearchView.vue'),
  //   beforeEnter(to) {
  //     const userStore = useUserStore()
  //     if (!userStore.hasAuth) {
  //       return { name: 'Home' }
  //     }
  //   },
  // },
  {
    path: '/account',
    name: 'Account',
    component: () => import('@/views/Account.vue'),
  },
  {
    path: '/journalDetail/:id',
    name: 'JournalDetail',
    component: () => import('@/views/JournalDetailView.vue'),
    // beforeEnter: getJournalDetails,
    async beforeEnter(to) {
      const journalDetailStore = useJournalDetail()
      const issn = to.params.id
      const data = await journalDetailStore.getJournalDetail(issn)
      console.log('beforeEnter JournalDetail', issn, data)
      if (!data)
        return { name: 'NotFound' }

      to.meta.details = data
    },
    props: route => ({
      id: route.params.id,
      // 直接傳到 JournalDetailView 的 props
      details: route.meta.details,
    }),
  },
  {
    path: '/journalCompare',
    name: 'JournalCompare',
    component: () => import('@/views/JournalCompareView.vue'),
    // beforeEnter: getJournalsDetails,
    async beforeEnter(to) {
      const journalDetailStore = useJournalDetail()
      const journalComparisonStore = useJournalComparisonStore()

      if (typeof to.query.journals === 'string') {
        const issnList = to.query.journals.split('&')
        if (!issnList) {
          return { name: 'NotFound' }
        }
        console.log('beforeEnter journalCompare issnList', issnList)

        const apiResult = await Promise.allSettled(issnList.map((issn) => {
          return journalDetailStore.getJournalDetail(issn)
        }))

        const list = apiResult
          .map(e => e.status === 'fulfilled' && e.value)
          .filter(Boolean)

        console.log('beforeEnter journalCompare', list)
        journalComparisonStore.setComparedItems(list)
      }
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory('/jo/'),
  routes,

  scrollBehavior(to, from, savedPosition) {
    // 處理按上一頁回到 home page，畫面移不回換頁前的紀錄位置的問題
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (savedPosition) {
          resolve({
            ...savedPosition,
            behavior: 'smooth',
          })
        }
        else {
          resolve({ left: 0, top: 0 })
        }
      }, 340) // 要跟 slide-fade-enter-active 設的 duration 一樣
    })
  },
})

let initialAutoLogin = false
router.beforeEach((to, from) => {
  const userStore = useUserStore()
  if (!initialAutoLogin) {
    userStore.autoLogin()
    initialAutoLogin = true
  }

  Nprogress.start()
})

router.afterEach((to, from) => {
  Nprogress.done()
})

export default router
