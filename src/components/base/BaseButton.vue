<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="buttonClasses"
    :aria-disabled="disabled || loading"
    :aria-busy="loading"
    @click="handleClick"
  >
    <span v-if="loading" class="mr-2" aria-hidden="true">
      <i class="ph ph-spinner animate-spin"></i>
    </span>
    <span v-if="loading" class="sr-only">Loading</span>
    <span
      v-if="icon && !loading"
      :class="iconPosition === 'left' ? 'mr-2' : 'ml-2'"
    >
      <i :class="icon"></i>
    </span>
    <slot></slot>
  </button>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  type: {
    type: String,
    default: "button",
    validator: (value) => ["button", "submit", "reset"].includes(value),
  },
  variant: {
    type: String,
    default: "primary",
    validator: (value) =>
      ["primary", "secondary", "outline", "danger", "link"].includes(value),
  },
  size: {
    type: String,
    default: "md",
    validator: (value) => ["sm", "md", "lg"].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  icon: {
    type: String,
    default: "",
  },
  iconPosition: {
    type: String,
    default: "left",
    validator: (value) => ["left", "right"].includes(value),
  },
  fullWidth: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["click"]);

const baseClasses =
  "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:opacity-50 disabled:cursor-not-allowed";

const variantClasses = computed(() => {
  const variants = {
    primary: "bg-primary hover:bg-primary-dark text-white focus:ring-primary",
    secondary:
      "bg-secondary hover:bg-secondary-dark text-white focus:ring-secondary",
    outline:
      "bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary",
    danger: "bg-danger hover:bg-danger-dark text-white focus:ring-danger",
    link: "text-primary hover:text-primary-dark hover:underline underline-offset-4",
  };
  return variants[props.variant];
});

const sizeClasses = computed(() => {
  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-6 py-2 text-base",
    lg: "px-8 py-3 text-lg",
  };
  return sizes[props.size];
});

const buttonClasses = computed(() => {
  const classes = [baseClasses, variantClasses.value];

  if (props.variant !== "link") {
    classes.push(sizeClasses.value);
  }

  if (props.fullWidth) {
    classes.push("w-full");
  }

  return classes.join(" ");
});

const handleClick = (event) => {
  if (!props.disabled && !props.loading) {
    emit("click", event);
  }
};
</script>

<style scoped>
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
