<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-accent-gray dark:bg-gray-800">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-5" :style="patternStyle"></div>

    <div class="container-custom relative z-10">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="text-center lg:text-left" data-aos="fade-right">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-charcoal dark:text-white mb-6 leading-tight">
            Global Cargo
            <span class="text-primary-red">Shipping</span>
            Solutions
          </h1>
          <p class="text-lg md:text-xl text-charcoal/80 dark:text-gray-300 mb-8 font-body leading-relaxed">
            Fast, reliable, and secure logistics services connecting continents.
            Your trusted partner in global cargo transportation with decades of expertise.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <NuxtLink to="/services" class="btn-primary">
              Our Services
            </NuxtLink>
            <NuxtLink to="/contact" class="btn-secondary">
              Get Free Quote
            </NuxtLink>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-charcoal/10 dark:border-white/10">
            <div v-for="stat in stats" :key="stat.label" class="text-center lg:text-left">
              <div class="text-2xl lg:text-3xl font-bold font-heading text-primary-red mb-1">
                {{ stat.value }}
              </div>
              <div class="text-sm text-charcoal/70 dark:text-gray-400 font-body">
                {{ stat.label }}
              </div>
            </div>
          </div>
        </div>

        <!-- Image with Mask Animation -->
        <div class="relative" data-aos="mask-animation">
          <div class="relative rounded-2xl overflow-hidden shadow-2xl">
            <img src="https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/424dda77478115.5c88d3e8f300f.jpg" alt="Automated warehouse conveyor system" class="aspect-square w-full h-full object-cover" />
          </div>

          <!-- Floating Elements -->
          <div class="absolute -top-4 -right-4 w-24 h-24 bg-accent-gray dark:bg-gray-700 rounded-2xl rotate-12 shadow-lg flex items-center justify-center">
            <Globe class="h-8 w-8 text-primary-red" />
          </div>
          <div class="absolute -bottom-4 -left-4 w-20 h-20 bg-white dark:bg-gray-600 rounded-2xl -rotate-12 shadow-lg flex items-center justify-center">
            <Truck class="h-6 w-6 text-primary-red" />
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2">
      <div class="animate-bounce">
        <ChevronDown class="h-6 w-6 text-charcoal dark:text-white" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { Ship, Globe, Truck, ChevronDown } from 'lucide-vue-next'

const stats = [
  { value: '50+', label: 'Countries Served' },
  { value: '99.8%', label: 'On-time Delivery' },
  { value: '24/7', label: 'Customer Support' },
]

// ✅ Properly escaped background SVG
const patternStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
}
</script>
