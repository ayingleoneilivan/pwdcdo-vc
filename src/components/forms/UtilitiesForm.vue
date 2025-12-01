<template>
  <BaseCard title="Utilities">
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-12">
        <!-- Column 1 -->
        <div class="space-y-6">
          <div>
            <h3 class="font-bold text-secondary mb-3">House and Lot</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.houseAndLot"
                value="Owned House & Lot"
                label="Owned House & Lot"
              />
              <BaseCheckbox
                v-model="form.houseAndLot"
                value="Share w/ Parents/Relatives"
                label="Share w/ Parents/Relatives"
              />
              <BaseCheckbox
                v-model="form.houseAndLot"
                value="Caretaker of the House & Lot"
                label="Caretaker of the House & Lot"
              />
              <BaseCheckbox
                v-model="form.houseAndLot"
                value="Owner House via Mortgage"
                label="Owner House via Mortgage"
              />
              <BaseCheckbox
                v-model="form.houseAndLot"
                value="Rented Home/Lot"
                label="Rented Home/Lot"
              />
              <BaseCheckbox
                v-model="form.houseAndLot"
                value="Others"
                label="Others"
              />
              <BaseInput
                v-if="form.houseAndLot.includes('Others')"
                v-model="form.houseAndLotOthers"
                placeholder="Description"
                class="mt-2"
              />
            </div>
          </div>

          <div>
            <h3 class="font-bold text-secondary mb-3">Fuel</h3>
            <div class="space-y-2">
              <BaseCheckbox v-model="form.fuel" value="LPG" label="LPG" />
              <BaseCheckbox
                v-model="form.fuel"
                value="Firewood"
                label="Firewood"
              />
              <BaseCheckbox
                v-model="form.fuel"
                value="Sawdust"
                label="Sawdust"
              />
              <BaseCheckbox v-model="form.fuel" value="Others" label="Others" />
              <BaseInput
                v-if="form.fuel.includes('Others')"
                v-model="form.fuelOthers"
                placeholder="Description"
                class="mt-2"
              />
            </div>
          </div>
        </div>

        <!-- Column 2 -->
        <div class="space-y-6">
          <div>
            <h3 class="font-bold text-secondary mb-3">Water</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.water"
                value="Standard Water System"
                label="Standard Water System"
              />
              <BaseCheckbox
                v-model="form.water"
                value="Spring"
                label="Spring"
              />
              <BaseCheckbox
                v-model="form.water"
                value="Deep Well"
                label="Deep Well"
              />
              <BaseCheckbox
                v-model="form.water"
                value="Water Pump"
                label="Water Pump"
              />
            </div>
          </div>

          <div>
            <h3 class="font-bold text-secondary mb-3">Toilet Facility</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.toiletFacility"
                value="Owned"
                label="Owned"
              />
              <BaseInput
                v-if="form.toiletFacility.includes('Owned')"
                v-model="form.toiletSharedWith"
                placeholder="Shared with"
                class="mt-2"
              />
              <BaseCheckbox
                v-model="form.toiletFacility"
                value="None"
                label="None"
                class="mt-2"
              />
            </div>
          </div>
        </div>

        <!-- Column 3 -->
        <div class="space-y-6">
          <div>
            <h3 class="font-bold text-secondary mb-3">Light (Electricity)</h3>
            <div class="space-y-2">
              <BaseCheckbox
                v-model="form.light"
                value="Tapped"
                label="Tapped"
              />
              <BaseCheckbox
                v-model="form.light"
                value="Own Connection"
                label="Own Connection"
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
  houseAndLot: props.modelValue.houseAndLot || [],
  houseAndLotOthers: props.modelValue.houseAndLotOthers || "",
  fuel: props.modelValue.fuel || [],
  fuelOthers: props.modelValue.fuelOthers || "",
  water: props.modelValue.water || [],
  toiletFacility: props.modelValue.toiletFacility || [],
  toiletSharedWith: props.modelValue.toiletSharedWith || "",
  light: props.modelValue.light || [],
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
