import { spawn } from 'node:child_process';

const port = process.env.PORT ?? '8080';
const python = process.platform === 'win32' ? 'python' : 'python3';
const server = spawn(python, ['-m', 'http.server', port, '--bind', '127.0.0.1', '--directory', 'dist'], {
  stdio: 'inherit',
});
server.on('error', (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
server.on('exit', (code) => { process.exitCode = code ?? 0; });
