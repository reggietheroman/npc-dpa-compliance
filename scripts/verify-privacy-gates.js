#!/usr/bin/env node

/**
 * NPC Data Privacy Act (RA 10173) compliance scanner.
 *
 * Copy this file to the consuming project's scripts/ directory and run:
 *   node scripts/verify-privacy-gates.js
 *
 * Optional env:
 *   PRIVACY_SCAN_ROOT  — project root (default: parent of scripts/)
 *   PRIVACY_SCAN_SRC   — source dir relative to root (default: src)
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(process.env.PRIVACY_SCAN_ROOT || path.join(__dirname, '..'));
const SRC_DIR = path.join(ROOT_DIR, process.env.PRIVACY_SCAN_SRC || 'src');

let issuesFound = 0;
let warningsFound = 0;

console.log('Running NPC Data Privacy Act (RA 10173) compliance scan...\n');

console.log('1. Checking required privacy governance artifacts...');
const REQUIRED_DOCS = [
  'docs/npc-data-privacy-act-summary.md',
  'docs/dpa-compliance-plan.md',
  'docs/privacy-notice-template.md',
  'docs/privacy-impact-assessment-template.md',
  '.cursor/rules/privacy-compliance.mdc',
  '.cursor/skills/dpa-compliance-check/SKILL.md',
];

REQUIRED_DOCS.forEach((doc) => {
  const fullPath = path.join(ROOT_DIR, doc);
  if (fs.existsSync(fullPath)) {
    console.log(`  OK  ${doc}`);
  } else {
    console.error(`  MISSING  ${doc}`);
    issuesFound += 1;
  }
});

function getFiles(dir, extensions = ['.ts', '.tsx', '.js', '.jsx']) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.git') {
        files.push(...getFiles(fullPath, extensions));
      }
    } else if (extensions.includes(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }
  return files;
}

console.log('\n2. Scanning source for unmasked PII in logs...');
const srcFiles = getFiles(SRC_DIR);

if (srcFiles.length === 0) {
  console.log(`  (no source files under ${path.relative(ROOT_DIR, SRC_DIR) || 'src'} — skip)`);
}

const PII_LOG_PATTERNS = [
  {
    regex:
      /console\.(log|error|warn|info|debug)\s*\([^)]*\b(user|email|phone|phoneNumber|firstName|lastName)\b[^)]*\)/i,
    description: 'Potential unmasked personal data logged to console/telemetry',
  },
];

srcFiles.forEach((filePath) => {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const relativePath = path.relative(ROOT_DIR, filePath);
  const isTest = relativePath.includes('__tests__') || relativePath.includes('.test.');

  lines.forEach((line, index) => {
    if (line.trim().startsWith('//') || line.trim().startsWith('*')) return;

    PII_LOG_PATTERNS.forEach(({ regex, description }) => {
      if (regex.test(line) && !line.includes('maskEmail') && !line.includes('maskPhone')) {
        if (isTest) {
          console.warn(`  WARN  [${relativePath}:${index + 1}] ${description}`);
          warningsFound += 1;
        } else {
          console.error(`  FAIL  [${relativePath}:${index + 1}] ${description}`);
          console.error(`        ${line.trim()}`);
          issuesFound += 1;
        }
      }
    });
  });
});

console.log('\n3. Checking for hardcoded real emails/phones...');
const ALL_CODE_FILES = srcFiles.length > 0 ? srcFiles : getFiles(ROOT_DIR);
const REAL_EMAIL_PATTERN =
  /['"][a-zA-Z0-9._%+-]+@(?!example\.com|test\.com)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}['"]/g;
const REAL_PH_PHONE_PATTERN = /['"](\+639\d{9}|09\d{9})['"]/g;

ALL_CODE_FILES.forEach((filePath) => {
  const content = fs.readFileSync(filePath, 'utf8');
  const relativePath = path.relative(ROOT_DIR, filePath);
  if (relativePath.startsWith('docs/') || relativePath.startsWith('cursor/')) return;

  const emailMatches = content.match(REAL_EMAIL_PATTERN);
  if (emailMatches) {
    emailMatches.forEach((match) => {
      console.warn(
        `  WARN  [${relativePath}] Possible real email: ${match} (use @example.com in fixtures)`,
      );
      warningsFound += 1;
    });
  }

  const phoneMatches = content.match(REAL_PH_PHONE_PATTERN);
  if (phoneMatches) {
    phoneMatches.forEach((match) => {
      console.warn(
        `  WARN  [${relativePath}] Possible PH phone: ${match} (use dummy +639000000000)`,
      );
      warningsFound += 1;
    });
  }
});

console.log('\n========================================');
console.log(`Scan complete: ${issuesFound} error(s), ${warningsFound} warning(s)`);
console.log('========================================');

if (issuesFound > 0) {
  console.error('\nPRIVACY GATE FAILED.\n');
  process.exit(1);
}

console.log('\nPRIVACY GATE PASSED.\n');
process.exit(0);
