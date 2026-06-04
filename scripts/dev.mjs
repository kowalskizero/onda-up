import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const projectRoot = process.cwd();
const localConfig = resolve(projectRoot, 'work', 'astro-config');

mkdirSync(localConfig, { recursive: true });

const astroBin = resolve(projectRoot, 'node_modules', '.bin', process.platform === 'win32' ? 'astro.cmd' : 'astro');
const command = process.platform === 'win32' ? 'cmd.exe' : astroBin;
const args = process.platform === 'win32'
  ? ['/c', astroBin, 'dev', '--host', '127.0.0.1', '--port', '4321']
  : ['dev', '--host', '127.0.0.1', '--port', '4321'];

const child = spawn(
  command,
  args,
  {
    cwd: projectRoot,
    env: {
      ...process.env,
      ASTRO_TELEMETRY_DISABLED: '1',
      XDG_CONFIG_HOME: localConfig,
    },
    stdio: 'inherit',
    shell: false,
  },
);

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
