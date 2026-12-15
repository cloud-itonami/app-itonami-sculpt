import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace toggleSymmetryAxis {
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
    mirrorX: {
      displayName: 'MirrorX';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    mirrorY: {
      displayName: 'MirrorY';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    mirrorZ: {
      displayName: 'MirrorZ';
      multiplicity: false;
      nullable: false;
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
   * Enable or disable mirroring along a specified axis (X, Y, or Z).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mirrorX: ActionParam.PrimitiveType<'boolean'>;

    readonly mirrorY: ActionParam.PrimitiveType<'boolean'>;

    readonly mirrorZ: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enable or disable mirroring along a specified axis (X, Y, or Z).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: toggleSymmetryAxis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<toggleSymmetryAxis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enable or disable mirroring along a specified axis (X, Y, or Z).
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
 * @param {ActionParam.PrimitiveType<"boolean">} mirrorX
 * @param {ActionParam.PrimitiveType<"boolean">} mirrorY
 * @param {ActionParam.PrimitiveType<"boolean">} mirrorZ
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface toggleSymmetryAxis extends ActionDefinition<toggleSymmetryAxis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'toggleSymmetryAxis';
    description: 'Enable or disable mirroring along a specified axis (X, Y, or Z).';
    displayName: 'Toggle Symmetry Axis';
    modifiedEntities: {
      SymmetrySetting: {
        created: true;
        modified: false;
      };
    };
    parameters: toggleSymmetryAxis.ParamsDefinition;
    rid: 'ri.action.toggle-symmetry-axis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'toggle-symmetry-axis';

    signatures: toggleSymmetryAxis.Signatures;
  };
  apiName: 'toggleSymmetryAxis';
  type: 'action';
  unsanitizedApiName: 'toggle-symmetry-axis';
  osdkMetadata: typeof $osdkMetadata;
}

export const toggleSymmetryAxis: toggleSymmetryAxis = {
  apiName: 'toggleSymmetryAxis',
  type: 'action',
  unsanitizedApiName: 'toggle-symmetry-axis',
  osdkMetadata: $osdkMetadata,
};
