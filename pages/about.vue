<template>
  <div class="font-satoshi">
    <!-- Hero Section -->
    <section class="relative h-96 bg-gradient-to-r from-primary-blue to-primary-red text-white">
      <img src="https://images.unsplash.com/photo-1586528116493-3c8b8074b7c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Container ship at port" class="absolute inset-0 object-cover w-full h-full" />
      <div class="absolute inset-0 bg-black opacity-40"></div>
      <div class="relative container mx-auto px-4 h-full flex items-center justify-center">
        <div class="text-center" data-aos="fade-up">
          <h1 class="text-5xl md:text-6xl font-bold mb-4">About Brisk Logistics</h1>
          <p class="text-xl">Leading the way in global cargo transportation</p>
        </div>
      </div>
    </section>

    <!-- Company Overview -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h2 class="text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
            <p class="text-lg text-gray-600 mb-4">
              Brisk Logistics has been at the forefront of the shipping and logistics industry for over 25 years. We specialize in providing comprehensive cargo transportation solutions across air, sea, and land.
            </p>
            <p class="text-lg text-gray-600 mb-4">
              Our commitment to excellence, innovation, and customer satisfaction has made us a trusted partner for businesses worldwide. We handle everything from small parcels to large-scale industrial shipments with the same level of care and professionalism.
            </p>
            <p class="text-lg text-gray-600 mb-6">
              With a global network spanning over 150 countries and a team of dedicated professionals, we ensure your cargo reaches its destination safely, securely, and on time.
            </p>
            <div class="flex items-center space-x-4">
              <div class="bg-red-50 p-4 rounded-lg">
                <Award :size="40" class="text-primary-red" />
              </div>
              <div>
                <h3 class="text-xl font-semibold text-gray-900">ISO Certified</h3>
                <p class="text-gray-600">Quality management excellence</p>
              </div>
            </div>
          </div>
          <div data-aos="fade-left">
            <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80" alt="Modern logistics facility" class="rounded-lg h-96 w-full object-cover" />
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="py-20 bg-gray-50 bg-pattern-dots">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-white rounded-lg shadow-lg p-8" data-aos="fade-up" data-aos-delay="100">
            <div class="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Target :size="32" class="text-primary-red" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p class="text-gray-600 text-lg">
              To provide reliable, efficient, and innovative logistics solutions that empower businesses to grow and succeed in the global marketplace. We strive to exceed customer expectations through excellence in service delivery.
            </p>
          </div>

          <div class="bg-white rounded-lg shadow-lg p-8" data-aos="fade-up" data-aos-delay="200">
            <div class="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Eye :size="32" class="text-primary-red" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p class="text-gray-600 text-lg">
              To be the world's most trusted and preferred logistics partner, recognized for our commitment to sustainability, innovation, and creating value for our clients, employees, and communities.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="py-20 bg-white bg-pattern-grid">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
          <p class="text-xl text-gray-600">The principles that guide everything we do</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center" data-aos="fade-up" data-aos-delay="100">
            <div class="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle :size="40" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold mb-3">Integrity</h3>
            <p class="text-gray-600">Honest and transparent in all our dealings</p>
          </div>

          <div class="text-center" data-aos="fade-up" data-aos-delay="200">
            <div class="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users :size="40" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold mb-3">Customer Focus</h3>
            <p class="text-gray-600">Putting our clients' needs first always</p>
          </div>

          <div class="text-center" data-aos="fade-up" data-aos-delay="300">
            <div class="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lightbulb :size="40" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold mb-3">Innovation</h3>
            <p class="text-gray-600">Continuously improving our services</p>
          </div>

          <div class="text-center" data-aos="fade-up" data-aos-delay="400">
            <div class="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp :size="40" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold mb-3">Excellence</h3>
            <p class="text-gray-600">Delivering quality in everything we do</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Operations -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">Our Operations</h2>
          <p class="text-xl text-gray-600">Comprehensive logistics solutions across all modes of transport</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center" data-aos="fade-up" data-aos-delay="100">
            <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80" alt="Cargo airplane" class="w-full h-48 object-cover rounded-lg mb-4" />
            <h3 class="text-xl font-semibold mb-2">Air Freight</h3>
            <p class="text-gray-600">Fast and reliable air cargo services worldwide</p>
          </div>

          <div class="text-center" data-aos="fade-up" data-aos-delay="200">
            <img src="https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Cargo ship" class="w-full h-48 object-cover rounded-lg mb-4" />
            <h3 class="text-xl font-semibold mb-2">Sea Freight</h3>
            <p class="text-gray-600">Cost-effective ocean shipping solutions</p>
          </div>

          <div class="text-center" data-aos="fade-up" data-aos-delay="300">
            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Shipping containers" class="w-full h-48 object-cover rounded-lg mb-4" />
            <h3 class="text-xl font-semibold mb-2">Container Services</h3>
            <p class="text-gray-600">Full container load and less than container load options</p>
          </div>

          <div class="text-center" data-aos="fade-up" data-aos-delay="400">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Warehouse forklift" class="w-full h-48 object-cover rounded-lg mb-4" />
            <h3 class="text-xl font-semibold mb-2">Warehousing</h3>
            <p class="text-gray-600">Secure storage and distribution facilities</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">Our Leadership Team</h2>
          <p class="text-xl text-gray-600">Meet the experts behind our success</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white rounded-lg shadow-lg overflow-hidden" data-aos="fade-up" data-aos-delay="100">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="African CEO in business attire" class="w-full h-64 object-cover" />
            <div class="p-6 text-center">
              <h3 class="text-xl font-bold text-gray-900 mb-1">Adebayo Johnson</h3>
              <p class="text-primary-red mb-3">Chief Executive Officer</p>
              <p class="text-gray-600">25+ years in logistics management</p>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-lg overflow-hidden" data-aos="fade-up" data-aos-delay="200">
            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="African COO in business attire" class="w-full h-64 object-cover" />
            <div class="p-6 text-center">
              <h3 class="text-xl font-bold text-gray-900 mb-1">Nia Williams</h3>
              <p class="text-primary-red mb-3">Chief Operations Officer</p>
              <p class="text-gray-600">Expert in supply chain optimization</p>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-lg overflow-hidden" data-aos="fade-up" data-aos-delay="300">
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="African CTO in business attire" class="w-full h-64 object-cover" />
            <div class="p-6 text-center">
              <h3 class="text-xl font-bold text-gray-900 mb-1">Simba Nkosi</h3>
              <p class="text-primary-red mb-3">Chief Technology Officer</p>
              <p class="text-gray-600">Leading digital transformation</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-primary-blue text-white">
      <div class="container mx-auto px-4 text-center" data-aos="fade-up">
        <h2 class="text-4xl font-bold mb-6">Partner With Us</h2>
        <p class="text-xl mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied clients who trust us with their logistics needs
        </p>
        <NuxtLink to="/contact" class="inline-block bg-primary-red text-white px-8 py-4 rounded-md text-lg font-semibold hover:bg-red-700 transition">
          Get In Touch
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { Award, Building2, Target, Eye, CheckCircle, Users, Lightbulb, TrendingUp, User } from 'lucide-vue-next'
</script>
