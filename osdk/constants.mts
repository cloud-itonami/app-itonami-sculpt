export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sculpt" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sculpt-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamisculptworkspace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSculpt" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Sculpt Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kami digital-clay sculpting workspace, modelling sculpt projects, brush strokes, layers, mesh topology operations, and masking state." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-sculpt-workspace-osdk/1" as const;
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
  "TopologyOperation": "entityId",
  "MaskState": "entityId",
  "SymmetrySetting": "entityId"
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
  "execute-topology-operation": {
    "objectType": "TopologyOperation",
    "primaryKey": "entityId"
  },
  "update-mask-state": {
    "objectType": "MaskState",
    "primaryKey": "entityId"
  },
  "toggle-symmetry-axis": {
    "objectType": "SymmetrySetting",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
