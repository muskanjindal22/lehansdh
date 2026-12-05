#!/usr/bin/env node
/**
 * Upload dist/ to DreamHost over SSH with rsync.
 *
 *   npm run build && npm run deploy            # uses .env
 *   npm run deploy -- --dry-run                # show what would change
 *
 * Reads DEPLOY_USER, DEPLOY_HOST and DEPLOY_PATH from .env (see .env.example).
 * --delete removes files on the server that are no longer in dist/, so old
 * hashed assets don't pile up. It never touches anything outside DEPLOY_PATH.
 */
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync } from 'node:fs';

if (existsSync('.env')) process.loadEnvFile('.env');

const { DEPLOY_USER, DEPLOY_HOST, DEPLOY_PATH } = process.env;
const missing = Object.entries({ DEPLOY_USER, DEPLOY_HOST, DEPLOY_PATH })
  .filter(([, v]) => !v)
  .map(([k]) => k);

if (missing.length) {
  console.error(`Missing ${missing.join(', ')}. Copy .env.example to .env and fill it in.`);
  process.exit(1);
}
if (!existsSync('dist/index.html')) {
  console.error('No build found. Run `npm run build` first.');
  process.exit(1);
}
// DreamHost needs the Apache config. It lives outside public/ because Spacefast
// rejects .htaccess, so add it to the build here.
copyFileSync('deploy/dreamhost/.htaccess', 'dist/.htaccess');

if (DEPLOY_PATH === '/' || DEPLOY_PATH.split('/').filter(Boolean).length < 2) {
  console.error(`Refusing to deploy to "${DEPLOY_PATH}": use the full domain folder, e.g. /home/user/lehans.com`);
  process.exit(1);
}

const args = [
  '-avz',
  '--delete',
  '--exclude=.DS_Store',
  // Keep things on the server that are not part of the site build.
  '--exclude=.well-known/',
  '--exclude=.dh-diag',
  ...(process.argv.includes('--dry-run') ? ['--dry-run'] : []),
  'dist/',
  `${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH.replace(/\/?$/, '/')}`,
];

console.log(`rsync ${args.join(' ')}\n`);
const result = spawnSync('rsync', args, { stdio: 'inherit' });
process.exit(result.status ?? 1);
