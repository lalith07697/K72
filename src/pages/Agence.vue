<template>
  <div class="parent">
    <div id="page1" class="py-1">
      <!-- Image div -->
      <div
        ref="imageDivRef"
        class="absolute overflow-hidden lg:h-[20vw] h-[30vw] lg:rounded-4xl rounded-xl lg:w-[15vw] w-[25vw] lg:top-46 -top-70 lg:left-[30vw] left-[40vw]"
      >
        <img
          ref="imageRef"
          class="h-full object-cover w-full"
          :src="imageArray[0]"
          alt="Team Member"
        />
      </div>

      <!-- Text Section -->
      <div class="relative font-[font2]">
        <div class="lg:mt-[55vh] mt-[30vh]">
          <h1 class="text-[20vw] text-center uppercase leading-[18vw]">
            Sixty <br />
            Twelve
          </h1>
        </div>
        <div class="lg:pl-[40%] lg:mt-20 mt-4 p-3">
          <p class="lg:text-5xl text-xl leading-tight">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Our
            curiosity fuels our creativity. We stay humble and say no to big egos—even yours. A
            brand is alive. It has values, a personality, a story. If we forget that, we might get
            good numbers in the short term, but we kill it in the long run. That’s why we commit to
            bringing perspective, to build influential brands.
          </p>
        </div>
      </div>
    </div>

    <!-- Page 2 Placeholder -->
    <div id="page2" class="h-screen"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const imageDivRef = ref(null)
const imageRef = ref(null)

const imageArray = [
  'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
]

onMounted(() => {
  gsap.to(imageDivRef.value, {
    scrollTrigger: {
      trigger: imageDivRef.value,
      //   markers: true,
      start: 'top 22%',
      end: 'top -140%',
      pin: true,
      pinSpacing: true,
      pinReparent: true,
      pinType: 'transform',
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        let imageIndex
        if (self.progress < 1) {
          imageIndex = Math.floor(self.progress * imageArray.length)
        } else {
          imageIndex = imageArray.length - 1
        }
        imageRef.value.src = imageArray[imageIndex]
      },
    },
  })
})
</script>

<style scoped>
.parent {
  position: relative;
}
</style>
