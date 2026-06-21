import { spawn } from 'child_process';
import fs from 'fs';

const commands = ['map', 'map', 'mapb', 'exit'];
const child = spawn('node', ['dist/main.js']);

const outputStream = fs.createWriteStream('repl.log');

child.stdout.on('data', (data) => {
  const output = data.toString();
  outputStream.write(output);
  process.stdout.write(output);
});

child.stderr.on('data', (data) => {
  process.stderr.write(data);
});

child.stdin.on('error', (err) => {
  console.error('stdin error:', err);
});

// Send commands after a short delay
setTimeout(() => {
  commands.forEach((cmd, index) => {
    setTimeout(() => {
      child.stdin.write(cmd + '\n');
    }, index * 500);
  });
}, 1000);

// Exit after all commands are sent
setTimeout(() => {
  child.stdin.end();
}, 5000);
