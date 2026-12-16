import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objChronicCareContinuityRecord = defineObject({
  apiName: "ChronicCareContinuityRecord",
  displayName: "Chronic Care Continuity Record",
  pluralDisplayName: "Chronic Care Continuity Records",
  description: "Longitudinal chronic disease management record with encrypted PHI envelope per G2 privacy invariant (ADR-2605181100).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    encryptedPayloadCid: str(),
    careConditionCode: str(),
    continuityStatus: str(),
    reviewFrequencyDays: int(),
    lastReviewTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClinicalEncounterAttestation = defineObject({
  apiName: "ClinicalEncounterAttestation",
  displayName: "Clinical Encounter Attestation",
  pluralDisplayName: "Clinical Encounter Attestations",
  description: "Attestation record for a clinical encounter with encrypted PHI payload and provider linkage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    encryptedPayloadCid: str(),
    encounterType: str(),
    encounterTimestamp: ts(),
    attestationConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaccinationAttestation = defineObject({
  apiName: "VaccinationAttestation",
  displayName: "Vaccination Attestation",
  pluralDisplayName: "Vaccination Attestations",
  description: "Record of vaccination administration with lot tracking and provider attestation linkage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vaccineCode: str(),
    lotNumber: str(),
    administrationTimestamp: ts(),
    doseNumber: int(),
    adverseEventReported: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhlebotomyAttestation = defineObject({
  apiName: "PhlebotomyAttestation",
  displayName: "Phlebotomy Attestation",
  pluralDisplayName: "Phlebotomy Attestations",
  description: "Record of phlebotomy procedure with lab referral flagging capability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specimenType: str(),
    collectionTimestamp: ts(),
    labReferralFlagged: bool(),
    referralDestination: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderAttestation = defineObject({
  apiName: "ProviderAttestation",
  displayName: "Provider Attestation",
  pluralDisplayName: "Provider Attestations",
  description: "Provider lifecycle attestation record tracking credentialing, suspension, and renewal status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerLicenseNumber: str(),
    credentialStatus: str(),
    licenseExpiryTimestamp: ts(),
    suspensionReason: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClinicFacilityAttestation = defineObject({
  apiName: "ClinicFacilityAttestation",
  displayName: "Clinic Facility Attestation",
  pluralDisplayName: "Clinic Facility Attestations",
  description: "Facility standards attestation for community-clinic-model primary care sites.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    facilityType: str(),
    standardsComplianceScore: dbl(),
    lastRenewalTimestamp: ts(),
    renewalRequired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEncounterBelongsToProvider = defineLink({
  apiName: "encounterBelongsToProvider",
  one: {
    object: objClinicalEncounterAttestation,
    metadata: {
      apiName: "encounters",
      displayName: "encounters",
      pluralDisplayName: "encounters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderAttestation,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChronicCareManagedByProvider = defineLink({
  apiName: "chronicCareManagedByProvider",
  one: {
    object: objChronicCareContinuityRecord,
    metadata: {
      apiName: "chronicCareRecords",
      displayName: "chronicCareRecords",
      pluralDisplayName: "chronicCareRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderAttestation,
    metadata: {
      apiName: "providerRef2",
      displayName: "providerRef2",
      pluralDisplayName: "providerRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVaccinationAdministeredByProvider = defineLink({
  apiName: "vaccinationAdministeredByProvider",
  one: {
    object: objVaccinationAttestation,
    metadata: {
      apiName: "vaccinations",
      displayName: "vaccinations",
      pluralDisplayName: "vaccinations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderAttestation,
    metadata: {
      apiName: "providerRef3",
      displayName: "providerRef3",
      pluralDisplayName: "providerRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhlebotomyPerformedAtFacility = defineLink({
  apiName: "phlebotomyPerformedAtFacility",
  one: {
    object: objPhlebotomyAttestation,
    metadata: {
      apiName: "phlebotomyRecords",
      displayName: "phlebotomyRecords",
      pluralDisplayName: "phlebotomyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClinicFacilityAttestation,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityAccreditsProvider = defineLink({
  apiName: "facilityAccreditsProvider",
  one: {
    object: objClinicFacilityAttestation,
    metadata: {
      apiName: "accreditedProviders",
      displayName: "accreditedProviders",
      pluralDisplayName: "accreditedProviders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderAttestation,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "iyashiClinicalCareToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "iyashiClinicalCareGovernedRecords",
      displayName: "iyashiClinicalCareGovernedRecords",
      pluralDisplayName: "iyashiClinicalCareGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChronicCareContinuityRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "iyashiClinicalCareToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "iyashiClinicalCareDomainItems",
      displayName: "iyashiClinicalCareDomainItems",
      pluralDisplayName: "iyashiClinicalCareDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChronicCareContinuityRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterClinicalEncounter = defineCreateObjectAction({
  objectType: objClinicalEncounterAttestation,
  apiName: "register-clinical-encounter",
  displayName: "Register Clinical Encounter",
  description: "Creates a new clinical encounter attestation with encrypted PHI envelope and validation digest binding.",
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
  description: "Opens a new chronic care continuity record with encrypted payload and review frequency scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    encryptedPayloadCid: reqStr(),
    careConditionCode: reqStr(),
    continuityStatus: reqStr(),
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
  description: "Logs a vaccination event with lot tracking, dose numbering, and adverse event flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vaccineCode: reqStr(),
    lotNumber: reqStr(),
    administrationTimestamp: reqTs(),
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
  description: "Marks a phlebotomy specimen for referral to a diagnostic lab or facility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specimenType: reqStr(),
    collectionTimestamp: reqTs(),
    labReferralFlagged: reqBool(),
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
  description: "Renews a clinic facility standards attestation and resets the renewal-required flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    facilityType: reqStr(),
    standardsComplianceScore: reqDbl(),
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
  description: "Suspends a provider credential with reason code and sets egress posture to false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerLicenseNumber: reqStr(),
    credentialStatus: reqStr(),
    licenseExpiryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
