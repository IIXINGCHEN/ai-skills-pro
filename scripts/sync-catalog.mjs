import fs from 'node:fs';
import path from 'node:path';
import { groups, skills, resolveSkills, root } from './catalog.mjs';

const check = process.argv.includes('--check');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n');
const edits = new Map();
function stage(file, text) {
  const dest = path.join(root, file);
  if (!fs.existsSync(dest) || read(file) !== text) edits.set(dest, text);
}

function index(zh) {
  const lines = zh ? ['# 技能目录', '', '[使用说明](README.zh-CN.md) · [English](CATALOG.md)', '',
    '点击命令查看用法。手动入口需要明确选择，自动入口也可按名称调用。'] :
    ['# Skill catalog', '', '[Getting started](README.md) · [简体中文](CATALOG.zh-CN.md)', '',
      'Choose a command for its usage notes. Manual entries require explicit selection.'];
  for (const group of groups) {
    lines.push('', '## ' + (zh ? group.title : group.en), '',
      zh ? '| 任务 | 命令 | 调用 |' : '| Use when | Command | Invocation |', '| --- | --- | --- |');
    for (const { name, title, when, manual } of group.skills) {
      const doc = skills.get(name).dir.replace('skills/', 'docs/') + '.md';
      const mode = zh ? (manual ? '手动' : '自动') : (manual ? 'Manual' : 'Auto');
      lines.push('| ' + (zh ? title : when) + ' | [/' + name + '](' + doc + ') | ' + mode + ' |');
    }
  }
  return lines.join('\n') + '\n';
}

resolveSkills(skills.keys());
for (const { name, title, dir, when, manual, requires = [] } of skills.values()) {
  const entry = dir + '/SKILL.md';
  const source = read(entry);
  const front = source.match(/^---\n([\s\S]*?)\n---\n/);
  if (!front) throw new Error('Missing frontmatter: ' + entry);
  const fields = front[1].split('\n').filter(line => !/^(description|disable-model-invocation):/.test(line));
  fields.push('description: ' + JSON.stringify('Use when ' + when + '. ' + title + '。'));
  if (manual) fields.push('disable-model-invocation: true');
  stage(entry, ['---', ...fields, '---', '', source.slice(front[0].length).trimStart()].join('\n'));

  const yaml = dir + '/agents/openai.yaml';
  const metadata = read(yaml).replace(/^  display_name:.*$/m, '  display_name: ' + JSON.stringify(title))
    .replace(/^  short_description:.*$/m, '  short_description: ' + JSON.stringify(when[0].toUpperCase() + when.slice(1)))
    .replace(/^policy:\n  allow_implicit_invocation: (true|false)\n?/m, '').trimEnd();
  stage(yaml, metadata + '\npolicy:\n  allow_implicit_invocation: ' + !manual + '\n');

  const doc = dir.replace('skills/', 'docs/') + '.md';
  const links = requires.map(id => '[' + id + '](../../' + skills.get(id).dir + '/SKILL.md)');
  const header = ['# ' + title + ' · /' + name, '',
    '[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../' + entry + ') · ' + (manual ? '手动调用' : '可自动调用')];
  if (links.length) {
    header.push('', '<details>', '<summary>关联技能（' + links.length + '）</summary>', '',
      ...links.map(link => '- ' + link), '', '</details>');
  }
  const body = read(doc).replace(/^[\s\S]*?<!-- usage -->\n/, '').trim();
  stage(doc, header.join('\n') + '\n\n<!-- usage -->\n' + body + '\n');
}
stage('CATALOG.md', index(false));
stage('CATALOG.zh-CN.md', index(true));
if (check && edits.size) {
  console.error('Run npm run sync for stale files:', [...edits.keys()].join('\n'));
  process.exitCode = 1;
} else {
  for (const [file, content] of edits) fs.writeFileSync(file, content);
  console.log('Catalog:', skills.size, 'skills,', edits.size, 'files updated');
}
