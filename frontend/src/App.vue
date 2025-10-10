<template>
  <div>
    <SiteHeader />
    <HeroSection />
    <AboutSection />
    <ExperienceTimeline />
    <SiteFooter />
  </div>
</template>

<script setup>

import { onMounted } from 'vue'
import AOS from 'aos'

onMounted(() => {
  AOS.init({ once: true })
  // in case some components mount slightly later:
  setTimeout(() => AOS.refresh(), 0)
})

import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ExperienceTimeline from './components/ExperienceTimeline.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>
