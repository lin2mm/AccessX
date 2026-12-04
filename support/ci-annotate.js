#!/usr/bin/env node
// Turns failing tests in node:test TAP output into GitHub Actions error annotations.
// Why: annotations are readable through the GitHub REST API (check-runs/<id>/annotations),
// while full job logs are served from a separate storage host that some environments
// (including the agent sandbox) cannot reach. Usage: node support/ci-annotate.js test-output.txt
'use strict';
const fs = require('fs');

const file = process.argv[2];
if (!file || !fs.existsSync(file)) { console.error('ci-annotate: no test output file'); process.exit(0); }
const lines = fs.readFileSync(file, 'utf8').split('\n');
const esc = s => String(s).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');

let found = 0;
for (let i = 0; i < lines.length && found < 20; i++) {
  const m = /^\s*not ok \d+ - (.*)$/.exec(lines[i]);
  if (!m) continue;
  // Subtests that fail only because a child failed add no information.
  const block = [];
  for (let j = i + 1; j < lines.length && block.length < 30; j++) {
    if (/^\s*(not )?ok \d+ - /.test(lines[j]) || /^\s*# Subtest:/.test(lines[j])) break;
    block.push(lines[j].trim());
  }
  const text = block.join('\n');
  if (/failureType: 'subtestsFailed'/.test(text)) continue;
  const loc = /location: '([^']+):(\d+):\d+'/.exec(text);
  const rel = loc ? loc[1].replace(/^.*?\/(test|support)\//, '$1/') : '';
  const where = loc ? `file=${rel},line=${loc[2]},` : '';
  const body = block.filter(l => l && l !== '---' && l !== '...' && !/^(duration_ms|type):/.test(l)).slice(0, 18).join('\n');
  console.log(`::error ${where}title=${esc('not ok - ' + m[1]).slice(0, 240)}::${esc(body).slice(0, 3800)}`);
  found++;
}
if (!found) console.log('ci-annotate: no failing test found in output (failure happened outside a test?)');
