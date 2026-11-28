#!/usr/bin/env node
// Tools syntax test: verify that all tool scripts have valid syntax and can be loaded.
// Tests that each .mjs file in tools/ can be parsed without syntax errors.
//   node tests/tools.mjs
// Exit code 1 if any tool has syntax errors.

import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const ICI = dirname(fileURLToPath(import.meta.url));
const ROOT = join(ICI, '..');
const TOOLS = join(ROOT, 'tools');

const failures = [];

// Find all .mjs files in tools/
const toolFiles = readdirSync(TOOLS)
  .filter(f => f.endsWith('.mjs'))
  .map(f => join(TOOLS, f));

let totalChecked = 0;

// Check each tool file
for (const toolFile of toolFiles) {
  const fileName = toolFile.split(/[/\\]/).pop();
  totalChecked++;

  // Use node --check to verify syntax
  const result = await new Promise((resolve) => {
    const proc = spawn('node', ['--check', toolFile], {
      stdio: 'pipe',
      shell: true
    });

    let stderr = '';
    proc.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    proc.on('close', (code) => {
      resolve({ code, stderr });
    });
  });

  if (result.code !== 0) {
    console.log(`✗ ${fileName}`);
    console.log(`  ${result.stderr.trim()}`);
    failures.push(fileName);
  } else {
    console.log(`✓ ${fileName}`);
  }
}

// Final report
if (failures.length) {
  console.log(`\n✗ tools: ${failures.length} syntax error(s) in ${totalChecked} tools`);
  process.exit(1);
}

console.log(`\n✓ tools: all ${totalChecked} tool scripts have valid syntax`);
