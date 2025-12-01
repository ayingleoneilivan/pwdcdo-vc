<template>
  <BaseModal
    v-model="isOpen"
    :closable="true"
    :close-on-overlay="true"
    :close-on-escape="true"
    :show-header="false"
    size="md"
    @close="handleReturn"
  >
    <div class="relative text-center space-y-4 py-4">
      <!-- Close Button -->
      <button
        type="button"
        class="absolute top-2 right-2 text-gray-400 hover:text-danger hover:bg-gray-100 rounded-lg p-2 transition-colors duration-200"
        @click="handleReturn"
        aria-label="Close modal"
      >
        <i class="ph ph-x text-2xl"></i>
      </button>

      <!-- Success Icon -->
      <div class="flex justify-center">
        <div
          class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center"
        >
          <i class="ph ph-check-circle text-4xl text-green-600"></i>
        </div>
      </div>

      <!-- Success Message -->
      <h2 class="text-2xl font-bold text-green-600">
        Registration has been submitted!
      </h2>

      <p class="text-gray-700 text-center max-w-md mx-auto">
        We'll review it shortly and reach out to you via your registered mobile
        number for updates or further instructions.
      </p>

      <!-- Reference Code (if provided) -->
      <div v-if="referenceCode" class="bg-gray-50 rounded-lg p-4 mt-4">
        <p class="text-sm text-gray-600 mb-1">Your Reference Code</p>
        <p class="text-2xl font-bold text-primary">{{ referenceCode }}</p>
        <p class="text-xs text-gray-500 mt-2">
          Save this code for tracking your application
        </p>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-center w-full">
        <BaseButton variant="primary" size="lg" @click="handleReturn">
          Close
        </BaseButton>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import BaseModal from "../base/BaseModal.vue";
import BaseButton from "../base/BaseButton.vue";

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  referenceCode: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["update:modelValue"]);
const router = useRouter();

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const handleReturn = () => {
  isOpen.value = false;
  router.push("/");
};
</script>
