<template>
  <div class="form-group" :class="{ 'has-error': error }">
    <label
      v-if="label"
      :for="inputId"
      class="block text-gray-700 font-medium mb-2"
      :class="{ 'text-danger': error }"
    >
      {{ label }}
      <span v-if="required" class="text-danger">*</span>
    </label>

    <div class="relative">
      <input
        :id="inputId"
        ref="inputRef"
        :type="type"
        :name="name"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :autocomplete="autocomplete"
        :min="min"
        :max="max"
        :step="step"
        :aria-invalid="!!error"
        :aria-describedby="
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        "
        :class="inputClasses"
        @input="handleInput"
        @blur="handleBlur"
        @focus="handleFocus"
      />

      <div
        v-if="icon"
        class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none"
      >
        <i :class="icon" class="text-gray-400"></i>
      </div>
    </div>

    <p
      v-if="error"
      :id="`${inputId}-error`"
      class="mt-1 text-sm text-danger"
      role="alert"
      aria-live="assertive"
    >
      {{ error }}
    </p>

    <p
      v-else-if="hint"
      :id="`${inputId}-hint`"
      class="mt-1 text-sm text-gray-500"
    >
      {{ hint }}
    </p>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: "",
  },
  type: {
    type: String,
    default: "text",
    validator: (value) =>
      [
        "text",
        "email",
        "password",
        "number",
        "tel",
        "url",
        "date",
        "time",
        "datetime-local",
      ].includes(value),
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
    default: "",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  readonly: {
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
  icon: {
    type: String,
    default: "",
  },
  autocomplete: {
    type: String,
    default: "off",
  },
  min: {
    type: [String, Number],
    default: undefined,
  },
  max: {
    type: [String, Number],
    default: undefined,
  },
  step: {
    type: [String, Number],
    default: undefined,
  },
});

const emit = defineEmits(["update:modelValue", "blur", "focus"]);

const inputRef = ref(null);
const inputId = computed(
  () => props.name || `input-${Math.random().toString(36).substr(2, 9)}`
);
const isFocused = ref(false);

const inputClasses = computed(() => {
  const baseClasses =
    "w-full px-4 py-2 border rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1";

  if (props.error) {
    return `${baseClasses} border-danger focus-visible:ring-danger focus-visible:border-danger`;
  }

  if (props.disabled) {
    return `${baseClasses} bg-gray-100 cursor-not-allowed border-gray-300`;
  }

  return `${baseClasses} border-gray-300 focus-visible:ring-primary focus-visible:border-primary hover:border-gray-400`;
});

const handleInput = (event) => {
  let value = event.target.value;

  if (props.type === "number") {
    value = value === "" ? "" : Number(value);
  }

  emit("update:modelValue", value);
};

const handleBlur = (event) => {
  isFocused.value = false;
  emit("blur", event);
};

const handleFocus = (event) => {
  isFocused.value = true;
  emit("focus", event);
};

// Auto-update text color for date inputs when value is set
watch(
  () => props.modelValue,
  (newValue) => {
    if (props.type === "date" && inputRef.value) {
      inputRef.value.style.color = newValue ? "#000" : "";
    }
  },
  { immediate: true }
);

defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
});
</script>
