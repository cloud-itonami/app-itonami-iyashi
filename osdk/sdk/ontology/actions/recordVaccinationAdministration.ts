import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordVaccinationAdministration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    administrationTimestamp: {
      displayName: 'AdministrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    adverseEventReported: {
      displayName: 'AdverseEventReported';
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
    doseNumber: {
      displayName: 'DoseNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    lotNumber: {
      displayName: 'LotNumber';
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
    vaccineCode: {
      displayName: 'VaccineCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a vaccination event with lot tracking, dose numbering, and adverse event flag.
   */
  export interface Params {
    readonly administrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly adverseEventReported?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly doseNumber?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lotNumber: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly vaccineCode: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a vaccination event with lot tracking, dose numbering, and adverse event flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordVaccinationAdministration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordVaccinationAdministration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a vaccination event with lot tracking, dose numbering, and adverse event flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} administrationTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [adverseEventReported]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [doseNumber]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lotNumber
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} vaccineCode
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordVaccinationAdministration extends ActionDefinition<recordVaccinationAdministration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordVaccinationAdministration';
    description: 'Logs a vaccination event with lot tracking, dose numbering, and adverse event flag.';
    displayName: 'Record Vaccination Administration';
    modifiedEntities: {
      VaccinationAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordVaccinationAdministration.ParamsDefinition;
    rid: 'ri.action.record-vaccination-administration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-vaccination-administration';

    signatures: recordVaccinationAdministration.Signatures;
  };
  apiName: 'recordVaccinationAdministration';
  type: 'action';
  unsanitizedApiName: 'record-vaccination-administration';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordVaccinationAdministration: recordVaccinationAdministration = {
  apiName: 'recordVaccinationAdministration',
  type: 'action',
  unsanitizedApiName: 'record-vaccination-administration',
  osdkMetadata: $osdkMetadata,
};
