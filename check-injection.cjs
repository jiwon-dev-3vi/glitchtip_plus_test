const { execFileSync } = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const git = args => execFileSync('git', args, { cwd: __dirname, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

async function main() {
  const agentRoot = path.resolve(process.argv[2] || process.cwd());
  const { prepareTelemetry } = require(path.join(agentRoot, 'agents/build/lib/services/telemetry.js'));
  const { repos } = await readJson(path.join(__dirname, 'repos.json'));
  const heads = new Set(git(['for-each-ref', '--format=%(refname)', 'refs/heads', 'refs/remotes/origin']).split(/\r?\n/));
  const work = await fs.mkdtemp(path.join(os.tmpdir(), 'glitchtip-injection-'));
  let passed = 0;
  let failed = 0;
  let manual = 0;

  try {
    for (const [index, { branch }] of repos.entries()) {
      try {
        const ref = [`refs/heads/${branch}`, `refs/remotes/origin/${branch}`].find(candidate => heads.has(candidate));
        if (!ref) throw new Error('branch not present. Run git fetch origin first.');
        const release = git(['rev-parse', ref]);
        const fixture = JSON.parse(git(['show', `${release}:fixture.json`]));
        if (!fixture.sdk) {
          console.log(`MANUAL ${branch} | ${fixture.probes.join(' | ')}`);
          manual++;
          continue;
        }

        const root = path.join(work, String(index));
        const archive = path.join(work, `${index}.tar`);
        await fs.mkdir(root);
        git(['archive', '--format=tar', `--output=${archive}`, release]);
        execFileSync('tar', ['-xf', archive, '-C', root], { stdio: 'pipe' });

        const { entry, module, runtime, version } = fixture.sdk;
        const configuration = {
          enabled: true, runtime, release, environment: 'fixture', dsn: 'http://fixture@127.0.0.1:1/1',
        };
        const result = await prepareTelemetry(root, configuration, { entryFile: entry, nodeVersion: fixture.node });
        const pkg = await readJson(path.join(root, 'package.json'));
        const actual = pkg.dependencies?.[module];
        if (!result.enabled || result.module !== module || actual !== version) {
          throw new Error(`expected ${module}@${version}, received ${result.module || '(none)'}@${actual || '(none)'}`);
        }

        const entryPath = path.join(root, entry);
        const source = await fs.readFile(entryPath, 'utf8');
        const adapter = /['"]\.\/(__ax_telemetry[^'"]+\.(?:js|cjs))['"]/.exec(source)?.[1];
        if (!adapter) throw new Error(`telemetry import missing in ${entry}`);
        const adapterSource = await fs.readFile(path.join(path.dirname(entryPath), adapter), 'utf8');
        if (!adapterSource.includes(module)) throw new Error(`SDK import missing in ${adapter}`);
        if (pkg.devDependencies?.vite && (!configuration.requireSourceMaps || !pkg.scripts.build.includes('.ax-vite-build.cjs'))) {
          throw new Error('Vite source-map build hook missing');
        }

        console.log(`PASS   ${branch} | ${module}@${version}`);
        passed++;
      } catch (error) {
        console.error(`FAIL   ${branch} | ${String(error.message).split(/\r?\n/, 1)[0]}`);
        failed++;
      }
    }
  } finally {
    await fs.rm(work, { recursive: true, force: true });
  }

  console.log(`Checked SDK preparation. Passed ${passed}, failed ${failed}, manual runtime cases ${manual}.`);
  if (failed) process.exitCode = 1;
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
