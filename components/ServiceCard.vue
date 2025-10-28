<template>
  <div 
    class="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-accent-gray dark:border-gray-700 hover:border-primary-red/20 h-full flex flex-col"
    data-aos="fade-up"
    :data-aos-delay="delay"
  >
    <!-- Icon -->
    <div class="w-16 h-16 bg-primary-red rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
      <component :is="icon" class="h-8 w-8 text-white" />
    </div>
    
    <!-- Title & Description -->
    <h3 class="text-xl font-bold font-heading text-charcoal dark:text-white mb-4">
      {{ title }}
    </h3>
    <p class="text-charcoal/70 dark:text-gray-300 font-body flex-grow mb-6 leading-relaxed">
      {{ description }}
    </p>
    
    <!-- Features -->
    <ul class="space-y-2 mb-6">
      <li 
        v-for="feature in features" 
        :key="feature"
        class="flex items-center text-sm text-charcoal/60 dark:text-gray-400 font-body"
      >
        <CheckCircle class="h-4 w-4 text-primary-red mr-2 flex-shrink-0" />
        {{ feature }}
      </li>
    </ul>
    
    <!-- CTA -->
    <NuxtLink 
      to="/contact" 
      class="inline-flex items-center text-primary-red font-semibold font-body group-hover:translate-x-2 transition-transform duration-200 mt-auto"
    >
      Learn More
      <ArrowRight class="h-4 w-4 ml-2" />
    </NuxtLink>
  </div>
</template>

<script setup>
import { CheckCircle, ArrowRight } from 'lucide-vue-next'

defineProps({
  title: String,
  description: String,
  features: Array,
  icon: Object,
  delay: {
    type: String,
    default: '0'
  }
})
</script>
