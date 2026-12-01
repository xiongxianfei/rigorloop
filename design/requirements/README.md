# Requirement Analysis

The [2026-10-18 workflow refinement](sources.md#src-simplified-design-workflow) removes mandatory requirement, design and delivery approvals while retaining final independent whole-change review and Verify. Current owner-selected bases are distinct from approval; earlier assessment accounts below keep their original scope.

Requirements express what must become or remain true.
REM separates the initial need, the system obligation, and its allocation to architectural responsibility.
The [REM requirement model](../../rem/models/requirements.md) owns the general semantics.
Apply the [requirement-analysis method](../../rem/methods/requirement-analysis.md) when authoring these records.

| Type | Meaning | Containment |
| --- | --- | --- |
| Initial Requirement (IR) | Durable stakeholder, business, product, regulatory, operational, or engineering need | Root requirement |
| System Requirement (SR) | Verifiable obligation imposed on the system as a whole | Exactly one IR parent |
| Allocated Requirement (AR) | Lower-level obligation derived from an SR and allocated to architecture | Exactly one SR parent |

## Analysis coverage

The current draft contains 10 IRs, 76 SRs, 22 Features, 73 Functions, and 80 Scenarios.
The original seven-IR engineering-model analysis is extended by [published-product coverage](published-products.md): explicit CLI operations, portable guided engineering activities, and trustworthy compatible tool distribution.
IRs, SRs, Features, and Functions retain `draft` status; 68 Scenarios are confirmed, including six assessed workflow and five customer-browser Scenarios; seven revised and five local-history Scenarios remain draft.
These are bounded definition and coverage conclusions, not requirement approval, implemented behavior, or a complete migration of existing product contracts.
Current [Requirement Analysis](../../rem/methods/requirement-analysis.md), [Scenario Analysis](../../rem/methods/scenario-analysis.md), and [Functional Analysis](../../rem/methods/functional-analysis.md) define the method; the source register distinguishes each derivation pass.

Browse the [requirements tree](../architecture/views/browser/index.html#requirements) by stakeholder need. For the editable records, open the matching `IR-…` directory here. Each contains its own `ir.json` and the directories of its system requirements.

JSON records own identities, containment, and relationships.
Every requirement records all seven 5W2H answers, and SRs define observable acceptance criteria and attributable scope.
The [Scenario index](scenarios/README.md), [Features](../system/features/README.md), and [Functions](../system/functions/README.md) expose the connected model.

## REM knowledge refinement

The [REM knowledge-refinement analysis](rem-knowledge-refinement.md) proposes reuse of existing authoring requirements for a draft coverage outline and requirements-analysis pilot criteria.
It adds no IR/SR identities and does not claim requirement approval or executed reader outcomes.

## Local operational-history refinement

The [local operational-history analysis](sources.md#src-local-operational-analysis) treats the proposal as RR input and refines IR-003 and IR-008 without adding an IR. It adds five draft Scenarios (SCN-070–074), five SRs (SR-074–078), FEAT-021 and four unallocated Functions (FUNC-074–077), and reconciles continuing records. Five materially revised Scenarios return to draft pending reassessment; earlier confirmation remains evidence only for their original subjects. SR-042–045 no longer use old allocation arguments as current coverage claims. Existing ARs and realization facets still require architectural reconciliation before adoption.

## System requirements

A shared SR retains exactly one IR parent even when Scenarios owned by other IRs use it.
SR-014 is a constraint on existing assessment behavior; it does not create an artificial Function.

The [requirement-first workflow analysis](workflow-refactor.md) refines IR-009, adds SR-079–083 and SCN-075–082, and reconciles shared guidance and assessment criteria. The [source register](sources.md#src-workflow-requirement-review) identifies the author-assessed requirement basis and SCN-075–082 confirmation under the document-based exception. The [integrated design](../architecture/README.md#requirement-first-workflow-composition) now supplies Function and AR proposals; detailed boundary design, integrated review and coordinated adoption remain outstanding; no independent review or product activation is claimed.

Find a system obligation in the [searchable SR list](../architecture/views/browser/index.html#search/SR-). For example, [SR-004](IR-001-preserve-engineering-knowledge-across-sessions/SR-004-understand-current-definitions-without-history-replay/sr.json) gives the conditions for understanding a definition without reconstructing its history.

Follow an SR to its allocated requirements in the [requirements tree](../architecture/views/browser/index.html#requirements). Its Functions identify accountable Modules; the [CLI cooperation view](../architecture/views/browser/index.html#cooperation) illustrates how several owners contribute to one obligation. Allocation describes design responsibility. Verification records establish what was actually assessed.
The [parent-boundary cooperation view](../architecture/views/browser/index.html#scenarios) adds selected Interface contributions for SCN-019, SCN-053, and SCN-066. These contracts preserve the existing Scenario and requirement definitions and introduce no new ARs or allocation changes. State acquisition, guidance, authority, and evidence support each retain their declared limits; their existence does not establish complete Scenario satisfaction.
The [original question resolutions](sources.md#src-question-resolution) remain the selected scope basis; the decomposition adds assessable obligations and logical behavior without inventing new service targets or authority policy.

## Review outcome

This system-level analysis review describes the subject retained at repository revision `5cf0c7b6`, before architectural allocations were added.
The [architecture review](../architecture/README.md#review-and-validation) describes the later initial allocation work. The [published-product review](published-products.md#review-and-validation) identifies the subsequent extended model, preservation checks, and its limits.

The review covered the seven IR needs, their SR acceptance outcomes, Feature boundaries, Scenario goals and outcomes, and Function inputs, behavior, outputs, and failures.
Independent review groups covered IR-001, IR-002/005, IR-003/004, and IR-006/007, followed by cross-domain reconciliation.
Material findings were resolved before Scenario confirmation: selected-state profile interpretation, interrupted or changed-state relationship edits, and classification of adverse observations versus failure of an assessment itself.
No consequential open question remains recorded for this declared analysis scope. This does not preclude new needs or questions during architecture, implementation, or use.

The following direct checks passed on the reviewed model:

```bash
python3 tests/engineering/validation/requirement_schema_tests.py
python3 tests/engineering/validation/system_design_schema_tests.py
```

The requirement suite passed 13 tests; the system/model suite passed 18 tests, covering shape, identity, names, containment, typed references, ownership, source IDs, and required analysis connections.
Semantic coverage was reviewed separately; graph connectivity and passing schemas do not establish requirement satisfaction.
CI was not run, and the existing repository contracts retain authority over current product behavior.

Review subject digest: `ac16ae4d585d0ef5544ef91cbcdde40897e40dcf61be6c604eb13e654dc09461`. This SHA-256 covers the sorted repository-relative paths and SHA-256 content digests of the 118 entity JSON records under `design/` at `5cf0c7b6`, excluding schemas. It is retained as the identity of that earlier review subject, not relabeled as a digest of the later architecture draft.

## File placement

```text
requirements/
├── scenarios/
│   └── SCN-001-retrieve-a-saved-definition-in-a-later-session.json
└── IR-001-preserve-engineering-knowledge-across-sessions/
    ├── ir.json
    └── SR-001-retain-engineering-definitions-across-sessions/
        ├── sr.json
        └── AR-001-retain-accepted-definitions-beyond-the-authoring-session.json
```

This excerpt shows the selected naming convention using current records.
To locate another record, expand its parent in the [requirements tree](../architecture/views/browser/index.html#requirements). Select an AR to inspect its accountable Module and constrained Functions.

## Directory naming

This repository stores each IR in `<IR-ID>-<title-slug>/ir.json` and each SR in `<SR-ID>-<title-slug>/sr.json` beneath its owning IR.
The convention applies to these draft collections and implements [REM's naming and location guidance](../../rem/models/operational-support.md#naming-and-location).
It is a repository representation choice, not a universal REM requirement.

| Part | Authoritative source | Rule |
| --- | --- | --- |
| Identity | JSON `id` | Preserve the ID; the directory prefix must match it |
| Display name | JSON `title` | Express the need or obligation clearly |
| Directory suffix | Derived from `title` | Keep a readable, consistently normalized label |
| Requirement filename | Record kind | Use `ir.json` or `sr.json` |

Derive the suffix by lowercasing the full title, replacing each run of characters other than letters or digits with one hyphen, and trimming leading or trailing hyphens.
Preserve word order and retain all words; do not introduce a separately maintained `slug` field or silently abbreviate the title.
For example, `IR-001` and `Preserve engineering knowledge across sessions` produce `IR-001-preserve-engineering-knowledge-across-sessions`.

The suffix must be nonempty, and distinct requirements must retain distinct IDs even when their titles match.
Before a move, check that the target location is available; do not overwrite an existing directory or assign a new ID to bypass a collision.
If a name cannot be represented within the storage system's limits, resolve that representation issue explicitly.

Refine the title and rename its directory together when the normalized suffix changes.
Preserve the requirement's identity, statement, and parentage unless a semantic change is separately intended.
Use stable IDs for engineering relationships, and update current path-based links and consumers during the rename.
Historical references retain the paths and subjects belonging to their recorded revisions.

## Parentage

Directory containment is the selected authoritative parent relationship.
A separately authored parent field would duplicate that fact.

Each SR belongs to exactly one IR directory, and each AR belongs to exactly one SR directory.
An IR may contain several SRs, and an SR may contain several ARs.
Do not place copies of the same requirement under different parents; source references do not create another parent.

Entity identities remain stable independently of their parent, display name, and physical path.
The requirement hierarchy has no cycles.
Renaming an IR directory leaves its SRs under the same IR identity.
Moving an SR into a different IR changes its parentage and requires reviewing its derivation.

Scenarios are governed Requirement Analysis entities in the separate `scenarios/` collection, outside this requirement tree.
Each Scenario has exactly one owning IR, authored through that IR's `confirms` reference; there is no separately authored Scenario parent field.
This ownership reference does not move a Scenario from `draft` to `confirmed`.

## Record content and schemas

JSON is the selected authoring representation for this first draft, not a requirement imposed by REM.
The [IR schema](../support/schemas/ir.schema.json) and [SR schema](../support/schemas/sr.schema.json) define two self-contained JSON Schema Draft 2020-12 documents.
Each contains its own field definitions, including analysis and sources; no shared or separate 5W2H schema is needed.
Field names use `snake_case`.

Both record types require the following root fields:

| Content | Purpose |
| --- | --- |
| `id`, `title` | Stable entity identity and editable display name |
| `type` | `initial-requirement` for an IR or `system-requirement` for an SR |
| `status` | `draft`, the only state currently defined; no approval or satisfaction is implied |
| `statement` | Authoritative initial need for an IR, or system obligation for an SR |
| `analysis` | `method: "5W2H"` and the seven structured answers below |
| `assumptions` | Provisional premises relied on during analysis |
| `constraints` | Additional imposed restrictions on the need or obligation |
| `sources` | Nonempty list of attributed source references |

An SR also requires a nonempty `acceptance_criteria` list describing observable expected outcomes.
The seven analysis objects and their required and optional fields are:

| Object under `analysis` | Required fields | Optional fields |
| --- | --- | --- |
| `what` | `problem`, `desired_outcome` | — |
| `why` | `rationale` | `value` list |
| `who` | Nonempty `stakeholders` list | `affected_users` list |
| `when` | Nonempty `conditions` list | `frequency` |
| `where` | Nonempty `contexts` list | — |
| `how` | `approach` | — |
| `how_much` | `scope` | `scale`, `limits` list |

Text values, including items in text lists, must be nonblank; `null` is not accepted.
The required root lists `assumptions` and `constraints` may be empty, as may the optional 5W2H lists when present.
The root field `open_questions` is optional. When present, it contains exactly one nonblank entry (`minItems: 1`, `maxItems: 1`).
Apply the [REM question-selection rule](../../rem/methods/requirement-analysis.md#keep-one-consequential-open-question): retain a specific question whose answer affects meaning, scope, derivation, or acceptance, and identify what decision or evidence is needed.
Omit `open_questions` when no such question remains; an empty list is rejected. Schema validation cannot judge whether a question is valuable.
Ask the most consequential unresolved question first and resolve it before asking the next. Do not bundle independent questions or hide unresolved issues to satisfy the limit.
Omit irrelevant optional fields. If an optional detail is unknown, omit it and assess whether it raises the consequential open question.
For an unknown required answer, state that it remains unresolved and follow the same question-selection rule without pretending that other unresolved issues are settled.
Each entry in the nonempty `sources` list contains `source`, `locator`, and `basis`.
Attributed allocation analysis may use these existing fields to identify an acceptance-criterion position, its contributing ARs, and the reasoning for their cooperation. The original CLI example recorded 44 arguments; arguments for changed SR-042–045 criteria now use [historical allocation provenance](sources.md#src-cli-allocation-before-local-store), while unchanged criterion contributions remain under SRC-CLI-ALLOCATION. These entries preserve analysis provenance; they do not add obligations, duplicate containment relationships, or establish satisfaction. Criterion positions refer to the unchanged analyzed lists and require reconciliation if those criteria change.
Objects reject undeclared fields, and the schemas reject unsupported record types, lifecycle states, or analysis methods.

`analysis.what` explains the problem and desired outcome without copying the requirement statement.
Keep assumptions distinct from established constraints and unresolved questions.
Record additional imposed restrictions in root `constraints`; there is no `how.constraints` field.
Record quantitative bounds once in `how_much.limits`, without repeating them in root `constraints`.
An empty `constraints` list means no additional restrictions are recorded there; the statement and analysis still establish scope and boundaries.
Do not duplicate analysis in standalone `rationale`, `stakeholders`, `context`, `scope`, or `scope_notes` fields.
Parentage and directory suffixes remain derived from containment and titles; do not add parent IDs, child lists, or a `slug` field.

No separate `analysis.md` is required for these records.
If a later requirement needs substantial supporting analysis, define how to reference that material through Operational Support without maintaining duplicate facts.

The schemas check one record's structure, field values, and types.
They do not establish unique identities across files, correct parentage or directory names, source resolution, sound derivation, or requirement satisfaction.
Those checks require model-wide validation or engineering review.
See [Operational Support](../support/README.md) for the focused schema checks and their scope.

The [source register](sources.md) records the REM extracts and the exact repository revision used for drafting.
References to existing requirement IDs establish context, not equivalence or migration.
The existing obligations keep their original identities and authority until explicitly reconciled.

Acceptance criteria describe intended proof outcomes; they are neither executed checks nor evidence.
Verification definitions, evidence, and requirement satisfaction judgments have not been created here.

## Cross-domain references

An IR may author `confirms` references to Features and Scenarios; an SR may author `confirms` references to Functions and `constrains` references to Features or Functions.
These are arrays of stable IDs with no duplicates. The [Operational Support relationship table](../support/README.md#relationship-ownership) defines all permitted targets and the one authoring owner of each relationship.
The optional fields preserve earlier draft records; omission or an empty list means that no relationship of that kind has yet been recorded, not that analysis is complete.
Textual `constraints` and typed `constrains` relationships have distinct meanings.
For assets, `confirms` records an analysis conclusion within the draft model. For Scenarios it records the owning IR; the Scenario's `status` separately records its lifecycle state.
Neither relationship constitutes human approval, implementation, or verification.

## Analysis and allocation

Apply [5W2H](../../rem/methods/5w2h.md) to every IR, SR, and AR at its own level and record an answer, explicit unknown, or justified non-applicability for each question.
Use [clear IR names](../../rem/methods/requirement-analysis.md#name-the-initial-requirement) that identify the need and its subject.
This repository represents the seven answers through structured objects in `analysis`; REM does not prescribe that storage format.
Use [Scenario Analysis](../../rem/methods/scenario-analysis.md) to establish relevant Scenarios and durable Features from the need.
Derive system-level obligations from the need and supported Scenarios, then establish the logical Functions through SR analysis.

Derive allocated obligations when architectural responsibility is understood.
An AR remains a durable, verifiable requirement throughout later Changes.

An SR may constrain [Features](../system/features/README.md) and [Functions](../system/functions/README.md).
An AR is allocated to a [Module](../architecture/modules/README.md) and may constrain Functions.

Author the requirement's references separately from its parentage.
Derive inverse asset lists from those references.
The current IR, SR, and [AR schema](../support/schemas/ar.schema.json) define the cross-domain references above.

### Allocated requirement records

An AR uses `<AR-ID>-<full-title-slug>.json` directly within the directory containing its sole parent `sr.json`.
Its stable ID is independent of its parent and title; do not encode parentage in the identity or add a duplicate parent field.
The conceptual `SR derives AR` relationship is represented by this authoritative containment, with no separately authored SR child list.

The AR shape retains the requirement fields described above: identity, title, draft status, authoritative statement, structured seven-part 5W2H analysis, acceptance criteria, assumptions, constraints, and sources.
Its `type` is `allocated-requirement`. It requires one scalar `allocated_to` Module ID and may include unique `constrains` Function IDs.
An AR does not use SR's `confirms` field. An optional `open_questions` field contains exactly one consequential nonblank question when needed and is omitted otherwise.
Create an AR when its accountable architectural boundary is known; do not invent a lower-level requirement to fill a tree level.
The [Architecture Design method](../../rem/methods/architecture-design.md#derive-and-allocate-requirements-with-architectural-context) guides derivation and checks the composed AR obligations against the parent SR.

Requirements should state observable acceptance criteria and eventually link to applicable verification definitions.
Requirement text alone does not establish satisfaction or supply execution evidence.

## Customer browser proposal

The [customer architecture browser analysis](published-products.md#customer-architecture-browser-analysis) records the scoped JSON refinement, SR-084–088, SCN-083–087 and FEAT-022. The [source register](sources.md#src-customer-browser-requirements) identifies the requirement basis and its explicit downstream design limits; counts above include these records.

## Definition and assessment ownership

IRs, SRs, ARs, Scenarios and their supporting analysis define current engineering meaning. Source-register entries retain concise provenance and the rationale needed to understand that meaning. Review judgments, findings, exact assessed-subject identities and executed-check history belong to operational records under the [Repository instructions](../../AGENTS.md#workflow). A document-based review is not a Requirements submodel. Moving its record does not change requirement meaning, Scenario confirmation or the subjects originally assessed.
