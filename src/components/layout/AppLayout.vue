<template>
  <div class="app-layout min-h-screen flex flex-col">
    <!-- Navbar -->
    <AppNavbar />

    <!-- Main Content -->
    <main class="flex-grow">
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
