<template>
  <div class="flex items-start">
    <label
      :for="radioId"
      class="flex items-start cursor-pointer group"
      :class="{ 'opacity-50 cursor-not-allowed': disabled }"
    >
      <input
        :id="radioId"
        ref="radioRef"
        type="radio"
        :name="name"
        :checked="isChecked"
        :value="value"
        :disabled="disabled"
        :required="required"
        :class="radioClasses"
        @change="handleChange"
      />

      <span
        v-if="label || $slots.default"
        class="ml-2 select-none"
        :class="labelClasses"
      >
        <slot>{{ label }}</slot>
      </span>
    </label>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  modelValue: {
    type: [String, Number, Boolean],
    required: true,
  },
  value: {
    type: [String, Number, Boolean],
    required: true,
  },
  label: {
    type: String,
    default: "",
  },
  name: {
    type: String,
    required: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  size: {
    type: String,
    default: "md",
    validator: (value) => ["sm", "md", "lg"].includes(value),
  },
});

const emit = defineEmits(["update:modelValue", "change"]);

const radioRef = ref(null);
const radioId = computed(() => `${props.name}-${props.value}`);

const isChecked = computed(() => {
  return props.modelValue === props.value;
});

const sizeClasses = computed(() => {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };
  return sizes[props.size];
});

const radioClasses = computed(() => {
  const baseClasses =
    "border-gray-300 text-primary focus-visible:ring-primary focus-visible:ring-2 focus-visible:ring-offset-1 transition-all duration-200 cursor-pointer";

  if (props.disabled) {
    return `${baseClasses} ${sizeClasses.value} opacity-50 cursor-not-allowed`;
  }

  return `${baseClasses} ${sizeClasses.value} hover:border-primary`;
});

const labelClasses = computed(() => {
  const baseClasses = "text-gray-700 transition-colors duration-200";

  if (props.disabled) {
    return baseClasses;
  }

  return `${baseClasses} group-hover:text-gray-900`;
});

const handleChange = (event) => {
  if (event.target.checked) {
    emit("update:modelValue", props.value);
    emit("change", props.value);
  }
};

defineExpose({
  focus: () => radioRef.value?.focus(),
  blur: () => radioRef.value?.blur(),
});
</script>
