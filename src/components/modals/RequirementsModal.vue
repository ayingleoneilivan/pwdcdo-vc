<template>
  <BaseModal
    v-model="isOpen"
    title="Registration Requirements"
    size="lg"
    :close-on-overlay="true"
  >
    <div class="space-y-6">
      <!-- Eligibility Criteria -->
      <div class="bg-blue-50 rounded-lg p-4">
        <h3
          class="text-lg font-semibold text-secondary mb-3 flex items-center gap-2"
        >
          <i class="ph-fill ph-check-circle text-primary"></i>
          Eligibility Criteria
        </h3>
        <ul class="space-y-2 ml-7">
          <li
            v-for="criteria in eligibilityCriteria"
            :key="criteria"
            class="text-gray-700 text-sm"
          >
            • {{ criteria }}
          </li>
        </ul>
      </div>

      <!-- Tabs -->
      <div>
        <div
          class="flex gap-2 border-b mb-4"
          role="tablist"
          aria-label="Application type"
        >
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            role="tab"
            :aria-selected="activeTab === tab.id"
            :aria-controls="`tabpanel-${tab.id}`"
            :id="`tab-${tab.id}`"
            :tabindex="activeTab === tab.id ? 0 : -1"
            class="px-4 py-2 font-medium transition-colors border-b-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4"
            :class="
              activeTab === tab.id
                ? 'text-primary border-primary'
                : 'text-gray-500 border-transparent hover:text-gray-700'
            "
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Requirements List -->
        <div
          role="tabpanel"
          :id="`tabpanel-${activeTab}`"
          :aria-labelledby="`tab-${activeTab}`"
          tabindex="0"
        >
          <h4 class="font-semibold text-secondary mb-3">
            {{ activeTabInfo.title }}
          </h4>
          <ul class="space-y-2" role="list">
            <li
              v-for="(requirement, index) in activeRequirements"
              :key="index"
              class="flex items-start gap-3 text-gray-700"
            >
              <i
                class="ph-fill ph-check text-primary mt-1"
                aria-hidden="true"
              ></i>
              <span>{{ requirement }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-end w-full">
        <BaseButton variant="primary" @click="close"> Close </BaseButton>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
import { ref, computed } from "vue";
import BaseModal from "../base/BaseModal.vue";
import BaseButton from "../base/BaseButton.vue";

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const activeTab = ref("new");

const eligibilityCriteria = [
  "Must be 59 years old below",
  "Resident of Cagayan de Oro only",
  "Must be a Filipino Citizen",
  "Specific Type of Disability (if Chronic illness)",
];

const tabs = [
  { id: "new", label: "New" },
  { id: "renewal", label: "Renewal" },
  { id: "lost", label: "Lost ID" },
];

const requirements = {
  new: [
    "Barangay Certificate of Residency",
    "Medical Certificate Confirming Disability",
    "1×1 ID Picture",
    "Photocopy of Birth Certificate",
    "Specimen Signature (White Background)",
  ],
  renewal: [
    "Barangay Certificate of Residency",
    "Old PWD ID",
    "Medical Certificate Confirming Disability",
    "1×1 ID Picture",
    "Photocopy of Birth Certificate",
    "Specimen Signature (White Background)",
  ],
  lost: [
    "Barangay Certificate of Residency",
    "Medical Certificate Confirming Disability",
    "1×1 ID Picture",
    "Photocopy of Birth Certificate",
    "Affidavit of Loss",
    "Specimen Signature (White Background)",
  ],
};

const tabInfo = {
  new: {
    title: "For New Application",
  },
  renewal: {
    title: "For Renewal",
  },
  lost: {
    title: "For Lost ID",
  },
};

const activeRequirements = computed(() => requirements[activeTab.value]);
const activeTabInfo = computed(() => tabInfo[activeTab.value]);

const close = () => {
  isOpen.value = false;
};
</script>
