<template>
  <div id="app" class="bg-black text-white min-h-screen overflow-hidden">
    <!-- Navbar / Header -->
    <header class="p-4">
      <Navbar />
    </header>

    <!-- Main Content (pages injected here) -->
    <Stairs>
      <router-view />
    </Stairs>
    <!-- Footer -->
    <footer class="p-4 text-center">
      
    </footer>
  </div>
</template>
<script setup>
// No script needed unless you want global logic
// import { RouterLink } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Stairs from './components/Stairs.vue'
</script>

<style>
/* Add any global styles */
body {
  margin: 0;
  font-family: sans-serif;
}
</style>
