import { randomBytes } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

try {
  await readFile('.env', 'utf8');
  console.log('File .env gia presente: mantenuto senza modifiche.');
} catch {
  const example = await readFile('.env.example', 'utf8');
  const secret = randomBytes(48).toString('hex');
  const configured = example.replace('SESSION_SECRET=GENERATE_ON_FIRST_START', `SESSION_SECRET=${secret}`);
  await writeFile('.env', configured, { encoding: 'utf8', flag: 'wx' });
  console.log('Creato .env con SESSION_SECRET casuale.');
}
