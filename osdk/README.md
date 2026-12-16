<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sculpt — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sculpt-v1`
- **Display Name**: Kami Sculpt Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiSculptOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiSculptOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SculptProject` (PK: `entityId`) — Top-level sculpting document that owns layers, symmetry settings, and topology state.
- `SculptLayer` (PK: `entityId`) — A named layer within a sculpt project that can receive brush strokes, be baked down, or toggled for visibility.
- `BrushStroke` (PK: `entityId`) — A single brush application event recorded against a sculpt layer, capturing tool parameters and spatial data.
- `MaskState` (PK: `entityId`) — Vertex masking state for a sculpt project, tracking masked-vertex count and mask operations.
- `SymmetrySetting` (PK: `entityId`) — Per-axis symmetry configuration (X, Y, Z mirroring) for a sculpt project.
- `TopologyOperation` (PK: `entityId`) — A mesh topology operation (remesh, repair, diagnostic) executed against a sculpt project.
