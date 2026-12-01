## Classification

Resolve independently:

- Operation: `create`, `revise`, or `review`. Create needs an absent target; revise needs an existing known identity; review never writes.
- Concern: `coverage`, `performance`, `caching`, `permissions`, `triggers`, `ordinary-security-hardening`.
- Target: `github-workflow`, `project-validation-automation`, `related-platform-configuration`, `external-platform-state`, `invalid-or-ambiguous-target`.
- Provider: `github-actions`, `project-native-other-provider`, `invalid-or-ambiguous-provider`.
- Privilege: `ordinary-workflow-context`, `privileged-approved-design`, `privileged-design-required`, `invalid-or-ambiguous-privilege-context`.
- Structure: `none`, `compose-from-skeleton`, `preserve-existing-structure`.
- Repair mode: `ordinary-infrastructure` or `bounded-pr-ci-repair`.

Unknown values fail before consistency checks. Ambiguous, escaped, conflicting, stale, or unsupported identities stop without changing operation or provider.

GitHub procedure applies only to repository-file GitHub workflows. Other files require an exact project-native contract for path, format, content/commands, validation, and authority. External state is review-or-route only.

## Bounded PR CI repair

Use `bounded-pr-ci-repair` only for an already-open PR with an exact failing run and head, current review and verification evidence, no open material finding, already-authoritative commands, and existing authority for each push or other external mutation.

The correction must only restore already-approved behavior. Reject this mode if it introduces or revises requirements, architecture, runtime implementation, dependencies, lifecycle schema, stage routing, review outcomes, or another decision-bearing contract. Ambiguity routes to the earliest affected owning stage.

For an eligible repair: inspect the failure, make the smallest correction, run the focused command and exact PR command already owned by the repository, prefer one coherent repair commit, push only under existing authority, and observe the replacement hosted check. Preserve current review, explanation, verification, and lifecycle evidence when their decision basis is unchanged. Do not create a new review round, explanation artifact, verify report, change record, or lifecycle-only commit solely because CI failed.

## Command, risk, and security boundaries

Do not invent validation commands. Allowed command sources are approved specs or test specs, plan validation sections, existing package scripts or CI conventions, and explicit user-provided commands. When none is reliable, report a blocker instead of guessing.

The project owns risks and commands. The risk map alone selects checks and boundaries; GitHub procedure serializes them. Coverage-sensitive work includes exclusions, boundary placement, unmapped risks, and changes to checked risks.

Default permissions are read-only. Add broader job-specific permissions only when a known workflow need requires them. Use dependency caches only when a stable invalidation key exists. Flag overbroad permissions, path filters that skip required checks, slow comprehensive checks on every PR, `pull_request_target` with untrusted code, missing risk coverage, and unmapped changed surfaces.

Privileged review is read-only. Mutation needs an exact approved design/review bound to repository and target, supplying events, scope, permissions, credentials/OIDC, runners, environments, forks/secrets, actions, and validation. Omitted choices default safely or stop; conversation never supplies them.

## Assemblies

Validate classification, exact target and authority first. Invalid or ambiguous inputs return `blocked` with a reason and no invented assembly. External state remains review-or-route only; privileged authoring without exact approved Design/review stops.

Select exactly one row: review first, then project-native authoring; for GitHub authoring, approved privilege precedes ordinary choices, and ordinary structural revision precedes coverage revision. Resources below are additional to this entrypoint; coverage adds independently.

| Assembly | Selection | Required resources and external evidence |
| --- | --- | --- |
| `CIM0-narrow-review` | Read-only, not coverage-sensitive; includes supported privileged, project-native and external-state review | Relevant exact external evidence as needed; no authoring reference or skeleton. |
| `CIM1-coverage-review` | Read-only, coverage-sensitive | Risk map and relevant exact external evidence as needed. |
| `CIM6-project-native-authoring` | Supported non-GitHub repository-file authoring | Exact project-native content/command/validation/write contract; risk map if coverage-sensitive; exact privileged approval independently when applicable. No GitHub reference or skeleton. |
| `CIM7-privileged-approved-create` | GitHub creation with exact privileged approval | GitHub authoring reference, risk map, skeleton and exact approved Design/review. |
| `CIM8-privileged-approved-revise` | GitHub revision with exact privileged approval | GitHub authoring reference and exact approved Design/review; risk map if coverage-sensitive; skeleton if authorized structural replacement. |
| `CIM2-ordinary-github-create` | Ordinary GitHub creation | GitHub authoring reference, risk map and skeleton. |
| `CIM5-structural-github-revise` | Ordinary GitHub revision with authorized structural replacement | GitHub authoring reference and skeleton; risk map if coverage-sensitive. |
| `CIM4-coverage-github-revise` | Ordinary GitHub revision preserving structure, coverage-sensitive | GitHub authoring reference and risk map. |
| `CIM3-narrow-github-revise` | Ordinary GitHub revision preserving structure, not coverage-sensitive | GitHub authoring reference. |

Every GitHub creation maps coverage from project risk/command evidence, even if coverage was not the initial concern. Only GitHub creation or authorized structural replacement adds the GitHub skeleton. Report the selected assembly, actual conditional resources and external evidence separately.

Late coverage, structure or privilege requires reclassification and complete resource loading before dependent judgment or mutation. Late privilege stops authoring without exact approved Design/review; with approval, GitHub work selects CIM7/CIM8 and project-native work retains CIM6 with its required external evidence. Loading never supplies authority.

## Mutation safety

Prepare and validate the complete file. Create uses commit-time atomic no-clobber. Revise replaces only while identity matches. Plain overwrite is insufficient; read-back confirms but does not protect concurrency. Unsupported or uncertain primitives return `blocked`.

Idempotent success without writing requires current identity equal to intended identity and unchanged decision-bearing evidence. Otherwise reclassify from current state.

Classify batches as `independent`, `ordered-dependent`, or `atomic-group-required`. Prepare an invocation-local identity/dependency manifest before writes. Providers precede wrappers. Unsafe states or cycles return `blocked-before-write`. Results are `complete`, `partial-blocked`, or `blocked-before-write`; partials name completed and pending targets, blockers, and validity. Retry rebuilds the entire graph and adopts no stale manifest. Persistence requires architecture.

## Results and handoff

Report requested and actual operation, repair mode, target kind, provider, privilege, concerns, structure, assembly, target identity, mutation outcome, validation evidence, blockers, and hosted CI observation. Use `not-observed`, `pending`, `passed`, or `failed`; when observed, include the exact run and head.

Do not claim tests or hosted CI succeeded unless executed or observed. A bounded repair does not claim branch readiness, PR readiness, deployment readiness, release readiness, or lifecycle completion. Ordinary workflow-managed authorship reports progress while implementation remains, then hands the complete scope to an independent assessor using the code method in `review`; historical records, eligible repairs, and other direct invocations stay isolated.
