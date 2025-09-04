// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Agence from '../pages/Agence.vue'
import Projects from '../pages/Projects.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/projects', component: Projects },
  { path: '/agence', component: Agence },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
