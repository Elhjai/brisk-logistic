<template>
  <div>
    <!-- Hero Section -->
    <section
      class="relative h-96 bg-gradient-to-r from-primary-blue to-primary-red text-white"
    >
      <div class="absolute inset-0 bg-black opacity-40"></div>
      <div
        class="relative container mx-auto px-4 h-full flex items-center justify-center"
      >
        <div class="text-center" data-aos="fade-up">
          <h1 class="text-5xl md:text-6xl font-bold mb-4">
            Bonded Terminal Services
          </h1>
          <p class="text-xl">Secure customs bonded warehouse facilities</p>
        </div>
      </div>
    </section>

    <!-- Overview Section -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h2 class="text-4xl font-bold text-gray-900 mb-6">
              What is a Bonded Terminal?
            </h2>
            <p class="text-lg text-gray-600 mb-4">
              A bonded terminal is a secure warehouse facility authorized by
              customs authorities where imported goods can be stored,
              manipulated, or undergo manufacturing operations without payment
              of duty.
            </p>
            <p class="text-lg text-gray-600 mb-4">
              Our state-of-the-art bonded terminal facilities provide businesses
              with flexible storage solutions, allowing them to defer duty
              payments until goods are ready for domestic consumption or are
              re-exported.
            </p>
            <p class="text-lg text-gray-600 mb-6">
              This service is particularly beneficial for importers, exporters,
              and manufacturers looking to optimize their supply chain and cash
              flow management.
            </p>
          </div>
          <div data-aos="fade-left">
            <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80" alt="Modern logistics facility" class="rounded-lg h-96 w-full object-cover" />
          </div>
        </div>
      </div>
    </section>

    <!-- Benefits Section -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Benefits of Our Bonded Terminal
          </h2>
          <p class="text-xl text-gray-600">
            Optimize your supply chain with our bonded warehouse solutions
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            class="bg-white rounded-lg shadow-lg p-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div
              class="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <DollarSign :size="32" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Duty Deferment
            </h3>
            <p class="text-gray-600">
              Pay customs duties only when goods enter the domestic market,
              improving your cash flow and working capital.
            </p>
          </div>

          <div
            class="bg-white rounded-lg shadow-lg p-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div
              class="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <ShieldCheck :size="32" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Secure Storage
            </h3>
            <p class="text-gray-600">
              24/7 security, climate-controlled facilities, and full insurance
              coverage for your valuable cargo.
            </p>
          </div>

          <div
            class="bg-white rounded-lg shadow-lg p-6"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div
              class="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Package :size="32" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Value-Added Services
            </h3>
            <p class="text-gray-600">
              Labeling, repackaging, quality inspection, and light assembly
              operations within the bonded area.
            </p>
          </div>

          <div
            class="bg-white rounded-lg shadow-lg p-6"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div
              class="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Globe :size="32" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Re-export Flexibility
            </h3>
            <p class="text-gray-600">
              Re-export goods without paying import duties, perfect for transit
              cargo and international distribution.
            </p>
          </div>

          <div
            class="bg-white rounded-lg shadow-lg p-6"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <div
              class="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <FileText :size="32" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Customs Compliance
            </h3>
            <p class="text-gray-600">
              Full compliance with customs regulations and expert handling of
              all documentation and procedures.
            </p>
          </div>

          <div
            class="bg-white rounded-lg shadow-lg p-6"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            <div
              class="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Clock :size="32" class="text-primary-red" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Extended Storage
            </h3>
            <p class="text-gray-600">
              Store goods for extended periods without time pressure, giving you
              better market timing flexibility.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Offered -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Services We Offer
          </h2>
          <p class="text-xl text-gray-600">
            Comprehensive bonded terminal solutions
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            class="flex items-start space-x-4"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <div class="bg-red-50 p-3 rounded-lg flex-shrink-0">
              <CheckCircle :size="24" class="text-primary-red" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                Import & Export Storage
              </h3>
              <p class="text-gray-600">
                Secure storage for both incoming and outgoing international
                shipments.
              </p>
            </div>
          </div>

          <div
            class="flex items-start space-x-4"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            <div class="bg-red-50 p-3 rounded-lg flex-shrink-0">
              <CheckCircle :size="24" class="text-primary-red" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                Inventory Management
              </h3>
              <p class="text-gray-600">
                Real-time tracking and management of your bonded inventory.
              </p>
            </div>
          </div>

          <div
            class="flex items-start space-x-4"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <div class="bg-red-50 p-3 rounded-lg flex-shrink-0">
              <CheckCircle :size="24" class="text-primary-red" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                Customs Clearance
              </h3>
              <p class="text-gray-600">
                Expert handling of all customs documentation and clearance
                procedures.
              </p>
            </div>
          </div>

          <div
            class="flex items-start space-x-4"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <div class="bg-red-50 p-3 rounded-lg flex-shrink-0">
              <CheckCircle :size="24" class="text-primary-red" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                Order Fulfillment
              </h3>
              <p class="text-gray-600">
                Pick, pack, and ship services directly from our bonded facility.
              </p>
            </div>
          </div>

          <div
            class="flex items-start space-x-4"
            data-aos="fade-right"
            data-aos-delay="300"
          >
            <div class="bg-red-50 p-3 rounded-lg flex-shrink-0">
              <CheckCircle :size="24" class="text-primary-red" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                Container Devanning
              </h3>
              <p class="text-gray-600">
                Professional unloading and storage of containerized cargo.
              </p>
            </div>
          </div>

          <div
            class="flex items-start space-x-4"
            data-aos="fade-left"
            data-aos-delay="300"
          >
            <div class="bg-red-50 p-3 rounded-lg flex-shrink-0">
              <CheckCircle :size="24" class="text-primary-red" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                Quality Inspection
              </h3>
              <p class="text-gray-600">
                Thorough inspection services to ensure cargo quality and
                condition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Facility Features -->
    <section
      class="py-20 bg-gradient-to-r from-primary-blue to-primary-red text-white"
    >
      <div class="container mx-auto px-4">
        <div class="text-center mb-16" data-aos="fade-up">
          <h2 class="text-4xl font-bold mb-4">World-Class Facilities</h2>
          <p class="text-xl">State-of-the-art infrastructure for your cargo</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div data-aos="fade-up" data-aos-delay="100">
            <div class="text-5xl font-bold mb-2">500K+</div>
            <div class="text-xl text-red-100">Sq Ft Storage</div>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <div class="text-5xl font-bold mb-2">24/7</div>
            <div class="text-xl text-red-100">Security</div>
          </div>
          <div data-aos="fade-up" data-aos-delay="300">
            <div class="text-5xl font-bold mb-2">100%</div>
            <div class="text-xl text-red-100">Climate Control</div>
          </div>
          <div data-aos="fade-up" data-aos-delay="400">
            <div class="text-5xl font-bold mb-2">ISO</div>
            <div class="text-xl text-red-100">Certified</div>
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
          <h2 class="text-4xl font-bold mb-6">
            Need Bonded Terminal Services?
          </h2>
          <p class="text-xl mb-8 max-w-2xl mx-auto">
            Contact us today to learn more about our bonded warehouse solutions
          </p>
          <NuxtLink
            to="/contact"
            class="inline-block bg-white text-primary-red px-8 py-4 rounded-md text-lg font-semibold hover:bg-gray-100 transition"
          >
            Contact Us Now
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Warehouse,
  DollarSign,
  ShieldCheck,
  Package,
  Globe,
  FileText,
  Clock,
  CheckCircle,
} from "lucide-vue-next";

onMounted(() => {
  AOS.init({
    duration: 800,
    once: true,
  });
});
</script>