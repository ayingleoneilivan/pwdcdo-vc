<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="hero bg-blue-50 py-20 md:py-28">
      <div class="container mx-auto px-4 md:px-8 lg:px-16 xl:px-40">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <!-- Left Column - Content -->
          <div class="space-y-8">
            <!-- Title -->
            <div>
              <h1
                class="flex flex-col space-y-3 text-4xl md:text-5xl lg:text-6xl font-black leading-tight"
              >
                <span class="text-primary animate-fade-in">
                  PERSON WITH DISABILITY
                </span>
                <span
                  class="text-secondary animate-fade-in animation-delay-200"
                >
                  ONLINE REGISTRATION
                </span>
              </h1>
              <p
                class="mt-6 text-gray-600 text-lg md:text-xl animate-fade-in animation-delay-400"
              >
                Fast, easy, and secure registration for PWD ID cards in Cagayan
                de Oro City
              </p>
            </div>

            <!-- Call to Action Buttons -->
            <div class="space-y-6">
              <div class="flex flex-col sm:flex-row gap-4">
                <BaseButton
                  variant="primary"
                  size="lg"
                  @click="navigateToRegister"
                  class="shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all"
                >
                  <i class="ph ph-plus-circle mr-2 text-xl"></i>
                  Start New Registration
                </BaseButton>

                <BaseButton
                  variant="outline"
                  size="lg"
                  @click="navigateToContinue"
                  class="hover:bg-gray-50"
                >
                  <i class="ph ph-arrow-clockwise mr-2 text-xl"></i>
                  Continue Registration
                </BaseButton>
              </div>

              <!-- Quick Links -->
              <div class="flex flex-wrap gap-6 text-sm">
                <button
                  type="button"
                  class="text-primary hover:text-primary-dark flex items-center transition-colors duration-200 group"
                  @click="showRequirementsModal = true"
                >
                  <i class="ph ph-list-checks mr-2 text-lg"></i>
                  <span
                    class="group-hover:underline underline-offset-4 font-medium"
                  >
                    View Requirements
                  </span>
                </button>

                <button
                  type="button"
                  class="text-primary hover:text-primary-dark flex items-center transition-colors duration-200 group"
                  @click="showIdPreview = true"
                >
                  <i class="ph ph-image mr-2 text-lg"></i>
                  <span
                    class="group-hover:underline underline-offset-4 font-medium"
                  >
                    View ID Sample
                  </span>
                </button>

                <router-link
                  to="/status"
                  class="text-primary hover:text-primary-dark flex items-center transition-colors duration-200 group"
                >
                  <i class="ph ph-magnifying-glass mr-2 text-lg"></i>
                  <span
                    class="group-hover:underline underline-offset-4 font-medium"
                  >
                    Check Status
                  </span>
                </router-link>
              </div>
            </div>
          </div>

          <!-- Right Column - Features -->
          <div class="space-y-4 animate-fade-in animation-delay-600">
            <div
              class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div class="flex items-start gap-4">
                <div class="bg-primary/10 p-3 rounded-lg">
                  <i class="ph-fill ph-clock text-primary text-3xl"></i>
                </div>
                <div>
                  <h3 class="font-bold text-lg text-secondary mb-2">
                    Quick & Easy
                  </h3>
                  <p class="text-gray-600">
                    Complete your registration in just a few minutes from
                    anywhere
                  </p>
                </div>
              </div>
            </div>

            <div
              class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div class="flex items-start gap-4">
                <div class="bg-green-100 p-3 rounded-lg">
                  <i
                    class="ph-fill ph-shield-check text-green-600 text-3xl"
                  ></i>
                </div>
                <div>
                  <h3 class="font-bold text-lg text-secondary mb-2">
                    Secure Process
                  </h3>
                  <p class="text-gray-600">
                    Your personal information is protected and handled with care
                  </p>
                </div>
              </div>
            </div>

            <div
              class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div class="flex items-start gap-4">
                <div class="bg-blue-100 p-3 rounded-lg">
                  <i
                    class="ph-fill ph-device-mobile text-blue-600 text-3xl"
                  ></i>
                </div>
                <div>
                  <h3 class="font-bold text-lg text-secondary mb-2">
                    Mobile Friendly
                  </h3>
                  <p class="text-gray-600">
                    Register using your smartphone, tablet, or computer
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Requirements Modal -->
    <RequirementsModal v-model="showRequirementsModal" />

    <!-- ID Sample Modal -->
    <BaseModal v-model="showIdPreview" title="ID Sample Reference" size="lg">
      <div class="flex justify-center">
        <img
          src="/images/IdSample.png"
          alt="ID Sample"
          class="max-w-full h-auto"
        />
      </div>
    </BaseModal>

    <!-- Success Modal -->
    <SuccessModal
      v-model="showSuccessModal"
      :reference-code="registrationStore.referenceCode"
    />
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import AppLayout from "../components/layout/AppLayout.vue";
import BaseButton from "../components/base/BaseButton.vue";
import BaseModal from "../components/base/BaseModal.vue";
import RequirementsModal from "../components/modals/RequirementsModal.vue";
import SuccessModal from "../components/modals/SuccessModal.vue";
import { useRegistrationStore } from "../stores/registration";

const router = useRouter();
const route = useRoute();
const registrationStore = useRegistrationStore();
const showRequirementsModal = ref(false);
const showIdPreview = ref(false);
const showSuccessModal = ref(false);

onMounted(() => {
  // Show success message if coming from registration
  if (route.query.registered === "true") {
    showSuccessModal.value = true;
    // Clean up URL
    router.replace({ query: {} });
  }
});

const navigateToRegister = () => {
  router.push("/register");
};

const navigateToContinue = () => {
  router.push("/continue");
};
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}

.animation-delay-200 {
  animation-delay: 0.2s;
  opacity: 0;
}

.animation-delay-400 {
  animation-delay: 0.4s;
  opacity: 0;
}

.animation-delay-600 {
  animation-delay: 0.6s;
  opacity: 0;
}
</style>
