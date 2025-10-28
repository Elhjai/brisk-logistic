<template>
  <div 
    v-if="showSplash"
    class="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-white/80 dark:bg-charcoal/80 transition-all duration-500"
    :class="{ 'opacity-0 pointer-events-none': !showSplash }"
  >
    <div class="text-center">
      <!-- Logo -->
      <div class="mb-8 animate-scale-in">
        <div class="w-24 h-24 bg-gradient-to-br from-primary-red to-red-700 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform">
          <Ship class="h-12 w-12 text-white" />
        </div>
        <h1 class="text-5xl font-bold font-heading text-charcoal dark:text-white mb-2">
          Brisk Logistic
        </h1>
        <p class="text-gray-600 dark:text-gray-400 font-body">
          Global Cargo Solutions
        </p>
      </div>

      <!-- Animated Flight Path -->
      <div class="relative w-80 h-32 mx-auto mb-6">
        <!-- Flight Path Line -->
        <svg class="absolute inset-0 w-full h-full" viewBox="0 0 320 128">
          <!-- Dashed path -->
          <path
            d="M 20 64 Q 80 20, 160 64 T 300 64"
            stroke="#E5E7EB"
            stroke-width="2"
            stroke-dasharray="8,8"
            fill="none"
            class="dark:stroke-gray-700"
          />
          <!-- Animated progress path -->
          <path
            d="M 20 64 Q 80 20, 160 64 T 300 64"
            stroke="#E30613"
            stroke-width="3"
            fill="none"
            stroke-linecap="round"
            :stroke-dasharray="`${pathLength}, ${pathLength}`"
            :stroke-dashoffset="pathLength - (pathLength * progress / 100)"
            class="transition-all duration-300"
          />
        </svg>

        <!-- Animated Airplane -->
        <div 
          class="absolute transition-all duration-300 ease-linear"
          :style="{ 
            left: `${planePosition.x}%`, 
            top: `${planePosition.y}%`,
            transform: `translate(-50%, -50%) rotate(${planeRotation}deg)`
          }"
        >
          <div class="relative">
            <!-- Airplane shadow -->
            <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-black/20 rounded-full blur-sm"></div>
            <!-- Airplane icon -->
            <Plane class="h-8 w-8 text-primary-red drop-shadow-lg" />
          </div>
        </div>

        <!-- Departure and Arrival Points -->
        <div class="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4">
          <div class="w-4 h-4 bg-primary-blue rounded-full border-4 border-white shadow-lg"></div>
        </div>
        <div class="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4">
          <div class="w-4 h-4 bg-primary-red rounded-full border-4 border-white shadow-lg animate-pulse"></div>
        </div>
      </div>

      <!-- Progress Text -->
      <div class="mt-6">
        <p class="text-lg font-semibold text-charcoal dark:text-white font-heading">
          {{ Math.round(progress) }}%
        </p>
        <p class="text-sm text-gray-600 dark:text-gray-400 font-body mt-1">
          Loading your logistics experience...
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Ship, Plane } from 'lucide-vue-next'

const showSplash = ref(true)
const progress = ref(0)
const pathLength = 400 // Approximate path length for SVG animation

// Calculate airplane position along the curved path
const planePosition = computed(() => {
  const t = progress.value / 100
  // Quadratic Bezier curve calculation
  const x = (1 - t) * (1 - t) * 6.25 + 2 * (1 - t) * t * 25 + t * t * 93.75
  const y = (1 - t) * (1 - t) * 50 + 2 * (1 - t) * t * 15.625 + t * t * 50
  return { x, y }
})

// Calculate airplane rotation based on direction
const planeRotation = computed(() => {
  const t = progress.value / 100
  if (t < 0.5) {
    return -30 // Ascending
  } else {
    return 10 // Descending slightly
  }
})

onMounted(() => {
  const interval = setInterval(() => {
    progress.value += 2
    if (progress.value >= 100) {
      clearInterval(interval)
      setTimeout(() => {
        showSplash.value = false
      }, 500)
    }
  }, 50)
})
</script>