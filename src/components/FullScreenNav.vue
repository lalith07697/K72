<!-- <template>
  <div
    ref="fullScreenRef"
    id="fullscreennav"
    class="fullscreennav hidden text-black overflow-hidden h-screen w-full z-50 absolute"
  >
    <div class="h-screen w-full fixed">
      <div class="h-full w-full flex">
        <div class="stairing h-full w-1/5 bg-white"></div>
        <div class="stairing h-full w-1/5 bg-white"></div>
        <div class="stairing h-full w-1/5 bg-white"></div>
        <div class="stairing h-full w-1/5 bg-white"></div>
        <div class="stairing h-full w-1/5 bg-white"></div>
      </div>
    </div>

    <div ref="fullNavLinksRef" class="relative">
      <div class="navlink flex w-full justify-between lg:p-5 p-2 items-start">
        <div class="lg:w-36 w-24">
          <svg
            class="w-full"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 103 44"
          >
            <path
              fill="white"
              fill-rule="evenodd"
              d="M35.1441047,8.4486911 L58.6905011,8.4486911..."
            />
          </svg>
        </div>
        <div
          @click="setNavOpen(false)"
          class="lg:h-32 h-20 w-20 lg:w-32 relative cursor-pointer"
        >
          <div
            class="lg:h-44 h-28 lg:w-1 w-0.5 -rotate-45 origin-top absolute bg-[#D3FD50]"
          ></div>
          <div
            class="lg:h-44 h-28 lg:w-1 w-0.5 right-0 rotate-45 origin-top absolute bg-[#D3FD50]"
          ></div>
        </div>
      </div>

      <div class="py-36">
        <div class="link origin-top relative border-t-1 border-white">
          <h1
            class="font-[font2] text-5xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-10 pt-3 uppercase"
          >
            Projets
          </h1>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue"
import gsap from "gsap"
import { inject } from "vue"

const fullNavLinksRef = ref(null)
const fullScreenRef = ref(null)

const navOpen = inject("navOpen")
const setNavOpen = inject("setNavOpen")

function gsapAnimation() {
  const tl = gsap.timeline()
  tl.to(".fullscreennav", { display: "block" })
    .to(".stairing", { delay: 0.2, height: "100%", stagger: { amount: -0.3 } })
    .to(".link", { opacity: 1, rotateX: 0, stagger: { amount: 0.3 } })
    .to(".navlink", { opacity: 1 })
}

function gsapAnimationReverse() {
  const tl = gsap.timeline()
  tl.to(".link", { opacity: 0, rotateX: 90, stagger: { amount: 0.1 } })
    .to(".stairing", { height: 0, stagger: { amount: 0.1 } })
    .to(".navlink", { opacity: 0 })
    .to(".fullscreennav", { display: "none" })
}

watch(navOpen, (newVal) => {
  if (newVal) gsapAnimation()
  else gsapAnimationReverse()
})
</script> -->
