<template>
  <AppLayout>
    <section class="bg-light py-16 md:py-20">
      <div class="container mx-auto px-4 md:px-8 lg:px-16 xl:px-40">
        <div class="max-w-5xl mx-auto">
          <PersonalInformationForm
            v-model="registrationData.personalInfo"
            @submit="handleNext"
          />
        </div>
      </div>
    </section>
  </AppLayout>
</template>

<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import AppLayout from "../components/layout/AppLayout.vue";
import PersonalInformationForm from "../components/forms/PersonalInformationForm.vue";
import { useRegistrationStore } from "../stores/registration";

const router = useRouter();
const registrationStore = useRegistrationStore();

const registrationData = reactive({
  personalInfo: registrationStore.personalInfo || {},
});

const handleNext = (data) => {
  registrationStore.updatePersonalInfo(data);
  registrationStore.markStepCompleted(1);

  // Navigate to next step
  router.push("/register/disability");
};
</script>
