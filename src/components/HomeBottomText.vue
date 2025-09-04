<template>
  <div class="font-[font1] flex items-center justify-center pt-10 gap-2">
    <!-- <p
      class="absolute lg:w-[17vw] w-64 lg:right-20 right-0 bottom-28 lg:bottom-72 font-[font1] lg:text-lg text-xs lg:leading-relaxed leading-tight"
    >
      &nbsp;&nbsp;&nbsp;&nbsp;K72 carefully plans and executes every move with the goal of
      strengthening and growing the brand identity.
    </p> -->

    <!-- Projects Button -->
    <RouterLink
      to="/projects"
      class="lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-44 cursor-pointer flex items-center px-3 pt-1 lg:px-14 border-white rounded-full uppercase"
    >
      <span class="text-[6vw] lg:mt-6">Projects</span>
    </RouterLink>

    <!-- Agence Button -->
    <RouterLink
      to="/agence"
      class="lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-44 cursor-pointer flex items-center px-3 pt-1 lg:px-14 border-white rounded-full uppercase"
      @click="console.log('clicked')"
    >
      <span class="text-[6vw] lg:mt-6">agency</span>
    </RouterLink>
   </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
