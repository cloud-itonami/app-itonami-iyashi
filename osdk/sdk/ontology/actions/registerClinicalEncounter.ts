import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerClinicalEncounter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationConfirmed: {
      displayName: 'AttestationConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    encounterTimestamp: {
      displayName: 'EncounterTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    encounterType: {
      displayName: 'EncounterType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    encryptedPayloadCid: {
      displayName: 'EncryptedPayloadCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Creates a new clinical encounter attestation with encrypted PHI envelope and validation digest binding.
   */
  export interface Params {
    readonly attestationConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encounterTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly encounterType: ActionParam.PrimitiveType<'string'>;

    readonly encryptedPayloadCid: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new clinical encounter attestation with encrypted PHI envelope and validation digest binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerClinicalEncounter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerClinicalEncounter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new clinical encounter attestation with encrypted PHI envelope and validation digest binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [attestationConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} encounterTimestamp
 * @param {ActionParam.PrimitiveType<"string">} encounterType
 * @param {ActionParam.PrimitiveType<"string">} encryptedPayloadCid
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerClinicalEncounter extends ActionDefinition<registerClinicalEncounter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerClinicalEncounter';
    description: 'Creates a new clinical encounter attestation with encrypted PHI envelope and validation digest binding.';
    displayName: 'Register Clinical Encounter';
    modifiedEntities: {
      ClinicalEncounterAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: registerClinicalEncounter.ParamsDefinition;
    rid: 'ri.action.register-clinical-encounter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-clinical-encounter';

    signatures: registerClinicalEncounter.Signatures;
  };
  apiName: 'registerClinicalEncounter';
  type: 'action';
  unsanitizedApiName: 'register-clinical-encounter';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerClinicalEncounter: registerClinicalEncounter = {
  apiName: 'registerClinicalEncounter',
  type: 'action',
  unsanitizedApiName: 'register-clinical-encounter',
  osdkMetadata: $osdkMetadata,
};
