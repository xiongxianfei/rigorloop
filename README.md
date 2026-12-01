# RigorLoop

<!-- vision:start -->
RigorLoop is a rigorous software engineering workflow for AI coding agents. It turns AI work into durable project artifacts so humans can trace, review, trust, and continue what the AI did.

What makes it different: AI coding agents produce output quickly, but the reasoning often disappears. RigorLoop keeps decisions, requirements, tests, current reviews, validation evidence, and verified outcomes in durable project artifacts instead of lost chat logs. The governed lifecycle ends at final verification; external handoff is optional.

Who it is for: RigorLoop is for individual contributors, maintainers, and teams that want AI-assisted software work to remain traceable, resumable, and reviewable without depending on a particular version-control or hosting service.

See [VISION.md](VISION.md) for goals, non-goals, and falsifiability.
<!-- vision:end -->

## Use the skills

Select a trusted revision and copy its complete [skills directory](skills/). Use your agent’s skill discovery mechanism to make the chosen skills available. The [catalog](skills/README.md) lists the seven entry points and explains upgrades.

For example, ask “Fix this bug and show me the failing check before and after the repair.” The implementer delivers the patch. An independent reviewer examines the complete change and returns specific findings to the implementer. After corrections have been reassessed, verification checks the final patch against the original request. You can also ask for a diagnosis or a review on its own.

Portable use needs only the chosen skill and its resources. Projects that adopt Change-managed recording separately supply the [local record CLI](packages/rigorloop/README.md). The [workflow contract](design/architecture/modules/MOD-017-engineering-governance/modules/MOD-006-engineering-change-control/workflow.md) explains review and verification.

## Where to go next

- [Project purpose](VISION.md) and [repository rules](AGENTS.md)
- [Architecture and implementation entry points](design/architecture/README.md#implementation-entry-points)
- [Delivery plans](docs/plan.md) and [contributor checks](CONTRIBUTING.md)
- [4.0.0 catalog changes](docs/releases/v4.0.0/release-notes.md)
- [License](LICENSE)
