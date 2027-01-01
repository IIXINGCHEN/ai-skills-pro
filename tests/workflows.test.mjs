import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { verifyHealth } from '../skills/engineering/eng-docker-update/scripts/check-health.mjs';
import { resolveSkills, skills } from '../scripts/catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const windows = process.platform === 'win32';
const bash = windows ? path.join(process.env.ProgramFiles, 'Git', 'bin', 'bash.exe') : 'bash';
const script = file => path.join(root, file).replaceAll('\\', '/');

function scratch(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'skills test '));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function run(cwd, command, args, status = 0) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', timeout: 20000 });
  if (result.error) throw result.error;
  assert.equal(result.status, status, result.stderr + result.stdout);
  return result.stdout;
}

test('preview, selective install and repeated installation', t => {
  const cwd = scratch(t);
  const target = path.join(cwd, 'first target');
  const args = [script('scripts/link-skills.mjs'), '--target', target, '--skill', 'teach'];
  run(cwd, process.execPath, [...args, '--dry-run']);
  assert.equal(fs.existsSync(target), false);
  run(cwd, process.execPath, args);
  assert.deepEqual(fs.readdirSync(target), ['teach']);
  assert.equal(fs.realpathSync(path.join(target, 'teach')), fs.realpathSync(script('skills/productivity/teach')));
  assert.match(run(cwd, process.execPath, args), /"current":1/);
});

test('both wrappers preserve a real directory and foreign link', t => {
  const cwd = scratch(t);
  const target = path.join(cwd, 'skills');
  const teach = path.join(target, 'teach');
  fs.mkdirSync(teach, { recursive: true });
  fs.writeFileSync(path.join(teach, 'mine'), 'keep');
  fs.symlinkSync(teach, path.join(target, 'research'), windows ? 'junction' : 'dir');
  const args = ['--target', target, '--skill', 'teach', '--skill', 'research'];
  run(cwd, bash, [script('scripts/link-skills.sh'), ...args], 1);
  if (windows) run(cwd, 'powershell.exe', ['-NoProfile', '-File', script('scripts/link-skills.ps1'), ...args], 1);
  assert.equal(fs.readFileSync(path.join(teach, 'mine'), 'utf8'), 'keep');
  assert.equal(fs.realpathSync(path.join(target, 'research')), fs.realpathSync(teach));
});

test('full install links every registered entry to two isolated targets', t => {
  const cwd = scratch(t);
  const first = path.join(cwd, 'agents');
  const second = path.join(cwd, 'claude');
  const args = [script('scripts/link-skills.mjs'), '--target', first, '--target', second];
  run(cwd, process.execPath, args);
  const { skills } = JSON.parse(fs.readFileSync(script('package.json'), 'utf8'));
  for (const target of [first, second]) {
    assert.equal(fs.readdirSync(target).length, skills.length);
    for (const relative of skills) {
      const dest = path.join(target, path.basename(relative));
      assert.equal(fs.realpathSync(dest), fs.realpathSync(script(relative)));
    }
  }
});

function instructions(name) {
  return fs.readFileSync(script(skills.get(name).dir + '/SKILL.md'), 'utf8');
}

test('local packaging installs every UI stage even with no other skills present', t => {
  const cwd = scratch(t);
  run(cwd, process.execPath, [script('scripts/link-skills.mjs'), '--target', cwd, '--skill', 'pipeline']);
  for (const name of ['prototype', 'frontend-design', 'vis-product-design', 'web-design-guidelines',
    'apple-design', 'improve-animations', 'diagnosing-bugs', 'eng-code-review']) {
    assert.ok(fs.statSync(path.join(cwd, name, 'SKILL.md')).isFile(), name);
  }
});

test('routing tables and gate instructions use installed names', () => {
  const installed = resolveSkills(['pipeline']);
  for (const file of ['SKILL.md', 'references/skill-routing.md', 'references/stage-gates.md']) {
    const source = fs.readFileSync(path.join(installed.get('pipeline'), file), 'utf8');
    assert.doesNotMatch(source, /\b(ask_matt|code_review|diagnosing_bugs)\b/);
    for (const [, name] of source.matchAll(/\x60skill:([a-z0-9-]+)\x60/g)) {
      assert.ok(installed.has(name), file + ' missing ' + name);
    }
  }
});

test('delivery instructions require a green run and independently verified outcomes', () => {
  const harden = instructions('pipe-harden');
  assert.doesNotMatch(harden, /suite is green, or/i);
  assert.match(harden, /BLOCKED/);
  const delivery = instructions('eng-review-and-ship');
  assert.match(delivery, /PR PENDING/);
  assert.match(delivery, /PR URL/);
  assert.match(delivery, /head SHA/);
  for (const name of ['eng-review-and-ship', 'eng-enterprise-lifecycle']) {
    assert.doesNotMatch(instructions(name), /minimum 3 passes|3 to 5 (full |convergence )?passes|3-5 pass|3-pass minimum/i);
  }
});

test('packaging keeps persistent memory changes outside the default run', () => {
  assert.doesNotMatch(instructions('pipeline'), /三层沉淀|跨项目通用/);
  assert.match(instructions('pipeline'), /持久记忆.*明确授权/);
});

test('a conflict in the last target prevents writes to the whole batch', t => {
  const cwd = scratch(t);
  const first = path.join(cwd, 'first');
  const last = path.join(cwd, 'last');
  fs.mkdirSync(path.join(last, 'research'), { recursive: true });
  const args = [script('scripts/link-skills.mjs'), '--target', first, '--target', last,
    '--skill', 'teach', '--skill', 'research'];
  for (const flags of [['--dry-run'], []]) {
    const output = run(cwd, process.execPath, [...args, ...flags], 1);
    assert.match(output, /conflicts/);
    assert.equal(fs.existsSync(first), false);
    assert.deepEqual(fs.readdirSync(last), ['research']);
  }
});

test('a selected workflow brings its stages, including indirect dependencies, once', t => {
  const cwd = scratch(t);
  run(cwd, process.execPath, [script('scripts/link-skills.mjs'), '--target', cwd,
    '--skill', 'pipe-ship', '--skill', 'to-spec']);
  const installed = fs.readdirSync(cwd);
  for (const name of ['grilling', 'implement', 'tdd', 'eng-code-review', 'eng-review-and-ship', 'eng-docker-update']) {
    assert.ok(installed.includes(name), name);
  }
  assert.ok(!installed.includes('teach'));
});

test('explicit workflows and specialized variants stay out of automatic routing', () => {
  for (const name of ['pipeline', 'pipe-ship', 'to-spec', 'to-tickets']) {
    const dir = script('skills/pipeline/' + name);
    assert.match(fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8').split('---')[1], /disable-model-invocation: true/);
    assert.match(fs.readFileSync(path.join(dir, 'agents/openai.yaml'), 'utf8'), /allow_implicit_invocation: false/);
  }
});

test('named stage calls and cross-skill links resolve within each installation', () => {
  for (const name of skills.keys()) {
    const installed = resolveSkills([name]);
    const dir = installed.get(name);
    const body = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
    for (const [, target] of body.matchAll(/call the Skill tool with ["`]([a-z0-9-]+)["`]/gi)) {
      assert.ok(installed.has(target), name + ' needs ' + target);
    }
    for (const [, link] of body.matchAll(/\]\((\.\.\/[^)]+\/SKILL\.md)\)/g)) {
      const target = path.dirname(path.resolve(dir, link));
      assert.equal(installed.get(path.basename(target)), target, name + ' needs ' + link);
    }
  }
});

test('invalid selection stops before creating links', t => {
  const cwd = scratch(t);
  run(cwd, process.execPath, [script('scripts/link-skills.mjs'), '--target', cwd, '--skill', 'teach', '--skill', 'missing'], 1);
  assert.deepEqual(fs.readdirSync(cwd), []);
});

for (const [kind, dir] of [['ship', 'specs'], ['harden', 'hardening']]) {
  test(kind + ' preserves run state and rejects invalid names', t => {
    const cwd = scratch(t);
    const file = script('skills/pipeline/pipe-' + kind + '/scripts/scaffold-run.sh');
    run(cwd, bash, [file, '../other'], 2);
    run(cwd, bash, [file, 'run-1']);
    const log = path.join(cwd, dir, 'run-1', 'RUN.md');
    assert.match(fs.readFileSync(log, 'utf8'), /pending/);
    fs.writeFileSync(log, 'approved stage 1');
    assert.match(run(cwd, bash, [file, 'run-1']), /resume/);
    assert.equal(fs.readFileSync(log, 'utf8'), 'approved stage 1');
  });
}

test('Compose inventory fixtures reject empty, partial, duplicate and failed replicas', () => {
  const expected = new Map([['app', 2]]);
  const app = { Id: 'a', Config: { Labels: { 'com.docker.compose.service': 'app' } }, State: { Status: 'running', Health: { Status: 'healthy' } } };
  const next = { ...app, Id: 'b' };
  verifyHealth([app, next], expected);
  for (const rows of [[], [app], [app, app], [app, { ...next, State: { Status: 'exited' } }],
    [app, { ...next, State: { Status: 'running' } }], [app, { ...next, State: { Status: 'running', Health: { Status: 'unhealthy' } } }]]) {
    assert.throws(() => verifyHealth(rows, expected));
  }
});

test('wizard uses stdin, propagates failure and preserves complex files with stub git and gh', t => {
  const cwd = scratch(t);
  const file = script('skills/engineering/eng-wizard/scripts/wizard-template.sh');
  run(cwd, bash, ['-c', [
    'source "$1"',
    'gh() { [[ "$#" == 3 && "$3" == TEST && "$(cat)" == sample ]]; }',
    'set_secret TEST sample',
    'gh() { return 1; }',
    'if set_secret TEST sample; then exit 8; fi',
    'git() { return 1; }',
    'if write_env .env TEST sample; then exit 9; fi',
    'git() { return 0; }',
    'write_env .env TEST sample',
    'write_env .env TEST updated',
    '[[ "$(cat .env)" == TEST=updated ]]',
    'printf "TEST=old\\ncontinuation\\n" > .env',
    'if write_env .env TEST next; then exit 10; fi',
  ].join('\n'), 'test', file]);
  assert.equal(fs.readFileSync(path.join(cwd, '.env'), 'utf8'), 'TEST=old\ncontinuation\n');
});

test('firewall read-back rejects command failure and drift with stub nft', t => {
  const cwd = scratch(t);
  const file = script('skills/engineering/eng-linux-security/scripts/verify-table.sh');
  fs.writeFileSync(path.join(cwd, 'expected'), 'approved\n');
  for (const [body, status] of [['echo approved', 0], ['echo other', 1], ['echo approved; return 1', 1]]) {
    run(cwd, bash, ['-c', 'nft() { ' + body + '; }\nsource "$1" inet example expected', 'test', file], status);
  }
});
