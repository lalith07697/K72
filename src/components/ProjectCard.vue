<template>
  <div
    class="lg:w-1/2 group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full"
  >
    <img class="h-full w-full object-cover" :src="image1" alt="" />
    <div
      class="opacity-0 transition-opacity group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/15"
    >
      <h2
        class="uppercase text-6xl font-[font1] border-4 pt-4 px-8 text-white border-white rounded-full"
      >
        view project
      </h2>
    </div>
  </div>
  <div
    class="lg:w-1/2 group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full"
  >
    <img class="h-full w-full object-cover" :src="image2" alt="" />
    <div
      class="opacity-0 transition-opacity group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/15"
    >
      <h2
        class="uppercase text-6xl font-[font1] border-4 pt-4 px-8 text-white border-white rounded-full"
      >
        view project
      </h2>
    </div>
  </div>
</template>

<script setup>
defineProps({
  image1: String,
  image2: String,
});
</script>
