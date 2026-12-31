#!/usr/bin/env node
// Validates the static landing page under site/ against README.md.
// Zero dependencies; Node built-ins only.

import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readmePath = join(root, "README.md");
const siteDir = join(root, "site");
const indexHtmlPath = join(siteDir, "index.html");
const stylesPath = join(siteDir, "styles.css");
const cnamePath = join(siteDir, "CNAME");

const failures = [];
const fail = (message) => failures.push(message);

const validateWorkflowPath = join(root, ".github/workflows/validate-schema.yml");
if (existsSync(validateWorkflowPath)) {
  const workflow = readFileSync(validateWorkflowPath, "utf8");
  if (!/^\s*-\s*"README\.md"\s*$/m.test(workflow)) {
    fail('validate-schema.yml paths must include "README.md" so README drift is checked on PRs');
  }
}

const requiredFiles = [indexHtmlPath, stylesPath, cnamePath];
for (const file of requiredFiles) {
  if (!existsSync(file)) fail(`missing required file: ${file.replace(root + "/", "")}`);
}

const cname = existsSync(cnamePath) ? readFileSync(cnamePath, "utf8") : "";
if (existsSync(cnamePath) && cname.trim() !== "takt.javimb.com") {
  fail(`site/CNAME must be exactly "takt.javimb.com", got ${JSON.stringify(cname)}`);
}

const html = existsSync(indexHtmlPath) ? readFileSync(indexHtmlPath, "utf8") : "";
if (existsSync(indexHtmlPath)) {
  const decoded = decodeEntities(html);

  if (!html.includes('href="styles.css"')) fail('site/index.html must reference href="styles.css"');
  if (!html.includes('<meta name="viewport"')) fail('site/index.html must include a viewport meta tag');
  if (!html.includes('<html lang="en"')) fail('site/index.html must include <html lang="en"');
  const tagline = "Spec-driven development at the pace you set.";
  if (!decoded.includes(tagline)) fail(`site/index.html must contain the tagline: ${tagline}`);

  const readme = existsSync(readmePath) ? readFileSync(readmePath, "utf8") : "";
  const prompt = extractInstallPrompt(readme);
  if (!prompt) {
    fail("could not extract the install prompt block from README.md");
  } else if (!decoded.includes(prompt)) {
    fail("install prompt in site/index.html does not match the README install prompt verbatim");
  }

  const anchors = [...html.matchAll(/https:\/\/github\.com\/javimb\/takt\/blob\/main\/README\.md#([^"'\s]+)/g)].map(
    (match) => match[1],
  );
  if (anchors.length === 0) fail("site/index.html must link to README anchors");
  const slugs = new Set(
    [...readme.matchAll(/^#{1,6}\s+(.+)$/gm)].map((match) => githubSlug(match[1])),
  );
  for (const anchor of anchors) {
    if (!slugs.has(anchor)) fail(`README anchor not found in README.md: #${anchor}`);
  }

  if (!html.includes('https://github.com/javimb/takt"')) {
    fail("site/index.html must link to https://github.com/javimb/takt");
  }
  for (const anchor of ["choose-your-pace", "batch-mode"]) {
    if (!html.includes(`README.md#${anchor}`)) {
      fail(`site/index.html must link to README.md#${anchor}`);
    }
  }

  const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)];
  if (scripts.length > 1) fail(`site/index.html must have at most one inline <script>, found ${scripts.length}`);
  for (const match of scripts) {
    if (/\bsrc\s*=/i.test(match[1])) fail("site/index.html must not load external scripts");
  }
  const copyButton = html.match(/<button\b[^>]*>/gi)?.find((tag) => /copy/i.test(tag));
  if (!copyButton) {
    fail("site/index.html must include a copy button");
  } else {
    if (!/\bhidden\b/.test(copyButton)) fail("copy button must carry the hidden attribute in markup");
  }
  if (scripts.length > 0 && !html.includes("navigator.clipboard")) {
    fail("inline script must reference navigator.clipboard");
  }
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL: ${failure}`);
  process.exit(1);
}

console.log("site checks passed");

function decodeEntities(text) {
  const entities = { "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&amp;": "&" };
  return text.replace(/&(?:lt|gt|amp|quot|#39);/g, (entity) => entities[entity]);
}

function githubSlug(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trimStart()
    .replace(/\s/g, "-");
}

function extractInstallPrompt(readme) {
  const summaryIndex = readme.indexOf("<summary>Install prompt");
  if (summaryIndex === -1) return null;
  const afterSummary = readme.slice(summaryIndex);
  const fence = afterSummary.match(/```[^\n]*\n([\s\S]*?)\n```/);
  return fence ? fence[1].trim() : null;
}
