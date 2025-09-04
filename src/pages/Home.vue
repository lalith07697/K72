<template>
  <div class="text-white overflow-hidden">
    <div class="h-screen w-screen fixed">
      <Video />
    </div>
    <div class="h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between">
      <HomeHeroText />
      <div class="mb-10 px-5 ">
        <HomeBottomText />
      </div>
    </div>
  </div>
</template>

<script setup>
import Video from '../../public/Video.vue'
import HomeHeroText from '../components/HomeHeroText.vue'
import HomeBottomText from '../components/HomeBottomText.vue'
</script>
