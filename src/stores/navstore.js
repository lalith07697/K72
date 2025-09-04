// stores/navStore.js
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

export const useNavStore = defineStore('nav', () => {
  // state
  const navOpen = ref(false)
  const navColor = ref('white')

  // actions
  function setNavOpen(value) {
    navOpen.value = value
  }

  function toggleNav() {
    navOpen.value = !navOpen.value
  }

  // route-based effect (like React’s useEffect + useLocation)
  const route = useRoute()

  watch(
    () => route.fullPath,
    (newPath) => {
      if (newPath === '/projects' || newPath === '/agence') {
        navColor.value = 'black'
      } else {
        navColor.value = 'white'
      }
    },
    { immediate: true },
  )

  return { navOpen, setNavOpen, toggleNav, navColor }
})
