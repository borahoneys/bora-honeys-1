// Tells Bing, Yandex, Seznam and Naver (IndexNow) about every page in the live
// sitemap so they crawl new or changed pages straight away. Google does not use
// IndexNow: submit the sitemap in Google Search Console instead.
//
// Usage: node scripts/indexnow-submit.mjs            (all sitemap URLs)
//        node scripts/indexnow-submit.mjs /products/x  (only these paths)
//
// The key is public by design; it must match public/<key>.txt on the live site.
const KEY = '58dc9e29faab4aa19c574ab8c18a168e'
const HOST = 'www.borahoneys.in'
const ORIGIN = `https://${HOST}`

const paths = process.argv.slice(2)
let urls
if (paths.length) {
  urls = paths.map((p) => `${ORIGIN}${p.startsWith('/') ? p : `/${p}`}`)
} else {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text()
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}
const wrongHost = urls.filter((u) => !u.startsWith(ORIGIN))
if (wrongHost.length) {
  console.error(`${wrongHost.length} URLs are not on ${ORIGIN} (e.g. ${wrongHost[0]}); deploy the www fix first.`)
  process.exit(1)
}
const keyCheck = await fetch(`${ORIGIN}/${KEY}.txt`)
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`Key file ${ORIGIN}/${KEY}.txt is not live yet; deploy first.`)
  process.exit(1)
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
})
console.log(`Submitted ${urls.length} URLs: HTTP ${res.status} ${res.statusText}`, await res.text())
