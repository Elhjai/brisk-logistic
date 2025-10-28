<template>
  <div class="font-body">
    <!-- Hero Section -->
    <section class="relative h-screen bg-gradient-to-r from-primary-blue to-primary-red text-white">
      <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Container crane lifting cargo" class="absolute inset-0 object-cover w-full h-full" />
      <div class="absolute inset-0 bg-black opacity-40"></div>
      <div class="relative container mx-auto px-4 h-full flex items-center">
        <div class="max-w-3xl" data-aos="fade-up">
          <h1 class="text-5xl md:text-6xl font-heading mb-6">
            Global Shipping & Logistics Solutions
          </h1>
          <p class="text-xl md:text-2xl mb-8">
            Delivering excellence in cargo transportation across air, sea, and land with speed and reliability.
          </p>
          <div class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button class="bg-primary-red hover:bg-red-700 text-white px-8 py-4 rounded-md text-lg font-semibold transition">
              Get Started
            </button>
            <button class="bg-white hover:bg-gray-100 text-primary-blue px-8 py-4 rounded-md text-lg font-semibold transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
      <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown :size="32" />
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-heading text-gray-900 mb-4">Why Choose Brisk Logistics</h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive logistics solutions tailored to your business needs
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center p-6" data-aos="fade-up" data-aos-delay="100">
            <div class="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock :size="40" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-heading mb-3">Fast Delivery</h3>
            <p class="text-gray-600">Timely and efficient delivery of your cargo worldwide</p>
          </div>

          <div class="text-center p-6" data-aos="fade-up" data-aos-delay="200">
            <div class="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield :size="40" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-heading mb-3">Secure Transport</h3>
            <p class="text-gray-600">Advanced security measures for safe cargo handling</p>
          </div>

          <div class="text-center p-6" data-aos="fade-up" data-aos-delay="300">
            <div class="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe :size="40" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-heading mb-3">Global Network</h3>
            <p class="text-gray-600">Extensive network across 150+ countries</p>
          </div>

          <div class="text-center p-6" data-aos="fade-up" data-aos-delay="400">
            <div class="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <HeadphonesIcon :size="40" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-heading mb-3">24/7 Support</h3>
            <p class="text-gray-600">Round-the-clock customer service and tracking</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-heading text-gray-900 mb-4">Our Services</h2>
          <p class="text-xl text-gray-600">Comprehensive logistics solutions for all your shipping needs</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="bg-white rounded-lg shadow-lg overflow-hidden" data-aos="fade-up" data-aos-delay="100">
            <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Cargo ship" class="w-full h-48 object-cover" />
            <div class="p-6">
              <h3 class="text-2xl font-heading mb-3">Sea Freight</h3>
              <p class="text-gray-600 mb-4">
                Cost-effective ocean freight solutions for large volume shipments worldwide.
              </p>
              <NuxtLink to="/services" class="text-primary-red hover:text-red-700 font-heading flex items-center">
                Learn More <ArrowRight :size="20" class="ml-2" />
              </NuxtLink>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-lg overflow-hidden" data-aos="fade-up" data-aos-delay="200">
            <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80" alt="Cargo airplane" class="w-full h-48 object-cover" />
            <div class="p-6">
              <h3 class="text-2xl font-heading mb-3">Air Freight</h3>
              <p class="text-gray-600 mb-4">
                Express air cargo services for time-sensitive and high-value shipments.
              </p>
              <NuxtLink to="/services" class="text-primary-red hover:text-red-700 font-heading flex items-center">
                Learn More <ArrowRight :size="20" class="ml-2" />
              </NuxtLink>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-lg overflow-hidden" data-aos="fade-up" data-aos-delay="300">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Forklift in warehouse" class="w-full h-48 object-cover" />
            <div class="p-6">
              <h3 class="text-2xl font-heading mb-3">Road Freight</h3>
              <p class="text-gray-600 mb-4">
                Reliable ground transportation services for domestic and cross-border delivery.
              </p>
              <NuxtLink to="/services" class="text-primary-red hover:text-red-700 font-heading flex items-center">
                Learn More <ArrowRight :size="20" class="ml-2" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 bg-primary-blue text-white">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div data-aos="fade-up" data-aos-delay="100">
            <div class="text-5xl font-heading mb-2">25+</div>
            <div class="text-xl text-red-200">Years Experience</div>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <div class="text-5xl font-heading mb-2">150+</div>
            <div class="text-xl text-red-200">Countries Served</div>
          </div>
          <div data-aos="fade-up" data-aos-delay="300">
            <div class="text-5xl font-heading mb-2">5000+</div>
            <div class="text-xl text-red-200">Happy Clients</div>
          </div>
          <div data-aos="fade-up" data-aos-delay="400">
            <div class="text-5xl font-heading mb-2">10M+</div>
            <div class="text-xl text-red-200">Cargo Delivered</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div
          class="bg-gradient-to-r from-primary-red to-red-700 rounded-2xl p-12 text-center text-white"
          data-aos="fade-up"
        >
          <h2 class="text-4xl font-heading mb-6">Ready to Ship Your Cargo?</h2>
          <p class="text-xl mb-8 max-w-2xl mx-auto">
            Get a free quote today and experience world-class logistics services
          </p>
          <button
            class="bg-white text-primary-red px-8 py-4 rounded-md text-lg font-semibold hover:bg-gray-100 transition"
          >
            Request a Quote
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import {
  ChevronDown,
  Clock,
  Shield,
  Globe,
  HeadphonesIcon,
  Ship,
  Plane,
  Truck,
  ArrowRight,
} from 'lucide-vue-next'
</script>
