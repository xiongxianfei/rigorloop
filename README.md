# RigorLoop

<!-- vision:start -->
RigorLoop is a rigorous software engineering workflow for AI coding agents. It turns AI work into durable project artifacts so humans can trace, review, trust, and continue what the AI did.

What makes it different: AI coding agents produce output quickly, but the reasoning often disappears. RigorLoop keeps decisions, requirements, tests, current reviews, validation evidence, and verified outcomes in durable project artifacts instead of lost chat logs. The governed lifecycle ends at final verification; external handoff is optional.

Who it is for: RigorLoop is for individual contributors, maintainers, and teams that want AI-assisted software work to remain traceable, resumable, and reviewable without depending on a particular version-control or hosting service.

See [VISION.md](VISION.md) for goals, non-goals, and falsifiability.
<!-- vision:end -->

## Use the skills

Select a trusted revision of this repository and copy its complete [skills directory](skills/). The directory contains its version, eight skill entry points and the resources they load. Use your agent’s skill discovery mechanism to select the entries you need. A copy in a separate location lets you try an upgrade while preserving earlier versions and local edits. [Catalog and upgrade instructions](skills/README.md)

| When you want to… | Start with |
| --- | --- |
| Resume a change or find the next authorized action | `route` |
| Settle requirements, investigate a question, design behavior or plan delivery | `define` |
| Build a change, explain a failure, repair it or maintain CI | `implement` |
| Assess requirements, design, a plan or a delivered change | `review` |
| Decide whether the evidence supports completion | `verify` |

Use `vision` to set project direction, `learn` to capture a supported lesson, and `pr` for an explicitly requested pull request. For example, “Explain why this test fails” asks for a diagnosis. “Fix it and rerun the test” also authorizes a correction. A request to review a plan produces findings about that plan.

The portable skills work from their own instructions and resources. For projects that explicitly adopt Change-managed recording, the separately supplied local CLI records decisions and evidence in the project’s store. One independent review of the complete change precedes final verification. [Workflow contract](design/architecture/modules/MOD-017-engineering-governance/modules/MOD-006-engineering-change-control/workflow.md) · [Local record CLI](packages/rigorloop/README.md)

## Where to go next

- [Project purpose](VISION.md) and [repository rules](AGENTS.md)
- [Architecture and implementation entry points](design/architecture/README.md#implementation-entry-points)
- [Delivery plans](docs/plan.md) and [contributor checks](CONTRIBUTING.md)
- [3.0.0 distribution changes](docs/releases/v3.0.0/release-notes.md)
- [License](LICENSE)
