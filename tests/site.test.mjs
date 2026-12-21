import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { content } from '../src/data/site.ts';

const build = new URL('../dist/', import.meta.url);
const html = readFileSync(new URL('index.html', build), 'utf8');

test('semua tautan navigasi mengarah ke bagian halaman yang tersedia', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const targets = [...html.matchAll(/\bhref="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(targets.length > 0);
  for (const target of targets) assert.ok(ids.has(target), `Target #${target} tidak ditemukan`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
});

test('aset halaman berasal dari hasil build lokal dan benar-benar tersedia', () => {
  const assets = [...html.matchAll(/\b(?:src|href)="(\/_astro\/[^"?#]+)"/g)].map((match) => match[1]);
  assert.ok(assets.some((asset) => asset.endsWith('.webp')), 'Logo harus dioptimasi ke WebP');
  assert.ok(assets.some((asset) => asset.endsWith('.css')));
  for (const asset of assets) assert.ok(existsSync(new URL(`.${asset}`, build)), `Aset ${asset} tidak ditemukan`);
  assert.doesNotMatch(html, /https?:\/\/fonts\.(?:googleapis|gstatic)\.com/);
});

test('pengindeksan dan tautan kontak mengikuti konten yang diisi pemilik', () => {
  assert.ok(html.includes(`content="${content.indexable ? 'index, follow' : 'noindex, follow'}"`));
  if (!content.contact.whatsapp) assert.doesNotMatch(html, /href="https:\/\/wa\.me\//);
  else assert.ok(html.includes(`href="https://wa.me/${content.contact.whatsapp}"`));
  if (!content.contact.email) assert.doesNotMatch(html, /href="mailto:/);
});

test('halaman artikel memiliki canonical dan tercantum di sitemap', () => {
  const sitemap = readFileSync(new URL('sitemap.xml', build), 'utf8');
  const articleIndex = readFileSync(new URL('artikel/index.html', build), 'utf8');
  const homeUrl = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(homeUrl, 'Canonical beranda harus tersedia');
  assert.ok(html.includes('href="/artikel/"'), 'Beranda harus menautkan daftar artikel');

  const articlePaths = [...articleIndex.matchAll(/href="(\/artikel\/[^/"]+\/)"/g)].map((match) => match[1]);
  assert.ok(articlePaths.length > 0, 'Daftar artikel harus menautkan artikel');

  for (const pathname of ['/artikel/', ...articlePaths]) {
    const url = new URL(pathname, homeUrl).href;
    const page = readFileSync(new URL(`.${pathname}index.html`, build), 'utf8');
    assert.ok(page.includes(`rel="canonical" href="${url}"`), `Canonical salah untuk ${pathname}`);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `Sitemap belum memuat ${pathname}`);
  }
});
