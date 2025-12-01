import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
      meta: {
        title: "Home - PWD CDO Registration",
      },
    },
    {
      path: "/register",
      name: "register",
      component: () => import("../views/RegisterView.vue"),
      meta: {
        title: "Register - PWD CDO",
        requiresForm: true,
        step: 1,
      },
    },
    {
      path: "/register/disability",
      name: "register-disability",
      component: () => import("../views/DisabilityTypeView.vue"),
      meta: {
        title: "Disability Type - PWD CDO",
        requiresForm: true,
        step: 2,
      },
    },
    {
      path: "/register/employment",
      name: "register-employment",
      component: () => import("../views/EmploymentEducationView.vue"),
      meta: {
        title: "Employment & Education - PWD CDO",
        requiresForm: true,
        step: 3,
      },
    },
    {
      path: "/register/utilities",
      name: "register-utilities",
      component: () => import("../views/UtilitiesView.vue"),
      meta: {
        title: "Utilities - PWD CDO",
        requiresForm: true,
        step: 4,
      },
    },
    {
      path: "/register/family",
      name: "register-family",
      component: () => import("../views/FamilyMemberView.vue"),
      meta: {
        title: "Family Members - PWD CDO",
        requiresForm: true,
        step: 5,
      },
    },
    {
      path: "/register/documents",
      name: "register-documents",
      component: () => import("../views/DocumentsView.vue"),
      meta: {
        title: "Required Documents - PWD CDO",
        requiresForm: true,
        step: 6,
      },
    },
    {
      path: "/continue",
      name: "continue-registration",
      component: () => import("../views/ContinueRegistrationView.vue"),
      meta: {
        title: "Continue Registration - PWD CDO",
      },
    },
    {
      path: "/status",
      name: "registration-status",
      component: () => import("../views/RegistrationStatusView.vue"),
      meta: {
        title: "Registration Status - PWD CDO",
      },
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("../views/NotFoundView.vue"),
      meta: {
        title: "404 - Page Not Found",
      },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      };
    } else {
      return { top: 0, behavior: "smooth" };
    }
  },
});

// Navigation guards
router.beforeEach((to, from, next) => {
  // Set page title
  document.title = to.meta.title || "PWD CDO Registration";

  // TODO: Add form step validation
  // Check if user is trying to access a form step without completing previous steps
  // if (to.meta.requiresForm && to.meta.step > 1) {
  //   const registrationStore = useRegistrationStore()
  //   if (!registrationStore.hasCompletedStep(to.meta.step - 1)) {
  //     next({ name: 'register' })
  //     return
  //   }
  // }

  next();
});

export default router;
