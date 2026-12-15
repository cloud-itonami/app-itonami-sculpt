import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-sculpt under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSculptProject = defineObject({
  apiName: "SculptProject",
  displayName: "Sculpt Project",
  pluralDisplayName: "Sculpt Projects",
  description: "A top-level sculpting document containing mesh data, layers, and brush history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    meshVertexCount: int(),
    meshFaceCount: int(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSculptLayer = defineObject({
  apiName: "SculptLayer",
  displayName: "Sculpt Layer",
  pluralDisplayName: "Sculpt Layers",
  description: "A named layer within a sculpt project that can receive brush strokes and be baked down.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    layerName: str(),
    layerIndex: int(),
    opacity: dbl(),
    isVisible: bool(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrushStroke = defineObject({
  apiName: "BrushStroke",
  displayName: "Brush Stroke",
  pluralDisplayName: "Brush Strokes",
  description: "A single brush stroke applied to a sculpt layer, recording tool parameters and affected vertices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    toolType: str(),
    radius: dbl(),
    strength: dbl(),
    strokeSpacing: dbl(),
    appliedAt: ts(),
    affectedVertexCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTopologyOperation = defineObject({
  apiName: "TopologyOperation",
  displayName: "Topology Operation",
  pluralDisplayName: "Topology Operations",
  description: "A mesh topology transformation such as remesh, subdivide, repair, or hole fill.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    cellSize: dbl(),
    preVertexCount: int(),
    postVertexCount: int(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaskState = defineObject({
  apiName: "MaskState",
  displayName: "Mask State",
  pluralDisplayName: "Mask States",
  description: "Vertex masking state for a sculpt project, tracking masked and unmasked vertex counts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maskedVertexCount: int(),
    unmaskedVertexCount: int(),
    lastMaskOperation: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSymmetrySetting = defineObject({
  apiName: "SymmetrySetting",
  displayName: "Symmetry Setting",
  pluralDisplayName: "Symmetry Settings",
  description: "Axis-aligned symmetry configuration for brush operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mirrorX: bool(),
    mirrorY: bool(),
    mirrorZ: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsLayer = defineLink({
  apiName: "projectContainsLayer",
  one: {
    object: objSculptProject,
    metadata: {
      apiName: "layers",
      displayName: "layers",
      pluralDisplayName: "layers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptLayer,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLayerReceivesStroke = defineLink({
  apiName: "layerReceivesStroke",
  one: {
    object: objSculptLayer,
    metadata: {
      apiName: "strokes",
      displayName: "strokes",
      pluralDisplayName: "strokes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrushStroke,
    metadata: {
      apiName: "appliedLayer",
      displayName: "appliedLayer",
      pluralDisplayName: "appliedLayer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasTopologyHistory = defineLink({
  apiName: "projectHasTopologyHistory",
  one: {
    object: objSculptProject,
    metadata: {
      apiName: "topologyOperations",
      displayName: "topologyOperations",
      pluralDisplayName: "topologyOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTopologyOperation,
    metadata: {
      apiName: "sourceProject",
      displayName: "sourceProject",
      pluralDisplayName: "sourceProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectTracksMaskState = defineLink({
  apiName: "projectTracksMaskState",
  one: {
    object: objSculptProject,
    metadata: {
      apiName: "maskState",
      displayName: "maskState",
      pluralDisplayName: "maskState",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaskState,
    metadata: {
      apiName: "trackedProject",
      displayName: "trackedProject",
      pluralDisplayName: "trackedProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectUsesSymmetry = defineLink({
  apiName: "projectUsesSymmetry",
  one: {
    object: objSculptProject,
    metadata: {
      apiName: "symmetrySetting",
      displayName: "symmetrySetting",
      pluralDisplayName: "symmetrySetting",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSymmetrySetting,
    metadata: {
      apiName: "appliedProject",
      displayName: "appliedProject",
      pluralDisplayName: "appliedProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateSculptProject = defineCreateObjectAction({
  objectType: objSculptProject,
  apiName: "create-sculpt-project",
  displayName: "Create Sculpt Project",
  description: "Initialize a new sculpt project with a base mesh and default layer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    meshVertexCount: reqInt(),
    meshFaceCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddSculptLayer = defineCreateObjectAction({
  objectType: objSculptLayer,
  apiName: "add-sculpt-layer",
  displayName: "Add Sculpt Layer",
  description: "Append a new named layer to the active sculpt project at the top of the stack.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    layerName: reqStr(),
    layerIndex: reqInt(),
    opacity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyBrushStroke = defineCreateObjectAction({
  objectType: objBrushStroke,
  apiName: "apply-brush-stroke",
  displayName: "Apply Brush Stroke",
  description: "Record a brush stroke with tool parameters onto the currently active layer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    toolType: reqStr(),
    radius: reqDbl(),
    strength: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteTopologyOperation = defineCreateObjectAction({
  objectType: objTopologyOperation,
  apiName: "execute-topology-operation",
  displayName: "Execute Topology Operation",
  description: "Run a mesh topology transformation (remesh, subdivide, repair, or hole fill) and record results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    cellSize: reqDbl(),
    preVertexCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMaskState = defineCreateObjectAction({
  objectType: objMaskState,
  apiName: "update-mask-state",
  displayName: "Update Mask State",
  description: "Apply a mask operation (clear, invert, grow, shrink, blur, sharpen) and update vertex counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maskedVertexCount: reqInt(),
    unmaskedVertexCount: reqInt(),
    lastMaskOperation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleSymmetryAxis = defineCreateObjectAction({
  objectType: objSymmetrySetting,
  apiName: "toggle-symmetry-axis",
  displayName: "Toggle Symmetry Axis",
  description: "Enable or disable mirroring along a specified axis (X, Y, or Z).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mirrorX: reqBool(),
    mirrorY: reqBool(),
    mirrorZ: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
