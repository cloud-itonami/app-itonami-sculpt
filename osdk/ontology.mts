import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSculptProject = defineObject({
  apiName: "SculptProject",
  displayName: "Sculpt Project",
  pluralDisplayName: "Sculpt Projects",
  description: "Top-level sculpting document that owns layers, symmetry settings, and topology state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    meshVertexCount: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSculptLayer = defineObject({
  apiName: "SculptLayer",
  displayName: "Sculpt Layer",
  pluralDisplayName: "Sculpt Layers",
  description: "A named layer within a sculpt project that can receive brush strokes, be baked down, or toggled for visibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    layerName: str(),
    layerIndex: int(),
    opacity: dbl(),
    isVisible: bool(),
    isBaked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrushStroke = defineObject({
  apiName: "BrushStroke",
  displayName: "Brush Stroke",
  pluralDisplayName: "Brush Strokes",
  description: "A single brush application event recorded against a sculpt layer, capturing tool parameters and spatial data.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaskState = defineObject({
  apiName: "MaskState",
  displayName: "Mask State",
  pluralDisplayName: "Mask States",
  description: "Vertex masking state for a sculpt project, tracking masked-vertex count and mask operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maskedVertexCount: int(),
    lastOperation: str(),
    isMaskActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSymmetrySetting = defineObject({
  apiName: "SymmetrySetting",
  displayName: "Symmetry Setting",
  pluralDisplayName: "Symmetry Settings",
  description: "Per-axis symmetry configuration (X, Y, Z mirroring) for a sculpt project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    axisXenabled: bool(),
    axisYenabled: bool(),
    axisZenabled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTopologyOperation = defineObject({
  apiName: "TopologyOperation",
  displayName: "Topology Operation",
  pluralDisplayName: "Topology Operations",
  description: "A mesh topology operation (remesh, repair, diagnostic) executed against a sculpt project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    targetVertexCount: int(),
    isCompleted: bool(),
    executedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasLayer = defineLink({
  apiName: "projectHasLayer",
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
      apiName: "targetLayer",
      displayName: "targetLayer",
      pluralDisplayName: "targetLayer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasMaskState = defineLink({
  apiName: "projectHasMaskState",
  one: {
    object: objSculptProject,
    metadata: {
      apiName: "maskStates",
      displayName: "maskStates",
      pluralDisplayName: "maskStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaskState,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasSymmetry = defineLink({
  apiName: "projectHasSymmetry",
  one: {
    object: objSculptProject,
    metadata: {
      apiName: "symmetrySettings",
      displayName: "symmetrySettings",
      pluralDisplayName: "symmetrySettings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSymmetrySetting,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasTopologyOp = defineLink({
  apiName: "projectHasTopologyOp",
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
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiSculptOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiSculptOntologyGovernedRecords",
      displayName: "kamiSculptOntologyGovernedRecords",
      pluralDisplayName: "kamiSculptOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptProject,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kamiSculptOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiSculptOntologyDomainItems",
      displayName: "kamiSculptOntologyDomainItems",
      pluralDisplayName: "kamiSculptOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateSculptProject = defineCreateObjectAction({
  objectType: objSculptProject,
  apiName: "create-sculpt-project",
  displayName: "Create Sculpt Project",
  description: "Initialize a new sculpting document with a base mesh and default layer stack.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    meshVertexCount: reqInt(),
    isActive: reqBool(),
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
  description: "Append a new named layer to the project's layer stack at the specified index.",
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
  description: "Record a brush stroke event with tool parameters against the active layer.",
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

export const actionToggleSymmetryAxis = defineCreateObjectAction({
  objectType: objSymmetrySetting,
  apiName: "toggle-symmetry-axis",
  displayName: "Toggle Symmetry Axis",
  description: "Enable or disable mirroring on a specified axis (X, Y, or Z).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    axisXenabled: reqBool(),
    axisYenabled: reqBool(),
    axisZenabled: reqBool(),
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
  description: "Apply a mask operation (clear, invert, grow, shrink, blur, sharpen) and update masked-vertex count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maskedVertexCount: reqInt(),
    lastOperation: reqStr(),
    isMaskActive: reqBool(),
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
  description: "Run a mesh topology operation (remesh, repair, or diagnose) against the project mesh.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    targetVertexCount: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
