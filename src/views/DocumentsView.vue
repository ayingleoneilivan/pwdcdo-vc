<template>
  <AppLayout>
    <section class="bg-light py-16 md:py-20">
      <div class="container mx-auto px-4 md:px-8 lg:px-16 xl:px-40">
        <div class="max-w-5xl mx-auto">
          <DocumentsForm
            v-model="formData"
            @submit="handleSubmit"
            @back="handleBack"
          />
        </div>
      </div>
    </section>

    <!-- Success Modal -->
    <SuccessModal
      v-model="showSuccessModal"
      :reference-code="registrationStore.referenceCode"
    />
  </AppLayout>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import AppLayout from "../components/layout/AppLayout.vue";
import DocumentsForm from "../components/forms/DocumentsForm.vue";
import SuccessModal from "../components/modals/SuccessModal.vue";
import { useRegistrationStore } from "../stores/registration";

const router = useRouter();
const registrationStore = useRegistrationStore();
const showSuccessModal = ref(false);

const formData = reactive({ documents: registrationStore.documents || [] });

const handleSubmit = async (data) => {
  registrationStore.updateDocuments(data.documents);

  // Submit the registration and generate reference code
  await registrationStore.submitRegistration();

  // Show success modal
  showSuccessModal.value = true;
};

const handleBack = () => {
  router.push("/register/family");
};
</script>
