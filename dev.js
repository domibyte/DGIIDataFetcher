const { spawn } = require('child_process');
require('dotenv').config(); // Carga variables desde .env

const port = process.env.PORT || '3000'; // Puerto por defecto si no se define
const docsUrl = `http://localhost:${port}/docs`;

const server = spawn('npx nest start --watch', { shell: true });

server.stdout.on('data', (data) => {
  const output = data.toString();
  process.stdout.write(output);

  if (output.includes('Nest application successfully started')) {
    import('open').then(open => open.default(docsUrl));
  }
});

server.stderr.on('data', (data) => {
  process.stderr.write(data.toString());
});

server.on('exit', (code) => {
  console.log(`NestJS process exited with code ${code}`);
});
