# Features

A Feature is a durable product-visible or stakeholder-visible capability.
It explains the value the system provides and can evolve under multiple Requirements and Changes.

The collection uses one `<FEAT-ID>-<title-slug>.json` file per Feature under the [asset naming convention](../../support/README.md#entity-naming-and-filenames).
Names and capability descriptions belong in the entity content, independently of its stable identity.
The current analysis defines these 22 capabilities, including the [published-product extension](../../requirements/published-products.md). Functions may be shared across them; Feature boundaries keep inspection, authoring, guidance, assessment, and controlled adoption distinguishable.

[Find a Feature](../../architecture/views/browser/index.html#search/FEAT-) and follow its realizing Functions, or open its JSON file in this directory.

The save/revise capability remains bounded to engineering definitions. Guidance, model conformance, change control, and assurance have their own Features and reuse shared behavior where appropriate.

Describe the capability's purpose, scope, and externally meaningful outcomes.
Use a name that identifies the stakeholder capability and its subject; an action phrase such as "Inspect engineering definitions and their rationale" makes that meaning visible in repository navigation.
Use `description` to explain who can achieve what useful outcome, and `scope` to define the capability's boundaries.
Review these fields against the [REM System Design clarity criteria](../../../rem/models/system-design.md); names and scope must distinguish neighboring Features without promising capabilities outside the current definition.
Reference the [Functions](../functions/README.md) that realize it through `realized_by` relationships authored here (REM `realizedBy`).
Keep shared Functions in their own collection and derive the reverse Feature membership view.

[Requirements](../../requirements/README.md) own the obligations constraining the capability.
A Feature description does not replace those obligations or claim that they have been verified.
IR-owned `confirms` links establish the Feature's analysis basis; Scenario-owned `exercises` links describe its use.
Do not author inverse IR, SR, or Scenario lists in the Feature.

The [Feature schema](../../support/schemas/feature.schema.json) requires identity, type, title, draft status, description, explicit included and excluded scope, Function references, and sources.
Feature records do not include `open_questions`.
An early draft may have an empty `realized_by` list while SR analysis develops Functions. All current Features have explicit realization links.
5W2H remains mandatory for requirements; a Feature uses the capability description and scope instead of duplicating requirement analysis.

## Customer architecture views

[FEAT-022](FEAT-022-generate-and-share-attributable-architecture-views.json) defines the capability and lists its realizing Functions.
