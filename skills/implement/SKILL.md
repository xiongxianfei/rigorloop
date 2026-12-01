---
name: implement
description: Build an authorized change, explain a failure, repair a regression, or maintain CI using observable proof.
---

# Implement

Determine what the caller authorized. “Explain why this fails” ends with a supported diagnosis and leaves the product untouched. “Find the cause and fix it” includes diagnosis, a bounded correction and a rerun of comparable proof. For ordinary implementation read the selected requirements, design, plan and proof allocation, then make the smallest complete change and exercise its normal entry point.

For a defect, establish expected versus actual behavior against its governing contract. Reproduce the failure or justify a deterministic alternative. Preserve the pre-fix observation and run the same proof after correction. For CI work, distinguish reviewing automation from changing it. Use repository-owned commands, and report hosted standing only for a run actually observed.

Continue authorized milestones, preserving unresolved issues and evidence. After the complete implementation, obtain independent whole-change `review` and distinct final `verify`. An isolated request stops at its own outcome.

## Expected output

For diagnosis report expected behavior, reproduction, supported cause and uncertainty. For a change report delivered scope, actual checks and results, limitations and outstanding work.

## Resource map

- READ `references/bugfix-method.md` when diagnosing or repairing a regression.
- READ `references/ci-maintenance-method.md` when reviewing or changing CI automation.
- COPY `assets/github-workflow-skeleton.yml` when creating a GitHub workflow or performing an explicitly authorized structural replacement. Fill every placeholder from current authority; do not emit placeholders.
- READ `references/boundary-first-method-v1.md` when the project applies its boundary first method v1 criteria to this invocation.
- READ `references/github-workflow-authoring.md` when a GitHub workflow is created or revised under ordinary or exact approved-design authority. It serializes settled policy and does not select coverage.
- READ `references/operational-recording.md` when inspecting current Change context or recording support.
- READ `references/review-reliance.md` when applying adopted assessment applicability, correction or closeout policy.
- READ `references/rigorloop-records-v4.schema.json` when interpreting closed record fields or referenced task types.
- READ `references/risk-to-check-map.md` for every GitHub creation or when coverage-sensitive judgment is required. It owns semantic placement and must include current authoritative commands.
- READ `references/targeted-recording-v2.schema.json` when constructing a supported mutation input within the invocation’s authority.
- READ `references/test-maintenance.md` when adopted criteria apply and this invocation changes tests or assesses test maintenance, removal or its impact.
- READ `references/test-quality.md` when adopted criteria apply and this invocation authors, allocates or assesses test obligations.
