import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useRegistrationStore = defineStore(
  "registration",
  () => {
    // State
    const personalInfo = ref({});
    const disabilityInfo = ref({});
    const employmentEducation = ref({});
    const utilities = ref({});
    const familyMembers = ref([]);
    const documents = ref([]);

    const currentStep = ref(1);
    const completedSteps = ref([]);
    const referenceCode = ref("");
    const submissionStatus = ref("draft"); // draft, pending, approved, rejected

    // Getters
    const isStepCompleted = computed(() => (step) => {
      return completedSteps.value.includes(step);
    });

    const canProceedToStep = computed(() => (step) => {
      // Can proceed if all previous steps are completed
      for (let i = 1; i < step; i++) {
        if (!completedSteps.value.includes(i)) {
          return false;
        }
      }
      return true;
    });

    const progressPercentage = computed(() => {
      const totalSteps = 6;
      return Math.round((completedSteps.value.length / totalSteps) * 100);
    });

    const allData = computed(() => ({
      personalInfo: personalInfo.value,
      disabilityInfo: disabilityInfo.value,
      employmentEducation: employmentEducation.value,
      utilities: utilities.value,
      familyMembers: familyMembers.value,
      documents: documents.value,
      referenceCode: referenceCode.value,
      submissionStatus: submissionStatus.value,
    }));

    // Actions
    const updatePersonalInfo = (data) => {
      personalInfo.value = { ...personalInfo.value, ...data };
      markStepCompleted(1);
    };

    const updateDisabilityInfo = (data) => {
      disabilityInfo.value = { ...disabilityInfo.value, ...data };
      markStepCompleted(2);
    };

    const updateEmploymentEducation = (data) => {
      employmentEducation.value = { ...employmentEducation.value, ...data };
      markStepCompleted(3);
    };

    const updateUtilities = (data) => {
      utilities.value = { ...utilities.value, ...data };
      markStepCompleted(4);
    };

    const updateFamilyMembers = (members) => {
      familyMembers.value = members;
      markStepCompleted(5);
    };

    const updateDocuments = (docs) => {
      documents.value = docs;
      markStepCompleted(6);
    };

    const markStepCompleted = (step) => {
      if (!completedSteps.value.includes(step)) {
        completedSteps.value.push(step);
        completedSteps.value.sort((a, b) => a - b);
      }
    };

    const setCurrentStep = (step) => {
      currentStep.value = step;
    };

    const setReferenceCode = (code) => {
      referenceCode.value = code;
    };

    const setSubmissionStatus = (status) => {
      submissionStatus.value = status;
    };

    const resetRegistration = () => {
      personalInfo.value = {};
      disabilityInfo.value = {};
      employmentEducation.value = {};
      utilities.value = {};
      familyMembers.value = [];
      documents.value = [];
      currentStep.value = 1;
      completedSteps.value = [];
      referenceCode.value = "";
      submissionStatus.value = "draft";
    };

    const submitRegistration = async () => {
      try {
        // TODO: Implement API call
        // const response = await api.submitRegistration(allData.value)
        // setReferenceCode(response.referenceCode)

        // Mock implementation
        const mockReferenceCode = `PWD-${new Date().getFullYear()}-${Math.floor(
          Math.random() * 1000000
        )
          .toString()
          .padStart(6, "0")}`;
        setReferenceCode(mockReferenceCode);
        setSubmissionStatus("pending");

        return {
          success: true,
          referenceCode: mockReferenceCode,
        };
      } catch (error) {
        console.error("Error submitting registration:", error);
        return {
          success: false,
          error: error.message,
        };
      }
    };

    return {
      // State
      personalInfo,
      disabilityInfo,
      employmentEducation,
      utilities,
      familyMembers,
      documents,
      currentStep,
      completedSteps,
      referenceCode,
      submissionStatus,

      // Getters
      isStepCompleted,
      canProceedToStep,
      progressPercentage,
      allData,

      // Actions
      updatePersonalInfo,
      updateDisabilityInfo,
      updateEmploymentEducation,
      updateUtilities,
      updateFamilyMembers,
      updateDocuments,
      markStepCompleted,
      setCurrentStep,
      setReferenceCode,
      setSubmissionStatus,
      resetRegistration,
      submitRegistration,
    };
  },
  {
    persist: true, // Enable persistence with pinia-plugin-persistedstate
  }
);
