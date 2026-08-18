import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const contentRoot = resolve(process.env.HOLDFAST_CONTENT_DIR || join(repoRoot, '..', 'holdfast-content'));
const checkOnly = process.argv.includes('--check');

const pages = [
  {
    source: 'books/what-the-stones-remember/00-prologue.md',
    template: 'content-templates/the-keepers/prologue.md.tmpl',
    output: 'src/pages/the-keepers/prologue.md',
    heading: '## Prologue: Embers',
    setting: '*The fjord-lands of the North — in the days when the dead would not stay dead*',
    trailingNote: /^\*Document version .+\*$/,
  },
  {
    source: 'books/what-the-stones-remember/01-chapter-01.md',
    template: 'content-templates/the-keepers/chapter-one.md.tmpl',
    output: 'src/pages/the-keepers/chapter-one.md',
    heading: '## Chapter One — Bar Tab at the Marriott',
    trailingNote: /^\*Chapter One v.+\*$/,
  },
];

const contentDrivenBooks = [
  {
    id: 'killer-snerfs',
    metadata: 'books/killer-snerfs/book.json',
    assets: [
      { field: 'coverSource', outputDir: 'public/images/snerfs' },
      { field: 'landing.heroSource', outputDir: 'public/images/snerfs' },
    ],
  },
];

function fail(message) {
  throw new Error(`Holdfast content sync: ${message}`);
}

function normalize(text) {
  return text.replace(/\r\n/g, '\n');
}

function nestedValue(object, path) {
  return path.split('.').reduce((value, key) => value?.[key], object);
}

function contentAssetPath(relative, source) {
  if (typeof relative !== 'string' || !relative || relative.includes('..')) {
    fail(`${source} must name an asset beneath public/.`);
  }
  return join(contentRoot, 'public', relative);
}

async function filesMatch(left, right) {
  try {
    const [leftBytes, rightBytes] = await Promise.all([readFile(left), readFile(right)]);
    return leftBytes.equals(rightBytes);
  } catch {
    return false;
  }
}

function splitFrontmatter(text, source) {
  const normalized = normalize(text);
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n\n?/);
  if (!match) fail(`${source} has no frontmatter.`);
  return { frontmatter: match[1], body: normalized.slice(match[0].length) };
}

function consumeBlank(lines) {
  while (lines[0] === '') lines.shift();
}

function expect(lines, expected, source) {
  const actual = lines.shift();
  if (actual !== expected) fail(`${source} expected ${JSON.stringify(expected)} but found ${JSON.stringify(actual)}.`);
}

function extractPublicBody(raw, page) {
  const { frontmatter, body } = splitFrontmatter(raw, page.source);
  for (const required of [
    'series: the-keepers',
    'storylark:',
    'type: chapter',
    'book: what-the-stones-remember',
    'publish: true',
  ]) {
    if (!frontmatter.includes(required)) fail(`${page.source} is missing ${JSON.stringify(required)}.`);
  }

  const lines = body.split('\n');
  consumeBlank(lines);
  expect(lines, '# THE KEEPERS: WHAT THE STONES REMEMBER', page.source);
  expect(lines, '## *Book One of The Keepers*', page.source);
  consumeBlank(lines);
  expect(lines, page.heading, page.source);
  consumeBlank(lines);

  if (page.setting) {
    expect(lines, page.setting, page.source);
    consumeBlank(lines);
  }

  if (lines[0] === '---') {
    lines.shift();
    consumeBlank(lines);
  }

  while (lines.at(-1) === '') lines.pop();
  if (page.trailingNote.test(lines.at(-1) || '')) {
    lines.pop();
    while (lines.at(-1) === '') lines.pop();
  }

  return `${lines.join('\n')}\n`;
}

let failed = false;
for (const page of pages) {
  const sourcePath = join(contentRoot, page.source);
  const templatePath = join(repoRoot, page.template);
  const outputPath = join(repoRoot, page.output);
  const [source, template] = await Promise.all([readFile(sourcePath, 'utf8'), readFile(templatePath, 'utf8')]);
  const rendered = normalize(template).replace('{{CONTENT}}', extractPublicBody(source, page).trimEnd());

  if (checkOnly) {
    const current = normalize(await readFile(outputPath, 'utf8'));
    if (current !== rendered) {
      console.error(`${page.output} is not synchronized with ${page.source}.`);
      failed = true;
    } else {
      console.log(`${page.output}: synchronized`);
    }
  } else {
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, rendered, 'utf8');
    console.log(`${page.source} -> ${page.output}`);
  }
}

for (const book of contentDrivenBooks) {
  const metadataPath = join(contentRoot, book.metadata);
  const metadata = JSON.parse(await readFile(metadataPath, 'utf8'));
  if (metadata.id !== book.id) fail(`${book.metadata} must use id ${book.id}.`);

  for (const asset of book.assets) {
    const assetRelative = nestedValue(metadata, asset.field);
    const sourcePath = contentAssetPath(assetRelative, `${book.metadata}:${asset.field}`);
    const outputPath = join(repoRoot, asset.outputDir, basename(assetRelative));

    if (checkOnly) {
      if (!(await filesMatch(sourcePath, outputPath))) {
        console.error(`${relative(repoRoot, outputPath)} is not synchronized with ${assetRelative}.`);
        failed = true;
      } else {
        console.log(`${relative(repoRoot, outputPath)}: synchronized`);
      }
    } else {
      await mkdir(dirname(outputPath), { recursive: true });
      await copyFile(sourcePath, outputPath);
      console.log(`${assetRelative} -> ${relative(repoRoot, outputPath)}`);
    }
  }
}

if (failed) process.exit(1);
