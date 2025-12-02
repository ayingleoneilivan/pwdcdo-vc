<template>
  <div class="flex items-start">
    <label
      :for="checkboxId"
      class="flex items-start cursor-pointer group"
      :class="{ 'opacity-50 cursor-not-allowed': disabled }"
    >
      <input
        :id="checkboxId"
        ref="checkboxRef"
        type="checkbox"
        :name="name"
        :checked="isChecked"
        :value="value"
        :disabled="disabled"
        :required="required"
        :aria-invalid="!!error"
        :aria-describedby="error ? `${checkboxId}-error` : undefined"
        :class="checkboxClasses"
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
    type: [Boolean, Array],
    default: false,
  },
  value: {
    type: [String, Number, Boolean],
    default: true,
  },
  label: {
    type: String,
    default: "",
  },
  name: {
    type: String,
    default: "",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: "",
  },
  size: {
    type: String,
    default: "md",
    validator: (value) => ["sm", "md", "lg"].includes(value),
  },
});

const emit = defineEmits(["update:modelValue", "change"]);

const checkboxRef = ref(null);
const checkboxId = computed(
  () => props.name || `checkbox-${Math.random().toString(36).substr(2, 9)}`
);

const isChecked = computed(() => {
  if (Array.isArray(props.modelValue)) {
    return props.modelValue.includes(props.value);
  }
  return props.modelValue === true;
});

const sizeClasses = computed(() => {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };
  return sizes[props.size];
});

const checkboxClasses = computed(() => {
  const baseClasses =
    "rounded border-gray-300 text-primary focus-visible:ring-primary focus-visible:ring-2 focus-visible:ring-offset-1 transition-all duration-200 cursor-pointer";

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
  const isChecked = event.target.checked;

  if (Array.isArray(props.modelValue)) {
    const newValue = [...props.modelValue];

    if (isChecked) {
      newValue.push(props.value);
    } else {
      const index = newValue.indexOf(props.value);
      if (index > -1) {
        newValue.splice(index, 1);
      }
    }

    emit("update:modelValue", newValue);
    emit("change", newValue);
  } else {
    emit("update:modelValue", isChecked);
    emit("change", isChecked);
  }
};

defineExpose({
  focus: () => checkboxRef.value?.focus(),
  blur: () => checkboxRef.value?.blur(),
});
</script>
