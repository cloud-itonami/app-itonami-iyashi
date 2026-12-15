import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateChronicCareContinuity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chronicConditionCode: {
      displayName: 'ChronicConditionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    continuityStatus: {
      displayName: 'ContinuityStatus';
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
    lastReviewTimestamp: {
      displayName: 'LastReviewTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    nextScheduledReview: {
      displayName: 'NextScheduledReview';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewCount: {
      displayName: 'ReviewCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Open a new chronic care continuity record for a patient condition, establishing the longitudinal review schedule.
   */
  export interface Params {
    readonly chronicConditionCode: ActionParam.PrimitiveType<'string'>;

    readonly continuityStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encryptedPayloadCid: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly nextScheduledReview?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new chronic care continuity record for a patient condition, establishing the longitudinal review schedule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateChronicCareContinuity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateChronicCareContinuity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new chronic care continuity record for a patient condition, establishing the longitudinal review schedule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chronicConditionCode
 * @param {ActionParam.PrimitiveType<"string">} [continuityStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} encryptedPayloadCid
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastReviewTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextScheduledReview]
 * @param {ActionParam.PrimitiveType<"integer">} [reviewCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateChronicCareContinuity extends ActionDefinition<initiateChronicCareContinuity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateChronicCareContinuity';
    description: 'Open a new chronic care continuity record for a patient condition, establishing the longitudinal review schedule.';
    displayName: 'Initiate Chronic Care Continuity';
    modifiedEntities: {
      ChronicCareContinuityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateChronicCareContinuity.ParamsDefinition;
    rid: 'ri.action.initiate-chronic-care-continuity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-chronic-care-continuity';

    signatures: initiateChronicCareContinuity.Signatures;
  };
  apiName: 'initiateChronicCareContinuity';
  type: 'action';
  unsanitizedApiName: 'initiate-chronic-care-continuity';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateChronicCareContinuity: initiateChronicCareContinuity = {
  apiName: 'initiateChronicCareContinuity',
  type: 'action',
  unsanitizedApiName: 'initiate-chronic-care-continuity',
  osdkMetadata: $osdkMetadata,
};
