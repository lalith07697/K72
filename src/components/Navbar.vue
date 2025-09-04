<template>
  <div class="fixed top-0 left-0 w-full h-full pointer-events-none z-40">
    <!--Logo-->
    <div class="flex justify-between items-start lg:p-5 p-2 pointer-events-auto">
      <router-link to="/" class="lg:w-36 md:w-24 w-20">
        <svg class="w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
          <path
            fill="white"
            :fill="navStore.navColor"
            fill-rule="evenodd"
            d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
          ></path>
        </svg>
      </router-link>
      <!-- navbar -->
      <div
        class="lg:h-16 md:h-28 h-24 lg:w-[16vw] w-48 bg-black relative cursor-pointer flex justify-end items-center px-4 overflow-hidden pointer-events-auto"
        @click="navStore.setNavOpen(true)"
        @mouseenter="navGreenHeight = '100%'"
        @mouseleave="navGreenHeight = '0%'"
      >
        <div
          class="bg-[#D3FD50] transition-all duration-300 absolute top-0 left-0 w-full"
          :style="{ height: navGreenHeight }"
        ></div>
        <div class="relative h-full flex flex-col justify-center items-end lg:gap-1.5 gap-1.5">
          <div class="lg:w-18 w-12 h-0.5 bg-white"></div>
          <div class="lg:w-10 w-6 h-0.5 bg-white"></div>
        </div>
      </div>
    </div>
  </div>

  <div
    ref="fullScreenRef"
    class="fullscreennav fixed top-0 left-0 h-full w-full z-50 overflow-hidden hidden"
  >
    <div class="h-full w-full fixed flex">
      <div class="stairing h-0 w-1/5 bg-black"></div>
      <div class="stairing h-0 w-1/5 bg-black"></div>
      <div class="stairing h-0 w-1/5 bg-black"></div>
      <div class="stairing h-0 w-1/5 bg-black"></div>
      <div class="stairing h-0 w-1/5 bg-black"></div>
    </div>

    <div ref="fullNavLinksRef" class="relative h-full">
      <div class="flex w-full justify-between items-start lg:p-5 p-2 navlink opacity-0">
        <div class="lg:w-36 w-24">
          <svg class="w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
            <path
              :fill="navStore.navColor"
              fill-rule="evenodd"
              d="M35.1441047,8.4486911 L58.6905011,8.4486911..."
            />
          </svg>
        </div>
        <div
          @click="navStore.setNavOpen(false)"
          class="lg:h-32 h-20 w-20 lg:w-32 relative cursor-pointer"
        >
          <div class="lg:h-44 h-28 lg:w-1 w-0.5 -rotate-45 origin-top absolute bg-[#D3FD50]"></div>
          <div
            class="lg:h-44 h-28 lg:w-1 w-0.5 right-0 rotate-45 origin-top absolute bg-[#D3FD50]"
          ></div>
        </div>
      </div>

      <div class="h-full flex flex-col justify-center">
        <div class="link origin-top relative border-t border-white opacity-0">
          <router-link to="/">
            <h1
              class="font-[font2] text-5xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-10 pt-3 uppercase"
            >
              Home
            </h1>
          </router-link>
        </div>
        <div class="link origin-top relative border-t border-white opacity-0">
          <router-link to="/projects">
            <h1
              class="font-[font2] text-5xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-10 pt-3 uppercase"
            >
              Projets
            </h1>
          </router-link>
        </div>
        <div class="link origin-top relative border-t border-white opacity-0">
          <router-link to="/agence">
            <h1
              class="font-[font2] text-5xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-10 pt-3 uppercase"
            >
              Agence
            </h1>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import gsap from 'gsap'
import { useNavStore } from '../stores/navstore'

const navStore = useNavStore()
const navGreenHeight = ref('0%')
const fullScreenRef = ref(null)
const fullNavLinksRef = ref(null)

// GSAP animations
function openNavAnimation() {
  const tl = gsap.timeline({
    onComplete: () => {
      // You can add a class here to prevent pointer events on the main content
    },
  })

  tl.set('.fullscreennav', { display: 'block' })
    .to('.stairing', {
      height: '100%',
      stagger: { amount: 0.3 },
    })
    .to(
      '.link',
      {
        opacity: 1,
        rotateX: 0,
        stagger: { amount: 0.2 },
        duration: 0.5,
      },
      '<0.2',
    ) // Start this animation slightly before the previous one ends
    .to('.navlink', { opacity: 1, duration: 0.5 }, '<0.2')
}

function closeNavAnimation() {
  const tl = gsap.timeline({
    onComplete: () => {
      tl.set('.fullscreennav', { display: 'none' })
    },
  })

  tl.to('.link', {
    opacity: 0,
    rotateX: 90,
    stagger: { amount: 0.1 },
  })
    .to(
      '.stairing',
      {
        height: 0,
        stagger: { amount: -0.1 },
      },
      '<0.1',
    )
    .to('.navlink', { opacity: 0 })
}

// Watch navOpen from Pinia
watch(
  () => navStore.navOpen,
  (newVal) => {
    if (newVal) openNavAnimation()
    else closeNavAnimation()
  },
)
</script>
