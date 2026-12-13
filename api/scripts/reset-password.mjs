
// Admin-only: set a Supabase user's password to one you choose.
//
//   npm run reset-password -- user@example.com
//

import { createClient } from '@supabase/supabase-js';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const apiDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const MIN_PASSWORD_LENGTH = 8;

// ---- config ---------------------------------------------------------------

function parseVars(text) {
  const out = {};
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return out;
}

function loadConfig() {
  const devVars = existsSync(join(apiDir, '.dev.vars'))
    ? parseVars(readFileSync(join(apiDir, '.dev.vars'), 'utf8'))
    : {};
  const toml = parseVars(
    readFileSync(join(apiDir, 'wrangler.toml'), 'utf8')
      .split(/\r?\n/)
      .filter((l) => /^\s*SUPABASE_URL\s*=/.test(l))
      .join('\n'),
  );
  const url = process.env.SUPABASE_URL || devVars.SUPABASE_URL || toml.SUPABASE_URL;
  const key = process.env.SUPABASE_PRIVATE_KEY || devVars.SUPABASE_PRIVATE_KEY;
  if (!url) fail('SUPABASE_URL not found (env, api/.dev.vars, or api/wrangler.toml).');
  if (!key) fail('SUPABASE_PRIVATE_KEY not found. Put it in api/.dev.vars or export it in your shell.');
  return { url, key };
}

// ---- prompts --------------------------------------------------------------

function fail(msg) {
  console.error(`\n✖ ${msg}`);
  process.exit(1);
}

function ask(question, { hidden = false } = {}) {
  return new Promise((resolve) => {
    const stdin = process.stdin;
    if (!stdin.isTTY) fail('This script needs an interactive terminal (it prompts for the password).');
    process.stdout.write(question);
    let buf = '';
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === '\u0003') { // Ctrl-C
          stdin.setRawMode(false);
          process.stdout.write('\n');
          process.exit(130);
        } else if (ch === '\r' || ch === '\n') {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off('data', onData);
          process.stdout.write('\n');
          return resolve(buf);
        } else if (ch === '\u007f' || ch === '\b') {
          buf = buf.slice(0, -1);
        } else if (ch >= ' ') {
          buf += ch;
          if (!hidden) process.stdout.write(ch);
        }
      }
    };
    stdin.on('data', onData);
  });
}

// ---- main -----------------------------------------------------------------

const email = (process.argv[2] || '').trim().toLowerCase();
if (!email || !email.includes('@')) {
  fail('Usage: npm run reset-password -- user@example.com');
}

const { url, key } = loadConfig();
const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

// The admin API has no "get user by email", so page through the user list.
async function findUserByEmail(target) {
  const perPage = 200;
  for (let page = 1; ; page++) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage });
    if (error) fail(`Could not list users: ${error.message}`);
    const hit = data.users.find((u) => (u.email || '').toLowerCase() === target);
    if (hit) return hit;
    if (data.users.length < perPage) return null;
  }
}

const user = await findUserByEmail(email);
if (!user) fail(`No user found with email ${email}.`);

console.log(`\nProject : ${new URL(url).host}`);
console.log(`User    : ${user.email}  (${user.id})`);

const password = await ask('New password (hidden): ', { hidden: true });
if (password.length < MIN_PASSWORD_LENGTH) fail(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
const again = await ask('Confirm password:      ', { hidden: true });
if (password !== again) fail('Passwords did not match. Nothing was changed.');

const ok = (await ask(`Reset the password for ${user.email}? (y/N) `)).trim().toLowerCase();
if (ok !== 'y' && ok !== 'yes') fail('Cancelled. Nothing was changed.');

const { error } = await supabase.auth.admin.updateUserById(user.id, { password });
if (error) fail(`Supabase refused the update: ${error.message}`);

console.log(`\n✔ Password updated for ${user.email}. They can log in with the new password now.`);
console.log('  Existing sessions stay signed in until their tokens expire.');
