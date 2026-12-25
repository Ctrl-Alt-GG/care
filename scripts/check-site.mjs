import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join, sep } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { parse as parseHTML } from 'parse5';
import { parse as parseYAML } from 'yaml';

const read = file => readFileSync(file, 'utf8');
const files = dir => readdirSync(dir, { recursive: true })
  .filter(path => statSync(join(dir, path)).isFile())
  .map(path => path.replaceAll(sep, '/'));
const errors = [];
const fail = (file, message) => errors.push(file + ': ' + message);
const output = new Set(files('public'));
const pages = new Map();
const sectionGuides = new Map();
const aliases = new Map();
const weights = new Map();

// Keep pinned Hugo versions aligned across config, devcontainer and CI.
const hugoToml = read('hugo.toml');
const hugoMin = /\bmin\s*=\s*['"]([\d.]+)['"]/.exec(hugoToml)?.[1];
const devcontainerHugo = JSON.parse(read('.devcontainer/devcontainer.json'))
  .features?.['ghcr.io/devcontainers/features/hugo:1']?.version;
if (!hugoMin) fail('hugo.toml', 'missing module.hugoVersion.min');
if (devcontainerHugo !== hugoMin) fail('.devcontainer/devcontainer.json', `expected Hugo ${hugoMin}, found ${devcontainerHugo}`);
for (const wf of files('.github/workflows').filter(path => path.endsWith('.yml'))) {
  const wfFile = '.github/workflows/' + wf;
  const wfHugo = /\bhugo-version:\s*['"]?([\d.]+)['"]?/.exec(read(wfFile))?.[1];
  if (wfHugo && wfHugo !== hugoMin) fail(wfFile, `expected Hugo ${hugoMin}, found ${wfHugo}`);
}

// Compare the source too. Drafts never appear in the production HTML.
function frontMatter(file) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(read(file));
  if (!match) throw new Error(file + ': expected YAML front matter');
  const data = parseYAML(match[1]);
  if (!data.title?.trim()) fail(file, 'missing title');
  if (!data.description?.trim() || [...data.description].length > 160) fail(file, 'expected a description of 1 to 160 characters');
  if (!Number.isInteger(data.weight)) fail(file, 'missing integer weight');
  return data;
}

const sources = new Set(files('content').filter(path => path.endsWith('.md')));
const allMarkdown = [...sources].map(path => read('content/' + path)).join('\n');
const allTemplates = files('layouts').filter(path => path.endsWith('.html')).map(path => read('layouts/' + path)).join('\n');

for (const shortcode of files('layouts/_shortcodes').filter(path => path.endsWith('.html'))) {
  const name = basename(shortcode, '.html');
  if (!new RegExp(`\\{\\{[<%]\\s*${name}\\b`).test(allMarkdown)) {
    fail('layouts/_shortcodes/' + shortcode, 'unused shortcode');
  }
}

for (const icon of files('assets/icons').filter(path => path.endsWith('.svg'))) {
  const iconFile = 'assets/icons/' + icon;
  const svg = read(iconFile);
  if (/<script\b|\bon\w+\s*=|\bstyle\s*=/i.test(svg)) fail(iconFile, 'disallowed script, event handler or inline style in SVG');
  const name = basename(icon, '.svg');
  if (!new RegExp(`["']${name}["']`).test(allTemplates)) fail(iconFile, 'unused icon');
}
if (/<script\b|\bon\w+\s*=|\bstyle\s*=/i.test(read('static/favicon.svg'))) {
  fail('static/favicon.svg', 'disallowed script, event handler or inline style in SVG');
}

const screenshots = new Set(files('assets/screenshots/lobby'));
for (const shot of screenshots) {
  const match = /^(.+)\.(hu|en)\.png$/.exec(shot);
  if (!match) {
    fail('assets/screenshots/lobby/' + shot, 'expected <name>.hu.png or <name>.en.png');
    continue;
  }
  const [, name, lang] = match;
  const pair = `${name}.${lang === 'hu' ? 'en' : 'hu'}.png`;
  if (!screenshots.has(pair)) fail('assets/screenshots/lobby/' + shot, 'missing ' + pair);
  if (lang === 'hu' && !new RegExp(`lobby-screen\\b[^>]*\\bname="${name}"`).test(allMarkdown)) {
    fail('assets/screenshots/lobby/' + shot, 'unused screenshot pair ' + name);
  }
}

for (const path of new Set([...sources].map(path => path.replace(/\.en\.md$/, '.md')))) {
  const en = path.replace(/\.md$/, '.en.md');
  if (!sources.has(path) || !sources.has(en)) {
    fail('content', 'missing ' + (sources.has(path) ? en : path));
    continue;
  }
  const huData = frontMatter('content/' + path);
  const enData = frontMatter('content/' + en);
  for (const key of ['weight', 'date', 'draft', 'slug', 'aliases']) {
    if (!isDeepStrictEqual(huData[key], enData[key])) fail(path, key + ' differs from ' + en);
  }
  const index = path.endsWith('_index.md');
  const key = (index ? 'indexes' : dirname(path)) + '/' + huData.weight;
  if (weights.has(key)) fail(path, 'weight also used by ' + weights.get(key));
  weights.set(key, path);

  const route = path.replace(/_index\.md$/, '').replace(/\.md$/, '/');
  for (const prefix of ['', 'en/']) {
    const file = prefix + route + 'index.html';
    if (huData.draft) {
      if (output.has(file)) fail(file, 'published draft');
      continue;
    }
    if (!output.has(file)) fail(path, 'missing public/' + file);
    pages.set(file, '/' + (prefix ? '' : 'en/') + route);
    if (!index) {
      const section = prefix + dirname(path) + '/index.html';
      if (!sectionGuides.has(section)) sectionGuides.set(section, []);
      sectionGuides.get(section).push('/' + prefix + route);
    }
    for (const old of huData.aliases ?? []) {
      if (!old.startsWith('/') || old.startsWith('/en/') || !old.endsWith('/')) fail(path, 'invalid alias ' + old);
      const aliasFile = prefix + old.slice(1) + 'index.html';
      if (aliases.has(aliasFile)) fail(path, 'duplicate alias ' + old);
      aliases.set(aliasFile, '/' + prefix + route);
    }
  }
}

// The translation tables contain one string per key. Hugo also treats missing
// translations in rendered templates as build errors.
function keys(lang) {
  const file = 'i18n/' + lang + '.toml';
  const result = new Set();
  let tableKey = null;
  for (const raw of read(file).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const section = /^\[([\w-]+)\]$/.exec(line);
    if (section) {
      tableKey = section[1];
      continue;
    }
    const entry = /^([\w-]+)\s*=\s*(?:"(?:[^"\\]|\\.)+"|'[^']+')$/.exec(line);
    if (!entry) {
      fail(file, 'unrecognised TOML entry: ' + line);
      continue;
    }
    const key = tableKey && entry[1] === 'other' ? tableKey : entry[1];
    tableKey = null;
    if (result.has(key)) fail(file, 'duplicate key ' + key);
    result.add(key);
  }
  return result;
}
const hu = keys('hu');
const en = keys('en');
for (const key of new Set([...hu, ...en])) {
  if (!hu.has(key) || !en.has(key)) fail('i18n', 'missing translation for ' + key);
  if (!new RegExp(`["']${key}["']`).test(allTemplates)) fail('i18n', 'unused translation key ' + key);
}

const errorPages = new Set(['404.html', 'en/404.html']);
for (const file of [...errorPages, 'staticwebapp.config.json']) {
  if (!output.has(file)) fail('public', 'missing ' + file);
}

// Safari before 26 and home screen shortcuts can't use the SVG, so they need
// the ICO and PNG copies. Search engines skip icons that aren't square.
function iconSizes(file) {
  const data = readFileSync('public/' + file);
  if (file.endsWith('.svg')) {
    const box = /\bviewBox="([^"]+)"/.exec(data.toString())?.[1].trim().split(/[\s,]+/).map(Number) ?? [];
    return [box.slice(2)];
  }
  if (file.endsWith('.png') && data.readUInt32BE(0) === 0x89504e47) return [[data.readUInt32BE(16), data.readUInt32BE(20)]];
  if (file.endsWith('.ico') && data.readUInt32LE(0) === 0x10000) {
    return Array.from({ length: data.readUInt16LE(4) }, (_, i) => [data[6 + i * 16] || 256, data[7 + i * 16] || 256]);
  }
  return [];
}
for (const file of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png']) {
  if (!output.has(file)) {
    fail('public', 'missing ' + file);
    continue;
  }
  const sizes = iconSizes(file);
  if (!sizes.length || sizes.some(([width, height]) => !(width > 0) || width !== height)) fail(file, 'expected a square icon in this format');
}
if (output.has('staticwebapp.config.json')) {
  const config = JSON.parse(read('public/staticwebapp.config.json'));
  if (config.responseOverrides?.['404']?.rewrite !== '/404.html') fail('staticwebapp.config.json', 'missing 404 rewrite');
  const csp = config.globalHeaders?.['Content-Security-Policy'] ?? '';
  if (!csp.includes("default-src 'none'")) fail('staticwebapp.config.json', "expected default-src 'none' in Content-Security-Policy");
}
const nginxConf = read('nginx/default.conf');
for (const required of ['server_tokens off;', 'error_page 404 /404.html;', 'error_page 404 /en/404.html;', "default-src 'none'", 'X-Content-Type-Options']) {
  if (!nginxConf.includes(required)) fail('nginx/default.conf', 'missing ' + required);
}

function* elements(node, inMain = false, inColumns = false, parent = '') {
  if (node.tagName === 'main') inMain = true;
  const attr = Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]));
  if (node.tagName) yield [node.tagName, attr, inMain, inColumns, parent];
  if (/(^|\s)(\w+:)*columns-/.test(attr.class ?? '')) inColumns = true;
  for (const child of node.childNodes ?? []) yield* elements(child, inMain, inColumns, node.tagName ?? parent);
}

const ids = new Map();
const links = [];
const base = new URL(/^baseURL\s*=\s*['"]([^'"]+)/m.exec(hugoToml)[1]);
for (const file of output) {
  if (!file.endsWith('.html')) continue;
  const targets = new Set();
  ids.set(file, targets);
  const anchors = new Set();
  const resources = new Set();
  let languageSwitch, refresh;
  let hasContent = false;
  for (const [tag, attr, inMain, inColumns, parent] of elements(parseHTML(read('public/' + file)))) {
    if (inMain && (tag === 'p' || tag === 'li')) hasContent = true;
    if (tag === 'script' || 'style' in attr) fail(file, `disallowed <${tag}> or inline style under strict CSP`);
    // Columns can put a heading and its links on different sides. A
    // link-group section keeps them together; Firefox ignores break-after.
    if (tag === 'h2' && inColumns && parent !== 'section') fail(file, `put h2#${attr.id} in a link-group, or the columns can separate it from its links`);
    if (attr.id) {
      if (targets.has(attr.id)) fail(file, 'duplicate id ' + attr.id);
      targets.add(attr.id);
    }
    if (tag === 'a') {
      anchors.add(attr.href);
      if (attr.hreflang) languageSwitch = attr.href;
      links.push([file, attr.href, tag, attr.hreflang]);
    }
    if (tag === 'meta' && attr['http-equiv'] === 'refresh') refresh = attr.content;
    if (tag === 'img' && !attr.alt?.trim()) fail(file, 'missing alt for ' + attr.src);
    if (tag === 'link' && ['stylesheet', 'icon', 'apple-touch-icon'].includes(attr.rel)) {
      resources.add(attr.rel);
      links.push([file, attr.href, tag]);
    }
    if (tag === 'img') links.push([file, attr.src, tag]);
    if (tag === 'source' && attr.srcset) {
      for (const candidate of attr.srcset.split(',')) {
        links.push([file, candidate.trim().split(/\s+/)[0], tag]);
      }
    }
  }
  if (pages.has(file) || errorPages.has(file)) {
    for (const rel of ['stylesheet', 'icon', 'apple-touch-icon']) {
      if (!resources.has(rel)) fail(file, 'missing ' + rel + ' link');
    }
  }
  for (const guide of sectionGuides.get(file) ?? []) {
    if (!anchors.has(guide)) fail(file, 'missing guide link ' + guide);
  }
  if (errorPages.has(file) && (!anchors.has('/') || !anchors.has('/en/'))) fail(file, 'link to both home pages');
  if (pages.has(file) && !hasContent) fail(file, 'no paragraphs or list items in main');
  if (pages.has(file) && languageSwitch !== pages.get(file)) fail(file, 'expected language switch to ' + pages.get(file));
  if (refresh && pages.has(file)) fail(file, 'a page was replaced by a redirect');
  if (aliases.has(file) && refresh !== '0; url=' + aliases.get(file)) fail(file, 'expected redirect to ' + aliases.get(file));
}
for (const file of aliases.keys()) {
  if (!output.has(file)) fail('public', 'missing old URL ' + file);
}

for (const [file, href, tag, switchLanguage] of links) {
  if (!href) {
    fail(file, 'missing URL on ' + tag);
    continue;
  }
  try {
    const url = new URL(href, new URL(file, base));
    if (url.origin !== base.origin) {
      if (tag !== 'a' || !['https:', 'mailto:', 'tel:'].includes(url.protocol)) fail(file, 'unexpected external resource ' + href);
      continue;
    }
    if (href.startsWith('//') || href.startsWith(base.origin)) fail(file, 'use a host-relative URL for ' + href);
    const path = decodeURIComponent(url.pathname.slice(1));
    const target = path.endsWith('/') || !path ? path + 'index.html' : path;
    if (!output.has(target)) fail(file, 'missing target ' + href);
    else if (url.hash && !ids.get(target)?.has(decodeURIComponent(url.hash.slice(1)))) fail(file, 'missing fragment ' + href);
    if (aliases.has(target)) fail(file, 'link directly to ' + aliases.get(target) + ' instead of ' + href);
    if (pages.has(file) && pages.has(target) && !switchLanguage && file.startsWith('en/') !== target.startsWith('en/')) {
      fail(file, 'link changes language: ' + href);
    }
  } catch {
    fail(file, 'invalid URL ' + href);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Checked %d translated page pairs, %d old URLs and %d rendered links and assets.', pages.size / 2, aliases.size, links.length);
}
