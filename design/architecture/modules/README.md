# Modules

A Module is a durable architectural responsibility with a meaningful boundary.
The [REM definition criteria](../../../rem/models/architecture-boundaries.md#modules) explain purpose, responsibility, state authority, and exclusions; the [architecture method](../../../rem/methods/architecture-design.md) develops those boundaries.

The collection uses `<MOD-ID>-<retained-slug>/module.json` under the [entity naming convention](../../support/README.md#entity-naming-and-filenames). New directory suffixes derive from the full title and remain stable across title refinements. Child owners use the same convention under their parent's `modules/` directory. This nesting alone defines parentage: do not add `parent_module` fields or authored child lists. An owner can have both `modules/` and `realization/` directories.
All 19 records describe proposed target architecture with `draft` status: four parents and 15 children. MOD-010 and MOD-011 additionally distinguish source-backed implementation observations from proposed realization choices; neither establishes approval or requirement satisfaction.

Parents own genuine broader responsibilities; children refine them. The index follows containment order and derives its Parent column from paths. Interface exposure is derived from Interface-owned `exposed_through` references, independently of a Module's directly authored `provides` and `consumes` relationships.
`provides` identifies the Module accountable for an Interface contract. MOD-018 owns IF-004 while MOD-010 and MOD-011 retain their allocated behavior; MOD-019 owns IF-006 while MOD-014 retains installation behavior. Child realization does not add a provider or a consumer. No current Interface declares descendant exposure.
MOD-016 owns IF-007 for selected-state content and interpretation. MOD-017 owns IF-008 for adopted model-authoring guidance and IF-009/IF-010 for authority and evidence support. MOD-005 consumes IF-007; MOD-012 consumes IF-008–011 and MOD-015 retains IF-009/010. MOD-017 also provides IF-011 for work context and workflow adoption, with MOD-006 contributing the behavior. The [bounded cooperation analysis](../views/browser/index.html#scenarios) distinguishes contract accountability from each child's unchanged behavior and outstanding work.

Use the [Logical view](../views/browser/index.html#overview) to move from a parent responsibility to a child Module and its provided, consumed, or exposed Interfaces. The corresponding `module.json` owns the declared participation.

The [responsibility map](../README.md#responsibility-map) derives assigned Functions; the [requirement convergence view](../README.md#requirement-and-function-convergence) derives assigned ARs. The [Logical view](../views/browser/index.html#overview) distinguishes direct assignments from unique descendant summaries.
Functions and ARs allocate to their lowest coherent accountable Module. Parents may own genuine broader obligations, but display rollups do not duplicate ownership. Do not add inverse Function or AR lists to Module JSON.
Modules author `provides` and `consumes` references; the Interface record defines the contract. The provider is accountable for that contract, while Function and AR allocations identify the Modules accountable for the contributing behavior and obligations.

The self-contained [Module schema](../../support/schemas/module.schema.json) requires identity, title, draft status, description, responsibilities, owned state, included/excluded scope, Interface participation, design limits, and attributed sources.
`owned_state` may be empty for a stateless responsibility. Where stored content and authority over meaning have different owners, explain the distinction rather than claiming unrestricted ownership in both places.
Empty Interface lists do not establish independence: each Module's `design_limits` identifies deferred interactions and pilot coverage.
Module and Interface schemas do not include `open_questions`; material uncertainty belongs explicitly in the relevant design definition and prevents unsupported coverage claims.

Architecture need not map one-to-one to packages, source directories, processes, or deployment units. Optional sibling `realization/*.json` files follow the [realization profile](../../support/README.md#subordinate-realization-views). They record material source mappings, runtime, persistence, packaging, technologies, choices, and deferrals without adding first-class entity types.
The [runtime view](../views/browser/index.html#process) summarizes the current bounded example from MOD-010 and MOD-011.
