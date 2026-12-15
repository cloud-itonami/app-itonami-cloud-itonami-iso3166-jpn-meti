import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyExportControlledItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    classificationDate: {
      displayName: 'ClassificationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    controlCategory: {
      displayName: 'ControlCategory';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRestricted: {
      displayName: 'IsRestricted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCode: {
      displayName: 'ItemCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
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
   * Assign or update the FEFTA control category and risk level for an export-controlled item.
   */
  export interface Params {
    readonly classificationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly controlCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRestricted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCode: ActionParam.PrimitiveType<'string'>;

    readonly riskLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign or update the FEFTA control category and risk level for an export-controlled item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyExportControlledItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyExportControlledItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign or update the FEFTA control category and risk level for an export-controlled item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [classificationDate]
 * @param {ActionParam.PrimitiveType<"string">} controlCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRestricted]
 * @param {ActionParam.PrimitiveType<"string">} itemCode
 * @param {ActionParam.PrimitiveType<"integer">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyExportControlledItem extends ActionDefinition<classifyExportControlledItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyExportControlledItem';
    description: 'Assign or update the FEFTA control category and risk level for an export-controlled item.';
    displayName: 'Classify Export-Controlled Item';
    modifiedEntities: {
      ExportControlledItem: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyExportControlledItem.ParamsDefinition;
    rid: 'ri.action.classify-export-controlled-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-export-controlled-item';

    signatures: classifyExportControlledItem.Signatures;
  };
  apiName: 'classifyExportControlledItem';
  type: 'action';
  unsanitizedApiName: 'classify-export-controlled-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyExportControlledItem: classifyExportControlledItem = {
  apiName: 'classifyExportControlledItem',
  type: 'action',
  unsanitizedApiName: 'classify-export-controlled-item',
  osdkMetadata: $osdkMetadata,
};
