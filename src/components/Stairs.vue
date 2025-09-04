<template>
  <div>
    <div ref="stairParentRef" class="h-screen w-full fixed z-20 top-0 hidden">
      <div class="h-full w-full flex">
        <div class="stair h-full w-1/5 bg-white"></div>
        <div class="stair h-full w-1/5 bg-white"></div>
        <div class="stair h-full w-1/5 bg-white"></div>
        <div class="stair h-full w-1/5 bg-white"></div>
        <div class="stair h-full w-1/5 bg-white"></div>
      </div>
    </div>

    <!-- Page content wrapper for animation stair is parent element for the app and accessing by the useRoute from app.vue-->
    <div ref="pageRef">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { useRoute } from 'vue-router'

// refs
const stairParentRef = ref(null)
const pageRef = ref(null)

// current path (react’s useLocation() → Vue’s useRoute())
const route = useRoute()

// Run animation when route changes
watch(
  () => route.fullPath,
  () => {
    runAnimation()
  },
  { immediate: true },
)

// Animation function
function runAnimation() {
  const tl = gsap.timeline()
  tl.to(stairParentRef.value, { display: 'block' })
    .from('.stair', { height: 0, stagger: { amount: -0.2 } })
    .to('.stair', { y: '100%', stagger: { amount: -0.25 } })
    .to(stairParentRef.value, { display: 'none' })
    .to('.stair', { y: '0%' })

  gsap.from(pageRef.value, {
    opacity: 0,
    delay: 1.3,
    scale: 1.2,
  })
}
</script>
