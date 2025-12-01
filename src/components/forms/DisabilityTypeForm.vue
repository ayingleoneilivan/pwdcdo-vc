<template>
  <BaseCard title="Type of Disability">
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-12">
        <!-- Column 1 -->
        <div class="space-y-6">
          <div>
            <h3 class="font-bold text-secondary mb-3">Learning Disabilities</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.learningDisabilities"
                value="ADHD"
                label="ADHD"
              />
              <BaseCheckbox
                v-model="form.learningDisabilities"
                value="Dyslexia"
                label="Dyslexia"
              />
              <BaseCheckbox
                v-model="form.learningDisabilities"
                value="Dyscalcula"
                label="Dyscalcula"
              />
              <BaseCheckbox
                v-model="form.learningDisabilities"
                value="Dysgraphia"
                label="Dysgraphia"
              />
            </div>
          </div>

          <div>
            <h3 class="font-bold text-secondary mb-3">
              Psychosocial Disabilities
            </h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.psychosocialDisabilities"
                value="Mentally Ill"
                label="Mentally Ill"
              />
              <BaseCheckbox
                v-model="form.psychosocialDisabilities"
                value="Brain Injury"
                label="Brain Injury"
              />
              <BaseCheckbox
                v-model="form.psychosocialDisabilities"
                value="Schizophrenia"
                label="Schizophrenia"
              />
            </div>
          </div>

          <div>
            <h3 class="font-bold text-secondary mb-3">Visual Disabilities</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.visualDisabilities"
                value="Total"
                label="Total"
              />
              <BaseCheckbox
                v-model="form.visualDisabilities"
                value="Partial"
                label="Partial"
              />
              <BaseCheckbox
                v-model="form.visualDisabilities"
                value="Low Vision"
                label="Low Vision"
              />
            </div>
          </div>
        </div>

        <!-- Column 2 -->
        <div class="space-y-6">
          <div>
            <h3 class="font-bold text-secondary mb-3">Development Abilities</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.developmentDisabilities"
                value="Mental Retardation"
                label="Mental Retardation"
              />
              <BaseCheckbox
                v-model="form.developmentDisabilities"
                value="Down Syndrome"
                label="Down Syndrome"
              />
              <BaseCheckbox
                v-model="form.developmentDisabilities"
                value="Cerebral Palsy"
                label="Cerebral Palsy"
              />
              <BaseCheckbox
                v-model="form.developmentDisabilities"
                value="Epilepsy"
                label="Epilepsy"
              />
              <BaseCheckbox
                v-model="form.developmentDisabilities"
                value="Autism"
                label="Autism"
              />
            </div>
          </div>

          <div>
            <h3 class="font-bold text-secondary mb-3">Deaf</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.deaf"
                value="Hard of Hearing"
                label="Hard of Hearing"
              />
              <BaseCheckbox v-model="form.deaf" value="Deaf" label="Deaf" />
            </div>
          </div>

          <div>
            <h3 class="font-bold text-secondary mb-3">Others</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.others"
                value="Speech Impairment"
                label="Speech Impairment"
              />
              <BaseInput
                v-model="form.othersDescription"
                placeholder="Description"
              />
            </div>
          </div>
        </div>

        <!-- Column 3 -->
        <div class="space-y-6">
          <div>
            <h3 class="font-bold text-secondary mb-3">
              Orthopedic/Musculoskeletal Disabilities
            </h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.orthopedicDisabilities"
                value="Polio"
                label="Polio"
              />
              <BaseCheckbox
                v-model="form.orthopedicDisabilities"
                value="Stroke/Paralyzed"
                label="Stroke/Paralyzed"
              />
              <BaseCheckbox
                v-model="form.orthopedicDisabilities"
                value="Amputee"
                label="Amputee"
              />
              <BaseCheckbox
                v-model="form.orthopedicDisabilities"
                value="Underdeveloped"
                label="Underdeveloped"
              />
              <BaseInput
                v-model="form.underdevelopedDescription"
                placeholder="Description"
                class="mt-2"
              />
              <BaseCheckbox
                v-model="form.orthopedicDisabilities"
                value="Missing"
                label="Missing"
                class="mt-2"
              />
              <BaseInput
                v-model="form.missingDescription"
                placeholder="Description"
                class="mt-2"
              />
            </div>
          </div>

          <div>
            <h3 class="font-bold text-secondary mb-3">Assistive Device Used</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.assistiveDevices"
                value="Wheel Chair"
                label="Wheel Chair"
              />
              <BaseCheckbox
                v-model="form.assistiveDevices"
                value="Crutches"
                label="Crutches"
              />
              <BaseCheckbox
                v-model="form.assistiveDevices"
                value="Walker"
                label="Walker"
              />
              <BaseCheckbox
                v-model="form.assistiveDevices"
                value="Hearing Aid"
                label="Hearing Aid"
              />
            </div>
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
        <BaseButton variant="primary" type="submit"> Next </BaseButton>
      </div>
    </form>
  </BaseCard>
</template>

<script setup>
import { reactive, watch } from "vue";
import BaseCard from "../base/BaseCard.vue";
import BaseCheckbox from "../base/BaseCheckbox.vue";
import BaseInput from "../base/BaseInput.vue";
import BaseButton from "../base/BaseButton.vue";

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(["update:modelValue", "submit", "back"]);

const form = reactive({
  learningDisabilities: props.modelValue.learningDisabilities || [],
  psychosocialDisabilities: props.modelValue.psychosocialDisabilities || [],
  visualDisabilities: props.modelValue.visualDisabilities || [],
  developmentDisabilities: props.modelValue.developmentDisabilities || [],
  deaf: props.modelValue.deaf || [],
  others: props.modelValue.others || [],
  othersDescription: props.modelValue.othersDescription || "",
  orthopedicDisabilities: props.modelValue.orthopedicDisabilities || [],
  underdevelopedDescription: props.modelValue.underdevelopedDescription || "",
  missingDescription: props.modelValue.missingDescription || "",
  assistiveDevices: props.modelValue.assistiveDevices || [],
});

watch(
  form,
  (newValue) => {
    emit("update:modelValue", newValue);
  },
  { deep: true }
);

const handleSubmit = () => {
  emit("submit", form);
};
</script>
