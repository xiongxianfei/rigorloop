# Architecture Design

Starting with version 3, RigorLoop distributes only the complete `skills/` directory. The record CLI remains repository-local. Adapter production, installation and registry publication descriptions apply to earlier releases.

The [2026-10-18 workflow refinement](../requirements/sources.md#src-simplified-design-workflow) removes mandatory requirement, design and delivery approvals while retaining final independent whole-change review and Verify. Current owner-selected bases are distinct from approval; earlier assessment accounts below keep their original scope.

[Architecture composition](composition.md) owns integrated acceptance and shared policy; [definition ownership](../support/ownership.md) locates detailed contracts under their accountable Modules. The former document hierarchy is retired. Entity status and scoped implementation qualifications below retain their declared meaning; relocation grants no new approval.

This is proposed target architecture for the REM refactor. [Architecture Design](../../rem/methods/architecture-design.md) covers logical responsibilities and material physical/software realization; [Architecture Allocation](../../rem/methods/architecture-allocation.md) develops its logical assignments.
The [REM architecture model](../../rem/models/architecture-design.md) owns the reusable semantics; the [application profile](../support/README.md) defines the record shapes.
Each Module or Interface has a descriptive owner directory containing its logical JSON and optional `realization/` facets. Child Modules live in their parent's `modules/` collection; containment defines parentage once. The [4+1 views](views/README.md) derive Logical, Process, Development, Physical, and Scenario perspectives from those authoritative records.
Existing [System and runtime contracts](composition.md) retain their authority. Draft logical Modules are distinguished from attributed implementation observations and proposed realization choices.

## Implementation entry points

Use these current source boundaries for orientation, then inspect the relevant implementation. The architecture definitions below distinguish proposed design from observed realization; navigation alone establishes no runtime or review result.

| Area | Source and responsibility |
| --- | --- |
| Local executable | [CLI entry](../../packages/rigorloop/dist/bin/rigorloop.js) dispatches operational and diagnostic commands. The tracked implementation is under `packages/rigorloop/dist/`; there is no separate source tree. |
| State | [Operational store](../../packages/rigorloop/dist/lib/operational-store.js) owns project-local SQLite access. Engineering definitions and stable plans remain files. |
| Skills and routing | [Canonical skills](../../skills/) supply portable guidance. [Route](../../skills/route/SKILL.md) interprets authorized next work; the CLI supplies deterministic context and persistence. Skills do not write SQL. |
| Validation and packaging | [Essential runner](../../scripts/ci.sh) invokes native tests; [Validation](../support/validation.md) owns current sources and coverage limits. [Skill validation](../../scripts/validate-skills.py) checks the complete directory and its resources. |
| Release | [Release design](modules/MOD-019-product-delivery/modules/MOD-015-product-release-coordination/release.md) owns identity and public-observation requirements. |

## Scope and approach

The [Logical view](views/browser/index.html#overview) derives direct Function allocations from the model. Parent Modules summarize their descendants. A Function’s own record identifies its accountable Module or explains an outstanding allocation.

The first detailed example covered six IR-001 Scenarios, five SRs and the shared SR-012 interpretation responsibility. The [published-product extension](../requirements/published-products.md) added command execution, records, guided work, packaging, installation and release. The [CLI cooperation view](views/browser/index.html#cooperation) traces the selected SR-040–047 criteria to participating Modules and Interfaces.
MOD-010, MOD-011, IF-003 and IF-004 contain the first realization facets, projected into the [Process](views/browser/index.html#process), [Development](views/browser/index.html#development), and [Physical](views/browser/index.html#physical) views. The [Scenario view](views/browser/index.html#scenarios) connects SCN-019, SCN-046, SCN-047, SCN-053, and SCN-066 to obligations, behavior, and explicitly selected contracts. The original 14 CLI facets retain their source mappings, shared process/package, storage, concrete bindings, and technology choices. MOD-012's software facet catalogs public skill entries; IF-004's interaction facet catalogs public commands. MOD-013, MOD-014, and IF-006 add bounded product production, candidate placement, and installation observations. The [shared browser](views/browser/index.html) discovers applicable facets from the validated model. Observed names and implementation facts remain distinct from proposed logical correspondence and unperformed build or platform qualification.

Development's [Test architecture](views/browser/index.html#development/testing) shows nine source-observed groups assessing CLI, record persistence, package production and installation. Their software facets retain coverage contracts, boundaries, fixtures, execution dependencies and prerequisites separately from implementation mappings. Shared execution tooling retains its Validation contract owner; its REM Module allocation remains an explicit gap, and test existence supplies no passing evidence.

The Scenario view begins with stakeholder outcomes. Its [publication](views/browser/index.html#scenario/SCN-046) and [recovery](views/browser/index.html#scenario/SCN-047) pilots select relevant existing criteria and architecture details for each expected, alternative and failure outcome. Exact accountability, Interface provider context and source qualifications remain visible. The other selected Scenarios retain their outcomes and broad traceability while detailed selections remain undeveloped; related tests provide context until an outcome-specific coverage argument and applicable evidence are established.
The added contracts define bounded cooperation. Baseline state-control now has the bounded SR-020–024 design linked below. Specialist guidance outside adopted model authoring, further release cooperation and other unassessed requirements retain their owning limits.
This distinction permits a whole-system map without claiming that every interaction or obligation has already been designed.

The work proceeds through whole-system responsibility grouping, the IR-001 walkthrough, Interface and AR derivation, independent semantic review, and focused structural checks.
Review checks the composed SR outcomes as well as individual allocations. Schemas and cross-file checks protect record shape, identity, naming, containment, and references; they cannot prove architectural adequacy or runtime behavior.
The [source basis](../requirements/sources.md#src-architecture-pilot) records the selected choices and their limits.

## Responsibility map

| Parent responsibility | Child Modules | Scope |
| --- | --- | --- |
| [MOD-016 — Project model](modules/MOD-016-engineering-model-management/module.json) | MOD-001–004 | Coherent engineering definitions, authoring, conformance, and context |
| [MOD-017 — Change and quality control](modules/MOD-017-engineering-governance/module.json) | MOD-005–009 | Controlled engineering evolution, assurance, semantic authoring guidance, and learning |
| [MOD-018 — Skills and commands](modules/MOD-018-engineering-operations/module.json) | MOD-010–012 | Explicit command access, operational records, and published capability invocation guidance |
| [MOD-019 — Packaging and distribution](modules/MOD-019-product-delivery/module.json) | MOD-013–015 | Candidate production, verified installation, and coordinated release |

Each parent owns the broader responsibility described in its definition. The current Functions and ARs keep their existing child owners. The [Logical browser](views/browser/index.html) starts with these four parents and links to focused child and Interface pages. State authority and unique descendant allocations remain available on each Module; their detail pages retain complete inventories and provenance.

Interfaces form the collaboration graph across this containment tree. MOD-018 provides IF-004 as the accountable public command contract owner; MOD-010 supplies its command admission, dispatch, presentation, and receipt behavior, with MOD-011 retaining record publication and recovery. MOD-019 provides IF-006 as the accountable installation contract owner; MOD-014 retains the allocated installation behavior. MOD-012 consumes IF-004 and MOD-010 consumes IF-006. These parent-owned contracts need no descendant exposure. IF-001/002/003/005 remain internal to their parent boundaries with their existing providers. Further cross-group interactions require explicit design; parent grouping does not establish them.

MOD-016 provides IF-007 to MOD-005 for selected-state content and interpretation; MOD-005 retains Baseline identity, membership, and actual retention confirmation. MOD-017 provides IF-008 to MOD-012 for adopted model-authoring guidance, and IF-009/IF-010 to MOD-015 for action authority and evidence support. MOD-008, MOD-006, and MOD-007 retain their respective contributing behavior; MOD-015 retains exact-candidate qualification, sealing, publication, and outcome reporting. These contracts preserve all existing Function and AR allocations.

The following scope notes belong to the design passes described here. For present Function allocations and subsequent refinements, follow the Module or open its page in the [Logical view](views/browser/index.html#overview).

| Module | Responsibility | Scope of the earlier detailed design |
| --- | --- | --- |
| [MOD-001](modules/MOD-016-engineering-model-management/modules/MOD-001-engineering-model-storage/module.json) | Definition storage | IR-001 storage and IF-007 content contribution |
| [MOD-002](modules/MOD-016-engineering-model-management/modules/MOD-002-engineering-model-authoring/module.json) | Definition editing | IR-001 and shared interpretation pilot |
| [MOD-003](modules/MOD-016-engineering-model-management/modules/MOD-003-engineering-model-conformance/module.json) | Interpretation and validation | IF-002 declared-profile interpretation, whole-model diagnostics and isolated migration preparation; IF-007 interpretation contribution |
| [MOD-004](modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/module.json) | Views and traceability | IR-001 and shared interpretation pilot |
| [MOD-005](modules/MOD-017-engineering-governance/modules/MOD-005-engineering-baseline-management/module.json) | Model baselines | IF-007 inspection, IF-015 custody/recovery and IF-016 action basis; SR-020–022 through AR-070/072/073 |
| [MOD-006](modules/MOD-017-engineering-governance/modules/MOD-006-engineering-change-control/module.json) | Change control | IF-009 authority and IF-011 work/adoption contributions; IF-016 state preparation and SR-023/024 AR-074/075; SR-006/007 resumption and authority under AR-077/078 |
| [MOD-007](modules/MOD-017-engineering-governance/modules/MOD-007-engineering-verification-and-assurance/module.json) | Review and verification | IF-010 evidence support; IF-014 assurance preparation and AR-062–066 under IR-004; runtime qualification remains separate |
| [MOD-008](modules/MOD-017-engineering-governance/modules/MOD-008-engineering-authoring-guidance/module.json) | Authoring guidance | IF-008 canonical authoring guidance; selected workflow method ARs |
| [MOD-009](modules/MOD-017-engineering-governance/modules/MOD-009-engineering-learning/module.json) | Lessons and improvement | Interfaces and ARs deferred |
| [MOD-010](modules/MOD-018-engineering-operations/modules/MOD-010-engineering-command-interface/module.json) | Command handling | IR-008 CLI allocation and interaction walkthrough |
| [MOD-011](modules/MOD-018-engineering-operations/modules/MOD-011-operational-record-persistence/module.json) | Work record storage | IR-008 CLI allocation and selected workflow-record preservation AR; successor semantic schema defined in the Module-owned contract |
| [MOD-012](modules/MOD-018-engineering-operations/modules/MOD-012-published-engineering-capability-guidance/module.json) | Skill procedures | IF-004 and IF-008–011 consumer; selected requirement-first workflow allocation |
| [MOD-013](modules/MOD-019-product-delivery/modules/MOD-013-product-package-production/module.json) | Package production | Product artifact contract and workflow distribution AR; wider product allocation deferred |
| [MOD-014](modules/MOD-019-product-delivery/modules/MOD-014-verified-skill-installation/module.json) | Skill installation | Installation contribution and workflow replacement AR; explicit obsolete-unit handling defined in the Module-owned contract |
| [MOD-015](modules/MOD-019-product-delivery/modules/MOD-015-product-release-coordination/module.json) | Release coordination | IF-005, IF-009, and IF-010 consumer; remaining release cooperation and ARs deferred |

Each Module describes purpose, responsibilities, owned information or state, boundary exclusions, Interface participation, and design limits.
Content custody, authority over meaning, checking, and presentation are distinguished so they do not become competing authoritative copies of the same engineering fact.

## IR-001 interaction boundaries

[Definition storage](modules/MOD-016-engineering-model-management/modules/MOD-001-engineering-model-storage/README.md) owns current-knowledge custody and rationale association. [Definition editing](modules/MOD-016-engineering-model-management/modules/MOD-002-engineering-model-authoring/README.md#same-entity-revision) owns supported identity-preserving revisions; [Views and traceability](modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/README.md#current-definition-and-rationale-presentation) owns the distinct reader outcomes. These contracts refine the original pilot using its existing SRs, ARs, Functions and Interfaces.

```mermaid
flowchart LR
    Authoring["MOD-002: Definition editing"]
    Context["MOD-004: Views and traceability"]
    Storage["MOD-001: Definition storage"]
    Conformance["MOD-003: Interpretation and validation"]
    Authoring -->|"consumes IF-001"| Storage
    Context -->|"consumes IF-001"| Storage
    Authoring -->|"consumes IF-002"| Conformance
    Storage -->|"consumes IF-002"| Conformance
```

Arrows show consumption of a provider's contract, not a transport or execution technology.
The [Interface index](interfaces/README.md) derives providers and consumers from Module records and links to their contracts.

Storage acquires raw content and the selected state's declared profile material before requesting interpretation.
Conformance interprets those supplied inputs; it does not recursively request interpreted storage access to discover the rules needed for that same interpretation.
Identity checking receives the complete relevant candidate view and its state/scope. Retention checks that the candidate and selected basis still match; a preliminary check cannot justify a changed candidate or overwriting intervening work.
Consumers preserve the selected state across definition, reference, and rationale reads. They cannot merge independently reselected versions of “current” into a supposedly complete account.

The owning contracts now define logical participant inputs, local custody, candidate handling and derived presentation. Callable authoring adapters remain separately qualified. Authorization determination and Baseline establishment retain their Governance owners; requests supply applicable authority, and neither storage nor conformance creates it.
The walkthrough specifies responsibility composition, not an executable call sequence. Governed Scenarios remain black-box records.

## Scenario walkthrough

| Scenario | Responsibility composition | Required observation and failure boundary |
| --- | --- | --- |
| SCN-001 — Retrieve a saved definition in a later session | MOD-001 resolves and retrieves through IF-001; MOD-003 interprets supplied state under IF-002; MOD-004 presents the definition. | Saved identity, type, content, state, and scope are identifiable without the original conversation. Unavailable, unsupported, partial, or failed access cannot become complete success or an implicit different-state read. |
| SCN-002 — Evolve an entity while retaining its identity | MOD-002 prepares the same-entity revision; MOD-003 checks candidate identities; MOD-001 retains against the same expected basis. | Names, locations, and content may change while identity and reference designation persist. Conflicts, changed bases, semantic reparenting, and unsupported split/merge operations are distinguished from successful revision. |
| SCN-003 — Understand the current definition and applicable decision rationale | MOD-004 composes MOD-001 definition, required-reference, and rationale results for one selected state. | Current meaning is understandable without replaying Changes. Required context gaps, optional missing history, and unresolved rationale applicability remain separate. |
| SCN-004 — Recognize unavailable or incomplete engineering knowledge | MOD-001 and MOD-003 preserve scoped diagnostics; MOD-004 presents those distinctions. | A clear gap explanation can satisfy this diagnostic Scenario. Hiding or misclassifying the gap fails it. Complete definition content and incomplete rationale are reported separately. |
| SCN-005 — Save an engineering definition for later sessions | MOD-001 checks supported supplied content and complete identity scope with MOD-003 before confirmed retention through IF-001. | A confirmed save survives session termination. Invalid, unchecked, unsupported, stale, or indeterminate retention cannot be reported as complete accepted content. Known partial effects remain explicit. |
| SCN-006 — Record decision rationale for a current engineering definition | MOD-001 retains supplied reasoning and its state-scoped association through IF-001; later access is available to MOD-004. | Recorded context, choice, rationale, alternatives, and consequences remain accessible while relied on, even after Change explanation cleanup. Missing details, failed retention, and a changed definition cannot silently produce a complete applicable association. |

These rows interpret the [governed IR-001 Scenarios](../requirements/scenarios/README.md), without adding Scenario fields or identities.
Canonical Function definitions and Interface operations retain their behavior; the linked owning Module contracts specify custody, same-entity candidate scope and current-context realization.

IR-001's direct outcome is a later engineer, reviewer or agent who can retrieve the retained current definition, identify its meaning and inspect its applicable reasoning without the original session. The composition requires coherent storage and interpretation, identity-preserving editing and explicit reader gaps together. An intact fresh-session read and a read with missing required context must both report their actual scope; neither a successful save nor the number of covered children establishes reader understanding by itself. Historical reconstruction and retirement remain IR-003, relationship analysis IR-002 and satisfaction judgments IR-004.

## Requirement and Function convergence

Open an SR in the [requirements tree](views/browser/index.html#requirements) to inspect its allocated obligations. Each AR links to the accountable Module and any constrained Functions.

This view is derived from AR containment and authored `allocated_to` / `constrains` relationships. Each AR's acceptance criteria explain its contribution to the SR.
Several ARs may converge on one Function, and one SR may require several accountable Modules. No one-to-one pairing is required.
AR-010 retains SR-012 as its sole parent under IR-005; using that shared responsibility here does not duplicate or reparent it.
The first pilot's ordinary and adverse outcomes were reviewed against SR-001 through SR-005. It does not claim full architecture coverage of SR-012 or the remaining IRs. The [CLI contribution table](views/browser/index.html#contributions) separately explains coverage of SR-040 through SR-047; cross-SR supporting contributions do not change any AR's containment parent.

## Review and validation

The parent-boundary contract record (historical operational reference; original assessment unavailable in the current tree) identifies the current four-Interface addition and selected Scenario scope. It retains the earlier record subjects and their conclusions.

The parent Interface ownership record (historical operational reference; original assessment unavailable in the current tree) explains the current IF-004/IF-006 provider assignments. It preserves child Function/AR ownership, realization observations, and the meaning of the earlier review subjects.

The browser consolidation record (historical operational reference; original assessment unavailable in the current tree) records the maintained presentation and recovery of retired view paths. The original browser-view record (historical operational reference; original assessment unavailable in the current tree) retains its earlier presentation and rendered checks. The Logical refinement record (historical operational reference; original assessment unavailable in the current tree) retains its earlier presentation and inspected collaboration scope. The Module hierarchy record (historical operational reference; original assessment unavailable in the current tree) retains its containment/exposure migration, preservation checks, and bounded review. Historical reviews below retain their original subjects.

The following review describes the earlier 139-entity architecture pilot and retains its original subject. The [published-product review](../requirements/published-products.md#review-and-validation) records the subsequent 247-entity extension. The CLI allocation review (historical operational reference; original assessment unavailable in the current tree) identifies its later historical subject and the checks run for that subject.

Independent semantic review assessed the nine proposed Module boundaries, 33 Function allocations, two Interface contracts, ten ARs, and the IR-001 walkthrough against SR-001 through SR-005 and shared SR-012.
One material finding was corrected: interpretation initially exposed the declared profile without the governing definitions required by SR-012/FUNC-012. IF-002 now returns those definitions or resolvable state-bound references; IF-001 preserves that context for consumers, and AR-010 includes the corresponding acceptance criterion. Independent rereview closed the finding with no remaining material issues in the bounded semantic subject.
The candidate identity view also explicitly distinguishes replacing the same original subject from omitting distinct entities that could expose a duplicate identity.

Separate independent inspection of the schemas and focused tests found no actionable structural-contract defect or meaningful missing negative coverage within the selected profile.
Independent documentation review reconciled the indexes, source ownership, draft scope, and allocation tables with the JSON records; it also reconstructed and confirmed the earlier system-analysis digest from `5cf0c7b6` without retargeting that historical review.
The following commands were actually run and passed:

```bash
python3 tests/engineering/validation/requirement_schema_tests.py
python3 tests/engineering/validation/system_design_schema_tests.py
python3 tests/engineering/validation/architecture_schema_tests.py
```

The requirement suite passed 13 tests, the system/model suite 18, and the architecture suite 11: 42 tests total.
The architecture suite validates independent positive/negative fixtures and current record shape, unique operation names, and pilot Interface participation. Shared model checks cover identities, naming, AR containment, typed links, and source IDs.
A direct preservation comparison against `5cf0c7b6` confirmed that all 118 previous entities retain their identities, requirement/behavior content, and prior provenance; only Function allocation disposition and appended architecture sources changed. All five previously existing schemas remain byte-for-byte unchanged.
Local Markdown path/anchor checks and whitespace inspection passed.

Review subject digest: `6e61f01d5419c623f7e846cf47218f672b57f5ebad2ee572947af9a09e11077e`. This SHA-256 covered the sorted repository-relative paths and SHA-256 content digests of all 139 entity JSON files then under `design/`, excluding schemas. It identifies the earlier pilot rather than the current extended model and does not replace the retained earlier system-analysis subject.

These are structural checks and a bounded design review. No CI or runtime verification ran; none of the AR acceptance criteria are claimed as executed product evidence. All new architecture/AR records and existing Function allocations remain `draft`; confirmed Scenarios retain their prior status.

## Remaining design scope

[IR-005 conformance and migration preparation](modules/MOD-016-engineering-model-management/modules/MOD-003-engineering-model-conformance/conformance-and-migration.md) defines whole-model rule diagnostics, distinct mechanical/judgment presentation and isolated profile-migration candidates through MOD-003 and internal IF-001/002. Existing AR-010 and new AR-067–069 preserve source-state meaning and separate controlled adoption.

[IR-004 assurance content](modules/MOD-017-engineering-governance/modules/MOD-007-engineering-verification-and-assurance/assurance-content.md) defines SR-025–029 through MOD-007, AR-062–066 and parent-owned IF-014 to MOD-012. Assessor-assisted preparation uses existing explicit command/storage retention and keeps actual observations, semantic judgment and authority distinct.

[The SCN-008 traversal design](modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/traversal.md) defines SR-009 through MOD-004/FUNC-009/AR-056 and parent-owned IF-013 to MOD-010. It preserves state capture and interpretation ownership in MOD-001/MOD-003. This is proposed design, not implemented traversal or impact analysis.

Extend the walkthrough to controlled model-migration adoption beyond IR-005 candidate preparation, controlled changes, and learning, and complete the selected baseline, assurance, guidance, and release slices beyond their current contract limits. Operational-record migration retains its separate MOD-011 contract; IR-005 preparation neither performs nor authorizes either adoption path.
Reconcile the existing Module boundaries as those interactions become concrete; the current map is a proposal, not a constraint requiring future obligations to fit it.
Define remaining Interfaces and ARs before claiming their architectural coverage.
The declared IR-008 SR acceptance outcomes now have a composed allocation argument. IF-008 supplies the adopted model-authoring guidance branch, while IF-009/IF-010 supply distinct authority and evidence inputs to release coordination. The selected SR-079–083 workflow cooperation and allocations are defined in [the owning composition and records](#requirement-first-workflow-composition). Complete remaining specialist cooperation and AR derivation outside that extension in IR-009 and IR-010, and reconcile remaining detailed legacy clauses before claiming complete product architecture migration. IF-007 supplies selected-state inspection; [state control](modules/MOD-017-engineering-governance/state-control.md) supplies SR-020–024 custody, recovery, transition and retirement cooperation through IF-015/016. [Change control](modules/MOD-017-engineering-governance/modules/MOD-006-engineering-change-control/README.md) supplies SR-006/007 resumption and authority through AR-077/078. [Operational maintenance](modules/MOD-018-engineering-operations/modules/MOD-011-operational-record-persistence/README.md#database-schema-backup-and-migration) supplies SR-074–077 through existing AR-052–055; whole-model adoption remains separate. MOD-011's operational record protocol remains distinct from MOD-001's proposed REM model storage; this analysis does not relax existing transaction guarantees or adopt the REM JSON profile as a public CLI format.
Realization mapping beyond the recorded CLI, skill catalog, production, and installation facets, complete runtime integration, adoption of new lifecycle states, and migration of existing product contracts require their own explicit design and evidence. The five-view browser record (historical operational reference; original assessment unavailable in the current tree) identifies the current bounded projection. Source mapping alone does not qualify builds, installation platforms, or the CLI implementation.

## Local operational-history reconciliation boundary

The [Scenario and SR refinement](../requirements/sources.md#src-local-operational-analysis) adds four explicitly unallocated Functions and revises recording obligations. At that earlier analysis, the v3 realization did not implement the replacement store. Current v2/v4 SQLite adoption is recorded in the scoped realization sources; [the SR-078 history Design](modules/MOD-018-engineering-operations/modules/MOD-011-operational-record-persistence/history-selection.md) now supplies FUNC-077 allocation, AR-086/087 and separate proposed IF-003/004 operations. History profile adoption and runtime qualification remain deferred. Historical contribution arguments for SR-042–045 no longer establish current criterion coverage. Architecture Allocation must reconcile these dependencies before implementation or storage activation; this analysis adds no new architecture entity.


## Requirement-first workflow composition

The accepted requirement basis for SR-079–083 is realized through existing Modules and refined Functions, with FUNC-078 under MOD-006 and IF-011 provided by MOD-017. No new workflow submodel is introduced. Entity JSON owns obligations, behavior and allocation; parent composition owns interactions; realization facets own proposed choices and rationale. Generated views project these sources and gain no separate approval authority.

| Composition owner | Owned detail |
| --- | --- |
| [Change and quality control, MOD-017](modules/MOD-017-engineering-governance/README.md) | Gate/attempt semantics, adoption and recovery; child state and direct allocations remain with their owners |
| [Skills and commands, MOD-018](modules/MOD-018-engineering-operations/README.md) | Specialist handoffs and guidance/command/persistence cooperation |
| [Packaging and distribution, MOD-019](modules/MOD-019-product-delivery/module.json) | Candidate production and bounded installation through child realization facets |

MOD-012 consumes Governance's distinct IF-008 methods, IF-009 authority, IF-010 assurance and IF-011 context/adoption contracts. MOD-008, MOD-006 and MOD-007 contribute their existing behavior without becoming duplicate providers. Within Operations, supported IF-004 requests reach MOD-010 and coherent publication uses MOD-011 through internal IF-003. Packaging and distribution's IF-005/006 supply candidate and installation facts; neither adopts policy nor establishes approval. Governance owns semantic decisions and persistence owns custody, without creating two authored copies.

| Data | Authority / custody | Persistence direction |
| --- | --- | --- |
| Current IR/SR/AR, Features, Scenarios, Functions, Modules, Interfaces and applicable rationale | Engineering model owners | Git-held current model |
| RR intake references, current work and assessments, findings, decisions, adoption disposition and Verify | Semantic Governance owners; operational custody MOD-011 | Current-handoff operational contract, realized directly in local SQLite; selected attachments remain outside the database |
| Large logs, reports and attachments | Evidence provenance references in operational records | Artifact store; no mandatory large DB blobs |
| Rendered context and architecture views | Derived | Rebuildable, not another source of approval |

AR-029–042 remain beneath their sole owning SR and directly allocated to existing Modules. SR-079–083 source entries own criterion-level allocation arguments; parent coverage is derived. These arguments do not establish implementation satisfaction. The browser contribution panel remains scoped to CLI allocations; workflow arguments are available in SR details without relabeling them as CLI evidence.

The [views guide](views/README.md#workflow-design-projections) locates the derived Logical, Process, Development, Physical and Scenario information. [System test design](../support/test-design/system-test-design.md#additional-integrated-scenarios) owns interaction proof intent. [The draft delivery plan](../../docs/plans/2026-09-29-requirement-first-workflow.md) owns migration sequencing, not current engineering meaning.

The subordinate contracts now specify [v4 records](modules/MOD-018-engineering-operations/modules/MOD-011-operational-record-persistence/README.md), [v2 scoped commands](modules/MOD-018-engineering-operations/modules/MOD-010-engineering-command-interface/README.md), [package identity](modules/MOD-019-product-delivery/modules/MOD-013-product-package-production/README.md), and [explicit installed-unit replacement](modules/MOD-019-product-delivery/modules/MOD-014-verified-skill-installation/README.md). The later requirement-first SQLite adoption implements the scoped v2/v4 commands, schemas and backend; the owning realization sources distinguish observed bindings from still-deferred behavior. Documentation alone does not establish qualification. SR-074–077 maintenance Design is composed below; runtime qualification and required adapter availability remain explicit rollout dependencies. SR-078 history lookup remains separately deferred. Historical skill and recording observations retain their original scope; current readers use the adopted owning contract. Review outcomes identify their exact subjects separately; the earlier requirement assessment retains its original hashes.


## Customer architecture browser composition

The customer browser design uses the assessed SR-084–088 requirement basis and refined SR-060. [System Design](../system/README.md#customer-browser-behavior) records Function reuse and gaps. [MOD-004](modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/README.md) owns detailed browser realization and its five-view explanations; this section owns cross-parent cooperation. JSON records retain direct ownership, new Function/AR links and IF-012. All realization remains proposed, with no customer support, implementation or publication claim.

RigorLoop's own repository is the first supported project for that product path. One packaged tool reads the existing supported model format and produces one static architecture website; its generator, template and internal dataset are supplied together. MOD-010 exposes the same boundary to this repository and other projects, MOD-004 owns generation/reading, and MOD-013 qualifies the installed candidate against this real project plus a small independent model. The [first-project adoption design](modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/README.md#rigorloop-as-the-first-supported-project) replaces generic framework expansion as the immediate implementation objective. It adds no IR, Module, approval gate or separate customer template product.

| Responsibility | Accountable owner and contribution |
| --- | --- |
| Capture selected immutable input | MOD-001 / FUNC-079 through the added IF-001 operation; AR-043 |
| Interpret the declared profile | MOD-003 / FUNC-012/013 through IF-002; AR-044 |
| Compose, read and safely publish derived snapshots | MOD-004 / FUNC-080–082 with existing context/navigation; AR-045–048 |
| Expose the composed customer boundary | Parent MOD-016 provides IF-012; MOD-010 consumes it through proposed IF-004 browser admission; AR-051 |
| Produce/qualify complete packaged resources | MOD-013 / FUNC-060/061/083 through IF-005; AR-049 |
| Authorize and observe product/reference-site publication | MOD-015 / existing release Functions; AR-050 |

No new Module is required. IF-007 remains the Baseline-selected-state contract; IF-006 and MOD-014 remain skill installation. Parent visibility does not duplicate child Function or AR ownership. The added browser command family is separate from operational record versions and does not require SQLite or a Change to understand a project.

```mermaid
flowchart LR
    User["Customer author"] --> Command["MOD-010: explicit browser request"]
    Command -->|"IF-012"| Model["MOD-016: model management composition"]
    Model -->|"selected, attributable static artifact"| Reader["Offline customer reader"]
    Production["MOD-013: actual packaged capability"] -->|"IF-005: candidate and qualification"| Release["MOD-015: authorized release"]
    Release -. "qualified tooling" .-> Command
```

The [command owner](modules/MOD-018-engineering-operations/modules/MOD-010-engineering-command-interface/README.md#browser-command-family) specifies generate/check/recover semantics and truthful outcomes. The [candidate owner](modules/MOD-019-product-delivery/modules/MOD-013-product-package-production/README.md#browser-candidate-contract) specifies bundled resources, declared compatibility and acquisition/update qualification. MOD-004 selects a thin Node CLI adapter and one Rust engine subprocess, bundled D2, immutable inputs and output versions with a single entry-file commit point. Current Python repository tooling is an observed prototype, not a second permanent customer contract. The [browser technical model](modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/README.md#technical-model-browser-components-and-contracts) maps the composed components and contracts to those owners. Logical presents technical structure; Development presents source/build organization, with Process and Physical retaining execution and placement concerns.

### Criterion contribution

The [system test design](../support/test-design/system-test-design.md#additional-integrated-scenarios) owns combined scenario conditions and expected observations for these allocations.

| SR criteria | Allocated contribution |
| --- | --- |
| SR-084 1–5 | AR-043 capture; AR-044 interpretation; AR-045 composition |
| SR-085 1–6 | AR-046, MOD-004 |
| SR-086 1–5 | AR-047, MOD-004 |
| SR-087 1–6 | AR-048, MOD-004, with captured input and prepared artifact |
| SR-088 1–7 | AR-049 packaged qualification; AR-050 publication boundaries; AR-051 invocation compatibility |

### Scenario view: selected customer walkthroughs

| Governed Scenario | Architecture participation and detail | Expected/failure distinction |
| --- | --- | --- |
| SCN-083 Generate customer views | MOD-010 → IF-012 → MOD-016 composing MOD-001/003/004 | Valid immutable independent input yields attributed views; unsupported profile rejects; optional missing runtime detail remains a gap. |
| SCN-084 Read copied output offline | MOD-004's self-contained artifact and separate reader environment | Required explanation/navigation survives absent source/network; unavailable optional links do not stand in for required content. |
| SCN-085 Preserve output after failure | MOD-004 preparation/publication with MOD-001 captured identity | No entry switch on failed preparation; exact commit identity controls recovery, not a generic failed command status. |
| SCN-086 Distinguish proposed/observed facts | MOD-003 interpretation and MOD-004 source-qualified projection | Equal names cannot conflate claims; absent sequence remains absent and logical reachability is not execution. |
| SCN-087 Qualify customer product | MOD-013 → IF-005 → MOD-015; actual MOD-010/IF-012 customer path | Clean candidate proves declared configurations; missing resources, unsafe updates and unobserved public results remain failed/incomplete. |

These are derived architecture walkthroughs; canonical Scenarios remain black-box. They do not automatically add outcome profiles to the existing generated browser. Browser source facts and Logical allocations are regenerated through existing tooling; these authored Process/Development/Physical/Scenario explanations remain linked design sources without requiring a new renderer framework.

Integrated review must assess that preservation and completeness compose: a valid parser, renderer and package can each pass while the wrong input state, mixed assets or unqualified distributed binary defeats the customer result. Coverage must use actual output/acquisition boundaries and rendered inspection, not only shape validation or source-tree tests. The initial runtime/platform/reader targets require later executable qualification before support claims. Assessment outcomes and exact subjects belong in operational storage; no PP delivery plan is introduced by this design.

## Relationship authoring

[Definition editing](modules/MOD-016-engineering-model-management/modules/MOD-002-engineering-model-authoring/README.md) composes SR-008 through AR-057–059: MOD-002 prepares one authoritative change and derives endpoint views, MOD-003 checks relationship candidates through IF-002, and MOD-001 confirms state-bound retention through IF-001. Existing identity, interpretation and traversal allocations remain with their owners. Proposed logical operations do not establish a callable command or implemented editing engine.

## Allocation and potential-impact analysis

[MOD-004 analysis contracts](modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/allocation-and-impact.md) define SR-010/AR-060 and SR-011/AR-061. Allocation compares complete declared responsibility facts under identified deciding rules; potential impact retains exact influence selection, typed witnesses and traversal limitations. The participant-facing logical result boundaries reuse IF-001/002 and internal traversal without adding a callable command or expanding IF-013. Mechanical consistency and potential impact remain distinct from approval, satisfaction and actual consequences.

## Baseline state-control Design

[State control](modules/MOD-017-engineering-governance/state-control.md) defines SR-020–024 through MOD-005, MOD-006 and MOD-001, with AR-070–076. IF-015 separates confirmed engineering-content custody from IF-007 inspection; MOD-006 supplies IF-016 preparation to MOD-005 and, exposed through MOD-017, to MOD-012 for explicit recording. Recovery produces isolated output. Operational maintenance and whole-model adoption remain distinct.

## Controlled work and recoverability

IR-003 combines useful current context, controlled decisions, retained engineering states and finite operational recovery. Its stakeholder outcome depends on these responsibilities working together; a count of allocated or reviewed children cannot establish the outcome. The owning designs define the following composition without duplicating their state or procedures.

| Stakeholder outcome and boundary | Composed responsibility |
| --- | --- |
| Another authorized participant resumes without the originating conversation | [Change control](modules/MOD-017-engineering-governance/modules/MOD-006-engineering-change-control/README.md) interprets the seven-section current handoff through IF-011 and action-specific authority through IF-009; Operations supplies attributable scoped facts and explicit updates through IF-004/003. Missing context remains a gap. |
| Important decisions, unresolved obligations and completed outcomes remain understandable | MOD-006 transition/resumption meaning and MOD-007 assessment ownership compose with MOD-011 single-owner records and selective support retention. Explicit issue dispositions precede compaction; historical completion is not continuous current-repository health. |
| Explicitly retained engineering states are identifiable, comparable and recoverable | [State control](modules/MOD-017-engineering-governance/state-control.md) composes MOD-005 baseline meaning, MOD-001 immutable custody and MOD-006 controlled transition/retirement through IF-015/016. Recovery reproduces the selected baseline in isolated output, retaining original interpretation and provenance. |
| Retained operational work survives bounded loss, transfer or supported migration | [Operational maintenance](modules/MOD-018-engineering-operations/modules/MOD-011-operational-record-persistence/README.md#database-schema-backup-and-migration) composes coherent records/payload capture, validated associated restoration and preserved-source migration. MOD-010 reports actual effects; MOD-012 returns recovered facts to the context/authority/support owners before reliance. |
| Preservation does not create exhaustive history, fresh approval or hidden overwrite authority | Selected scope and exclusions remain explicit, discarded or unbacked-up work is unavailable, grants and assessments retain their original basis, and retirement resolves surviving dependencies. Engineering Baselines and operational backups remain distinct. |

For example, a participant can retain a model Baseline and a separately selected operational backup, lose the local operational store, and restore that backup into a validated associated destination. The restored handoff refers to its original engineering subjects; it cannot claim to recover later model edits or renew a review. The participant uses the Baseline design for any required model recovery and the authority/support owners for present reliance. A current-model checkout remains understandable without importing private operational history.

A second composition case migrates active work with open findings and completed historical accounts: preserve qualified originals, retain unresolved obligations in their new authoritative account, reconcile readers/writers, activate only coherent scope and inspect the resulting handoff. Unsupported active dependencies, missing evidence or lost source control block affected activation. A historical approval is never converted into a different approval purpose. After safe compaction, the compact historical outcome remains interpretable; a subsequent regression is linked new work.

These interactions define intended Design for the current local profile. An intact explicitly retained Baseline or valid accessible backup is a recovery prerequisite; usable copies must exist outside the failure scope they are meant to survive. No design can recover discarded, unsaved or unbacked-up information. Platform durability, source-adapter qualification, actual execution and implementation/verification judgments require their own evidence.

## Authoring guidance Design

[IR-006 guidance and task assessment](modules/MOD-017-engineering-governance/modules/MOD-008-engineering-authoring-guidance/guidance.md) refines SR-032–034 through existing FUNC-032–034 and MOD-008. AR-079–081 establish source-bound selection, checkable bounded correction and prepared semantic-task comparison. Existing workflow AR-029/033 retain RR reconciliation and stage-ownership contributions; they do not substitute for full guidance applicability or task assessment. IF-008 carries the domain content; existing assurance and recording retain their own responsibilities. Direct author understanding and identification of unresolved analysis require their own assessment, separate from child counts or observed usability.

## Lesson and improvement Design

[IR-007 supported learning](modules/MOD-017-engineering-governance/modules/MOD-009-engineering-learning/improvement.md) defines SR-035–038 through existing FUNC-035–038 and new AR-082–085 at MOD-009. Parent IF-017 supplies a distinct learning contract to MOD-012, composed with existing authority, transition, assurance and retention. The direct outcome is supported learning used in later work with its adopted improvement and actual effect assessable; lesson counts, route completion and adoption alone do not establish that outcome. This selected scope refines the earlier blanket learning deferral; installed skill delivery and observed effectiveness remain separate.
