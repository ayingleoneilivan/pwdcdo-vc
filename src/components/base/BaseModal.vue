<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="modal-overlay fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
        @click.self="handleOverlayClick"
      >
        <div
          class="modal-backdrop fixed inset-0 bg-gray-900/50 transition-opacity"
          aria-hidden="true"
        ></div>

        <div
          ref="modalRef"
          class="modal-container relative w-full max-w-2xl max-h-[90vh] overflow-y-auto mx-4"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          tabindex="-1"
        >
          <div class="modal-content bg-white rounded-lg shadow-xl">
            <!-- Header -->
            <div
              v-if="showHeader"
              class="modal-header flex items-center justify-between px-6 py-4 border-b border-gray-200"
              :class="headerClass"
            >
              <h3 :id="titleId" class="text-xl font-bold" :class="titleClass">
                <slot name="title">{{ title }}</slot>
              </h3>

              <button
                v-if="closable"
                type="button"
                class="modal-close text-gray-400 hover:text-danger hover:bg-gray-100 rounded-lg p-2 transition-colors duration-200"
                @click="close"
                aria-label="Close modal"
              >
                <i class="ph ph-x text-2xl"></i>
              </button>
            </div>

            <!-- Body -->
            <div class="modal-body px-6 py-4" :class="bodyClass">
              <slot></slot>
            </div>

            <!-- Footer -->
            <div
              v-if="showFooter"
              class="modal-footer flex items-center justify-end gap-4 px-6 py-4 border-t border-gray-200"
              :class="footerClass"
            >
              <slot name="footer">
                <BaseButton
                  v-if="showCancelButton"
                  variant="outline"
                  @click="cancel"
                >
                  {{ cancelText }}
                </BaseButton>

                <BaseButton
                  v-if="showConfirmButton"
                  :variant="confirmVariant"
                  :loading="loading"
                  @click="confirm"
                >
                  {{ confirmText }}
                </BaseButton>
              </slot>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import {
  ref,
  computed,
  watch,
  onMounted,
  onBeforeUnmount,
  nextTick,
} from "vue";
import BaseButton from "./BaseButton.vue";

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: "",
  },
  size: {
    type: String,
    default: "md",
    validator: (value) => ["sm", "md", "lg", "xl"].includes(value),
  },
  closable: {
    type: Boolean,
    default: true,
  },
  closeOnOverlay: {
    type: Boolean,
    default: true,
  },
  closeOnEscape: {
    type: Boolean,
    default: true,
  },
  showHeader: {
    type: Boolean,
    default: true,
  },
  showFooter: {
    type: Boolean,
    default: false,
  },
  showCancelButton: {
    type: Boolean,
    default: false,
  },
  showConfirmButton: {
    type: Boolean,
    default: false,
  },
  cancelText: {
    type: String,
    default: "Cancel",
  },
  confirmText: {
    type: String,
    default: "Confirm",
  },
  confirmVariant: {
    type: String,
    default: "primary",
  },
  loading: {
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

const emit = defineEmits([
  "update:modelValue",
  "close",
  "cancel",
  "confirm",
  "open",
]);

const modalRef = ref(null);
const titleId = `modal-title-${Math.random().toString(36).substr(2, 9)}`;

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const close = () => {
  isOpen.value = false;
  emit("close");
};

const cancel = () => {
  emit("cancel");
  close();
};

const confirm = () => {
  emit("confirm");
};

const handleOverlayClick = () => {
  if (props.closeOnOverlay && props.closable) {
    close();
  }
};

const handleEscape = (event) => {
  if (
    event.key === "Escape" &&
    isOpen.value &&
    props.closeOnEscape &&
    props.closable
  ) {
    close();
  }
};

// Previous focus element
const previousActiveElement = ref(null);

// Lock body scroll when modal is open and manage focus
watch(isOpen, async (newValue) => {
  if (newValue) {
    previousActiveElement.value = document.activeElement;
    document.body.style.overflow = "hidden";
    emit("open");

    // Focus the modal container after it renders
    await nextTick();
    if (modalRef.value) {
      const focusableElement = modalRef.value.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElement) {
        focusableElement.focus();
      } else {
        modalRef.value.focus();
      }
    }
  } else {
    document.body.style.overflow = "";
    // Return focus to the element that opened the modal
    if (previousActiveElement.value && previousActiveElement.value.focus) {
      previousActiveElement.value.focus();
    }
  }
});

onMounted(() => {
  document.addEventListener("keydown", handleEscape);
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", handleEscape);
  document.body.style.overflow = "";
});

defineExpose({
  close,
  open: () => {
    isOpen.value = true;
  },
});
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.95);
  opacity: 0;
}
</style>
