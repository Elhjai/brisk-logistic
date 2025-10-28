<template>
  <header class="backdrop-blur-md bg-white/80 dark:bg-charcoal/80 shadow-md sticky top-0 z-40 transition-colors duration-300">
    <!-- Top Bar -->
    <div class="bg-primary-blue/90 dark:bg-primary-blue text-white py-2">
      <div class="container mx-auto px-4 flex justify-between items-center text-sm">
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2">
            <Phone :size="16" />
            <span>+1 (555) 123-4567</span>
          </div>
          <div class="flex items-center space-x-2">
            <Mail :size="16" />
            <span>info@brisklogistics.com</span>
          </div>
        </div>
        <div class="flex items-center space-x-4">
          <a href="#" class="hover:text-red-300 transition"><Facebook :size="16" /></a>
          <a href="#" class="hover:text-red-300 transition"><Twitter :size="16" /></a>
          <a href="#" class="hover:text-red-300 transition"><Linkedin :size="16" /></a>
          <a href="#" class="hover:text-red-300 transition"><Instagram :size="16" /></a>
        </div>
      </div>
    </div>

    <!-- Main Navigation -->
    <nav class="container mx-auto px-4 py-4">
      <div class="flex justify-between items-center">
        <NuxtLink to="/" class="flex items-center space-x-2">
          <Ship :size="32" class="text-primary-red" />
          <span class="text-2xl font-bold text-primary-blue dark:text-white transition-colors">Brisk Logistics</span>
        </NuxtLink>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-6">
          <NuxtLink to="/" class="text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium transition">Home</NuxtLink>
          <NuxtLink to="/about" class="text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium transition">About Us</NuxtLink>
          <NuxtLink to="/bonded-terminal" class="text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium transition">Bonded Terminal</NuxtLink>
          <NuxtLink to="/services" class="text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium transition">Services</NuxtLink>
          <NuxtLink to="/contact" class="text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium transition">Contact Us</NuxtLink>
          
          <!-- Theme Toggle -->
          <button 
            @click="toggleTheme" 
            class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            <Sun v-if="isDark" :size="20" class="text-gray-700 dark:text-gray-300" />
            <Moon v-else :size="20" class="text-gray-700 dark:text-gray-300" />
          </button>

          <button class="bg-primary-red text-white px-6 py-2 rounded-md hover:bg-red-700 transition">
            Get Quote
          </button>
        </div>

        <!-- Mobile Menu Button & Theme Toggle -->
        <div class="flex items-center space-x-4 md:hidden">
          <button 
            @click="toggleTheme" 
            class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            <Sun v-if="isDark" :size="20" class="text-gray-700 dark:text-gray-300" />
            <Moon v-else :size="20" class="text-gray-700 dark:text-gray-300" />
          </button>
          <button @click="toggleMenu" class="text-gray-700 dark:text-gray-300">
            <Menu v-if="!isMenuOpen" :size="28" />
            <X v-else :size="28" />
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="isMenuOpen" class="md:hidden mt-4 pb-4 space-y-4">
        <NuxtLink to="/" @click="toggleMenu" class="block text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium">Home</NuxtLink>
        <NuxtLink to="/about" @click="toggleMenu" class="block text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium">About Us</NuxtLink>
        <NuxtLink to="/bonded-terminal" @click="toggleMenu" class="block text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium">Bonded Terminal</NuxtLink>
        <NuxtLink to="/services" @click="toggleMenu" class="block text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium">Services</NuxtLink>
        <NuxtLink to="/contact" @click="toggleMenu" class="block text-gray-700 dark:text-gray-300 hover:text-primary-red font-medium">Contact Us</NuxtLink>
        <button class="w-full bg-primary-red text-white px-6 py-2 rounded-md hover:bg-red-700 transition">
          Get Quote
        </button>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Menu, X, Phone, Mail, Facebook, Twitter, Linkedin, Instagram, Ship, Sun, Moon } from 'lucide-vue-next'

const isMenuOpen = ref(false)
const isDark = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

onMounted(() => {
  // Check saved theme preference or system preference
  const savedTheme = localStorage.getItem('theme')
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
})
</script>