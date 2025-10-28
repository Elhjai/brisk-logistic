<template>
  <footer class="bg-gray-900 text-white">
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <Ship :size="28" class="text-primary-red" />
            <span class="text-xl font-bold">Brisk Logistics</span>
          </div>
          <p class="text-gray-400 mb-4">
            Leading global cargo and logistics solutions provider, delivering
            excellence in shipping and freight management.
          </p>
          <div class="flex space-x-4">
            <a href="#" class="hover:text-primary-red transition"
              ><Facebook :size="20"
            /></a>
            <a href="#" class="hover:text-primary-red transition"
              ><Twitter :size="20"
            /></a>
            <a href="#" class="hover:text-primary-red transition"
              ><Linkedin :size="20"
            /></a>
            <a href="#" class="hover:text-primary-red transition"
              ><Instagram :size="20"
            /></a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Quick Links</h3>
          <ul class="space-y-2">
            <li>
              <NuxtLink to="/" class="text-gray-400 hover:text-white transition"
                >Home</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/about"
                class="text-gray-400 hover:text-white transition"
                >About Us</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/bonded-terminal"
                class="text-gray-400 hover:text-white transition"
                >Bonded Terminal</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/services"
                class="text-gray-400 hover:text-white transition"
                >Services</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/contact"
                class="text-gray-400 hover:text-white transition"
                >Contact Us</NuxtLink
              >
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Our Services</h3>
          <ul class="space-y-2 text-gray-400">
            <li>Sea Freight</li>
            <li>Air Freight</li>
            <li>Road Freight</li>
            <li>Warehousing</li>
            <li>Customs Clearance</li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Contact Us</h3>
          <div class="space-y-3">
            <div class="flex items-start space-x-3">
              <MapPin :size="20" class="text-primary-red mt-1 flex-shrink-0" />
              <span class="text-gray-400"
                >123 Logistics Avenue, Port City, PC 12345</span
              >
            </div>
            <div class="flex items-center space-x-3">
              <Phone :size="20" class="text-primary-red flex-shrink-0" />
              <span class="text-gray-400">+1 (555) 123-4567</span>
            </div>
            <div class="flex items-center space-x-3">
              <Mail :size="20" class="text-primary-red flex-shrink-0" />
              <span class="text-gray-400">info@brisklogistics.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-gray-800">
      <div class="container mx-auto px-4 py-6">
        <div
          class="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm"
        >
          <p>&copy; 2024 Brisk Logistics. All rights reserved.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <a href="#" class="hover:text-white transition">Privacy Policy</a>
            <a href="#" class="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import {
  Ship,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  MapPin,
  Phone,
  Mail,
} from "lucide-vue-next";
</script>
