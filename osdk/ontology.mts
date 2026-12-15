import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-iyashi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objClinicalEncounterAttestation = defineObject({
  apiName: "ClinicalEncounterAttestation",
  displayName: "Clinical Encounter Attestation",
  pluralDisplayName: "Clinical Encounter Attestations",
  description: "Encrypted PHI envelope recording a clinical encounter event with mandatory encryptedPayloadCid per G2 privacy invariant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    encryptedPayloadCid: str(),
    encounterType: str(),
    encounterTimestamp: ts(),
    facilityAttestationRef: str(),
    providerAttestationRef: str(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChronicCareContinuityRecord = defineObject({
  apiName: "ChronicCareContinuityRecord",
  displayName: "Chronic Care Continuity Record",
  pluralDisplayName: "Chronic Care Continuity Records",
  description: "Encrypted PHI envelope maintaining longitudinal chronic-care continuity across encounters with mandatory encryptedPayloadCid.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    encryptedPayloadCid: str(),
    chronicConditionCode: str(),
    lastReviewTimestamp: ts(),
    nextScheduledReview: ts(),
    continuityStatus: str(),
    reviewCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClinicFacilityAttestation = defineObject({
  apiName: "ClinicFacilityAttestation",
  displayName: "Clinic Facility Attestation",
  pluralDisplayName: "Clinic Facility Attestations",
  description: "Attestation record verifying that a community-clinic facility meets religious-corp clinical care standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    facilityAddress: str(),
    attestationTimestamp: ts(),
    attestationExpiry: ts(),
    isCompliant: bool(),
    capacityTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderAttestation = defineObject({
  apiName: "ProviderAttestation",
  displayName: "Provider Attestation",
  pluralDisplayName: "Provider Attestations",
  description: "Lifecycle attestation for a clinical provider including credentials, scope of practice, and facility affiliations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    licenseNumber: str(),
    scopeOfPractice: str(),
    attestationTimestamp: ts(),
    isActive: bool(),
    yearsOfService: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaccinationAttestation = defineObject({
  apiName: "VaccinationAttestation",
  displayName: "Vaccination Attestation",
  pluralDisplayName: "Vaccination Attestations",
  description: "Record of vaccination administered during a clinical encounter, linked to provider and facility attestations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vaccineCode: str(),
    administrationTimestamp: ts(),
    doseNumber: int(),
    lotNumber: str(),
    isAdverseEventReported: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhlebotomyAttestation = defineObject({
  apiName: "PhlebotomyAttestation",
  displayName: "Phlebotomy Attestation",
  pluralDisplayName: "Phlebotomy Attestations",
  description: "Record of blood draw or phlebotomy procedure linked to a clinical encounter and provider.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drawType: str(),
    drawTimestamp: ts(),
    volumeMl: dbl(),
    specimenContainerType: str(),
    isLabReferralSent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEncounterAtFacility = defineLink({
  apiName: "encounterAtFacility",
  one: {
    object: objClinicalEncounterAttestation,
    metadata: {
      apiName: "facilityAttestations",
      displayName: "facilityAttestations",
      pluralDisplayName: "facilityAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClinicFacilityAttestation,
    metadata: {
      apiName: "encounterRecords",
      displayName: "encounterRecords",
      pluralDisplayName: "encounterRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEncounterByProvider = defineLink({
  apiName: "encounterByProvider",
  one: {
    object: objClinicalEncounterAttestation,
    metadata: {
      apiName: "providerAttestations",
      displayName: "providerAttestations",
      pluralDisplayName: "providerAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderAttestation,
    metadata: {
      apiName: "encounterRecords",
      displayName: "encounterRecords",
      pluralDisplayName: "encounterRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChronicCareEncounters = defineLink({
  apiName: "chronicCareEncounters",
  one: {
    object: objChronicCareContinuityRecord,
    metadata: {
      apiName: "encounterRecords",
      displayName: "encounterRecords",
      pluralDisplayName: "encounterRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClinicalEncounterAttestation,
    metadata: {
      apiName: "chronicCareRecords",
      displayName: "chronicCareRecords",
      pluralDisplayName: "chronicCareRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVaccinationByProvider = defineLink({
  apiName: "vaccinationByProvider",
  one: {
    object: objVaccinationAttestation,
    metadata: {
      apiName: "providerAttestations",
      displayName: "providerAttestations",
      pluralDisplayName: "providerAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderAttestation,
    metadata: {
      apiName: "vaccinationRecords",
      displayName: "vaccinationRecords",
      pluralDisplayName: "vaccinationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhlebotomyByProvider = defineLink({
  apiName: "phlebotomyByProvider",
  one: {
    object: objPhlebotomyAttestation,
    metadata: {
      apiName: "providerAttestations",
      displayName: "providerAttestations",
      pluralDisplayName: "providerAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderAttestation,
    metadata: {
      apiName: "phlebotomyRecords",
      displayName: "phlebotomyRecords",
      pluralDisplayName: "phlebotomyRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterClinicalEncounter = defineCreateObjectAction({
  objectType: objClinicalEncounterAttestation,
  apiName: "register-clinical-encounter",
  displayName: "Register Clinical Encounter",
  description: "Create a new clinical encounter attestation with mandatory encryptedPayloadCid; rejects plaintext content fields per G2 privacy invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    encryptedPayloadCid: reqStr(),
    encounterType: reqStr(),
    encounterTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateChronicCareContinuity = defineCreateObjectAction({
  objectType: objChronicCareContinuityRecord,
  apiName: "initiate-chronic-care-continuity",
  displayName: "Initiate Chronic Care Continuity",
  description: "Open a new chronic care continuity record for a patient condition, establishing the longitudinal review schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    encryptedPayloadCid: reqStr(),
    chronicConditionCode: reqStr(),
    lastReviewTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewFacilityAttestation = defineCreateObjectAction({
  objectType: objClinicFacilityAttestation,
  apiName: "renew-facility-attestation",
  displayName: "Renew Facility Attestation",
  description: "Re-validate and extend the expiry timestamp of a clinic facility attestation after compliance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    facilityAddress: reqStr(),
    attestationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendProviderAttestation = defineCreateObjectAction({
  objectType: objProviderAttestation,
  apiName: "suspend-provider-attestation",
  displayName: "Suspend Provider Attestation",
  description: "Set isActive to false on a provider attestation, halting authorization for new clinical encounters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    licenseNumber: reqStr(),
    scopeOfPractice: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordVaccinationAdministration = defineCreateObjectAction({
  objectType: objVaccinationAttestation,
  apiName: "record-vaccination-administration",
  displayName: "Record Vaccination Administration",
  description: "Log a vaccine administration event with dose tracking and lot traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vaccineCode: reqStr(),
    administrationTimestamp: reqTs(),
    doseNumber: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagPhlebotomyLabReferral = defineCreateObjectAction({
  objectType: objPhlebotomyAttestation,
  apiName: "flag-phlebotomy-lab-referral",
  displayName: "Flag Phlebotomy Lab Referral",
  description: "Mark a phlebotomy specimen as referred to the mitate (diagnosis) care tier for laboratory processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drawType: reqStr(),
    drawTimestamp: reqTs(),
    volumeMl: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
