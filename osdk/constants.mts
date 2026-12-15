export const REPO_FULL_NAME = "cloud-itonami/app-itonami-iyashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-iyashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iyashiclinicalcare" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIyashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Iyashi Clinical Care Provider Ontology" as const;
export const ONTOLOGY_SUMMARY = "Non-profit religious-corp clinical care provider substrate covering community-clinic primary care, chronic followup, vaccination, phlebotomy, facility attestation, and provider lifecycle management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iyashi-clinical-care-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClinicalEncounterAttestation": "entityId",
  "ChronicCareContinuityRecord": "entityId",
  "ClinicFacilityAttestation": "entityId",
  "ProviderAttestation": "entityId",
  "VaccinationAttestation": "entityId",
  "PhlebotomyAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-clinical-encounter": {
    "objectType": "ClinicalEncounterAttestation",
    "primaryKey": "entityId"
  },
  "initiate-chronic-care-continuity": {
    "objectType": "ChronicCareContinuityRecord",
    "primaryKey": "entityId"
  },
  "renew-facility-attestation": {
    "objectType": "ClinicFacilityAttestation",
    "primaryKey": "entityId"
  },
  "suspend-provider-attestation": {
    "objectType": "ProviderAttestation",
    "primaryKey": "entityId"
  },
  "record-vaccination-administration": {
    "objectType": "VaccinationAttestation",
    "primaryKey": "entityId"
  },
  "flag-phlebotomy-lab-referral": {
    "objectType": "PhlebotomyAttestation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
