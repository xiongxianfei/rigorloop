---
name: vision
version: "1.0.0"
schema-version: skill-readability-v1
description: >
  Produce or update the project vision and matching README front-matter at project genesis or when current vision no longer reflects the project. This skill is upstream of the per-change workflow.
argument-hint: [project idea, update vision, or sync README]
---

# Project vision

Help the owner state who the project serves, what it commits to, what it rules out, and what evidence would challenge that direction. Project instructions govern root `VISION.md`; the README summary is derived from it. Treat lowercase `vision.md` as a separate file requiring its own explicit request.

## Workflow role

- role_name: vision
- stage: authoring
- upstream: owner intent, project instructions and applicable evidence
- downstream: none automatically
- summary: Establish or revise project direction and keep the authorized README summary aligned.

## Choose the operation

Answer read-only questions directly. For a write, resolve the request from user intent and project state.

| Request | Scope |
| --- | --- |
| `establish-vision` | Explicit establishment creates an absent root `VISION.md` and positioning rationale. An existing vision needs revision authority. |
| `revise-vision` | With an existing vision and explicit update intent, change the requested sections and explain necessary cascades. Confirm whether the revision is editorial or substantive before finalizing. |
| `sync-readme` | With an existing vision, synchronize only the authorized README front-matter. |

Classify a revision as `editorial`, `substantive-nonmaterial` or `material-repositioning`. A change to audience, scope, commitment, refusal, proposal fit or falsifiability is substantive unless the owner supplies a rationale. Material repositioning can require creating or updating the positioning rationale. Changed assumptions or an authorized conflict correction can also require an update. Preserve unrelated rationale and existing structure on narrower edits. Governed work records decision-relevant causal links in the authorized Change; successful final Verify records the durable explanation.

## Select resources

Start with the relevant project instructions, vision, named evidence and affected sections. Read whole files for creation, full rewrites, uncertain placement or conflicting evidence. Use external research only with authority, separate assumptions from researched facts and keep sensitive data out of public text.

| Operation and assembly when synchronizing / skipping | Strategic procedure |
| --- | --- |
| README only, `VA0-readme-sync` / `VA0S-readme-skip` | None |
| Editorial, `VA1-editorial-sync` / `VA1S-editorial-skip` | Load if uncertainty, changed assumptions or conflict requires strategic judgment. |
| Strategic, `VA2-strategic-sync` / `VA2S-strategic-skip` | Required before judgment or mutation. Establishment uses `VA2-strategic-sync`. |

Resolve `strategic_authoring_context` (false or true) independently of `readme_sync_context` (required or skipped). A pre-resolved skip requires an exact current owner instruction before marker inspection. A later skip retains the README procedure. Determine positioning action (`unchanged`, `create`, `update`, `full-rewrite`, `blocked`) and README action (`synchronize-existing`, `insert-and-synchronize`, `skip`, `blocked`) independently. Asset context for each source is `not-required` or `create-or-full-rewrite`.

## Resource map

- READ `references/strategic-vision-authoring.md` when strategic authoring is required.
- READ `references/readme-vision-sync.md` for README synchronization, marker inspection or insertion.
- COPY `assets/vision-skeleton.md` only for creation or explicitly authorized full vision rewrite.
- COPY `assets/strategic-positioning-skeleton.md` only for creation or explicitly authorized full positioning rewrite.

## Write and recover

Before writing or finalizing a skip, identify the exact operation, authority and target manifest. For each target record its path, role, action, prior identity or absence, intended identity and evidence state. Governed work persists this manifest in authorized change-local authoring evidence before the first write. If its evidence model cannot represent the manifest, return to design first. A zero-write sync skip records equal prior/intended identities and `marker_state: not-evaluated-under-exact-skip`.

Check content, provenance, privacy, source and target identities, marker evidence and authority. Stop on conflicts or missing, escaped, unreadable, stale, contradictory or mixed-edition required resources. Write the canonical vision first, then positioning, then the derived README. Immediately before each write, compare its target with the original manifest and recheck the committed inputs it depends on. For README, recheck the vision, marker evidence and authority as well. If a target or input drifted, preserve the intervening edit, stop the remaining writes and report which targets committed. Read back every required target before claiming completion.

Return `complete`, `blocked-before-write` or `partial-retry-required`. A skip claims neither synchronization nor marker validity. A partial result identifies committed and pending targets and their identities. Retry only matching pending work under the same manifest, inputs, target identities, actions and authority. Preserve intervening changes. Portable recovery across sessions requires the original manifest.

## Output skeleton

```text
Files changed: <paths>
README front-matter: <observed result>
```

## Expected output

Report the operation, assembly, manifest, target results, blockers and limits. Establishment also reports assumptions, open questions and the positioning rationale path and summary. Revision reports sections changed, significance and the causal link or its non-applicability. For README-only sync report the unchanged vision. Stop after the requested outcome.
