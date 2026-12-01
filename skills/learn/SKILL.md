---
name: learn
description: >
  Capture durable lessons after implementation, review, verification, or incidents. Use when recurring mistakes, systemic gaps, or explicit retrospective work should guide future contributors.
argument-hint: [trigger, scope, session, or route result]
---

# Learning and retrospective capture

Use a requested retrospective, incident, contributor observation, recurring finding or scheduled review to decide what is worth remembering. The trigger owner can capture it now, schedule follow-up or record why no session is needed. A session blocks subsequent work only under an explicit project rule.

## Record a session

An explicit learning request normally selects `run-learn-session` (`LR1-session`). Read the session method once. It owns Frame, Observe, Classify and Route, including safe creation, collision handling and retries in `docs/learn/sessions/`. If the required method is missing, unreadable, outside the skill, stale, contradictory or from another edition, stop before session creation.

Start with the trigger, scope, named evidence and relevant prior sessions. For periodic work record the time window and its basis. Use the smallest sufficient observations, then expand to full sources when context or conflicting evidence changes the decision. Summarize sensitive evidence safely or stop.

A single event normally supports an observation or a no-durable-lesson result. A durable lesson needs a reusable pattern or a demonstrated systemic gap. A first-time policy preference is direction for the requirements method in `define`. Record candidate classifications pending contributor confirmation. Only confirmed items can update a supported topic in `docs/learn/topics/` or create an owner-bound route. Preserve the session link and history when curating topics. Each destination owner decides what to adopt.

## Record a route result

Use `record-learn-route-result` (`LR0-route-result`) only for a request about one existing session, one stable route and one owner result. This operation needs only the selected route and supporting result. Stop before writes for unknown, combined or ambiguous operations.

Check the session identity and path, route ID, destination owner and evidence basis, result identity, fixed completion kind and authority to update the session. Settle only the matching route. An `authoritative-artifact` or `durable-scheduled-follow-up` may complete a route only when it matches the recorded kind. A meeting cannot settle a route that requires a decision. If the evidence is missing, stale or of the wrong kind, report the mismatch and leave the session file untouched. Record `blocked` only with evidence. An identical recorded result is idempotent. A different, conflicting or duplicated result requires reconciliation. Preserve other routes, classifications, confirmation, topics and destination files.

## Resource map

- READ `references/session-method.md` for a learning session.
- READ `references/operational-recording.md` when the project explicitly selects Change-managed work. Use the supported CLI and current handoff for recording and retry.
- READ `references/targeted-recording-v2.schema.json` when constructing a recording request.
- READ `references/rigorloop-records-v4.schema.json` when interpreting record fields.

## Expected output

Report the operation, trigger, scope, session identity and path, confirmation, files changed, topic effects, route settlements and owner-result identities. Include actual checks, blockers, and any authorized next owner. Stop there. Recording learning grants no destination, workflow or external authority.
