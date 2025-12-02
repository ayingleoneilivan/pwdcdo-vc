<template>
  <AppLayout>
    <!-- Hero Section -->
    <section
      id="main-content"
      class="hero bg-blue-50 py-20 md:py-28"
      aria-labelledby="hero-heading"
    >
      <div class="container mx-auto px-4 md:px-8 lg:px-16 xl:px-40">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <!-- Left Column - Content -->
          <div class="space-y-8">
            <!-- Title -->
            <div>
              <h1
                id="hero-heading"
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
                  <i
                    class="ph ph-plus-circle mr-2 text-xl"
                    aria-hidden="true"
                  ></i>
                  Start New Registration
                </BaseButton>

                <BaseButton
                  variant="outline"
                  size="lg"
                  @click="navigateToContinue"
                  class="hover:bg-gray-50"
                >
                  <i
                    class="ph ph-arrow-clockwise mr-2 text-xl"
                    aria-hidden="true"
                  ></i>
                  Continue Registration
                </BaseButton>
              </div>

              <!-- Quick Links -->
              <nav
                class="flex flex-wrap gap-6 text-sm"
                aria-label="Quick actions"
              >
                <button
                  type="button"
                  class="text-primary hover:text-primary-dark flex items-center transition-colors duration-200 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 rounded"
                  @click="showRequirementsModal = true"
                  aria-label="View registration requirements"
                >
                  <i
                    class="ph ph-list-checks mr-2 text-lg"
                    aria-hidden="true"
                  ></i>
                  <span
                    class="group-hover:underline underline-offset-4 font-medium"
                  >
                    View Requirements
                  </span>
                </button>

                <button
                  type="button"
                  class="text-primary hover:text-primary-dark flex items-center transition-colors duration-200 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 rounded"
                  @click="showIdPreview = true"
                  aria-label="View PWD ID sample"
                >
                  <i class="ph ph-image mr-2 text-lg" aria-hidden="true"></i>
                  <span
                    class="group-hover:underline underline-offset-4 font-medium"
                  >
                    View ID Sample
                  </span>
                </button>

                <router-link
                  to="/status"
                  class="text-primary hover:text-primary-dark flex items-center transition-colors duration-200 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 rounded"
                  aria-label="Check your application status"
                >
                  <i
                    class="ph ph-magnifying-glass mr-2 text-lg"
                    aria-hidden="true"
                  ></i>
                  <span
                    class="group-hover:underline underline-offset-4 font-medium"
                  >
                    Check Status
                  </span>
                </router-link>
              </nav>
            </div>
          </div>

          <!-- Right Column - Features -->
          <div class="space-y-5 animate-fade-in animation-delay-600">
            <div
              class="group bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-7 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_50px_rgba(26,153,254,0.35)] transition-all duration-300 border-2 border-primary/10 hover:border-primary/30 hover:-translate-y-2 relative overflow-hidden"
            >
              <div
                class="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>
              <div class="flex items-start gap-4 relative z-10">
                <div
                  class="bg-gradient-to-br from-primary to-primary-dark p-4 rounded-xl shadow-[0_8px_20px_rgba(26,153,254,0.4)] group-hover:shadow-[0_12px_30px_rgba(26,153,254,0.5)] group-hover:scale-110 transition-all duration-300"
                >
                  <i class="ph-fill ph-clock text-white text-3xl"></i>
                </div>
                <div>
                  <h3
                    class="font-bold text-xl text-secondary mb-2 group-hover:text-primary transition-colors"
                  >
                    Quick & Easy
                  </h3>
                  <p class="text-gray-600 leading-relaxed">
                    Complete your registration in just a few minutes from
                    anywhere
                  </p>
                </div>
              </div>
            </div>

            <div
              class="group bg-gradient-to-br from-white to-green-50/30 rounded-2xl p-7 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_50px_rgba(34,197,94,0.35)] transition-all duration-300 border-2 border-green-200/50 hover:border-green-400/50 hover:-translate-y-2 relative overflow-hidden"
            >
              <div
                class="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>
              <div class="flex items-start gap-4 relative z-10">
                <div
                  class="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-xl shadow-[0_8px_20px_rgba(34,197,94,0.4)] group-hover:shadow-[0_12px_30px_rgba(34,197,94,0.5)] group-hover:scale-110 transition-all duration-300"
                >
                  <i class="ph-fill ph-shield-check text-white text-3xl"></i>
                </div>
                <div>
                  <h3
                    class="font-bold text-xl text-secondary mb-2 group-hover:text-green-600 transition-colors"
                  >
                    Secure Process
                  </h3>
                  <p class="text-gray-600 leading-relaxed">
                    Your personal information is protected and handled with care
                  </p>
                </div>
              </div>
            </div>

            <div
              class="group bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-7 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.35)] transition-all duration-300 border-2 border-blue-200/50 hover:border-blue-400/50 hover:-translate-y-2 relative overflow-hidden"
            >
              <div
                class="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>
              <div class="flex items-start gap-4 relative z-10">
                <div
                  class="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl shadow-[0_8px_20px_rgba(59,130,246,0.4)] group-hover:shadow-[0_12px_30px_rgba(59,130,246,0.5)] group-hover:scale-110 transition-all duration-300"
                >
                  <i class="ph-fill ph-device-mobile text-white text-3xl"></i>
                </div>
                <div>
                  <h3
                    class="font-bold text-xl text-secondary mb-2 group-hover:text-blue-600 transition-colors"
                  >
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
          alt="Sample PWD identification card showing the card layout, photo placement, and required information fields"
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
