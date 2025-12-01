<template>
  <AppLayout>
    <section class="bg-light py-16 md:py-20">
      <div class="container mx-auto px-4 md:px-8 lg:px-16 xl:px-40">
        <div class="max-w-5xl mx-auto">
          <EmploymentEducationForm
            v-model="formData"
            @submit="handleNext"
            @back="handleBack"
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
import EmploymentEducationForm from "../components/forms/EmploymentEducationForm.vue";
import { useRegistrationStore } from "../stores/registration";

const router = useRouter();
const registrationStore = useRegistrationStore();

const formData = reactive(registrationStore.employmentEducation || {});

const handleNext = (data) => {
  registrationStore.updateEmploymentEducation(data);
  router.push("/register/utilities");
};

const handleBack = () => {
  router.push("/register/disability");
};
</script>
