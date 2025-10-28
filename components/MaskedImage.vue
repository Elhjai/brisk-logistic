<template>
  <div class="relative overflow-hidden rounded-2xl">
    <div 
      class="w-full h-full"
      :class="maskClass"
      data-aos="mask-animation"
    >
      <img 
        :src="imageSrc" 
        :alt="alt"
        class="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
      />
    </div>
    <div 
      v-if="overlay"
      class="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent"
    ></div>
  </div>
</template>

<script setup>
defineProps({
  imageSrc: String,
  alt: String,
  maskClass: {
    type: String,
    default: ''
  },
  overlay: {
    type: Boolean,
    default: false
  }
})
</script>