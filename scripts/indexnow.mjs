#!/usr/bin/env node
/**
 * Submit Kynthai URLs to IndexNow (Bing, Yandex, Seznam, Naver).
 *
 * IndexNow needs no account and no verification: the key file published at
 * /<key>.txt proves domain control, so URLs can be pushed to Bing even when
 * Bing Webmaster Tools has not been set up yet.
 *
 * Usage: node scripts/indexnow.mjs [url ...]
 *        node scripts/indexnow.mjs            # submits every <loc> in sitemap.xml
 */

const HOST = 'kynthai.app';
const KEY = process.env.INDEXNOW_KEY || '9f4c2ab7e6d1350847bce2f9a1d6c358';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

async function sitemapUrls() {
  const res = await fetch(`https://${HOST}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap fetch failed: ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const fromArgs = process.argv.slice(2);
const urls = fromArgs.length ? fromArgs : await sitemapUrls();

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});

console.log(`IndexNow: ${urls.length} URLs -> HTTP ${res.status} ${res.statusText}`);
if (res.status !== 200 && res.status !== 202) {
  console.log(await res.text());
  process.exit(1);
}
