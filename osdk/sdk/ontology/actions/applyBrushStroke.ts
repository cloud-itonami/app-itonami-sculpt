import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyBrushStroke {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedAt: {
      displayName: 'AppliedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    radius: {
      displayName: 'Radius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    strength: {
      displayName: 'Strength';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    strokeSpacing: {
      displayName: 'StrokeSpacing';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    toolType: {
      displayName: 'ToolType';
      multiplicity: false;
      nullable: false;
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
   * Record a brush stroke event with tool parameters against the active layer.
   */
  export interface Params {
    readonly appliedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly radius: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly strength: ActionParam.PrimitiveType<'double'>;

    readonly strokeSpacing?: ActionParam.PrimitiveType<'double'> | null;

    readonly toolType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a brush stroke event with tool parameters against the active layer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyBrushStroke.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyBrushStroke.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a brush stroke event with tool parameters against the active layer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appliedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} radius
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} strength
 * @param {ActionParam.PrimitiveType<"double">} [strokeSpacing]
 * @param {ActionParam.PrimitiveType<"string">} toolType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyBrushStroke extends ActionDefinition<applyBrushStroke.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyBrushStroke';
    description: 'Record a brush stroke event with tool parameters against the active layer.';
    displayName: 'Apply Brush Stroke';
    modifiedEntities: {
      BrushStroke: {
        created: true;
        modified: false;
      };
    };
    parameters: applyBrushStroke.ParamsDefinition;
    rid: 'ri.action.apply-brush-stroke';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-brush-stroke';

    signatures: applyBrushStroke.Signatures;
  };
  apiName: 'applyBrushStroke';
  type: 'action';
  unsanitizedApiName: 'apply-brush-stroke';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyBrushStroke: applyBrushStroke = {
  apiName: 'applyBrushStroke',
  type: 'action',
  unsanitizedApiName: 'apply-brush-stroke',
  osdkMetadata: $osdkMetadata,
};
