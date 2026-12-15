import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ClinicFacilityAttestation } from './ClinicFacilityAttestation.js';
import type { ProviderAttestation } from './ProviderAttestation.js';
import type { ChronicCareContinuityRecord } from './ChronicCareContinuityRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ClinicalEncounterAttestation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'encounterTimestamp'
    | 'encounterType'
    | 'encryptedPayloadCid'
    | 'entityId'
    | 'executionMode'
    | 'facilityAttestationRef'
    | 'governanceStatus'
    | 'isUrgent'
    | 'providerAttestationRef'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly chronicCareRecords: $SingleLinkAccessor<ChronicCareContinuityRecord>;
    readonly facilityAttestations: ClinicFacilityAttestation.ObjectSet;
    readonly providerAttestations: ProviderAttestation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EncounterTimestamp'
     */
    readonly encounterTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EncounterType'
     */
    readonly encounterType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EncryptedPayloadCid'
     */
    readonly encryptedPayloadCid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityAttestationRef'
     */
    readonly facilityAttestationRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsUrgent'
     */
    readonly isUrgent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderAttestationRef'
     */
    readonly providerAttestationRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ClinicalEncounterAttestation, ClinicalEncounterAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClinicalEncounterAttestation.Props = keyof ClinicalEncounterAttestation.Props,
  > = $Osdk.Instance<ClinicalEncounterAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClinicalEncounterAttestation.Props = keyof ClinicalEncounterAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ClinicalEncounterAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ClinicalEncounterAttestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ClinicalEncounterAttestation.ObjectSet;
    props: ClinicalEncounterAttestation.Props;
    linksType: ClinicalEncounterAttestation.Links;
    strictProps: ClinicalEncounterAttestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ClinicalEncounterAttestation';
    description: 'Encrypted PHI envelope recording a clinical encounter event with mandatory encryptedPayloadCid per G2 privacy invariant.';
    displayName: 'Clinical Encounter Attestation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      chronicCareRecords: $ObjectMetadata.Link<ChronicCareContinuityRecord, false>;
      facilityAttestations: $ObjectMetadata.Link<ClinicFacilityAttestation, true>;
      providerAttestations: $ObjectMetadata.Link<ProviderAttestation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EncounterTimestamp'
       */
      encounterTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EncounterType'
       */
      encounterType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EncryptedPayloadCid'
       */
      encryptedPayloadCid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityAttestationRef'
       */
      facilityAttestationRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUrgent'
       */
      isUrgent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderAttestationRef'
       */
      providerAttestationRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ClinicalEncounterAttestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ClinicalEncounterAttestation = {
  type: 'object',
  apiName: 'ClinicalEncounterAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ClinicalEncounterAttestation',
  },
} satisfies ClinicalEncounterAttestation & {
  internalDoNotUseMetadata: { rid: string };
} as ClinicalEncounterAttestation;
