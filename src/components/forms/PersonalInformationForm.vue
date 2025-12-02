<template>
  <BaseCard title="Personal Information" title-class="text-secondary">
    <form @submit.prevent="handleSubmit" class="space-y-6" novalidate>
      <!-- Application Type -->
      <fieldset>
        <legend class="text-sm font-medium text-gray-700 mb-3">
          Application Type
          <span class="text-danger" aria-label="required">*</span>
        </legend>
        <div
          class="flex flex-wrap gap-4"
          role="group"
          aria-label="Application type options"
        >
          <BaseRadio
            v-model="formData.applicationType"
            name="applicationType"
            value="new"
            label="New"
          />
          <BaseRadio
            v-model="formData.applicationType"
            name="applicationType"
            value="renew"
            label="Renew"
          />
          <BaseRadio
            v-model="formData.applicationType"
            name="applicationType"
            value="lostId"
            label="Lost ID"
          />
        </div>
      </fieldset>

      <!-- Name Fields -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <BaseInput
          v-model="formData.lastName"
          label="Last Name"
          name="lastName"
          placeholder="Last Name"
          required
          :error="errors.lastName"
        />
        <BaseInput
          v-model="formData.firstName"
          label="First Name"
          name="firstName"
          placeholder="First Name"
          required
          :error="errors.firstName"
        />
        <BaseInput
          v-model="formData.middleName"
          label="Middle Name"
          name="middleName"
          placeholder="Middle Name"
        />
      </div>

      <!-- Demographic Info -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <BaseSelect
          v-model="formData.sex"
          label="Sex"
          name="sex"
          placeholder="Select Sex"
          :options="sexOptions"
          required
          :error="errors.sex"
        />
        <BaseSelect
          v-model="formData.civilStatus"
          label="Civil Status"
          name="civilStatus"
          placeholder="Select Status"
          :options="civilStatusOptions"
          required
          :error="errors.civilStatus"
        />
        <BaseInput
          v-model="formData.dateOfBirth"
          label="Date of Birth"
          name="dateOfBirth"
          type="date"
          required
          :error="errors.dateOfBirth"
        />
        <BaseInput
          v-model="formData.placeOfBirth"
          label="Place of Birth"
          name="placeOfBirth"
          placeholder="Place of Birth"
          required
          :error="errors.placeOfBirth"
        />
      </div>

      <!-- Address -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <BaseInput
          v-model="formData.barangay"
          label="Barangay"
          name="barangay"
          placeholder="Barangay"
          required
          :error="errors.barangay"
        />
        <BaseInput
          v-model="formData.address"
          label="Address"
          name="address"
          placeholder="Street, Purok, House No."
          class="md:col-span-3"
          required
          :error="errors.address"
        />
      </div>

      <!-- Blood Type & Religion -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BaseSelect
          v-model="formData.bloodType"
          label="Blood Type"
          name="bloodType"
          placeholder="Select Blood Type"
          :options="bloodTypeOptions"
        />
        <BaseInput
          v-model="formData.religion"
          label="Religion"
          name="religion"
          placeholder="Religion"
        />
      </div>

      <!-- Income Source -->
      <BaseInput
        v-model="formData.incomeSource"
        label="Source of Income"
        name="incomeSource"
        placeholder="Source of Income"
      />

      <!-- Contact & Comelec -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BaseInput
          v-model="formData.contactNumber"
          label="Contact Number"
          name="contactNumber"
          type="tel"
          placeholder="+63 XXX XXX XXXX"
          required
          :error="errors.contactNumber"
        />

        <fieldset>
          <legend class="text-sm font-medium text-gray-700 mb-3">
            Comelec Registered
          </legend>
          <div
            class="flex gap-4 items-center h-10"
            role="group"
            aria-label="Comelec registration status"
          >
            <BaseRadio
              v-model="formData.comelecRegistered"
              name="comelecRegistered"
              :value="true"
              label="Yes"
            />
            <BaseRadio
              v-model="formData.comelecRegistered"
              name="comelecRegistered"
              :value="false"
              label="No"
            />
          </div>
        </fieldset>
      </div>

      <!-- Membership -->
      <fieldset>
        <legend class="text-xl font-semibold text-secondary mb-3">
          Membership
        </legend>
        <div
          class="flex flex-wrap gap-4 mb-3"
          role="group"
          aria-label="Membership options"
        >
          <BaseCheckbox v-model="formData.membership" value="SSS" label="SSS" />
          <BaseCheckbox
            v-model="formData.membership"
            value="GSIS"
            label="GSIS"
          />
          <BaseCheckbox
            v-model="formData.membership"
            value="PhilHealth"
            label="Phil Health"
          />
        </div>
        <BaseInput
          v-model="formData.membershipDescription"
          placeholder="ID Number or Additional Details"
          name="membershipDescription"
          aria-label="Membership ID number or details"
        />
      </fieldset>

      <!-- Guardian & Organization -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Guardian Info -->
        <section aria-labelledby="guardian-heading">
          <h4
            id="guardian-heading"
            class="text-xl font-semibold text-secondary mb-4"
          >
            Guardian
          </h4>
          <div class="space-y-3">
            <BaseInput
              v-model="formData.guardianName"
              placeholder="Guardian's Name"
              name="guardianName"
            />
            <BaseInput
              v-model="formData.guardianRelationship"
              placeholder="Relationship"
              name="guardianRelationship"
            />
            <BaseInput
              v-model="formData.guardianContact"
              placeholder="Contact No."
              name="guardianContact"
              type="tel"
            />
            <BaseInput
              v-model="formData.guardianAddress"
              placeholder="Address"
              name="guardianAddress"
            />
          </div>
        </section>

        <!-- Organization Info -->
        <section aria-labelledby="organization-heading">
          <h4
            id="organization-heading"
            class="text-xl font-semibold text-secondary mb-4"
          >
            Organization Affiliated
          </h4>
          <div class="space-y-3">
            <BaseInput
              v-model="formData.organizationName"
              placeholder="Organization Name"
              name="organizationName"
            />
            <BaseInput
              v-model="formData.organizationPresident"
              placeholder="President Name"
              name="organizationPresident"
            />
            <BaseInput
              v-model="formData.organizationContact"
              placeholder="Contact No."
              name="organizationContact"
              type="tel"
            />
          </div>
        </section>
      </div>

      <!-- Consent Agreement -->
      <section
        class="border-t border-b border-gray-300 py-6"
        aria-labelledby="consent-heading"
      >
        <h4 id="consent-heading" class="sr-only">Data Privacy Consent</h4>
        <p
          class="text-sm text-gray-700 leading-relaxed text-justify"
          role="region"
          aria-label="Privacy notice"
        >
          By submitting the data required in this
          <strong>PWD ID Online Application</strong>, You
          <strong>CONSENT</strong> to the collection, generation, use,
          processing, storage and retention of your personal information and
          sensitive personal information by the
          <strong>City Social Welfare & Development Department</strong> for the
          purpose(s) described in this document. PLEASE ensure that you have
          completely read and understood
          <strong
            >the Data Privacy Notice of this data processing system</strong
          >
          before submitting. You also authorized the Office to disclose your
          information to accredited or non-accredited parties.
        </p>
      </section>

      <!-- Agreement Checkbox & Submit -->
      <div class="flex flex-row items-center justify-between gap-4 pt-4">
        <BaseCheckbox
          v-model="formData.agreeToTerms"
          label="I Agree"
          :error="errors.agreeToTerms"
        />

        <BaseButton
          type="submit"
          variant="primary"
          size="lg"
          :disabled="!formData.agreeToTerms"
        >
          Next
        </BaseButton>
      </div>
    </form>
  </BaseCard>
</template>

<script setup>
import { reactive } from "vue";
import BaseCard from "../base/BaseCard.vue";
import BaseInput from "../base/BaseInput.vue";
import BaseSelect from "../base/BaseSelect.vue";
import BaseCheckbox from "../base/BaseCheckbox.vue";
import BaseRadio from "../base/BaseRadio.vue";
import BaseButton from "../base/BaseButton.vue";

const emit = defineEmits(["submit", "update:modelValue"]);

const formData = reactive({
  applicationType: "new",
  lastName: "",
  firstName: "",
  middleName: "",
  sex: "",
  civilStatus: "",
  dateOfBirth: "",
  placeOfBirth: "",
  barangay: "",
  address: "",
  bloodType: "",
  religion: "",
  incomeSource: "",
  contactNumber: "",
  comelecRegistered: false,
  membership: [],
  membershipDescription: "",
  guardianName: "",
  guardianRelationship: "",
  guardianContact: "",
  guardianAddress: "",
  organizationName: "",
  organizationPresident: "",
  organizationContact: "",
  agreeToTerms: false,
});

const errors = reactive({});

const sexOptions = ["Male", "Female"];
const civilStatusOptions = ["Single", "Married", "Widowed", "Separated"];
const bloodTypeOptions = [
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

const handleSubmit = () => {
  emit("submit", formData);
  emit("update:modelValue", formData);
};
</script>
