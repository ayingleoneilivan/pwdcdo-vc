<template>
  <nav
    class="navbar py-4 bg-gradient-to-r from-primary to-blue-600 shadow-lg sticky top-0 z-40"
    aria-label="Main navigation"
  >
    <div class="container mx-auto px-4 md:px-8 lg:px-16 xl:px-40">
      <div class="flex justify-between items-center">
        <!-- Logo and Title -->
        <router-link
          to="/"
          class="logo flex items-center gap-4 flex-shrink-0 group"
        >
          <img
            src="/images/cagayandeoro.png"
            alt="Cagayan de Oro City logo"
            class="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 p-1"
          />
          <div class="hidden sm:flex flex-col">
            <span class="text-white font-bold text-xl tracking-wide">PWD</span>
            <span class="text-blue-100 text-xs font-medium"
              >Cagayan De Oro</span
            >
          </div>
        </router-link>

        <!-- Desktop Navigation -->
        <ul class="hidden md:flex items-center space-x-6 text-base font-medium">
          <li v-for="link in navLinks" :key="link.name">
            <router-link
              :to="link.path"
              class="nav-link text-white/90 transition-all duration-200 hover:text-white px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 rounded"
              :class="{
                'text-white font-semibold': isActiveRoute(link.path),
              }"
              :aria-current="isActiveRoute(link.path) ? 'page' : undefined"
            >
              {{ link.name }}
            </router-link>
          </li>
        </ul>

        <!-- Mobile Menu Button -->
        <button
          type="button"
          class="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          @click="toggleMobileMenu"
          :aria-label="
            mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          "
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-navigation"
        >
          <i
            :class="mobileMenuOpen ? 'ph ph-x' : 'ph ph-list'"
            class="text-3xl"
            aria-hidden="true"
          ></i>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <Transition name="slide-down">
        <nav
          v-if="mobileMenuOpen"
          id="mobile-navigation"
          class="md:hidden mt-4 pb-4 border-t border-white/20 pt-4"
          aria-label="Mobile navigation"
        >
          <ul class="flex flex-col space-y-2" role="list">
            <li v-for="link in navLinks" :key="link.name">
              <router-link
                :to="link.path"
                class="nav-link block text-base text-white/90 transition-all duration-200 hover:text-white py-2 px-3 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                :class="{
                  'text-white font-semibold': isActiveRoute(link.path),
                }"
                :aria-current="isActiveRoute(link.path) ? 'page' : undefined"
                @click="closeMobileMenu"
              >
                {{ link.name }}
              </router-link>
            </li>
          </ul>
        </nav>
      </Transition>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const mobileMenuOpen = ref(false);

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/#services" },
  { name: "About", path: "/#about" },
];

const isActiveRoute = (path) => {
  if (path === "/") {
    return route.path === "/";
  }
  return route.path.startsWith(path);
};

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

const closeMobileMenu = () => {
  mobileMenuOpen.value = false;
};
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
