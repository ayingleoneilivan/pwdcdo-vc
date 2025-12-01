import { defineStore } from "pinia";
import { ref } from "vue";

export const useUIStore = defineStore("ui", () => {
  // State
  const isMobileMenuOpen = ref(false);
  const activeModal = ref(null);
  const isLoading = ref(false);
  const notifications = ref([]);

  // Actions
  const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
  };

  const closeMobileMenu = () => {
    isMobileMenuOpen.value = false;
  };

  const openModal = (modalName) => {
    activeModal.value = modalName;
  };

  const closeModal = () => {
    activeModal.value = null;
  };

  const setLoading = (loading) => {
    isLoading.value = loading;
  };

  const addNotification = (notification) => {
    const id = Date.now();
    notifications.value.push({
      id,
      type: notification.type || "info", // success, error, warning, info
      message: notification.message,
      duration: notification.duration || 5000,
    });

    // Auto remove notification after duration
    if (notification.duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, notification.duration);
    }

    return id;
  };

  const removeNotification = (id) => {
    const index = notifications.value.findIndex((n) => n.id === id);
    if (index > -1) {
      notifications.value.splice(index, 1);
    }
  };

  const clearNotifications = () => {
    notifications.value = [];
  };

  return {
    // State
    isMobileMenuOpen,
    activeModal,
    isLoading,
    notifications,

    // Actions
    toggleMobileMenu,
    closeMobileMenu,
    openModal,
    closeModal,
    setLoading,
    addNotification,
    removeNotification,
    clearNotifications,
  };
});
