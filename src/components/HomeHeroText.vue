<template>
  <div class="font-mono mt-72 lg:mt-0 pt-5 text-center">
    <div
      class="lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[10vw]"
    >
      The spark
    </div>

    <div
      class="lg:text-[9.5vw] text-[12vw] justify-center flex items-start uppercase lg:leading-[8vw] leading-[10vw]"
    >
      Who
      <div class="h-[7vw] w-[16vw] rounded-full -mt-3 overflow-hidden">
        <Video />
      </div>
      generates
    </div>

    <div
      class="lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[10vw]"
    >
      creativity
    </div>
  </div>
</template>

<script setup>
import Video from '../../public/Video.vue'
</script>
