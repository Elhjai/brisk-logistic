<template>
  <div class="min-h-screen bg-white dark:bg-charcoal transition-colors duration-300">
    <SplashScreen />
    <Navbar />
    <main>
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { useTheme } from '~/composables/useTheme'

const { initTheme } = useTheme()

onMounted(() => {
  initTheme()
  
  // Initialize AOS
  if (process.client) {
    import('aos').then((AOS) => {
      AOS.init({
        duration: 800,
        once: true,
        offset: 100,
      })
    })
  }
})
</script>