<template>
  <AppLayout>
    <section class="bg-light py-16 md:py-20">
      <div class="container mx-auto px-4 md:px-8 lg:px-16 xl:px-40">
        <div class="max-w-md mx-auto">
          <BaseCard title="Continue Registration" title-class="text-secondary">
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
                  Get Registration
                </BaseButton>
              </div>
            </form>
          </BaseCard>
        </div>
      </div>
    </section>
  </AppLayout>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import AppLayout from "../components/layout/AppLayout.vue";
import BaseCard from "../components/base/BaseCard.vue";
import BaseInput from "../components/base/BaseInput.vue";
import BaseButton from "../components/base/BaseButton.vue";

const router = useRouter();
const isLoading = ref(false);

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

const validateForm = () => {
  let isValid = true;

  // Reset errors
  Object.keys(errors).forEach((key) => (errors[key] = ""));

  // Check if either reference code OR (last name AND date of birth) is provided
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

  try {
    // TODO: API call to fetch registration data
    // const response = await fetchRegistration(formData)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Navigate to the appropriate step based on the registration status
    router.push("/register/disability");
  } catch (error) {
    console.error("Error fetching registration:", error);
    errors.referenceCode =
      "Unable to find registration. Please check your details.";
  } finally {
    isLoading.value = false;
  }
};
</script>
