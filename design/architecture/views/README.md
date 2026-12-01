# Architecture views

Open [the architecture browser](browser/index.html#home) directly in a browser. It includes all five REM views, diagrams, details and source links; no server or network is required.

| View | Reading focus |
| --- | --- |
| [Logical](browser/index.html#overview) | Module responsibilities, Interfaces, allocations, technical component structure, Commands and Skills |
| [Process](browser/index.html#process) | Execution boundaries, publication/recovery interactions, coordination and lifecycle |
| [Development](browser/index.html#development) | Software organization, Interface bindings, product construction and test architecture |
| [Physical](browser/index.html#physical) | Consumer deployment, storage and isolation, production placement |
| [Scenarios](browser/index.html#scenarios) | Stakeholder outcomes, selected obligations and applicable details across the other views |

Logical navigation also provides [CLI cooperation](browser/index.html#cooperation), nine contract walkthroughs, and the 22 [CLI acceptance contributions](browser/index.html#contributions). These explain recorded responsibilities and obligations; they do not establish executed behavior or requirement satisfaction. Names lead the diagrams; exact identities, source paths and qualifications remain available in detail. Use zoom, scrolling and Fit for larger diagrams.

Public capabilities presents the designed [Skills](browser/index.html#skills) and [Commands](browser/index.html#commands) as searchable entries with purposes, responsible Modules and governing design contracts. Existing procedure files and dispatch observations remain in the owning Development realization under **Observed public sources**. Catalogue inclusion does not require implementation or installation.

Development includes [Test architecture](browser/index.html#development/testing): bounded CLI, Records, Installation and Packaging groups, their assessed Modules, observation boundaries, fixtures and execution dependencies. Shared execution tooling links to its retained Validation contract; its REM allocation remains unresolved. These source observations describe test organization, not passing results or complete coverage.

The [publication](browser/index.html#scenario/SCN-046) and [recovery](browser/index.html#scenario/SCN-047) Scenario walkthroughs explain each expected, alternative and failure outcome through selected criteria, exact accountable Modules, Interface contracts and relevant Process, Development and Physical details. Their test links provide context rather than asserted outcome coverage. The other selected Scenarios retain their full outcomes and broad traceability, with detailed outcome selections shown as not yet developed. Canonical Scenario records remain unchanged.

## Generate and check

Open [the offline page](browser/index.html) to read, search, or zoom a diagram. A clean checkout includes the page, two frozen assessment selections, and a checksum manifest. The page embeds all its diagrams. The manifest identifies the complete reproducible output, including optional loose exports.

Edit the owning model record or registered diagram source. From the repository root, use D2 0.9.0 on `PATH` or set `REM_D2` to its executable. ELK lays out derived diagrams and Dagre lays out authored diagrams.

```sh
python3 scripts/render-rem-product-inventory.py
python3 scripts/render-rem-architecture-browser.py
python3 scripts/render-rem-product-inventory.py --check
python3 scripts/render-rem-architecture-browser.py --check
```

The default check recompiles every diagram, verifies the complete manifest, and compares the page, selections, and any loose exports already present. It writes nothing. To obtain all standalone D2 sources and SVGs at their original paths under `browser/diagrams/`, run the following commands. Keep that directory beside the HTML so SVG links return to the browser.

```sh
python3 scripts/render-rem-architecture-browser.py --with-diagrams
python3 scripts/render-rem-architecture-browser.py --with-diagrams --check
```

The second check also requires every loose export to exist. Standalone files are local build outputs. Use a disposable checkout for a clean export. When a diagram is retired, generation removes its loose file only if the previous generated manifest lists it and its bytes still match. Unlisted files and local edits to retired exports stay in place. Use `--root PATH` to select a different project snapshot. After a reader change, open the page offline and exercise the affected route. The [application profile](../../support/README.md#four-plus-one-view-projection) describes the records behind the views.

## Workflow design projections

The [architecture composition](../README.md#requirement-first-workflow-composition) locates current design owners. Review acceptance does not turn a generated view into another model or remove applicable design facts; later revisions update owners and regenerate these views.

Maintain the current design directly in those owning sources and regenerate the browser when it changes. Diagram labels distinguish Design from Observed implementation facts; they are not a proposal/approval lifecycle. Design decisions can be corrected in place without creating another direction document.

- Logical derives parent/child responsibility, Function and AR allocation, and IF-008–011 cooperation from entity records.
- Process currently displays MOD-012's proposed runtime choice separately from observed CLI execution. The [Process projection refinement](../../support/README.md#process-projection-refinement) retains a deferred structured-renderer option. Architecture Design can refine topology and qualified activity/interaction explanations in the owning sources without a delivery-plan prerequisite. Detailed gate semantics remain with Governance; no target process execution is asserted.
- [Change control Process](browser/index.html#process/MOD-006) shows the resume-and-coordinate sequence. Its Parent composition links the [whole-change review and Verify sequence](browser/index.html#process/MOD-017/proposed/sequence/whole-change-review-and-correction), and its separate correction sequence, owned by Change and quality control. Milestone progress, review attempts and Verify remain distinct; implementation observations remain separately attributable.
- Development displays the selected skill design and its observed source bindings from MOD-012, together with the packaging choices from MOD-013.
- Physical displays MOD-018's proposed local placement and MOD-014's installation choice; it does not claim deployed SQLite support or atomic project migration.
- Scenario entity details expose SCN-075–082 and their requirement links. Selected generated walkthroughs remain the existing five Scenarios; the new internal walkthrough and proof intent belong to the [System test design](../../support/test-design/system-test-design.md#additional-integrated-scenarios) document. Their absence from the selected walkthrough panel is an explicit projection limit, not missing stakeholder requirements or executed proof.

Proposed facet decisions carry rationale, alternatives, consequences and revisit conditions. Projection does not implement, adopt or approve them. Delivery sequencing and authoritative assessment records remain operational. The optional Requirements view can disclose an explicitly selected assessment snapshot with its attribution, scope and limitations.

## Proposed customer distribution

The [customer browser composition](../README.md#customer-architecture-browser-composition) distinguishes reusable customer generation/reading capability from RigorLoop’s own generated reference documentation. The [requirement analysis](../../requirements/published-products.md#customer-architecture-browser-analysis) proposes the supporting requirement refinements. This browser remains the current repository implementation; no customer package, command or publication is established by these drafts.

The [first-project adoption](../modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/README.md#rigorloop-as-the-first-supported-project) makes this repository the primary user of the same packaged generator supplied to customers. Build and qualify that candidate, invoke its public boundary with this project's immutable source selection, and retain `design/architecture/views/browser/` as the explicitly chosen reading output. Until the replacement is implemented and qualified, the current Python generation instructions above remain accurate. The target wrapper will delegate to the packaged tool; no separate repository browser engine or generic template framework is required.


## Customer browser design views

[The composition](../README.md#customer-architecture-browser-composition) maps customer Scenarios and cross-parent responsibilities. [MOD-004's owning design](../modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/README.md) contains the Logical cooperation, proposed Process topology/sequence, publication lifecycle, Development resources and Physical placement. Generated views project allocations and proposed facets. Source-owned D2 topics are explicitly registered by the owning Module and compiled into the same browser; readers execute no diagram source code and arbitrary Markdown is not scraped for diagrams.

The selected customer walkthroughs SCN-083–087 are explained in the composition. The current browser's five existing selected Scenario profiles remain unchanged; record details and source links are available without claiming new generated outcome coverage. A generated view is a reading surface, not a separate approval record or implemented customer product.

## Scope and view navigation

[System Requirements](browser/index.html#requirements) opens the expandable requirement tree at the RigorLoop root. Expand IR → SR → AR branches and their Feature, Function and accountable Module references; select a name for its definition in the same workspace. The Requirements tab is optional and absent at Module scope.

[System Summary](browser/index.html#home) provides system orientation. Select the RigorLoop root or a Module in the vertical architecture tree, then use the horizontal Summary and five view links. Tree selection preserves the active view; view selection preserves scope. [Logical](browser/index.html#overview) retains its published fragment. Use sequence diagrams for ordered exchanges between responsible participants, flowcharts for decisions, and state diagrams for established transitions. Keep each interaction focused on one path, use plain-language messages, and explain material exceptions beside it. Process details combine projected and registered diagrams under Runtime topology, Interactions, and State and coordination; empty conditional groups are omitted. Public capabilities are shown for command/skill catalogues and explicit web bindings supplied by the selected model. Cooperation and acceptance contributions remain reachable from relevant Module and requirement context, with their existing fragments preserved.

[MOD-004 Process](browser/index.html#process/MOD-004) displays the registered generation topology, generation sequence and publication/recovery state diagram inline, with “On this page” controls for moving among them. [Change control Process](browser/index.html#process/MOD-006) shows Resume and coordinate work. Its Parent composition links the MOD-017 sequences [Review and verify the completed change](browser/index.html#process/MOD-017/proposed/sequence/whole-change-review-and-correction) and [Correct and reassess](browser/index.html#process/MOD-017/proposed/sequence/correct-and-reassess). Existing flowchart fragments still open the corresponding current sequence.

[The owning reading contract](../modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/README.md#integrated-browser-reading) defines registration, qualifications and source identity. A missing Module view remains an explicit scoped gap; related stakeholder Scenario links are requirement-derived context, not inferred execution or satisfaction.

Module Process pages also link registered topics from their immediate parent under Parent composition, when available. The link retains the parent's owner and opens the same diagram; containment supplies reading context without asserting the child's participation. A child's missing Process realization stays visible even when parent context exists.

[Skills and commands Process](browser/index.html#process/MOD-018) presents the target **Record a handoff update** and **Discover a saved update after a lost response** sequences. [Work record storage Process](browser/index.html#process/MOD-011) presents **Inspect after an interrupted update** and **SQLite transaction outcomes**, with parent links to those recording sequences. [Work record storage Physical](browser/index.html#physical/MOD-011) presents **Target operational storage placement** for the direct SQLite v4 backend. These five D2 diagrams are authored once in the owning Module READMEs and registered into this browser. The existing observed Publication/Recovery flows and v3 physical placement remain available with their original qualification; they do not describe adoption of the target or simultaneous authoritative stores.

To inspect the selected AR assessment pilot, open [AR-046 in Requirements](browser/index.html#requirements/AR-046). Its detail pane separates definition lifecycle, implementation and verification, and lists criterion evidence and remaining gaps. Other ARs retain explicit absence indicators unless selected accounts are supplied.

The repository renderer selects a sanitized operational export with `python3 scripts/render-rem-architecture-browser.py --assessments PATH`. The generated `assessment-snapshot.data` freezes that selection for subsequent generation and `--check`; `--clear-assessments` removes the selection on regeneration. The HTML embeds the data and remains readable alone. Original judgments stay in operational records; see the [selection and applicability contract](../modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/requirement-tree.md#current-repository-design-browser-scope).

## Architecture browser capability

The Public capabilities navigation includes [Architecture browser](browser/index.html#capability/architecture-browser), alongside Commands and Skills. Its page explains current reading behavior, access, limitations and engineering basis, then links to the existing architecture views. “Technical design” opens [MOD-004 Logical](browser/index.html#logical/MOD-004), where Browser technical structure follows the responsibility overview. “Development design” opens [MOD-004 Development](browser/index.html#development/MOD-004), where the inline [Browser software organization](browser/index.html#development/MOD-004/proposed/topology/browser-software-organization) explains the target source-unit and package-resource dependencies. The owning source distinguishes that target from the current Python implementation; package production remains separately owned by MOD-013. The owning MOD-004 README supplies its descriptions through `browser-capability.toml`; the projection preserves source identities and offline text. The broader customer generator and distribution remain proposed. Missing bindings produce no web entry, and an entry does not add another architecture view.

## Inline diagram reading

A Module page shows its registered diagrams in reading order. Use the section links, Zoom, Fit, and expanded reading controls to inspect individual graphs. Each graph carries its own source and qualification. A parent-owned diagram opens under its parent, and a Module without a diagram shows the gap.

| If you need to understand… | Open |
| --- | --- |
| How a model becomes an offline page | [Generation sequence](browser/index.html#process/MOD-004/proposed/sequence/generation-sequence) |
| Which sources, packages, and resources implement the proposed browser | [MOD-004 Development](browser/index.html#development/MOD-004). Expand **Implementation references** for the current Python and web files. |
| Which components cooperate and why | [Browser technical structure](browser/index.html#logical/MOD-004/proposed/topology/browser-technical-structure) and the owning [technology decision](../modules/MOD-016-engineering-model-management/modules/MOD-004-engineering-context-and-traceability/README.md#technology-decision) |
| How stored records relate and how backup or restore proceeds | [Work record storage Logical](browser/index.html#logical/MOD-011) and [Process](browser/index.html#process/MOD-011) |
| How an independent assessment is recorded | [Review recording sequence](browser/index.html#process/MOD-018/proposed/sequence/record-review-assessment) and its [request/result walkthrough](../modules/MOD-018-engineering-operations/modules/MOD-010-engineering-command-interface/README.md#review-recording-walkthrough) |
