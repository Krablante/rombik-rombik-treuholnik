import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const pascal = join(root, 'pascal');
const version = '3.0.1';
const packageName = `pas2js-linux-x86_64-${version}`;
const checksum = 'cd1ed3dcb5a8370c22b4638be70e154a8306d5911f308c0677684824f438cee1';
const work = mkdtempSync(join(tmpdir(), 'rombik-build-'));

function compilerHome() {
  if (process.env.PAS2JS_HOME) return resolve(process.env.PAS2JS_HOME);
  if (process.platform !== 'linux' || process.arch !== 'x64') {
    throw new Error('Укажите PAS2JS_HOME с распакованным Pas2JS 3.0.1 для вашей системы.');
  }

  const archive = join(work, `${packageName}.zip`);
  const url = `https://downloads.freepascal.org/fpc/contrib/pas2js/${version}/${packageName}.zip`;
  execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--retry', '3',
    '--connect-timeout', '15', '--max-time', '60', '--output', archive, url], { stdio: 'inherit' });
  const digest = createHash('sha256').update(readFileSync(archive)).digest('hex');
  if (digest !== checksum) throw new Error(`Не совпала контрольная сумма ${packageName}.zip`);
  execFileSync('unzip', ['-q', archive, '-d', work], { stdio: 'inherit' });
  return join(work, packageName);
}

try {
  const home = compilerHome();
  const compiler = join(home, 'bin', process.platform === 'win32' ? 'pas2js.exe' : 'pas2js');
  const rtl = join(home, 'packages', 'rtl', 'src');
  const compilerVersion = execFileSync(compiler, ['-n', '-iV'], { encoding: 'utf8' }).trim();
  if (compilerVersion !== version) throw new Error(`Требуется Pas2JS ${version}, найден ${compilerVersion}`);

  const output = join(work, 'site');
  cpSync(join(root, 'web'), output, { recursive: true });
  cpSync(pascal, join(output, 'pascal'), { recursive: true });

  const sources = {};
  for (const name of ['rombik', 'absdemo']) {
    const source = join(pascal, `${name}.pas`);
    const module = join(output, `${name}.js`);
    execFileSync(compiler, [
      '-n', '-Tbrowser', '-Jc', '-O2', `-Fu${pascal}`, `-Fu${rtl}`,
      `-Ji${join(rtl, 'rtl.js')}`, `-o${module}`, source,
    ], { stdio: 'inherit' });
    appendFileSync(module, '\nexport function run() { return rtl.run(); }\n');
    sources[name] = readFileSync(source, 'utf8');
  }
  writeFileSync(join(output, 'sources.js'), `export default ${JSON.stringify(sources)};\n`);

  rmSync(dist, { recursive: true, force: true });
  cpSync(output, dist, { recursive: true });
  console.log('dist/');
} finally {
  rmSync(work, { recursive: true, force: true });
}
