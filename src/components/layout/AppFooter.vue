<template>
  <footer class="footer">
    <!-- Main Footer Content -->
    <div
      class="bg-gradient-to-br from-secondary via-[#012A52] to-[#001A3D] py-20 md:py-24 relative overflow-hidden"
    >
      <!-- Decorative Elements -->
      <div class="absolute inset-0 opacity-5">
        <div
          class="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"
        ></div>
        <div
          class="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"
        ></div>
      </div>

      <div
        class="container mx-auto px-4 md:px-8 lg:px-16 xl:px-40 relative z-10"
      >
        <!-- Top Section - Logo and Description -->
        <div class="mb-12 pb-12 border-b border-white/10">
          <div
            class="flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
          >
            <div class="space-y-4 max-w-2xl">
              <div class="flex items-center gap-3">
                <img
                  src="/images/cagayandeoro.png"
                  alt="Cagayan de Oro City official seal"
                  class="h-12 w-auto p-1"
                />
                <div>
                  <h3 class="text-2xl font-bold text-white">PWD</h3>
                  <p class="text-blue-200 text-sm">Cagayan De Oro</p>
                </div>
              </div>
              <p class="text-gray-300 text-sm leading-relaxed">
                The official online registration system for Persons with
                Disabilities in Cagayan de Oro City. Providing accessible,
                efficient, and secure services to the PWD community.
              </p>
            </div>
          </div>
        </div>

        <!-- Main Grid -->
        <div
          class="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 text-white mb-12"
        >
          <!-- Related Systems -->
          <div class="space-y-4">
            <h3
              class="text-lg font-bold tracking-wide flex items-center text-blue-100"
            >
              Related Services
            </h3>
            <nav
              class="flex flex-col space-y-2"
              aria-label="Related services navigation"
            >
              <a
                v-for="system in relatedSystems"
                :key="system.name"
                :href="system.url"
                class="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-200 flex items-center gap-3 group"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ system.name }}
              </a>
            </nav>
          </div>

          <!-- Support Information -->
          <div class="space-y-4">
            <h3
              class="text-lg font-bold tracking-wide flex items-center gap-2 text-blue-100"
            >
              Get In Touch
            </h3>
            <div class="flex flex-col space-y-2">
              <div class="flex items-start gap-3 group">
                <i class="ph ph-phone text-primary text-lg"></i>
                <div>
                  <p class="text-white font-medium">{{ supportInfo.phone }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3 rounded-xl">
                <i class="ph ph-buildings text-blue-400 text-lg"></i>
                <div>
                  <p class="text-white font-medium text-sm leading-relaxed">
                    {{ supportInfo.section }}
                  </p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <i class="ph ph-map-pin text-blue-400 text-lg"></i>
                <div>
                  <p class="text-white font-medium text-sm leading-relaxed">
                    {{ supportInfo.address }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Social Media / Additional Info -->
        <div class="pt-8 border-t border-white/10">
          <div
            class="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div class="flex items-center gap-4">
              <span class="text-gray-400 text-sm">Follow us:</span>
              <div class="flex gap-3">
                <a
                  href="#"
                  class="w-10 h-10 rounded-full bg-white/5 hover:bg-primary border border-white/10 hover:border-primary flex items-center justify-center transition-all duration-200 group"
                  aria-label="Facebook"
                >
                  <i
                    class="ph-fill ph-facebook-logo text-white text-xl group-hover:scale-110 transition-transform"
                  ></i>
                </a>
                <a
                  href="#"
                  class="w-10 h-10 rounded-full bg-white/5 hover:bg-primary border border-white/10 hover:border-primary flex items-center justify-center transition-all duration-200 group"
                  aria-label="Twitter"
                >
                  <i
                    class="ph-fill ph-x-logo text-white text-xl group-hover:scale-110 transition-transform"
                  ></i>
                </a>
                <a
                  href="#"
                  class="w-10 h-10 rounded-full bg-white/5 hover:bg-primary border border-white/10 hover:border-primary flex items-center justify-center transition-all duration-200 group"
                  aria-label="Email"
                >
                  <i
                    class="ph-fill ph-envelope text-white text-xl group-hover:scale-110 transition-transform"
                  ></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Copyright Bar -->
    <div class="bg-[#000D1A] py-6">
      <div class="container mx-auto px-4">
        <div
          class="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm"
        >
          <p>
            © {{ currentYear }}
            <span class="text-gray-400">{{ copyrightText }}</span>
          </p>
          <div class="flex gap-6">
            <a href="#" class="hover:text-primary transition-colors"
              >Privacy Policy</a
            >
            <a href="#" class="hover:text-primary transition-colors"
              >Terms of Service</a
            >
            <a href="#" class="hover:text-primary transition-colors"
              >Accessibility</a
            >
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from "vue";

const currentYear = computed(() => new Date().getFullYear());

const quickLinks = [
  {
    name: "Home",
    url: "/",
  },
  {
    name: "Register",
    url: "/register",
  },
  {
    name: "Check Status",
    url: "/status",
  },
  {
    name: "Continue Registration",
    url: "/continue",
  },
];

const relatedSystems = [
  {
    name: "Solo Parent Online Registration",
    url: "https://services.cagayandeoro.gov.ph/soloparent",
  },
  {
    name: "Senior Citizen Online Registration",
    url: "https://services.cagayandeoro.gov.ph/scid/",
  },
  {
    name: "Educational Assistance Online Application",
    url: "https://services.cagayandeoro.gov.ph/educasst",
  },
];

const supportInfo = {
  phone: "+63 953 112 2974",
  section: "Person with Disability Section",
  address: "City Social Welfare Department, City Hall, Cagayan de Oro City",
};

const copyrightText =
  "City Management Information Systems and Innovation Department";
</script>
