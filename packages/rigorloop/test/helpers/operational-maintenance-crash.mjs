// Stop at a selected backup phase or just after the restore installs its candidate.
import fs from 'node:fs';
import { syncBuiltinESMExports } from 'node:module';
import { basename, dirname } from 'node:path';

const rename = fs.renameSync;
fs.renameSync = function (from, to) {
  const result = rename(from, to);
  const backupPhase = process.env.RIGORLOOP_TEST_BACKUP_PHASE ?? 'prepared';
  const backupCheckpoint = process.argv[3] === 'backup' && basename(to) === 'manifest.json'
    && JSON.parse(fs.readFileSync(to, 'utf8')).phase === backupPhase;
  const restoreInstalled = basename(from) === 'rigorloop.db' && basename(dirname(from)) === 'candidate';
  if (backupCheckpoint || restoreInstalled) {
    process.kill(process.pid, 'SIGKILL');
  }
  return result;
};
syncBuiltinESMExports();
