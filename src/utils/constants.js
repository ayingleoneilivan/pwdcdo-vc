// Application Constants

// Color Palette
export const COLORS = {
  primary: "#1A99FE",
  primaryDark: "#007ADC",
  secondary: "#013056",
  secondaryDark: "#001225",
  danger: "#D71624",
  dangerDark: "#BD000E",
  success: "#34C759",
  warning: "#FFCC00",
  light: "#EEF3FB",
  white: "#FFFFFF",
  gray: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },
};

// Form Options
export const SEX_OPTIONS = ["Male", "Female"];

export const CIVIL_STATUS_OPTIONS = [
  "Single",
  "Married",
  "Widowed",
  "Separated",
  "Divorced",
];

export const BLOOD_TYPE_OPTIONS = [
  "None",
  "A+",
  "A-",
  "B+",
  "B-",
  "O+",
  "O-",
  "AB+",
  "AB-",
];

export const APPLICATION_TYPES = {
  NEW: "new",
  RENEW: "renew",
  LOST_ID: "lostId",
};

// Disability Categories
export const DISABILITY_CATEGORIES = {
  LEARNING: "learning",
  PSYCHOSOCIAL: "psychosocial",
  VISUAL: "visual",
  DEVELOPMENT: "development",
  DEAF: "deaf",
  ORTHOPEDIC: "orthopedic",
  OTHERS: "others",
};

// Employment Status
export const EMPLOYMENT_STATUS = [
  "Employed",
  "Resigned",
  "Displaced Worker",
  "Returning OFW",
  "Unemployed",
  "Retired",
];

export const EMPLOYMENT_TYPES = [
  "Permanent",
  "Self-Employed",
  "Contractual",
  "Seasonal",
];

export const EMPLOYER_NATURE = ["Private", "Government"];

export const SKILL_TYPES = [
  "Technical Skill",
  "Office Clerk",
  "Service Workers",
  "Laborer",
];

// Educational Attainment
export const EDUCATION_LEVELS = [
  { value: "elementary", label: "Elementary" },
  { value: "highschool", label: "High School" },
  { value: "college", label: "College" },
  { value: "postgraduate", label: "Post Graduate" },
  { value: "vocational", label: "Vocational" },
  { value: "sped", label: "SPED" },
  { value: "als", label: "ALS" },
  { value: "none", label: "None" },
];

// Registration Steps
export const REGISTRATION_STEPS = [
  { step: 1, name: "Personal Information", path: "/register" },
  { step: 2, name: "Disability Type", path: "/register/disability" },
  { step: 3, name: "Employment & Education", path: "/register/employment" },
  { step: 4, name: "Utilities", path: "/register/utilities" },
  { step: 5, name: "Family Members", path: "/register/family" },
  { step: 6, name: "Required Documents", path: "/register/documents" },
];

// Registration Status
export const REGISTRATION_STATUS = {
  DRAFT: "draft",
  PENDING: "pending",
  UNDER_REVIEW: "under_review",
  APPROVED: "approved",
  REJECTED: "rejected",
  FOR_COLLECTION: "for_collection",
};

// Document Types
export const REQUIRED_DOCUMENTS = {
  NEW: [
    "Brgy. Certificate of Residency",
    "Medical Certificate Confirming client's Disability",
    "1x1 ID Picture",
    "Photocopy of Birth Certificate of PWD",
    "Specimen Signature (White Background)",
  ],
  RENEWAL: [
    "Brgy. Certificate of Residency",
    "Old PWD ID",
    "Medical Certificate Confirming client's Disability",
    "1x1 ID Picture",
    "Photocopy of Birth Certificate of PWD",
    "Specimen Signature (White Background)",
  ],
  LOST_ID: [
    "Brgy. Certificate of Residency",
    "Medical Certificate Confirming client's Disability",
    "1x1 ID Picture",
    "Photocopy of Birth Certificate of PWD",
    "Affidavit of Loss",
    "Specimen Signature (White Background)",
  ],
};

// API Endpoints (when implementing backend)
export const API_ENDPOINTS = {
  REGISTER: "/api/registration",
  CONTINUE: "/api/registration/continue",
  STATUS: "/api/registration/status",
  UPLOAD: "/api/documents/upload",
};

// Validation Rules
export const VALIDATION_RULES = {
  PHONE: /^(\+63|0)?9\d{9}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  REFERENCE_CODE: /^PWD-\d{4}-\d{6}$/,
};

// Local Storage Keys
export const STORAGE_KEYS = {
  REGISTRATION: "pwd_registration",
  USER_PREFERENCES: "pwd_user_preferences",
};
