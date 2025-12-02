<template>
  <div class="app-layout min-h-screen flex flex-col">
    <!-- Skip Navigation Link -->
    <a
      href="#main-content"
      class="skip-to-main sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
    >
      Skip to main content
    </a>

    <!-- Navbar -->
    <AppNavbar />

    <!-- Main Content -->
    <main id="main-content" class="flex-grow" tabindex="-1">
      <slot></slot>
    </main>

    <!-- Partner Logos -->
    <PartnerLogos v-if="showPartnerLogos" />

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup>
import AppNavbar from "./AppNavbar.vue";
import AppFooter from "./AppFooter.vue";
import PartnerLogos from "./PartnerLogos.vue";

defineProps({
  showPartnerLogos: {
    type: Boolean,
    default: true,
  },
});
</script>
