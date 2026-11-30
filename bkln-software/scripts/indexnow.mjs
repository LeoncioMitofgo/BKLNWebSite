// Avisa a Bing (y al resto de buscadores con IndexNow) de las URLs del sitemap en producción.
// Uso, tras publicar cambios:  node scripts/indexnow.mjs            (todas las URLs del sitemap)
//                              node scripts/indexnow.mjs /servicios /en/services   (solo esas rutas)
// La clave es pública por diseño: Bing la comprueba en https://www.bklnsoftware.tech/<clave>.txt

const HOST = 'www.bklnsoftware.tech'
const KEY = 'e83b9f94c4c18265a2f4da38fb76338f'
const ORIGIN = `https://${HOST}`

async function sitemapUrls() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap.xml respondió ${res.status}`)
  const xml = await res.text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
}

const paths = process.argv.slice(2)
const urlList = paths.length ? paths.map((p) => ORIGIN + (p.startsWith('/') ? p : `/${p}`)) : await sitemapUrls()

const foreign = urlList.filter((u) => !u.startsWith(`${ORIGIN}/`) && u !== ORIGIN)
if (foreign.length) throw new Error(`URLs de otro dominio en la lista: ${foreign.slice(0, 3).join(', ')}`)

const keyCheck = await fetch(`${ORIGIN}/${KEY}.txt`)
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) throw new Error('La clave de IndexNow no está publicada en la web')

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
})
// 200 = recibido, 202 = recibido y pendiente de validar la clave
console.log(`IndexNow: ${res.status} ${res.statusText} · ${urlList.length} URLs enviadas`)
if (res.status >= 300) {
  console.log(await res.text())
  process.exit(1)
}
