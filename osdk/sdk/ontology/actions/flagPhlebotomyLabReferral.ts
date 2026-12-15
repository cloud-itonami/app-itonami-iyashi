import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagPhlebotomyLabReferral {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drawTimestamp: {
      displayName: 'DrawTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drawType: {
      displayName: 'DrawType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLabReferralSent: {
      displayName: 'IsLabReferralSent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    specimenContainerType: {
      displayName: 'SpecimenContainerType';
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
    volumeMl: {
      displayName: 'VolumeMl';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Mark a phlebotomy specimen as referred to the mitate (diagnosis) care tier for laboratory processing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drawTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly drawType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLabReferralSent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly specimenContainerType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeMl: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a phlebotomy specimen as referred to the mitate (diagnosis) care tier for laboratory processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagPhlebotomyLabReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagPhlebotomyLabReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a phlebotomy specimen as referred to the mitate (diagnosis) care tier for laboratory processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} drawTimestamp
 * @param {ActionParam.PrimitiveType<"string">} drawType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLabReferralSent]
 * @param {ActionParam.PrimitiveType<"string">} [specimenContainerType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volumeMl
 */
export interface flagPhlebotomyLabReferral extends ActionDefinition<flagPhlebotomyLabReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagPhlebotomyLabReferral';
    description: 'Mark a phlebotomy specimen as referred to the mitate (diagnosis) care tier for laboratory processing.';
    displayName: 'Flag Phlebotomy Lab Referral';
    modifiedEntities: {
      PhlebotomyAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: flagPhlebotomyLabReferral.ParamsDefinition;
    rid: 'ri.action.flag-phlebotomy-lab-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-phlebotomy-lab-referral';

    signatures: flagPhlebotomyLabReferral.Signatures;
  };
  apiName: 'flagPhlebotomyLabReferral';
  type: 'action';
  unsanitizedApiName: 'flag-phlebotomy-lab-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagPhlebotomyLabReferral: flagPhlebotomyLabReferral = {
  apiName: 'flagPhlebotomyLabReferral',
  type: 'action',
  unsanitizedApiName: 'flag-phlebotomy-lab-referral',
  osdkMetadata: $osdkMetadata,
};
