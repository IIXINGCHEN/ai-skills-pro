import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';

const root = fs.realpathSync(process.cwd());
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const idPattern = /^R[1-9]\d*-P[0-6]-[1-9]\d*(?:-fix(?:[2-9]|[1-9]\d+))?$/;

function fileState(name) {
  const parts = name.split('/');
  let file = root;
  for (const part of parts) {
    if (!part || part === '.' || part === '..' || /[\\:\x00-\x1f]/.test(part) || part.toLowerCase() === '.git') {
      throw new Error('Expected a project-relative file path');
    }
    file = path.join(file, part);
    const stat = fs.lstatSync(file, { throwIfNoEntry: false });
    if (stat?.isSymbolicLink()) throw new Error('Linked path: ' + name);
  }
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (!stat) return { file, hash: null, mode: null };
  if (!stat.isFile() || stat.nlink !== 1) throw new Error('Expected a regular, unshared file: ' + name);
  return { file, hash: digest(fs.readFileSync(file)), mode: stat.mode & 0o777 };
}

function matches(current, expected) {
  return current.hash === expected.hash && current.mode === expected.mode;
}

function save(file, data) {
  const bytes = JSON.stringify(data, null, 2);
  fs.writeFileSync(file, bytes, { flag: 'wx', mode: 0o600 });
  return digest(bytes);
}

function capture(id, names) {
  if (!idPattern.test(id) || !names.length) throw new Error('Expected a full finding ID and file paths');
  const unique = new Set(names.map(name => process.platform === 'win32' ? name.toLowerCase() : name));
  if (unique.size !== names.length) throw new Error('Duplicate path');
  const states = names.map(fileState);
  const tmp = fs.realpathSync(os.tmpdir());
  const relative = path.relative(root, tmp);
  if (!path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..' + path.sep)) {
    throw new Error('Choose a private temp directory outside the project');
  }
  const dir = fs.mkdtempSync(path.join(tmp, 'review-' + id + '-'));
  try {
    const files = states.map(({ file, hash, mode }, index) => {
      if (hash !== null) {
        const bytes = fs.readFileSync(file);
        if (digest(bytes) !== hash) throw new Error('Source changed during capture');
        fs.writeFileSync(path.join(dir, String(index)), bytes, { flag: 'wx', mode: 0o600 });
      }
      return { name: names[index], hash, mode };
    });
    const proof = save(path.join(dir, 'before.json'), { root, id, files });
    return { id, dir, proof, files };
  } catch (error) {
    fs.rmSync(dir, { recursive: true, force: true });
    throw error;
  }
}

function load(dir, stage, proof) {
  const bytes = fs.readFileSync(path.join(dir, stage + '.json'));
  if (digest(bytes) !== proof) throw new Error('Snapshot proof mismatch');
  const record = JSON.parse(bytes);
  if (record.root !== root || !idPattern.test(record.id)) throw new Error('Wrong project or ID');
  return record;
}

function seal(dir, proof) {
  const before = load(dir, 'before', proof);
  const files = before.files.map(({ name }) => {
    const { hash, mode } = fileState(name);
    return { name, hash, mode };
  });
  const after = { root, id: before.id, beforeProof: proof, files };
  return { id: before.id, dir, proof: save(path.join(dir, 'after.json'), after), files };
}

function restore(dir, proof) {
  const after = load(dir, 'after', proof);
  const before = load(dir, 'before', after.beforeProof);
  if (after.id !== before.id) throw new Error('Mismatched ID');
  if (!Array.isArray(after.files) || after.files.length !== before.files.length
    || after.files.some((file, index) => file?.name !== before.files[index].name)) {
    throw new Error('Malformed snapshot');
  }
  const pending = [];
  for (const [index, original] of before.files.entries()) {
    const current = fileState(original.name);
    if (matches(current, original)) continue;
    const expected = after.files[index];
    if (!matches(current, expected)) throw new Error('Later edit: ' + original.name);
    const backup = path.join(dir, String(index));
    if (original.hash !== null && digest(fs.readFileSync(backup)) !== original.hash) {
      throw new Error('Damaged backup: ' + original.name);
    }
    pending.push({ original, expected, backup });
  }
  for (const { original, expected, backup } of pending) {
    const { name } = original;
    const current = fileState(name);
    if (!matches(current, expected)) throw new Error('Later edit: ' + name);
    if (original.hash === null) {
      // Preserve a newly created file outside the tree for recovery.
      const saved = path.join(dir, 'created-' + randomUUID());
      fs.copyFileSync(current.file, saved, fs.constants.COPYFILE_EXCL);
      if (digest(fs.readFileSync(saved)) !== expected.hash || !matches(fileState(name), expected)) {
        throw new Error('Later edit: ' + name);
      }
      fs.unlinkSync(current.file);
    } else {
      const temp = current.file + '.restore-' + randomUUID();
      try {
        const bytes = fs.readFileSync(backup);
        if (digest(bytes) !== original.hash) throw new Error('Damaged backup: ' + name);
        fs.writeFileSync(temp, bytes, { flag: 'wx', mode: 0o600 });
        fs.chmodSync(temp, original.mode);
        if (!matches(fileState(name), expected)) throw new Error('Later edit: ' + name);
        fs.renameSync(temp, current.file);
      } finally {
        fs.rmSync(temp, { force: true });
      }
    }
    if (!matches(fileState(name), original)) throw new Error('Restore check failed: ' + name);
  }
  return { id: before.id, restored: pending.length };
}

try {
  const [action, value, ...args] = process.argv.slice(2);
  let result;
  if (action === 'capture') result = capture(value, args);
  else if (action === 'seal' && args.length === 1) result = seal(value, args[0]);
  else if (action === 'restore' && args.length === 1) result = restore(value, args[0]);
  else throw new Error('Use capture ID FILE... | seal DIR BEFORE_PROOF | restore DIR AFTER_PROOF');
  console.log(JSON.stringify(result));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
