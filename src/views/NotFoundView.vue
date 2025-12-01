<template>
  <AppLayout :show-partner-logos="false">
    <div class="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div class="text-center max-w-md mx-auto">
        <!-- 404 Icon -->
        <div class="mb-8">
          <i class="ph-fill ph-warning-circle text-[120px] text-primary"></i>
        </div>

        <!-- Error Message -->
        <h1 class="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 class="text-2xl font-semibold text-gray-800 mb-4">
          Page Not Found
        </h2>
        <p class="text-gray-600 mb-8">
          Sorry, we couldn't find the page you're looking for. The page may have
          been moved or doesn't exist.
        </p>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <BaseButton
            variant="primary"
            size="lg"
            icon="ph ph-house"
            @click="router.push('/')"
          >
            Go to Home
          </BaseButton>

          <BaseButton
            variant="outline"
            size="lg"
            icon="ph ph-arrow-left"
            @click="router.back()"
          >
            Go Back
          </BaseButton>
        </div>

        <!-- Helpful Links -->
        <div class="mt-12 pt-8 border-t border-gray-200">
          <p class="text-sm text-gray-600 mb-4">You might be looking for:</p>
          <div class="flex flex-wrap gap-3 justify-center">
            <router-link
              to="/"
              class="text-sm text-primary hover:text-secondary hover:underline"
            >
              Home
            </router-link>
            <span class="text-gray-300">•</span>
            <router-link
              to="/register"
              class="text-sm text-primary hover:text-secondary hover:underline"
            >
              New Registration
            </router-link>
            <span class="text-gray-300">•</span>
            <router-link
              to="/continue"
              class="text-sm text-primary hover:text-secondary hover:underline"
            >
              Continue Registration
            </router-link>
            <span class="text-gray-300">•</span>
            <router-link
              to="/status"
              class="text-sm text-primary hover:text-secondary hover:underline"
            >
              Check Status
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { useRouter } from "vue-router";
import AppLayout from "@/components/layout/AppLayout.vue";
import BaseButton from "@/components/base/BaseButton.vue";

const router = useRouter();
</script>
