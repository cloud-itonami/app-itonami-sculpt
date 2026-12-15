import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createSculptProject {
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
    isArchived: {
      displayName: 'IsArchived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meshFaceCount: {
      displayName: 'MeshFaceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    meshVertexCount: {
      displayName: 'MeshVertexCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    projectName: {
      displayName: 'ProjectName';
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
   * Initialize a new sculpt project with a base mesh and default layer.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meshFaceCount: ActionParam.PrimitiveType<'integer'>;

    readonly meshVertexCount: ActionParam.PrimitiveType<'integer'>;

    readonly projectName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initialize a new sculpt project with a base mesh and default layer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createSculptProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createSculptProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initialize a new sculpt project with a base mesh and default layer.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchived]
 * @param {ActionParam.PrimitiveType<"integer">} meshFaceCount
 * @param {ActionParam.PrimitiveType<"integer">} meshVertexCount
 * @param {ActionParam.PrimitiveType<"string">} projectName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createSculptProject extends ActionDefinition<createSculptProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createSculptProject';
    description: 'Initialize a new sculpt project with a base mesh and default layer.';
    displayName: 'Create Sculpt Project';
    modifiedEntities: {
      SculptProject: {
        created: true;
        modified: false;
      };
    };
    parameters: createSculptProject.ParamsDefinition;
    rid: 'ri.action.create-sculpt-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-sculpt-project';

    signatures: createSculptProject.Signatures;
  };
  apiName: 'createSculptProject';
  type: 'action';
  unsanitizedApiName: 'create-sculpt-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const createSculptProject: createSculptProject = {
  apiName: 'createSculptProject',
  type: 'action',
  unsanitizedApiName: 'create-sculpt-project',
  osdkMetadata: $osdkMetadata,
};
