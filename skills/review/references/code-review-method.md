# Code Review

Identify scope first: formal whole-change review or optional advisory assessment. An advisory review reports findings and advice about inspected subjects, carries no formal judgment, and cannot advance the lifecycle or replace whole-change review. Serious findings still require owned action.

For the mandatory gate, assess the complete delivered scope against accepted IR/SRs, applicable ARs, selected System/Architecture Design and accepted delivery intent. Include relevant code, tests, configuration, migration/recovery behavior, generated outputs, skill instructions and documentation, including cross-milestone and cross-Module interactions. The scope is not merely the latest milestone.

Use a reviewer who did not author the implementation being approved. Record actual contributors and the basis for independence; role labels and hashes cannot establish it. Inspect the actual diff and sufficient context, evidence and failure behavior to judge the current result. Do not silently repair the reviewed subjects and approve your own repairs.

Record findings with scope, required outcome, accountable owner and relevant evidence. Route implementation defects to implement, wrong requirements to the requirements author, logical behavior to the behavior owner, and allocation/Interface defects to the architecture owner. Findings survive omission and a later clean submission until explicitly dispositioned.

After corrections, inspect changed subjects and affected interactions, determine what earlier coverage remains applicable, and maintain adequate whole-change coverage. Do not automatically reread every unchanged file or rerun unaffected tests. Broader or uncertain effects justify broader reassessment. Earlier approval retains its original meaning; current reliance requires an explicit supported disposition.

Use the code-purpose Review to record the actual assessment and applicability. One gate may contain several attempts. Do not settle milestone state or create a second gate for a single milestone. Hand applicable whole-change approval to distinct final Verify.
