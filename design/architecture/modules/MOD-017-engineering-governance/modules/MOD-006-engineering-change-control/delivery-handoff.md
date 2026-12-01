# Delivery Handoff Design

Owner: [MOD-006 Change control](module.json). This is supporting contract detail, not a separate REM entity. Source-qualified clause IDs retain their existing meaning.

Model validation contract: model-document-v1

Test scenarios and expected observations are defined in the single [system test design](../../../../../support/test-design/system-test-design.md).

## Responsibility and scope

The receiving project owns its pull-request workflow. This contract records the authority, output and failure boundaries for projects that select an external handoff. The standalone skill and its assets belong to edition 3 and earlier.

Related activity contract: [Skill](../../../MOD-018-engineering-operations/modules/MOD-012-published-engineering-capability-guidance/capability-contract.md). [Skill](../../../MOD-018-engineering-operations/modules/MOD-012-published-engineering-capability-guidance/capability-contract.md) retains shared invocation, evidence-access, resource and portability rules. [Workflow](workflow.md) coordinates authorized activity; [Assessment](../MOD-007-engineering-verification-and-assurance/assessment.md) owns independent judgment and reliance. External action still requires the applicable project authority. Historical records preserve their original meaning.

## Requirements

| ID | Required behavior |
| --- | --- |
| HAND-SR-01 | Delivery Handoff MUST distinguish prepare-only, open and draft intent; preparation MUST cause no external mutation and a blocked open/draft MUST NOT be reported as successful preparation. |
| HAND-SR-02 | External actions MUST be bound to current verified subjects and explicit authority; branch relation, existing PR, refresh and state-transition constraints MUST be checked before each action. |
| HAND-SR-03 | Retry and result claims MUST reflect exact observed remote/PR/CI state, preserve successful partial effects and stop on ambiguity or drift without force-push, merge or release publication. |
| HAND-SR-04 | Current PR body guidance MUST cite successful Verify as the owner of final change rationale and MUST NOT require a separate Explain-change artifact. Existing core and conditional traceability groups remain; required architecture/decision context may link to its living Design owner without inventing a standalone ADR. This presentation change grants no readiness or mutation authority. |

## Architecture Overview

```mermaid
flowchart LR
    User["User: submission and mutation authority"] -->|"requested intent"| Resolve
    Verify["Assessment: exact current Verify basis"] -->|"verified subjects and limits"| Resolve
    subgraph Owned["Delivery Handoff"]
        Resolve["Resolve intent, identity and readiness"] -->|"actual diff and evidence"| Prepare["Prepare PR title and body"]
        Prepare -->|"authorized open, draft or refresh"| Publish["Recheck and perform bounded mutation"]
        Publish -->|"actual effects"| Readback["Observe exact PR and CI state"]
    end
    Publish -->|"ordinary push under authority"| Remote["Git remote"]
    Publish -->|"authorized PR mutation"| Host["PR host"]
    Remote -->|"observed head relation"| Resolve
    Host -->|"PR identity, state and run/head"| Readback
    Prepare -->|"prepare-only: no external write"| Result["Result with limits"]
    Readback -->|"observed outcome"| Result
```

The overview identifies the owned responsibility and external authority/evidence boundaries. Detailed behavior is in the contract sections below; output does not imply adoption or approval.

| View | Necessity and reason | Owning detail |
| --- | --- | --- |
| Context | Necessary: verified local subjects, Git remote and PR host have separate authority and observation boundaries. | [Context view](#context-view). |
| Building Block | No separate diagram: classification and the specialist operation form one method; no separate internal subsystem is selected. | [Specialist contract](#specialist-contract). |
| Runtime | Necessary: authority, resource failures and partial or blocked outcomes must remain distinct from successful handoff. | [Runtime view](#runtime-view). |
| Deployment | The receiving project selects its PR host and workflow. Its template owns the body format. | [External authority and readback](#context-view). |


## Specialist contract

PR distinguishes `open`, `draft` and `prepare-only`; submission requires applicable user intent; preparation-only remains read-only. Preparation has no external mutation. Current whole-change Review and final Verify support are required for Change-managed submission. Read the actual cumulative diff and inspect repository, remote, base and head before opening; later changes require the applicable reliance assessment. Resolve actual diff, clean handoff, current remote base, directional head relationship and matching PR. Only absent or ancestor remote heads permit an ordinary push; ahead/diverged/ambiguous state stops. Recheck before push and before host mutation, then read back exact PR/head/base/title/body/state before a result claim. Adequate open/draft PRs are reused; refresh and state conversion each need their own matching authority. Closed/merged/ambiguous matches do not permit reopening or duplicate creation. Retry reconciles observed state. Successful external writes remain reported even if later identity drift blocks readiness. Hosted CI success needs the exact observed run/head. PR does not force-push, merge, publish releases, alter governing state or substitute for Verify.

## Current project handoff

Use the receiving project’s PR instructions and template. In RigorLoop, the [repository template](../../../../../../.github/pull_request_template.md) points to the successful final Verify for the change rationale and to independent whole-change review. Describe the actual diff, checks run, material risks and follow-ups. Add applicable migration, security or release evidence and link architecture decisions to their governing design. Project-specific formats remain under their own owners.

Report what actually happened. Distinguish a prepared body from a submitted PR and identify the observed PR, head, hosted CI result and any unsupported claim. The [bounded CI repair procedure](../../../MOD-018-engineering-operations/modules/MOD-012-published-engineering-capability-guidance/capability-contract.md#bounded-pr-ci-repair) supplies evidence for an already-authorized repair. Recheck the scope and current verified subject before any follow-on mutation.

### Earlier public interface

Editions through 3.0.0 supplied enumerated submission, refresh, branch, PR, CI and result values together with a PR body skeleton and a read-only readiness reference. Those values still describe records created under that version. The [pinned v3 PR skill](https://github.com/xiongxianfei/rigorloop/tree/2a96bef28b307815eb4b5acdf8e02b88a8dfb9bc/skills/pr) retains the full procedure. Current skill acquisition uses the versioned directory.

## Context view

```mermaid
flowchart LR
    Authority["User and project authority"] -->|"permitted submission and mutation"| Handoff["Delivery Handoff"]
    Assessment["Assessment and Verify"] -->|"current subject basis"| Handoff
    Handoff -->|"authorized ordinary push"| Git["Git remote"]
    Handoff -->|"authorized PR operation"| Host["PR host"]
    Git -->|"exact observed remote head"| Handoff
    Host -->|"read-back PR and CI run/head"| Handoff
```

A host observation cannot substitute for the required Verify basis. Local preparation alone grants neither push nor host-mutation authority. Release publication remains outside this boundary.

## Runtime view

```mermaid
flowchart TB
    Input["Resolve requested operation and current evidence"] --> Ready{"Target, authority and resources sufficient?"}
    Ready -->|"no"| Stop["Report owned blocker; preserve existing work"]
    Ready -->|"yes"| Act["Prepare; perform only individually authorized external actions"]
    Act --> Changed{"Basis changed or partial failure?"}
    Changed -->|"yes"| Partial["Report exact effects and required reassessment or recovery"]
    Changed -->|"no"| Output["Return artifact, conclusions and limits to owner"]
```

The specialist contract determines the permitted action and retry, including read-only or preparation-only operations. A successful artifact write does not grant downstream execution. Reconcile changed basis before dependent work and report partial effects truthfully.

### Boundary scan and acceptance scenarios

| Dimension | Requirement basis | Distinct outcome to demonstrate |
| --- | --- | --- |
| Input domain | HAND-SR-01, HAND-SR-02, HAND-SR-03 | Unknown or ambiguous submission/branch/PR states reject before mutation eligibility. |
| State/lifecycle | HAND-SR-01, HAND-SR-02, HAND-SR-03 | Prepare-only changes no external state; adequate existing PRs retain their actual state. |
| Identity/authority | HAND-SR-01, HAND-SR-02, HAND-SR-03 | Missing current Verify identity or refresh/state-transition authority blocks the corresponding action. |
| Composition/path | HAND-SR-01, HAND-SR-02, HAND-SR-03, HAND-SR-04 | A completed bounded CI repair is consumed only under Assessment’s still-applicable decision basis. A governed body points to the successful Verify rationale without demanding a second explanation artifact or an unnecessary standalone ADR. |
| Temporal/retry | HAND-SR-01, HAND-SR-02, HAND-SR-03 | Recheck head/base and authorization before push and host mutation; retries reconcile the observed PR. |
| Failure/recovery | HAND-SR-01, HAND-SR-02, HAND-SR-03 | A successful external write followed by identity drift is reported as a partial effect, not erased. |
| Compatibility/migration | HAND-SR-01, HAND-SR-02, HAND-SR-03, HAND-SR-04 | Closed/merged matches do not authorize reopening or duplicate creation; support applicability remains Assessment-owned. A governed body points to the successful Verify rationale without demanding a second explanation artifact or an unnecessary standalone ADR. |
| External/environment | HAND-SR-01, HAND-SR-02, HAND-SR-03 | Hosted success requires the exact observed run/head; unavailable host state cannot be fabricated. |

## Architecture Decisions

| ID | Decision and rationale | Alternatives and consequences |
| --- | --- | --- |
| HAND-DEC-02 | Name Verify as the sole current final-rationale artifact in the PR body guidance and accept architecture context from its actual Design owner. | Retaining a separate Explain-change prompt can invent work for a retired stage. Removing rationale or evidence requirements would weaken review; this change removes only the obsolete duplicate artifact expectation. |
| HAND-DEC-01 | Give Delivery Handoff one explicit current owner while retaining shared Skill policy and the specialist’s existing authority boundaries. | Keeping unrelated support duties together obscures responsibility. Duplicating their details in Skill would create competing owners; scoped extraction requires reconciled navigation and review. |

## Quality and limits

Review outcomes against actual inputs, authority and observable effects; structural checks alone do not establish adequacy. Preserve historical subjects and interpret vocabulary and resources under their original edition. Unresolved material authority or evidence gaps stop dependent claims rather than inventing a successful outcome.
