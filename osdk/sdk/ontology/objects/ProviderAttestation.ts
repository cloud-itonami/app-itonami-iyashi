import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ClinicalEncounterAttestation } from './ClinicalEncounterAttestation.js';
import type { VaccinationAttestation } from './VaccinationAttestation.js';
import type { PhlebotomyAttestation } from './PhlebotomyAttestation.js';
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

export namespace ProviderAttestation {
  export type PropertyKeys =
    | 'attestationTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'licenseNumber'
    | 'providerName'
    | 'scopeOfPractice'
    | 'updatedAt'
    | 'validationDigest'
    | 'yearsOfService';

  export interface Links {
    readonly encounterRecords: $SingleLinkAccessor<ClinicalEncounterAttestation>;
    readonly phlebotomyRecords: $SingleLinkAccessor<PhlebotomyAttestation>;
    readonly vaccinationRecords: $SingleLinkAccessor<VaccinationAttestation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationTimestamp'
     */
    readonly attestationTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseNumber'
     */
    readonly licenseNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderName'
     */
    readonly providerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeOfPractice'
     */
    readonly scopeOfPractice: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YearsOfService'
     */
    readonly yearsOfService: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProviderAttestation, ProviderAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderAttestation.Props = keyof ProviderAttestation.Props,
  > = $Osdk.Instance<ProviderAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderAttestation.Props = keyof ProviderAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProviderAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProviderAttestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProviderAttestation.ObjectSet;
    props: ProviderAttestation.Props;
    linksType: ProviderAttestation.Links;
    strictProps: ProviderAttestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProviderAttestation';
    description: 'Lifecycle attestation for a clinical provider including credentials, scope of practice, and facility affiliations.';
    displayName: 'Provider Attestation';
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
      encounterRecords: $ObjectMetadata.Link<ClinicalEncounterAttestation, false>;
      phlebotomyRecords: $ObjectMetadata.Link<PhlebotomyAttestation, false>;
      vaccinationRecords: $ObjectMetadata.Link<VaccinationAttestation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationTimestamp'
       */
      attestationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseNumber'
       */
      licenseNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderName'
       */
      providerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeOfPractice'
       */
      scopeOfPractice: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YearsOfService'
       */
      yearsOfService: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.ProviderAttestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProviderAttestation = {
  type: 'object',
  apiName: 'ProviderAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProviderAttestation',
  },
} satisfies ProviderAttestation & { internalDoNotUseMetadata: { rid: string } } as ProviderAttestation;
