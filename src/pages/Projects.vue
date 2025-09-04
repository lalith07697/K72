<template>
  <div class="lg:p-4 p-2 mb-[100vh]">
    <div class="pt-[45vh]">
      <h2 class="font-[font2] lg:text-[9.5vw] text-7xl uppercase">Projets</h2>
    </div>

    <div class="-lg:mt-20 lol">
      <div
        v-for="(elem, idx) in projects"
        :key="idx"
        class="hero w-full lg:h-[850px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2"
      >
        <ProjectCard :image1="elem.image1" :image2="elem.image2" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import ProjectCard from '@/components/ProjectCard.vue'

const projects = [
  {
    image1:
      'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg',
  },
  {
    image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg',
  },
  {
    image1:
      'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg',
  },
]

gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap.from('.hero', {
    height: '100px',
    stagger: { amount: 0.4 },
    scrollTrigger: {
      trigger: '.lol',
      start: 'top 100%',
      end: 'top -150%',
      scrub: true,
    },
  })
})
</script>
