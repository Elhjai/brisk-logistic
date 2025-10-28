<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-96 bg-gradient-to-r from-primary-blue to-primary-red text-white">
      <div class="absolute inset-0 bg-black opacity-40"></div>
      <div class="relative container mx-auto px-4 h-full flex items-center justify-center">
        <div class="text-center" data-aos="fade-up">
          <h1 class="text-5xl md:text-6xl font-bold mb-4">Our Services</h1>
          <p class="text-xl">Comprehensive logistics solutions for your business</p>
        </div>
      </div>
    </section>

    <!-- Main Services -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <!-- Sea Freight -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div data-aos="fade-right">
            <img src="https://images.unsplash.com/photo-1586528116493-3c8b8074b7c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Container ship at port" class="rounded-lg h-96 w-full object-cover" />
          </div>
          <div data-aos="fade-left">
            <h2 class="text-4xl font-bold text-gray-900 mb-6">Sea Freight Services</h2>
            <p class="text-lg text-gray-600 mb-4">
              Our ocean freight services provide cost-effective and reliable solutions for transporting large volumes of cargo worldwide.
            </p>
            <ul class="space-y-3 mb-6">
              <li>• FCL and LCL options</li>
              <li>• Door-to-door and port-to-port</li>
              <li>• Project cargo handling</li>
              <li>• Real-time tracking</li>
            </ul>
            <button class="bg-primary-red text-white px-6 py-3 rounded-md hover:bg-red-700">Request Quote</button>
          </div>
        </div>

        <!-- Air Freight -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div data-aos="fade-right" class="order-2 lg:order-1">
            <h2 class="text-4xl font-bold text-gray-900 mb-6">Air Freight Services</h2>
            <p class="text-lg text-gray-600 mb-4">Fast and efficient air cargo for time-sensitive shipments.</p>
            <ul class="space-y-3 mb-6">
              <li>• Express and standard freight</li>
              <li>• Temperature-controlled cargo</li>
              <li>• Oversized cargo</li>
              <li>• Charter services</li>
            </ul>
            <button class="bg-primary-red text-white px-6 py-3 rounded-md hover:bg-red-700">Request Quote</button>
          </div>
          <div data-aos="fade-left" class="order-1 lg:order-2">
            <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80" alt="Cargo airplane" class="rounded-lg h-96 w-full object-cover" />
          </div>
        </div>

        <!-- Road Freight -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div data-aos="fade-right">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Forklift in warehouse" class="rounded-lg h-96 w-full object-cover" />
          </div>
          <div data-aos="fade-left">
            <h2 class="text-4xl font-bold text-gray-900 mb-6">Road Freight Services</h2>
            <p class="text-lg text-gray-600 mb-4">Reliable ground transportation for domestic and cross-border shipments.</p>
            <ul class="space-y-3 mb-6">
              <li>• FTL and LTL</li>
              <li>• Refrigerated transport</li>
              <li>• Heavy cargo transport</li>
              <li>• GPS tracking</li>
            </ul>
            <button class="bg-primary-red text-white px-6 py-3 rounded-md hover:bg-red-700">Request Quote</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Additional Services -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">Additional Services</h2>
          <p class="text-xl text-gray-600">Value-added solutions to complement your logistics needs</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(service, index) in services"
            :key="index"
            class="bg-white rounded-lg shadow-lg p-6"
            data-aos="fade-up"
            :data-aos-delay="100 * (index + 1)"
          >
            <div class="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <component :is="service.icon" :size="32" class="text-primary-red" />
            </div>
            <h3 class="text-2xl font-semibold text-gray-900 mb-3">{{ service.title }}</h3>
            <p class="text-gray-600 mb-4">{{ service.desc }}</p>
            <ul class="space-y-2 text-gray-600">
              <li v-for="(item, i) in service.items" :key="i">• {{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-primary-blue to-primary-red text-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-4xl font-bold mb-6">Ready to Optimize Your Supply Chain?</h2>
        <p class="text-xl mb-8 max-w-2xl mx-auto">
          Let our experts design a customized logistics solution for your business
        </p>
        <div class="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <NuxtLink
            to="/contact"
            class="bg-white text-primary-red px-8 py-4 rounded-md text-lg font-semibold hover:bg-gray-100"
          >
            Contact Us
          </NuxtLink>
          <button
            class="border-2 border-white text-white px-8 py-4 rounded-md text-lg font-semibold hover:bg-white hover:text-primary-red"
          >
            Download Brochure
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import {
  Ship,
  Plane,
  Truck,
  Warehouse,
  FileText,
  Package,
  Shield,
  MapPin,
  BarChart,
} from 'lucide-vue-next'

const services = [
  {
    icon: Warehouse,
    title: 'Warehousing & Distribution',
    desc: 'Secure storage facilities with inventory management and distribution services.',
    items: ['Climate-controlled storage', 'Pick and pack services', 'Cross-docking facilities', 'Inventory tracking'],
  },
  {
    icon: FileText,
    title: 'Customs Clearance',
    desc: 'Expert customs brokerage services to ensure smooth import/export operations.',
    items: ['Documentation handling', 'Duty calculation', 'Compliance consulting', 'License management'],
  },
  {
    icon: Package,
    title: 'Packaging Solutions',
    desc: 'Professional packaging and crating services to protect your cargo during transit.',
    items: ['Custom crating', 'Palletizing services', 'Shrink wrapping', 'Export packaging'],
  },
  {
    icon: Shield,
    title: 'Cargo Insurance',
    desc: 'Comprehensive insurance coverage to protect your shipments.',
    items: ['All-risk coverage', 'Marine insurance', 'Door-to-door protection', 'Claims assistance'],
  },
  {
    icon: MapPin,
    title: 'Supply Chain Consulting',
    desc: 'Strategic consulting to optimize your logistics operations.',
    items: ['Network optimization', 'Cost analysis', 'Process improvement', 'Technology integration'],
  },
  {
    icon: BarChart,
    title: 'Real-Time Tracking',
    desc: 'Advanced tracking systems providing visibility of your shipments.',
    items: ['GPS tracking', 'Online portal access', 'Alerts & notifications', 'Detailed reporting'],
  },
]
</script>