<template>
  <BaseCard title="Family Member">
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Add Member Form -->
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <BaseInput
            v-model="newMember.name"
            placeholder="Name of Household Member"
          />
          <BaseInput
            v-model="newMember.relationship"
            placeholder="Relationship"
          />
          <BaseInput v-model="newMember.age" type="number" placeholder="Age" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
          <BaseInput
            v-model="newMember.civilStatus"
            placeholder="Civil Status"
          />
          <BaseInput
            v-model="newMember.education"
            placeholder="Educational Attainment"
            class="md:col-span-2"
          />
          <BaseInput
            v-model="newMember.skills"
            placeholder="Skills/Vocational Training Attended"
            class="md:col-span-2"
          />
        </div>

        <div class="flex justify-center pt-4 border-t border-gray-200">
          <BaseButton type="button" @click="addMember"> Add Member </BaseButton>
        </div>
      </div>

      <!-- Family Members List -->
      <div v-if="form.members.length > 0" class="mt-8 space-y-4">
        <h3 class="font-semibold text-lg text-secondary">
          Added Family Members
        </h3>
        <div
          v-for="(member, index) in form.members"
          :key="index"
          class="bg-gray-50 p-4 rounded-lg flex justify-between items-start"
        >
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2 flex-1">
            <div>
              <span class="font-medium text-gray-700">{{ member.name }}</span>
              <span class="text-gray-500 text-sm ml-2"
                >({{ member.relationship }})</span
              >
            </div>
            <div class="text-sm text-gray-600">
              Age: {{ member.age }} | {{ member.civilStatus }}
            </div>
            <div class="text-sm text-gray-600">
              {{ member.education }}
            </div>
          </div>
          <button
            type="button"
            @click="removeMember(index)"
            class="text-danger hover:text-danger-dark ml-4"
          >
            <i class="ph ph-trash text-xl"></i>
          </button>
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
import { reactive, watch, ref } from "vue";
import BaseCard from "../base/BaseCard.vue";
import BaseInput from "../base/BaseInput.vue";
import BaseButton from "../base/BaseButton.vue";

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ members: [] }),
  },
});

const emit = defineEmits(["update:modelValue", "submit", "back"]);

const form = reactive({
  members: props.modelValue.members || [],
});

const newMember = ref({
  name: "",
  relationship: "",
  age: "",
  civilStatus: "",
  education: "",
  skills: "",
});

const addMember = () => {
  if (newMember.value.name && newMember.value.relationship) {
    form.members.push({ ...newMember.value });
    newMember.value = {
      name: "",
      relationship: "",
      age: "",
      civilStatus: "",
      education: "",
      skills: "",
    };
  }
};

const removeMember = (index) => {
  form.members.splice(index, 1);
};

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
