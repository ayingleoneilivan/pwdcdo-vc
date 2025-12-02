<template>
  <div class="form-group" :class="{ 'has-error': error }">
    <label
      v-if="label"
      :for="selectId"
      class="block text-gray-700 font-medium mb-2"
      :class="{ 'text-danger': error }"
    >
      {{ label }}
      <span v-if="required" class="text-danger">*</span>
    </label>

    <div class="relative">
      <select
        :id="selectId"
        ref="selectRef"
        :name="name"
        :value="modelValue"
        :disabled="disabled"
        :required="required"
        :aria-invalid="!!error"
        :aria-describedby="
          error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined
        "
        :class="selectClasses"
        @change="handleChange"
        @blur="handleBlur"
        @focus="handleFocus"
      >
        <option
          v-if="placeholder"
          value=""
          disabled
          selected
          class="text-gray-400"
        >
          {{ placeholder }}
        </option>

        <option
          v-for="option in normalizedOptions"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
          class="text-black"
        >
          {{ option.label }}
        </option>
      </select>

      <div
        class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none"
      >
        <i class="ph ph-caret-down text-gray-400"></i>
      </div>
    </div>

    <p
      v-if="error"
      :id="`${selectId}-error`"
      class="mt-1 text-sm text-danger"
      role="alert"
      aria-live="assertive"
    >
      {{ error }}
    </p>

    <p
      v-else-if="hint"
      :id="`${selectId}-hint`"
      class="mt-1 text-sm text-gray-500"
    >
      {{ hint }}
    </p>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  modelValue: {
    type: [String, Number, Boolean],
    default: "",
  },
  options: {
    type: Array,
    required: true,
    validator: (value) => {
      return value.every((option) => {
        // Accept string or object with value/label
        return (
          typeof option === "string" ||
          (typeof option === "object" && "value" in option)
        );
      });
    },
  },
  label: {
    type: String,
    default: "",
  },
  name: {
    type: String,
    default: "",
  },
  placeholder: {
    type: String,
    default: "Select an option",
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
  hint: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["update:modelValue", "blur", "focus", "change"]);

const selectRef = ref(null);
const selectId = computed(
  () => props.name || `select-${Math.random().toString(36).substr(2, 9)}`
);

// Normalize options to always have {label, value, disabled} format
const normalizedOptions = computed(() => {
  return props.options.map((option) => {
    if (typeof option === "string") {
      return { label: option, value: option, disabled: false };
    }
    return {
      label: option.label || option.value,
      value: option.value,
      disabled: option.disabled || false,
    };
  });
});

const selectClasses = computed(() => {
  const baseClasses =
    "w-full px-4 py-2 pr-10 border rounded-lg appearance-none transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 cursor-pointer";

  // Apply gray color if no value selected
  const colorClass = props.modelValue === "" ? "text-gray-400" : "text-black";

  if (props.error) {
    return `${baseClasses} ${colorClass} border-danger focus-visible:ring-danger focus-visible:border-danger`;
  }

  if (props.disabled) {
    return `${baseClasses} ${colorClass} bg-gray-100 cursor-not-allowed border-gray-300`;
  }

  return `${baseClasses} ${colorClass} border-gray-300 focus-visible:ring-primary focus-visible:border-primary hover:border-gray-400`;
});

const handleChange = (event) => {
  const value = event.target.value;
  emit("update:modelValue", value);
  emit("change", value);
};

const handleBlur = (event) => {
  emit("blur", event);
};

const handleFocus = (event) => {
  emit("focus", event);
};

defineExpose({
  focus: () => selectRef.value?.focus(),
  blur: () => selectRef.value?.blur(),
});
</script>
