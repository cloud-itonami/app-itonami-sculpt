import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMaskState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastMaskOperation: {
      displayName: 'LastMaskOperation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maskedVertexCount: {
      displayName: 'MaskedVertexCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unmaskedVertexCount: {
      displayName: 'UnmaskedVertexCount';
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
   * Apply a mask operation (clear, invert, grow, shrink, blur, sharpen) and update vertex counts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastMaskOperation: ActionParam.PrimitiveType<'string'>;

    readonly maskedVertexCount: ActionParam.PrimitiveType<'integer'>;

    readonly unmaskedVertexCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a mask operation (clear, invert, grow, shrink, blur, sharpen) and update vertex counts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMaskState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMaskState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a mask operation (clear, invert, grow, shrink, blur, sharpen) and update vertex counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lastMaskOperation
 * @param {ActionParam.PrimitiveType<"integer">} maskedVertexCount
 * @param {ActionParam.PrimitiveType<"integer">} unmaskedVertexCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMaskState extends ActionDefinition<updateMaskState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMaskState';
    description: 'Apply a mask operation (clear, invert, grow, shrink, blur, sharpen) and update vertex counts.';
    displayName: 'Update Mask State';
    modifiedEntities: {
      MaskState: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMaskState.ParamsDefinition;
    rid: 'ri.action.update-mask-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-mask-state';

    signatures: updateMaskState.Signatures;
  };
  apiName: 'updateMaskState';
  type: 'action';
  unsanitizedApiName: 'update-mask-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMaskState: updateMaskState = {
  apiName: 'updateMaskState',
  type: 'action',
  unsanitizedApiName: 'update-mask-state',
  osdkMetadata: $osdkMetadata,
};
