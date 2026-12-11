// Downloads one freely licensed photo per catalog plant from Wikimedia
// Commons into public/plant-photos/<id>.jpg and records the credit in
// src/lib/catalog-photos.json (the cards show it under each photo).
//
//   node scripts/fetch-plant-photos.mjs            # all plants
//   node scripts/fetch-plant-photos.mjs hosta basil # only these
//
// Queries live in scripts/plant-photo-queries.json. To pin a specific photo,
// put its Commons title there instead, e.g. "File:Hosta leaves.jpg".
// Look at every photo before publishing.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const UA = 'plant-catalog-photo-fetch/1.0 (static site build script)';
const API = 'https://commons.wikimedia.org/w/api.php';
const OK_LICENSE = /^(cc0|cc[- ]by(-sa)?([ -][\d.]+)?|public domain|pd\b)/i;
const queries = JSON.parse(await readFile('scripts/plant-photo-queries.json', 'utf8'));
const creditsPath = 'src/lib/catalog-photos.json';
let credits = {};
try {
  credits = JSON.parse(await readFile(creditsPath, 'utf8'));
} catch {}
const only = process.argv.slice(2);
await mkdir('public/plant-photos', { recursive: true });

const strip = (s = '') => s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: 'json', ...params })}`;
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

const info = { prop: 'imageinfo', iiprop: 'url|size|extmetadata|mime', iiurlwidth: '800' };

for (const [id, q] of Object.entries(queries)) {
  if (only.length && !only.includes(id)) continue;
  const data = q.startsWith('File:')
    ? await api({ action: 'query', titles: q, ...info })
    : await api({ action: 'query', generator: 'search', gsrnamespace: '6', gsrsearch: `${q} filetype:bitmap`, gsrlimit: '20', ...info });
  const pages = Object.values(data.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  const pick = pages.find((p) => {
    const ii = p.imageinfo?.[0];
    const lic = ii?.extmetadata?.LicenseShortName?.value ?? '';
    return ii && /jpeg/.test(ii.mime) && OK_LICENSE.test(lic) && ii.width >= 1000 && ii.width >= ii.height * 1.1;
  });
  if (!pick) {
    console.log(`NO MATCH ${id}`);
    continue;
  }
  const ii = pick.imageinfo[0];
  const m = ii.extmetadata;
  const img = await fetch(ii.thumburl, { headers: { 'User-Agent': UA } });
  if (!img.ok) {
    console.log(`DOWNLOAD FAILED ${id} ${img.status}`);
    continue;
  }
  await writeFile(`public/plant-photos/${id}.jpg`, Buffer.from(await img.arrayBuffer()));
  credits[id] = {
    src: `plant-photos/${id}.jpg`,
    title: pick.title,
    author: strip(m.Artist?.value) || 'Unknown',
    license: m.LicenseShortName?.value,
    licenseUrl: m.LicenseUrl?.value ?? '',
    source: ii.descriptionurl
  };
  console.log(`OK ${id}: ${pick.title} | ${credits[id].license} | ${credits[id].author}`);
  await new Promise((r) => setTimeout(r, 500));
}

const ordered = Object.fromEntries(Object.keys(queries).filter((k) => credits[k]).map((k) => [k, credits[k]]));
await writeFile(creditsPath, JSON.stringify(ordered, null, 2) + '\n');
