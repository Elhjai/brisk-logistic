<template>
  <div>
    <!-- Contact Section -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-primary-red mb-4">Contact Us</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Have questions or need a quote? Get in touch with our logistics team.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-10">
          <!-- Contact Form -->
          <form class="bg-white p-8 rounded-xl shadow-md space-y-6">
            <div>
              <label class="block text-gray-700 font-medium mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-red"
              />
            </div>

            <div>
              <label class="block text-gray-700 font-medium mb-2">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-red"
              />
            </div>

            <div>
              <label class="block text-gray-700 font-medium mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-red"
              ></textarea>
            </div>

            <button
              type="submit"
              class="w-full bg-primary-red text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Send Message
            </button>
          </form>

          <!-- Contact Info -->
          <div class="space-y-6">
            <div class="flex items-start space-x-4">
              <div class="bg-primary-red text-white p-4 rounded-lg">
                <i class="fa-solid fa-location-dot text-2xl"></i>
              </div>
              <div>
                <h4 class="text-xl font-semibold text-gray-800">Our Office</h4>
                <p class="text-gray-600">
                  No. 12 Airport Road, Ikeja, Lagos, Nigeria.
                </p>
              </div>
            </div>

            <div class="flex items-start space-x-4">
              <div class="bg-primary-red text-white p-4 rounded-lg">
                <i class="fa-solid fa-phone text-2xl"></i>
              </div>
              <div>
                <h4 class="text-xl font-semibold text-gray-800">Call Us</h4>
                <p class="text-gray-600">+234 901 234 5678</p>
              </div>
            </div>

            <div class="flex items-start space-x-4">
              <div class="bg-primary-red text-white p-4 rounded-lg">
                <i class="fa-solid fa-envelope text-2xl"></i>
              </div>
              <div>
                <h4 class="text-xl font-semibold text-gray-800">Email</h4>
                <p class="text-gray-600">info@brisklogistics.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
