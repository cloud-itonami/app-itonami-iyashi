import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewFacilityAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationExpiry: {
      displayName: 'AttestationExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    capacityTier: {
      displayName: 'CapacityTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityAddress: {
      displayName: 'FacilityAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityName: {
      displayName: 'FacilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Re-validate and extend the expiry timestamp of a clinic facility attestation after compliance review.
   */
  export interface Params {
    readonly attestationExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly attestationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly capacityTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityAddress: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-validate and extend the expiry timestamp of a clinic facility attestation after compliance review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewFacilityAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewFacilityAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-validate and extend the expiry timestamp of a clinic facility attestation after compliance review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationExpiry]
 * @param {ActionParam.PrimitiveType<"timestamp">} attestationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [capacityTier]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityAddress
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewFacilityAttestation extends ActionDefinition<renewFacilityAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewFacilityAttestation';
    description: 'Re-validate and extend the expiry timestamp of a clinic facility attestation after compliance review.';
    displayName: 'Renew Facility Attestation';
    modifiedEntities: {
      ClinicFacilityAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: renewFacilityAttestation.ParamsDefinition;
    rid: 'ri.action.renew-facility-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-facility-attestation';

    signatures: renewFacilityAttestation.Signatures;
  };
  apiName: 'renewFacilityAttestation';
  type: 'action';
  unsanitizedApiName: 'renew-facility-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewFacilityAttestation: renewFacilityAttestation = {
  apiName: 'renewFacilityAttestation',
  type: 'action',
  unsanitizedApiName: 'renew-facility-attestation',
  osdkMetadata: $osdkMetadata,
};
