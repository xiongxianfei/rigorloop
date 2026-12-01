#!/usr/bin/env node

import { readFileSync, realpathSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { EXIT, exitCodeForResult } from "../lib/command-result.js";
import { runObservedCli } from "../lib/cli-observability.js";
import { resolveLogConfig } from "../lib/log-config.js";
import { isInvocationId, createInvocationId } from "../lib/diagnostic-event.js";
import { findInvocationEvents } from "../lib/log-inspection.js";
import { renderResult, RESULT_FORMATS } from "../lib/result-renderer.js";

const OPERATIONAL_FAMILIES = new Set(["change", "review", "verification", "store", "capabilities"]);
const RECORDING_FAMILIES = new Set(["status","context","subject","change","activity","work","review","finding","blocker","evidence","applicability","decision","decisions","verify","observations","batch"]);
const isRecordingCommand = argv => RECORDING_FAMILIES.has(argv[0]);
const isRetiredCommand = argv => {
  const retired = command => ["compact", "lifecycle", "new-change", "init"].includes(command);
  if (retired(parseFlags(argv).positional[0])) return true;
  try {
    // Reuse the pure logging grammar without inspecting environment overrides
    // or opening a sink. Leading logging options cannot restore file effects.
    return retired(parseFlags(resolveLogConfig(argv, {env: {}}).args).positional[0]);
  } catch { return false; }
};

let activeOutput = {};

function packageInfo() {
  const here = dirname(fileURLToPath(import.meta.url));
  const packageJsonPath = join(here, "..", "..", "package.json");
  const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8"));
  if (!packageJson.name || !packageJson.version) {
    throw new Error("Package name or version is missing.");
  }
  return {
    name: packageJson.name,
    version: packageJson.version,
  };
}

function parseFlags(args) {
  const flags = {
    json: false,
    quiet: false,
    debug: false,
    noColor: Boolean(process.env.NO_COLOR),
    format: undefined,
    formatError: false,
  };

  const positional = [];
  const seen = new Set();
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg.startsWith('--')) {
      if (seen.has(arg)) flags.syntaxError = `Duplicate flag: ${arg}`;
      seen.add(arg);
    }
    if (arg === "--json") {
      flags.json = true;
      flags.format = "json";
    } else if (arg === "--format") {
      const value = args[++index];
      if (!RESULT_FORMATS.includes(value)) flags.formatError = true;
      else {
        flags.format = value;
        flags.json = value !== "human";
      }
    } else if (arg === "--quiet") {
      flags.quiet = true;
    } else if (arg === "--debug") {
      flags.debug = true;
    } else if (arg === "--no-color") {
      flags.noColor = true;
    } else {
      positional.push(arg);
    }
  }

  return { flags, positional };
}

function envelope(command, flags, overrides = {}) {
  const diagnostics = flags.debug ? { debug: true } : {};
  return {
    schema_version: 1,
    command,
    package: packageInfo(),
    cwd: process.cwd(),
    status: "success",
    summary: "",
    actions: [],
    artifacts: [],
    blockers: [],
    warnings: [],
    errors: [],
    diagnostics,
    ...overrides,
  };
}

function writeJson(result) {
  if (["concise-json", "concise-human", "detailed-json"].includes(activeOutput.format)) {
    activeOutput.deferredRender = ({ invocationId, observability, exitCode }) => ({
      stdout: renderResult(result, {
        format: activeOutput.format,
        invocationId,
        observability,
        exitCode,
      }),
      stderr: "",
    });
  } else writeStdout(`${JSON.stringify(result, null, 2)}\n`);
}

function writeHuman(message, flags) {
  if (!flags.quiet) {
    writeStdout(message);
  }
}

function writeStdout(message) {
  activeOutput.stdout += message;
}

function writeStderr(message) {
  activeOutput.stderr += message;
}

function usage() {
  return `RigorLoop CLI

Usage:
  rigorloop --help
  rigorloop version
  Operational contract: targeted-recording-v2 / rigorloop-records-v4
  rigorloop change create --root PATH --change ID --input - [--dry-run] [--format text|json]
  rigorloop change context --root PATH --change ID [--input -] [--format text|json]
  rigorloop logs [--invocation ID] [--format human|json]

Commands:
  version                 Print package name and version.
  change                  Create and resume current operational work in SQLite.
  logs                    Show the local log path or inspect one exact invocation.
`;
}

function logCommandFormat(args) {
  const index = args.indexOf("--format");
  if (index < 0) return "human";
  return args[index + 1];
}

function handleLogs(args, invocation) {
  const flags = new Map();
  for(let index=0;index<args.length;index++) {
    const flag=args[index],value=args[++index];
    if(!['--invocation','--format'].includes(flag)||flags.has(flag)||!value||value.startsWith('--')) {
      activeOutput.terminalClass='expected-rejection';writeStderr('RL_INVALID_REQUEST: logs accepts --invocation ID and --format human|json\n');return 4;
    }
    flags.set(flag,value);
  }
  const identity=flags.get('--invocation'),operation=identity?'show':'path';
  const format=flags.get('--format')??'human';
  if (!["human", "json"].includes(format)) {
    activeOutput.terminalClass = "expected-rejection";
    writeStderr("RL_INVALID_REQUEST: unknown log output format\n");
    return 4;
  }
  if (operation === "show" && identity && !isInvocationId(identity)) {
    activeOutput.terminalClass = "expected-rejection";
    const result = { schema_version: 1, command: "logs", operation: "show", status: "error", code: "RL_INVALID_INVOCATION_ID", events: [], warnings: [] };
    if (format === "human") writeStderr("RL_INVALID_INVOCATION_ID: invalid invocation identity\n");
    else writeStdout(`${JSON.stringify(result, null, 2)}\n`);
    return 4;
  }
  if (invocation.loggingIssue) {
    activeOutput.terminalClass = "logging-failure";
    const code = invocation.loggingIssue.code ?? "RL_LOG_UNAVAILABLE";
    const result = { schema_version: 1, command: "logs", operation, status: "error", errors: [{ code }] };
    if (format === "human") writeStderr(`${code}: local log storage is unavailable\n`);
    else writeStdout(`${JSON.stringify(result, null, 2)}\n`);
    return 3;
  }
  if (operation === "path") {
    activeOutput.terminalClass = "success";
    const result = { schema_version: 1, command: "logs", operation: "path", status: "success", path: invocation.logDirectory };
    writeStdout(format === "human" ? `${result.path}\n` : `${JSON.stringify(result, null, 2)}\n`);
    return 0;
  }
  if (operation === "show" && identity) {
    const lookup = findInvocationEvents(invocation.logDirectory, identity);
    const result = { schema_version: 1, command: "logs", operation: "show", invocation_id: identity, ...lookup };
    if (format === "human") {
      if (lookup.status === "error") writeStderr(`${lookup.code}: invocation ${identity} was not available\n`);
      else writeStdout(`${lookup.events.map((event) => JSON.stringify(event)).join("\n")}\n`);
    } else writeStdout(`${JSON.stringify(result, null, 2)}\n`);
    activeOutput.terminalClass = lookup.status === "success"
      ? "success"
      : lookup.status === "warning"
        ? "diagnostic-warning"
        : lookup.code === "RL_LOG_NOT_FOUND"
          ? "expected-rejection"
          : "logging-failure";
    return lookup.status === "error" ? (lookup.code === "RL_INVALID_INVOCATION_ID" ? 4 : 3) : 0;
  }
  activeOutput.terminalClass = "expected-rejection";
  writeStderr("RL_INVALID_REQUEST: logs accepts an optional --invocation ID\n");
  return 4;
}

function handleHelp(flags) {
  writeHuman(usage(), flags);
  return EXIT.success;
}

function handleVersion(flags) {
  const info = packageInfo();
  writeHuman(`${info.name} ${info.version}\n`, flags);
  return EXIT.success;
}

function commandError(command, message, flags, error) {
  if (flags.json) {
    writeJson(
      envelope(command, flags, {
        status: "error",
        summary: message,
        errors: [error],
      }),
    );
  } else {
    writeStderr(`${message}\n${error.next_action ?? "Run rigorloop --help."}\n`);
  }
  return exitCodeForResult({ status: "error", exit_class: "invalid_usage" });
}

function invalidUsage(message, flags, command = "unknown") {
  return commandError(command, message, flags, {
    code: "invalid-usage",
    message,
    next_action: "Run rigorloop --help.",
  });
}

async function dispatchMain(rawArgs, invocation) {
  try {
    if (OPERATIONAL_FAMILIES.has(rawArgs[0])) {
      const { executeOperationalCli } = await import("../lib/operational-cli.js");
      const execution = await executeOperationalCli(rawArgs);
      activeOutput.terminalClass = execution.exitCode === 0 ? "success" : "expected-rejection";
      activeOutput.deferredRender = () => ({ stdout: execution.output, stderr: "" });
      return execution.exitCode;
    }
    if (isRecordingCommand(rawArgs) || ["record-store", "workflow-context"].includes(rawArgs[0])) {
      return invalidUsage("This executable supports targeted-recording-v2 / rigorloop-records-v4. Use the retained earlier executable for legacy work.", parseFlags(rawArgs).flags);
    }
    if (rawArgs[0] === "logs") return handleLogs(rawArgs.slice(1), invocation);
    const { flags, positional } = parseFlags(rawArgs);
    activeOutput.format = flags.format;
    if (flags.syntaxError) return invalidUsage(flags.syntaxError, flags);
    if (flags.formatError) return invalidUsage("Unknown result format.", flags);
    const [command] = positional;

    if (!command || command === "--help" || command === "-h") {
      return handleHelp(flags);
    }
    if (command === "version") {
      return handleVersion(flags);
    }
    if (command === "init") {
      return invalidUsage("Installer retired in v3. Select the versioned skills/ directory from a trusted revision.", flags, "init");
    }

    return invalidUsage(`Unknown command: ${command}`, flags);
  } catch (error) {
    activeOutput.terminalClass = "internal-error";
    writeStderr("Unexpected internal error.\n");
    return exitCodeForResult({ status: "error", exit_class: "internal" });
  }
}

export async function main(rawArgs = process.argv.slice(2), invocation = {}) {
  activeOutput = { ...invocation, stdout: "", stderr: "", deferredRender: null, terminalClass: null };
  const exitCode = await dispatchMain(rawArgs, invocation);
  return {
    exitCode,
    terminalClass: activeOutput.terminalClass,
    render: (context) => activeOutput.deferredRender
      ? activeOutput.deferredRender(context)
      : { stdout: activeOutput.stdout, stderr: activeOutput.stderr },
  };
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const rawArgs = process.argv.slice(2);
  if (OPERATIONAL_FAMILIES.has(rawArgs[0]) || ["record-store", "workflow-context"].includes(rawArgs[0]) || isRecordingCommand(rawArgs) || isRetiredCommand(rawArgs)) {
    // Retired commands reject before any diagnostic file effects. The recorder
    // owns its complete grammar and result envelope. Historical
    // logging flags and environment must not consume or replace either.
    const execution = await main(rawArgs);
    const rendered = execution.render({ invocationId: createInvocationId(), observability: "disabled", exitCode: execution.exitCode });
    if (rendered.stdout) process.stdout.write(rendered.stdout);
    if (rendered.stderr) process.stderr.write(rendered.stderr);
    process.exitCode = execution.exitCode;
  } else {
    process.exitCode = await runObservedCli(rawArgs, (args, invocation) =>
      // Logging preprocessing cannot turn a historical invocation into a
      // recorder invocation by removing leading flags.
      main(args[0] === "record-store" ? ["record-store", ...rawArgs] : (isRecordingCommand(args) || OPERATIONAL_FAMILIES.has(args[0])) ? [args[0], ...rawArgs] : args, invocation),
    { cliVersion: packageInfo().version });
  }
}
