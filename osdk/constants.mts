export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sculpt" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sculpt-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamisculptontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSculpt" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Sculpt Ontology" as const;
export const ONTOLOGY_SUMMARY = "Digital-clay sculpting domain ontology covering projects, layers, brush strokes, masking, symmetry, and topology operations for the kami-engine-sculpt WebGPU workspace." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kamiSculptOntologyToRepositoryAnchor",
    "fromObject": "SculptProject",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kamiSculptOntologyToCanonicalParent",
    "fromObject": "SculptProject",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-sculpt-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SculptProject": "entityId",
  "SculptLayer": "entityId",
  "BrushStroke": "entityId",
  "MaskState": "entityId",
  "SymmetrySetting": "entityId",
  "TopologyOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-sculpt-project": {
    "objectType": "SculptProject",
    "primaryKey": "entityId"
  },
  "add-sculpt-layer": {
    "objectType": "SculptLayer",
    "primaryKey": "entityId"
  },
  "apply-brush-stroke": {
    "objectType": "BrushStroke",
    "primaryKey": "entityId"
  },
  "toggle-symmetry-axis": {
    "objectType": "SymmetrySetting",
    "primaryKey": "entityId"
  },
  "update-mask-state": {
    "objectType": "MaskState",
    "primaryKey": "entityId"
  },
  "execute-topology-operation": {
    "objectType": "TopologyOperation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
