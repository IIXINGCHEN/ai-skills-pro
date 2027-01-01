import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export function verifyHealth(containers, expected) {
  if (!expected.size) throw new Error('Missing service plan');
  const ids = new Set();
  const counts = new Map();
  for (const container of containers) {
    const labels = container.Config.Labels;
    const name = labels['com.docker.compose.service'];
    if (!name || !container.Id || ids.has(container.Id)) throw new Error('Invalid container inventory');
    ids.add(container.Id);
    if (!expected.has(name)) throw new Error('Unexpected service: ' + name);
    if (container.State.Status !== 'running' || container.State.Health?.Status !== 'healthy') {
      throw new Error('Missing or failed health check: ' + name);
    }
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  for (const [name, count] of expected) {
    if (counts.get(name) !== count) throw new Error('Replica count mismatch: ' + name);
  }
}

function main(file, services) {
  if (!file || !services.length) throw new Error('Expected compose file and service=count arguments');
  const expected = new Map();
  for (const item of services) {
    const [name, count] = item.split('=');
    if (!/^[\w.-]+=[1-9]\d*$/.test(item) || expected.has(name)) throw new Error('Invalid service plan');
    expected.set(name, Number(count));
  }
  const docker = args => execFileSync('docker', args, { encoding: 'utf8', timeout: 30000 });
  const ids = docker(['compose', '-f', file, 'ps', '-a', '-q']).trim().split(/\s+/).filter(Boolean);
  if (!ids.length) throw new Error('Empty Compose inventory');
  const format = '{"Id":{{json .Id}},"Config":{"Labels":{{json .Config.Labels}}},"State":{"Status":{{json .State.Status}},"Health":{{if .State.Health}}{"Status":{{json .State.Health.Status}}}{{else}}null{{end}}}}';
  const rows = docker(['inspect', '--type', 'container', '--format', format, ...ids]).trim().split(/\r?\n/);
  if (rows.length !== ids.length) throw new Error('Incomplete inspection');
  verifyHealth(rows.map(row => JSON.parse(row)), expected);
  console.log('Verified healthy replicas:', ids.length);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main(process.argv[2], process.argv.slice(3));
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
