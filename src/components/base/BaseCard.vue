<template>
  <div
    class="card bg-white rounded-lg shadow transition-shadow duration-300"
    :class="cardClasses"
  >
    <!-- Header -->
    <div
      v-if="title || $slots.header"
      class="card-header px-6 py-4"
      :class="[headerClass, { 'border-b border-gray-200': !noDivider }]"
    >
      <slot name="header">
        <h3 class="text-xl font-bold" :class="titleClass">
          {{ title }}
        </h3>
      </slot>
    </div>

    <!-- Body -->
    <div class="card-body px-6 py-4" :class="bodyClass">
      <slot></slot>
    </div>

    <!-- Footer -->
    <div
      v-if="$slots.footer"
      class="card-footer px-6 py-4"
      :class="[footerClass, { 'border-t border-gray-200': !noDivider }]"
    >
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  hoverable: {
    type: Boolean,
    default: false,
  },
  clickable: {
    type: Boolean,
    default: false,
  },
  noPadding: {
    type: Boolean,
    default: false,
  },
  noDivider: {
    type: Boolean,
    default: false,
  },
  headerClass: {
    type: String,
    default: "",
  },
  bodyClass: {
    type: String,
    default: "",
  },
  footerClass: {
    type: String,
    default: "",
  },
  titleClass: {
    type: String,
    default: "text-gray-900",
  },
});

const cardClasses = computed(() => {
  const classes = [];

  if (props.hoverable) {
    classes.push("hover:shadow-lg");
  }

  if (props.clickable) {
    classes.push("cursor-pointer hover:shadow-lg");
  }

  if (props.noPadding) {
    classes.push("p-0");
  }

  return classes.join(" ");
});
</script>
