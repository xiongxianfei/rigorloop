# RigorLoop design

Start with the question you need to answer. Open the [architecture browser](architecture/views/browser/index.html#home) from a local checkout to search the model by name or ID, follow relationships, and inspect diagrams offline. The links below also work when reading the Markdown on GitHub.

| Question | Where to look |
| --- | --- |
| What must the system do, for whom, and under what conditions? | [Requirements and stakeholder scenarios](requirements/README.md). Each system requirement includes acceptance criteria. |
| Which behavior delivers that outcome? | [Features and functions](system/README.md). A feature names a capability and its functions describe the behavior that realizes it. |
| Who owns the behavior or the contract between components? | [Architecture composition](architecture/composition.md) for cooperation and [ownership](support/ownership.md#detailed-contracts) for the detailed contract. |
| What would demonstrate the behavior? | [System test design](support/test-design/system-test-design.md) gives the expected observations. [Validation](support/validation.md) identifies executable checks and coverage gaps. |
| How should I edit a record or a diagram? | Use the [model representation](support/README.md) for record fields and relationship ownership, or the [view guide](architecture/views/README.md#generate-and-check) to regenerate a diagram. |

For example, to change how agents resume work, start with the [change-control workflow](architecture/modules/MOD-017-engineering-governance/modules/MOD-006-engineering-change-control/workflow.md), then follow the resumption scenario in the system test design. To find a requirement's source, search its ID in the browser and open the linked JSON record.

## Model boundaries

Edit the record that owns the fact. Requirements own obligations, Features own their realizing Functions, and Functions identify their accountable Modules. The browser derives reverse relationships and diagrams from those records. The reusable engineering method lives in [REM](../rem/README.md). Actual executions, review judgments, and verification results belong to the project-local Change.
