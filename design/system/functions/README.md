# Functions

A Function represents logical system behavior, independently of its physical implementation wherever practical.
It may contribute to several [Features](../features/README.md).

The collection uses one `<FUNC-ID>-<title-slug>.json` file per Function under the [asset naming convention](../../support/README.md#entity-naming-and-filenames).
Names and behavior descriptions belong in the entity content, independently of its stable identity.
Confirming and constraining SRs come from requirement-owned references. A Function records its proposed accountable Module or a reason for deferring allocation.

[Find a Function](../../architecture/views/browser/index.html#search/FUNC-) to see its relationships. Open its JSON record here to edit the behavior or accountable Module.

Describe inputs, outputs, relevant state, and failure behavior.
Prefer an action and its engineering subject, adding a distinguishing condition where it matters: "Retrieve engineering definition from selected model state" identifies both the returned content and its state boundary.
Apply the [REM System Design clarity criteria](../../../rem/models/system-design.md) to distinguish neighboring responsibilities. For example, resolution identifies an entity; retrieval obtains its content; revision changes a definition; retention preserves supplied content.
Make "current" relative to the selected model state and identify the authoring profile behind "supported" behavior.
Author an `allocated_to` reference to the accountable [Module](../../architecture/modules/README.md) (REM `primaryModule` in the refined allocation model).
If architecture deliberately leaves a Function unallocated, record `unallocated_reason` with that decision and its limits instead.
The draft profile accepts exactly one of those fields. Refined REM requires one accountable primary Module for every active Function before allocation is complete; supporting cooperation remains separate from that ownership.
Parent Module coverage is derived from containment. It adds no second accountable owner.
The [Architecture Design](../../architecture/README.md) develops detailed Interfaces and ARs for IR-001 and shared SR-012, plus four Interfaces for the published-product responsibilities. The [CLI cooperation view](../../architecture/views/browser/index.html#cooperation) summarizes the additional 18 IR-008 ARs and refined IF-003/IF-004 contracts without changing these Function definitions. Module records retain explicit `design_limits` for further contract and requirement-allocation work.
The existence of a Module reference establishes the proposed accountable owner, not complete architectural coverage or an implementation mapping.

Feature membership is derived from Feature-owned `realized_by` references.
Trace applicable constraints from [Requirements](../../requirements/README.md).
SR-owned `confirms` references establish the logical behavior through requirement analysis. AR-owned `constrains` references add allocated obligations that shape Functions.
The Function record remains the authoritative definition of logical behavior.

The [Function schema](../../support/schemas/function.schema.json) requires identity, type, title, draft status, description, inputs, preconditions, outputs, behavior, failure behavior, an allocation disposition, and sources.
Function records do not include `open_questions`.

Implementation references identify where the behavior is realized.
The logical behavior remains understandable without reproducing implementation internals.

## Customer browser behavior

[FEAT-022](../features/FEAT-022-generate-and-share-attributable-architecture-views.json) identifies the Functions for customer architecture views. Each Function record identifies its accountable Module.
