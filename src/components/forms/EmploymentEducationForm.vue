<template>
  <BaseCard title="Employment and Education">
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-12">
        <!-- Column 1 -->
        <div class="space-y-6">
          <div>
            <h3 class="font-bold text-secondary mb-3">Employment Status</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.employmentStatus"
                value="Employed"
                label="Employed"
              />
              <BaseCheckbox
                v-model="form.employmentStatus"
                value="Resigned"
                label="Resigned"
              />
              <BaseCheckbox
                v-model="form.employmentStatus"
                value="Displaced Worker"
                label="Displaced Worker"
              />
              <BaseCheckbox
                v-model="form.employmentStatus"
                value="Returning OFW"
                label="Returning OFW"
              />
              <BaseCheckbox
                v-model="form.employmentStatus"
                value="Unemployed"
                label="Unemployed"
              />
              <BaseCheckbox
                v-model="form.employmentStatus"
                value="Retired"
                label="Retired"
              />
            </div>
          </div>

          <div>
            <h3 class="font-bold text-secondary mb-3">Type of Skill</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.typeOfSkill"
                value="Technical Skill"
                label="Technical Skill"
              />
              <BaseCheckbox
                v-model="form.typeOfSkill"
                value="Office Clerk"
                label="Office Clerk"
              />
              <BaseCheckbox
                v-model="form.typeOfSkill"
                value="Service Workers"
                label="Service Workers"
              />
              <BaseCheckbox
                v-model="form.typeOfSkill"
                value="Laborer"
                label="Laborer"
              />
              <BaseInput
                v-if="form.typeOfSkill.includes('Laborer')"
                v-model="form.laborerDescription"
                placeholder="Description"
                class="mt-2"
              />
            </div>
          </div>
        </div>

        <!-- Column 2 -->
        <div class="space-y-6">
          <div>
            <h3 class="font-bold text-secondary mb-3">Type of Employment</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.typeOfEmployment"
                value="Permanent"
                label="Permanent"
              />
              <BaseCheckbox
                v-model="form.typeOfEmployment"
                value="Self-Employed"
                label="Self-Employed"
              />
              <BaseCheckbox
                v-model="form.typeOfEmployment"
                value="Contractual"
                label="Contractual"
              />
              <BaseCheckbox
                v-model="form.typeOfEmployment"
                value="Seasonal"
                label="Seasonal"
              />
            </div>
          </div>

          <div>
            <h3 class="font-bold text-secondary mb-3">Nature of Employer</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.natureOfEmployer"
                value="Private"
                label="Private"
              />
              <BaseCheckbox
                v-model="form.natureOfEmployer"
                value="Government"
                label="Government"
              />
            </div>
          </div>
        </div>

        <!-- Column 3 -->
        <div class="space-y-6">
          <div>
            <h3 class="font-bold text-secondary mb-3">
              Highest Educational Attainment
            </h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.education"
                value="Elementary"
                label="Elementary (Grade)"
              />
              <BaseInput
                v-if="form.education.includes('Elementary')"
                v-model="form.elementaryGrade"
                placeholder="Grade"
                class="mt-2"
              />

              <BaseCheckbox
                v-model="form.education"
                value="High School"
                label="High School"
                class="mt-2"
              />
              <BaseInput
                v-if="form.education.includes('High School')"
                v-model="form.highSchoolYear"
                placeholder="Year"
                class="mt-2"
              />

              <BaseCheckbox
                v-model="form.education"
                value="Vocational"
                label="Vocational"
                class="mt-2"
              />
              <BaseInput
                v-if="form.education.includes('Vocational')"
                v-model="form.vocationalCourse"
                placeholder="Course"
                class="mt-2"
              />

              <BaseCheckbox
                v-model="form.education"
                value="College"
                label="College"
                class="mt-2"
              />
              <BaseInput
                v-if="form.education.includes('College')"
                v-model="form.collegeCourse"
                placeholder="Course"
                class="mt-2"
              />

              <BaseCheckbox
                v-model="form.education"
                value="Post Graduate"
                label="Post Graduate"
                class="mt-2"
              />
              <BaseInput
                v-if="form.education.includes('Post Graduate')"
                v-model="form.postGraduateCourse"
                placeholder="Course"
                class="mt-2"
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
  employmentStatus: props.modelValue.employmentStatus || [],
  typeOfSkill: props.modelValue.typeOfSkill || [],
  laborerDescription: props.modelValue.laborerDescription || "",
  typeOfEmployment: props.modelValue.typeOfEmployment || [],
  natureOfEmployer: props.modelValue.natureOfEmployer || [],
  education: props.modelValue.education || [],
  elementaryGrade: props.modelValue.elementaryGrade || "",
  highSchoolYear: props.modelValue.highSchoolYear || "",
  vocationalCourse: props.modelValue.vocationalCourse || "",
  collegeCourse: props.modelValue.collegeCourse || "",
  postGraduateCourse: props.modelValue.postGraduateCourse || "",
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
