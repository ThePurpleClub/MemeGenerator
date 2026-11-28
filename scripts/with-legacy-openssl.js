'use strict';

// react-scripts 3 uses Webpack 4, which still hashes with OpenSSL's MD4.
// Node 17+ disables that algorithm unless the legacy provider is enabled.
// The flag has to be in NODE_OPTIONS because react-scripts spawns a child
// Node process for the actual build.
const { spawnSync } = require('child_process');

const flag = '--openssl-legacy-provider';
const current = process.env.NODE_OPTIONS || '';
if (!current.includes('openssl-legacy-provider')) {
  process.env.NODE_OPTIONS = `${current} ${flag}`.trim();
}

const script = process.argv[2];
if (!script) {
  console.error(
    'Usage: node scripts/with-legacy-openssl.js <start|build> [react-scripts args...]'
  );
  process.exit(1);
}

const result = spawnSync(
  process.execPath,
  [
    require.resolve('react-scripts/bin/react-scripts.js'),
    script,
    ...process.argv.slice(3),
  ],
  { stdio: 'inherit', env: process.env }
);

if (result.error) {
  console.error(result.error);
  process.exit(1);
}

process.exit(result.status == null ? 1 : result.status);
