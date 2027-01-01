import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { skills, resolveSkills } from './catalog.mjs';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  'dry-run': { type: 'boolean' },
  target: { type: 'string', multiple: true },
  skill: { type: 'string', multiple: true },
  help: { type: 'boolean' },
} });
if (values.help) {
  console.log('node scripts/link-skills.mjs [--dry-run] [--target DIR]... [--skill NAME]...');
  process.exit(0);
}

const selected = resolveSkills(values.skill ?? skills.keys());
const targets = values.target ?? ['.agents', '.claude'].map(dir => path.join(os.homedir(), dir, 'skills'));
const counts = { planned: 0, linked: 0, current: 0, conflicts: 0, failed: 0 };
const plan = [];

function targetPath(dir) {
  if (!dir.trim()) throw new Error('Empty target');
  const absolute = path.resolve(dir);
  if (!fs.lstatSync(absolute, { throwIfNoEntry: false })) return absolute;
  if (!fs.statSync(absolute).isDirectory()) throw new Error('Expected directory: ' + dir);
  return fs.realpathSync(absolute);
}

function inspect(source, dest) {
  const existing = fs.lstatSync(dest, { throwIfNoEntry: false });
  if (!existing) return 'planned';
  if (existing.isSymbolicLink() && fs.existsSync(dest) && fs.realpathSync(dest) === fs.realpathSync(source)) {
    return 'current';
  }
  return 'conflicts';
}

for (const [name, source] of selected) {
  if (!fs.statSync(path.join(source, 'SKILL.md')).isFile()) throw new Error('Invalid skill: ' + name);
}
for (const target of new Set(targets.map(targetPath))) {
  for (const [name, source] of selected) {
    const dest = path.join(target, name);
    const status = inspect(source, dest);
    counts[status]++;
    if (status === 'planned') plan.push({ source, dest });
    else console.log(status, dest);
  }
}

for (const { source, dest } of plan) {
  if (counts.conflicts || values['dry-run']) {
    console.log('planned', dest);
    continue;
  }
  try {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.symlinkSync(source, dest, process.platform === 'win32' ? 'junction' : 'dir');
    counts.linked++;
    counts.planned--;
    console.log('linked', dest);
  } catch (err) {
    counts.failed++;
    console.error('failed', dest, err.message);
    break;
  }
}
console.log(JSON.stringify(counts));
if (counts.failed || counts.conflicts) process.exitCode = 1;
