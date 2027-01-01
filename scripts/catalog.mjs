import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../', import.meta.url));
const readJson = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
export const groups = readJson('catalog.json');
export const skills = new Map();
const locations = new Map();
for (const relative of readJson('package.json').skills) {
  if (!/^\.\/skills\/[a-z-]+\/[a-z0-9-]+$/.test(relative)) throw new Error('Invalid path: ' + relative);
  const name = path.basename(relative);
  if (locations.has(name)) throw new Error('Duplicate registration: ' + name);
  locations.set(name, relative.slice(2));
}
for (const group of groups) {
  for (const entry of group.skills) {
    const { name, title, when } = entry;
    if (!locations.has(name) || skills.has(name) || !title || !when) throw new Error('Invalid catalog entry: ' + name);
    skills.set(name, { ...entry, dir: locations.get(name), group: group.title });
  }
}
if (skills.size !== locations.size) throw new Error('Catalog and package registration differ');

export function resolveSkills(names) {
  const selected = new Map();
  const visiting = new Set();
  function include(name) {
    if (selected.has(name)) return;
    const entry = skills.get(name);
    if (!entry) throw new Error('Unknown skill: ' + name);
    if (visiting.has(name)) throw new Error('Circular dependency: ' + [...visiting, name].join(' -> '));
    visiting.add(name);
    for (const dependency of entry.requires ?? []) include(dependency);
    visiting.delete(name);
    selected.set(name, path.resolve(root, entry.dir));
  }
  for (const name of names) include(name);
  return selected;
}
