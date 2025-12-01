<template>
  <AppLayout>
    <section class="bg-light py-16 md:py-20">
      <div class="container mx-auto px-4 md:px-8 lg:px-16 xl:px-40">
        <div class="max-w-md mx-auto">
          <BaseCard title="Registration Status" title-class="text-secondary">
            <form @submit.prevent="handleSubmit" class="space-y-6">
              <!-- Reference Code -->
              <BaseInput
                v-model="formData.referenceCode"
                label="Reference Code"
                name="referenceCode"
                placeholder="Enter your reference code"
                :error="errors.referenceCode"
              />

              <!-- Divider -->
              <div class="grid grid-cols-5 items-center text-gray-400">
                <hr class="col-span-2 border-gray-300" />
                <span class="flex justify-center text-sm">or</span>
                <hr class="col-span-2 border-gray-300" />
              </div>

              <!-- Last Name -->
              <BaseInput
                v-model="formData.lastName"
                label="Full Name"
                name="lastName"
                placeholder="Last Name"
                :error="errors.lastName"
              />

              <!-- Date of Birth -->
              <BaseInput
                v-model="formData.dateOfBirth"
                label="Date of Birth"
                name="dateOfBirth"
                type="date"
                :error="errors.dateOfBirth"
              />

              <!-- Submit Button -->
              <div class="text-center pt-4">
                <BaseButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  :loading="isLoading"
                >
                  Check Status
                </BaseButton>
              </div>
            </form>

            <!-- Status Display (shown after submission) -->
            <Transition name="fade">
              <div
                v-if="registrationStatus"
                class="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-medium text-gray-600"
                      >Status:</span
                    >
                    <span
                      class="px-3 py-1 rounded-full text-sm font-semibold"
                      :class="statusClasses"
                    >
                      {{ registrationStatus.status }}
                    </span>
                  </div>

                  <div v-if="registrationStatus.referenceCode">
                    <span class="text-sm font-medium text-gray-600"
                      >Reference Code:</span
                    >
                    <p class="text-lg font-bold text-primary mt-1">
                      {{ registrationStatus.referenceCode }}
                    </p>
                  </div>

                  <div v-if="registrationStatus.submittedDate">
                    <span class="text-sm font-medium text-gray-600"
                      >Submitted Date:</span
                    >
                    <p class="text-base text-gray-900 mt-1">
                      {{ registrationStatus.submittedDate }}
                    </p>
                  </div>

                  <div v-if="registrationStatus.message">
                    <p
                      class="text-sm text-gray-700 mt-4 p-4 bg-white rounded border border-gray-200"
                    >
                      {{ registrationStatus.message }}
                    </p>
                  </div>
                </div>
              </div>
            </Transition>
          </BaseCard>
        </div>
      </div>
    </section>
  </AppLayout>
</template>

<script setup>
import { reactive, ref, computed } from "vue";
import AppLayout from "../components/layout/AppLayout.vue";
import BaseCard from "../components/base/BaseCard.vue";
import BaseInput from "../components/base/BaseInput.vue";
import BaseButton from "../components/base/BaseButton.vue";

const isLoading = ref(false);
const registrationStatus = ref(null);

const formData = reactive({
  referenceCode: "",
  lastName: "",
  dateOfBirth: "",
});

const errors = reactive({
  referenceCode: "",
  lastName: "",
  dateOfBirth: "",
});

const statusClasses = computed(() => {
  const status = registrationStatus.value?.status?.toLowerCase();

  const classes = {
    pending: "bg-yellow-100 text-yellow-800",
    "under review": "bg-blue-100 text-blue-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-gray-light/20 text-gray-dark",
    "for collection": "bg-purple-100 text-purple-800",
  };

  return classes[status] || "bg-gray-100 text-gray-800";
});

const validateForm = () => {
  let isValid = true;

  // Reset errors
  Object.keys(errors).forEach((key) => (errors[key] = ""));

  const hasReferenceCode = formData.referenceCode.trim() !== "";
  const hasPersonalInfo =
    formData.lastName.trim() !== "" && formData.dateOfBirth !== "";

  if (!hasReferenceCode && !hasPersonalInfo) {
    if (!formData.referenceCode) {
      errors.referenceCode =
        "Please provide a reference code or your personal information";
    }
    if (!formData.lastName) {
      errors.lastName = "Last name is required if no reference code";
    }
    if (!formData.dateOfBirth) {
      errors.dateOfBirth = "Date of birth is required if no reference code";
    }
    isValid = false;
  }

  return isValid;
};

const handleSubmit = async () => {
  if (!validateForm()) {
    return;
  }

  isLoading.value = true;
  registrationStatus.value = null;

  try {
    // TODO: API call to fetch registration status
    // const response = await checkRegistrationStatus(formData)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock response
    registrationStatus.value = {
      status: "Under Review",
      referenceCode: "PWD-2025-001234",
      submittedDate: "December 1, 2025",
      message:
        "Your application is currently being reviewed by our team. You will receive an update via SMS within 3-5 business days.",
    };
  } catch (error) {
    console.error("Error checking status:", error);
    errors.referenceCode =
      "Unable to find registration. Please check your details.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
