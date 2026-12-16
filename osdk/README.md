<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-iyashi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-iyashi-v1`
- **Display Name**: Iyashi Clinical Care Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `iyashiClinicalCareToRepositoryAnchor` -> `gov.RepositoryAnchor`, `iyashiClinicalCareToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ChronicCareContinuityRecord` (PK: `entityId`) — Longitudinal chronic disease management record with encrypted PHI envelope per G2 privacy invariant (ADR-2605181100).
- `ClinicalEncounterAttestation` (PK: `entityId`) — Attestation record for a clinical encounter with encrypted PHI payload and provider linkage.
- `VaccinationAttestation` (PK: `entityId`) — Record of vaccination administration with lot tracking and provider attestation linkage.
- `PhlebotomyAttestation` (PK: `entityId`) — Record of phlebotomy procedure with lab referral flagging capability.
- `ProviderAttestation` (PK: `entityId`) — Provider lifecycle attestation record tracking credentialing, suspension, and renewal status.
- `ClinicFacilityAttestation` (PK: `entityId`) — Facility standards attestation for community-clinic-model primary care sites.
