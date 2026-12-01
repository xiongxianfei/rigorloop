# RigorLoop local record CLI

This private repository component supports projects that select Change-managed recording. The skill catalog is distributed separately as a [versioned directory](../../skills/README.md).

Install repository dependencies with `npm ci --prefix packages/rigorloop`. From the repository root, use `node packages/rigorloop/dist/bin/rigorloop.js` wherever the examples below say `rigorloop`. To inspect an existing change, run:

```sh
node packages/rigorloop/dist/bin/rigorloop.js change context --root . --change CHANGE --format json
```

## Commands

The successor uses targeted-recording-v2 / rigorloop-records-v4 and project-local SQLite. Skills supply engineering intent and judgments through the CLI; they do not execute SQL. Installation alone does not adopt a workflow, import records or approve work.

Create a tracked `.rigorloop.json` containing `{"schema_version":1,"project_id":"<stable UUID>"}` and ignore `.rigorloop/`. Current requirements, designs and implementation stay in the repository. Operational state lives in `.rigorloop/rigorloop.db`; selected large payloads live under `.rigorloop/artifacts/changes/`. Use a qualified Node 24.15.0+ build within Node 24, with SQLite 3.51.3+; current store coordination requires Linux filesystem primitives.

```sh
rigorloop capabilities --root . --format json
rigorloop change create --root . --change example --input - --format json
rigorloop change context --root . --change example --format json
rigorloop change update --root . --change example --input - --format json
rigorloop review prepare code --root . --change example --input - --format json
rigorloop review show code --root . --change example --format json
rigorloop review record code --root . --change example --input - --format json
rigorloop verification record final --root . --change example --input - --format json
rigorloop verification show final --root . --change example --format json
rigorloop change complete --root . --change example --input - --format json
rigorloop store backup --root . --input - --format json
rigorloop store restore --root . --input - --format json
rigorloop store migrate --root . --input - --format json
```

`--input -` reads one bounded JSON request from stdin. Record mutations use `{schema_version:2, interface:"targeted-recording-v2", contract:"rigorloop-records-v4", change_id, expected_revision, reads, input}`. Creation supplies a null expected revision; updates use the exact current revision. Task inputs are defined in the bundled `dist/schemas/targeted-recording-v2.schema.json`. Read results use schema 4; a save is a storage result, never an inferred approval. Review and Verification IDs are Change-local.

Context supplies the current seven-part engineering handoff and bounded observations. Selected queries expose omissions and unknown support. Replace comparable working information when useful; open obligations and judgments still relied upon retain explicit dispositions and attribution. Requirement, design and delivery approvals are optional. A responsible actor can select an accepted Basis with `review: null`; explicitly linked formal reviews remain reliance dependencies. Advisory review is available for every purpose. One formal whole-change Code Review gate precedes distinct final Verify. Completed Changes retain compact historical acceptance rather than tracking future repository drift. This source refinement retains v2/v4 shapes and existing record identities; older executables reject review-free accepted bases and non-code advisory reviews, including reading active stores containing them. Do not mix old/new writers or downgrade such a store without an explicit disposition. Updating installed tooling and adopting changed project policy are explicit actions, not side effects of reading a record.

Preview with `--dry-run` reserves nothing. Conflicts require rereading and reconciling the caller's decision. Maintenance uses its separately versioned `store-maintenance-v1` request and explicit store/source observations. Interrupted replacement remains fenced until an explicit finish or rollback can reconcile known bytes. Do not copy a live WAL database manually; use `store backup`. Restore creates a new store incarnation so earlier revision tokens cannot authorize updates.

Earlier filesystem recording commands and targeted-recording-v1 are not supported by this executable. Retain the earlier executable for unconverted work. `store migrate` supports explicit qualified v3 import with complete dispositions and separately retained originals; it never promotes old approvals to the new requirement basis. No bulk deletion of historical files is implied.

### Maintenance input

`dist/schemas/store-maintenance-v1.schema.json` supplies the complete `backup`, `restore` and `migrate` definitions; `rigorloop store TASK --help` resolves its installed location. Every request wraps `input` in `{"schema_version":1,"interface":"store-maintenance-v1","input":...}`.

For example, pipe this JSON to `rigorloop store backup --root . --input - --format json`:

```json
{"schema_version":1,"interface":"store-maintenance-v1","input":{"scope":{"changes":"all"},"output":"../project-backup","actor":{"id":"engineer","role":"human"}}}
```

A selected backup uses `scope.changes: ["change-id"]`. The destination must be absent and outside the live runtime directory. Restore input supplies `backup`, its returned `expected_backup` integrity, `expected_store` (`{"kind":"absent"}` or the current revision from `capabilities`), explicit `replace`, `actor` and `reason`. Run with `--dry-run` to inspect admission before the real request.

For qualified v3 import use `migrate` with `mode: "legacy-import"`, exact source scope and a disposition for every selected record. A preview permits null `expected_source` to obtain the source observation; execution requires that returned digest. Unsupported source contracts stop without conversion. Required originals go to an explicit external `originals_output`.

An interrupted operation is visible through `capabilities`. Resume the same task using `input: {"resume":{"operation_id":"...","expected_observation":"sha256:...","action":"finish"},"actor":{"id":"engineer","role":"human"},"reason":"Inspected recovery state"}`. `rollback` is available only while the inspected state permits it. Resume does not accept `--dry-run`; stale observations and foreign content stop recovery. No successful save or recovery establishes review approval.

## Local CLI logs and concise results

RigorLoop records privacy-bounded local JSON Lines diagnostics by default and prints console diagnostics at `error` level by default. Routine success is therefore quiet on stderr. Logs rotate at 5 MiB and retain `rigorloop.jsonl` plus four archives in the platform user-state directory; use `rigorloop logs` to locate it and `rigorloop logs --invocation <invocation-id>` for exact lookup.

For general commands, use `--no-file-log` or `RIGORLOOP_FILE_LOG=off` to disable file logging. Set `--file-log-level debug|info|warning|error` and `--console-log-level debug|info|warning|error|off` for one invocation; the matching environment variables are `RIGORLOOP_FILE_LOG_LEVEL` and `RIGORLOOP_CONSOLE_LOG_LEVEL`. `RIGORLOOP_LOG_DIR` accepts only an absolute, non-symlinked safe directory. Operational recording commands, `capabilities` and `store` must be the first argument; they reject these flags, ignore this logging environment and emit only their model-defined results.

General commands support `--json`. Agents can opt into compact results with `--format concise-json` or `--format concise-human`; complete results remain available with `--format detailed-json`. Local logs are diagnostics only and never authorize lifecycle transitions.
