<template>
  <BaseCard title="Required Documents">
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div class="px-4 md:px-12 flex flex-col justify-center">
        <p class="text-danger text-center mb-6">
          Please upload the required documents for your registration to be
          VALIDATED and APPROVED. If you are using a MOBILE PHONE you can
          DIRECTLY use your CAMERA in UPLOADING your image file.
        </p>

        <!-- Requirements List -->
        <div class="flex justify-center mb-8">
          <ul class="list-decimal list-inside space-y-2 text-gray-700">
            <li>Brgy. Certificate of Residency</li>
            <li>Medical Certificate Confirming client's Disability</li>
            <li>1×1 ID Picture</li>
            <li>Photocopy of Birth Certificate of PWD</li>
            <li>Specimen Signature (White background)</li>
          </ul>
        </div>

        <!-- File Upload Area -->
        <div class="flex items-center justify-center">
          <label
            for="file-upload"
            class="py-8 px-20 border-2 border-dashed border-gray-400 rounded-lg cursor-pointer transition hover:border-primary hover:bg-blue-50 text-center"
          >
            <i class="ph ph-upload text-4xl text-primary mb-2 block"></i>
            <span class="font-semibold text-gray-700 mr-1">Click here</span>
            <span class="text-gray-500">to upload files</span>
            <input
              id="file-upload"
              type="file"
              multiple
              class="hidden"
              @change="handleFileUpload"
              accept="image/*,.pdf"
            />
          </label>
        </div>

        <!-- Uploaded Files List -->
        <div v-if="uploadedFiles.length > 0" class="mt-8 space-y-3">
          <h4 class="font-semibold text-gray-700">Uploaded Files</h4>
          <div
            v-for="(file, index) in uploadedFiles"
            :key="index"
            class="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
          >
            <div class="flex items-center gap-3">
              <i class="ph-fill ph-file text-primary text-2xl"></i>
              <div>
                <p class="font-medium text-gray-700">{{ file.name }}</p>
                <p class="text-sm text-gray-500">
                  {{ formatFileSize(file.size) }}
                </p>
              </div>
            </div>
            <button
              type="button"
              @click="removeFile(index)"
              class="text-danger hover:text-danger-dark"
            >
              <i class="ph ph-trash text-xl"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Navigation Buttons -->
      <div
        class="flex justify-end items-center space-x-4 border-t pt-6 mt-8 border-gray-300"
      >
        <BaseButton variant="outline" type="button" @click="$emit('back')">
          Back
        </BaseButton>
        <BaseButton
          variant="primary"
          type="submit"
          :disabled="uploadedFiles.length === 0"
        >
          Submit
        </BaseButton>
      </div>
    </form>
  </BaseCard>
</template>

<script setup>
import { ref, watch } from "vue";
import BaseCard from "../base/BaseCard.vue";
import BaseButton from "../base/BaseButton.vue";

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ documents: [] }),
  },
});

const emit = defineEmits(["update:modelValue", "submit", "back"]);

const uploadedFiles = ref(props.modelValue.documents || []);

const handleFileUpload = (event) => {
  const files = Array.from(event.target.files);
  uploadedFiles.value.push(...files);
  event.target.value = ""; // Reset input
};

const removeFile = (index) => {
  uploadedFiles.value.splice(index, 1);
};

const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
};

watch(
  uploadedFiles,
  (newValue) => {
    emit("update:modelValue", { documents: newValue });
  },
  { deep: true }
);

const handleSubmit = () => {
  emit("submit", { documents: uploadedFiles.value });
};
</script>
