# Scenarios

A Scenario is a first-class governed Requirement Analysis entity describing one concrete stakeholder-visible situation.
The [REM Scenario model](../../../rem/models/scenarios.md) owns its meaning, identity, lifecycle, and relationships; the [Scenario Analysis method](../../../rem/methods/scenario-analysis.md) owns the engineering procedure.
Its interaction describes stakeholder actions and observable system responses. Internal Functions, Modules, Interfaces, and implementation mechanisms belong to later design.

## Scenarios by owning IR

The collection contains 80 Scenarios: 57 retain their confirmed scope and six workflow and five browser Scenarios retain their author-assessed confirmation with [workflow](../sources.md#src-workflow-requirement-review) and [browser](../sources.md#src-customer-browser-requirements) provenance. Seven revised Scenarios and five new local-history Scenarios remain draft pending reassessment. Earlier confirmations do not cover changed content.
Each has exactly one owning IR and one primary Feature. The IR and Scenario records own these links.
These situations are analyst-derived from the requirements and selected profile decisions, not observed research or executed verification cases.
The source register records the [original analysis](../sources.md#src-complete-analysis) and [published-product extension](../sources.md#src-published-products). The [original requirements review](../README.md#review-outcome) and [product review](../published-products.md#review-and-validation) state their respective assessment scopes.

Use the [Scenario view](../../architecture/views/browser/index.html#scenarios) for walkthroughs or [search all Scenario records](../../architecture/views/browser/index.html#search/SCN-) by ID. The editable JSON files live beside this guide.

## Representation

Store one `<SCN-ID>-<title-slug>.json` per Scenario under the [entity naming convention](../../support/README.md#entity-naming-and-filenames).
Apply the [REM Scenario naming criteria](../../../rem/models/scenarios.md) to describe the stakeholder goal and distinguishing situation clearly.
JSON owns `id` and `title`; derive the readable filename from both, while relationships continue to reference the stable ID alone.
For example, `SCN-001` and `Retrieve a saved definition in a later session` produce `SCN-001-retrieve-a-saved-definition-in-a-later-session.json`.
Refining the title updates its filename; it preserves identity when the represented situation has the same engineering meaning.
The [Scenario schema](../../support/schemas/scenario.schema.json) requires `actor`, `goal`, `context`, `trigger`, `preconditions`, `interaction`, `expected_outcome`, `alternatives`, and `failures`.
Each ordered interaction entry has `actor` and `action`; an action may describe an observable system response.
Alternatives and failures use `condition` and `outcome`. Alternatives still achieve the goal; failures prevent or limit it and describe the observable result or handling.
For SCN-004, an honest report of unavailable information achieves the diagnostic goal. Missing or misleading reporting fails that goal.
Empty preconditions, alternatives, or failures mean none are recorded, not that their absence has been proved.
Sources retain the analysis basis. Apply the [single consequential question rule](../../../rem/methods/requirement-analysis.md#keep-one-consequential-open-question) to unresolved Scenario analysis.
Omit `open_questions` when none remains. When present, the array contains exactly one nonblank question whose answer matters to the Scenario's meaning, scope, or outcomes.
Ask that question before any follow-up; do not combine unrelated decisions into one entry or hide uncertainty merely to satisfy the count.

Exactly one IR authors a `confirms` reference to each Scenario. This is the authoritative ownership relationship; there is no duplicate `ir_id` field or additional requirement parent.
The ownership reference does not itself set the Scenario's lifecycle state.
The Scenario authors `exercises` for its one primary Feature and `informs` for its SRs; derive inverse views. Its primary Feature must also be confirmed by its owning IR.
The `exercises` array has at most one entry. During drafting it may be empty; a `confirmed` Scenario requires exactly one entry, and this profile retains that primary Feature when it becomes `obsolete`.
The schema permits an empty `informs` array, including in a structurally valid confirmed record, but cannot establish valid confirmation. Under refined Scenario Analysis, downstream obligation analysis must be sufficient or explicitly concluded before confirmation; an explicit no-additional-obligation conclusion can be recorded in `coverage_note`.
SRs continue to belong to exactly one IR regardless of how many Scenarios inform them.

The lifecycle is `draft → confirmed → obsolete`. Confirmation accepts the stakeholder situation as current analysis knowledge; it does not approve Requirements, implementation, or satisfaction.
Schema validation checks the allowed states and content shape. Engineering review must establish clear meaning, appropriate outcomes, and valid state transitions.

## SR reconciliation

Each confirmed Scenario's material outcomes were reconciled against its linked SR obligations and acceptance criteria. Cross-IR links reuse shared retention, identity, validation, change-authority, and evidence obligations without adding another requirement parent.
The [requirements index](../README.md) locates the complete SR set; the [source register](../sources.md) records the selected boundaries for each derivation pass.

The original IR-001 situations retain their stakeholder meanings: SCN-001 and SCN-003 concern inspection, SCN-002 revision, SCN-004 recognition of gaps, SCN-005 saving, and SCN-006 recording rationale.
Assessment Scenarios treat correctly reported negative, mixed, or unestablished underlying results as valid assessment outcomes when that matches their stated goal. Missing basis or misleading reporting can still prevent that goal.

Before declaring an IR's Requirement Analysis complete, every confirmed Scenario must be covered by the resulting SR set or an explicit conclusion that it introduces no additional obligation.
The optional `coverage_note` can record that conclusion when needed; it is analysis, not verification evidence. An empty `informs` list or absence of an open question alone cannot establish coverage.
Candidate obligations proceed through SR analysis. SR-owned `confirms` and `constrains` relationships establish the required behavior and restrictions; a Scenario does not directly define a Function.
Architecture allocation and verification evidence remain later engineering work.

## Customer browser Scenarios

Start at [SCN-083](../../architecture/views/browser/index.html#entity/SCN-083) and follow its requirement references, or inspect the SCN-083 through SCN-087 files in this directory.
