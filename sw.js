/* Service worker · Billetera
   La app NO se actualiza sola: sigue usando la versión guardada en el celular hasta que la persona toca
   "Actualizar" (el botón aparece cuando el administrador libera una versión). Cada versión vive en su propio
   caché "lc-app-<versión>" y "lc-meta" guarda cuál se está usando. También recibe las notificaciones push. */
// G227: la lista no lleva los íconos de 512 (los pide el teléfono al instalar) ni las letras que casi nadie usa: la elegida se guarda al usarla.
//   'x/' ya es la página 'x/index.html': no se baja dos veces. 'no-cache' = pregunta si cambió; lo que ya bajó la página no se baja de nuevo.
const ARCHIVOS = [
  './', 'manifest.webmanifest', 'css/app.css',
  'vendor/supabase.js', 'vendor/qrcode.js', 'js/config.js', 'js/adelanto.js', 'js/tarde.js', 'js/publica.js', 'js/ayuda-mas.js', 'js/errores.js', 'js/cola.js', 'js/empresa.js', 'js/buscar.js', 'js/limpiar.js', 'js/equipos.js', 'js/filtro.js', 'css/vendor/letras/inter.woff2', 'js/ui.js', 'css/vendor/bootstrap-utilities.min.css', 'js/seguro.js', 'js/vitrina.js', 'js/datos.js', 'js/carga.js', 'js/ayuda.js', 'js/midominio.js', 'js/encargos.js', 'js/garantias.js', 'js/ficha.js', 'js/tallas.js', 'js/arriendos.js', 'js/ofertas.js', 'js/ia.js', 'js/est-motor.js', 'js/est-importador.js', 'js/est-links.js', 'js/estudio.js', 'js/recurrente.js', 'js/cierre.js', 'js/qr.js', 'js/comprobante.js', 'js/modulos.js', 'js/premium.js', 'js/humano.js', 'js/verificar.js', 'js/pagos.js', 'js/respaldo.js', 'js/voz.js', 'js/fotos.js', 'js/auto.js', 'js/barra.js', 'css/tema.css', 'js/core.js', 'js/inicio.js', 'js/app.js', 'js/portal.js', 'js/admin.js', 'js/iconos.js', 'js/instalar.js',
  'app/', 'c/', 'c/manifest.webmanifest', 'contador/', 'js/contador.js', 'admin/', 'admin/socio/', 'legal/',
  'icons/icon-192.png', 'icons/favicon.svg'
];
const META = 'lc-meta';
let reinstalando = null;
// "?t=" evita copias viejas guardadas por GitHub (su CDN guarda archivos hasta 10 minutos).
const pedirVersion = () => fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json()).then((j) => String(j.version));

// Algunos hostings (Cloudflare) redirigen ".../index.html" a ".../". Chrome no acepta una página redirigida
// guardada en caché (ERR_FAILED), así que se guarda y se entrega siempre una copia "limpia", sin la marca de redirección.
async function limpia(res) {
  if (!res || !res.redirected) return res;
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers });
}

async function versionActual() {
  const r = await (await caches.open(META)).match('actual');
  return r ? r.text() : null;
}

// G227 🔤 Las letras ya guardadas pasan de una versión a otra (la elegida sigue sirviendo sin internet). Si algún día cambia una letra, va con otro nombre.
async function traerLetras(c, pre) {
  for (const k of await caches.keys()) {
    if (!k.startsWith(pre)) continue;
    const v = await caches.open(k);
    for (const r of await v.keys()) if (/\/vendor\/letras\//.test(r.url) && !(await c.match(r))) await c.put(r, await v.match(r));
  }
}
// Descarga todos los archivos de una versión y la deja como la actual.
async function instalarVersion(v) {
  const c = await caches.open('lc-app-' + v);
  const marca = '?v=' + v + '&t=' + Date.now();
  // Revisa que lo publicado sea de verdad la versión v (si GitHub aún no termina de publicar, no instala nada a medias).
  const core = await (await fetch('js/core.js' + marca, { cache: 'no-store' })).text();
  if (!core.includes("VERSION = '" + v + "'")) throw new Error('La versión ' + v + ' aún se está publicando. Prueba de nuevo en unos minutos.');
  await Promise.all(ARCHIVOS.map(async (f) => {
    const res = await fetch(f, { cache: 'no-cache' });
    if (!res.ok) throw new Error('No se pudo descargar ' + f);
    await c.put(new Request(f), await limpia(res));
  }));
  await traerLetras(c, 'lc-app-');
  await (await caches.open(META)).put('actual', new Response(v));
  for (const k of await caches.keys()) if (k.startsWith('lc-') && k !== META && k !== 'lc-app-' + v) await caches.delete(k);
  return v;
}

// G227: si ya hay un sw.js trabajando, el nuevo toma el mando al cerrar la app. Relevarlo con la app abierta dejaba a veces la recarga pegada (3 a 10 % en las pruebas).
//   La versión no espera por esto: "Actualizar" la baja con cualquiera de los dos.
self.addEventListener('install', (e) => {
  // Primera vez en este celular: guarda la versión publicada hoy. Si ya había una, la conserva.
  e.waitUntil(versionActual().then((v) => v || pedirVersion().then(instalarVersion)).catch((err) => cfxFalla(err, 'install')).then(() => self.registration.active || self.skipWaiting()));
});

self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

// Botón "Actualizar": baja la versión nueva y avisa cuando está lista.
self.addEventListener('message', (e) => {
  if (!e.data || e.data.tipo !== 'actualizar') return;
  const port = e.ports && e.ports[0];
  e.waitUntil(pedirVersion().then(instalarVersion)
    .then((v) => port && port.postMessage({ ok: true, version: v }))
    .catch((err) => port && port.postMessage({ ok: false, error: (err && err.message) || String(err) })));
});

// Primero la versión guardada; si falta un archivo, se pide a internet.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // Supabase y otros: siempre a internet
  if (/\/(version\.json|sw\.js)$/.test(url.pathname)) return;          // siempre desde internet
  if (/^\/(rest|auth|storage|functions|realtime)\/v1\//.test(url.pathname)) return; // datos: nunca desde la copia guardada
  e.respondWith((async () => {
    const v = await versionActual();
    if (!v && !reinstalando) { // la copia guardada se borró (por ejemplo, al limpiar el navegador): se vuelve a armar
      reinstalando = pedirVersion().then(instalarVersion).catch((err) => cfxFalla(err, 'install')).then(() => { reinstalando = null; });
    }
    const c = v ? await caches.open('lc-app-' + v) : null;
    const hit = c && (await c.match(req, { ignoreSearch: true }) || (/\/index\.html$/.test(url.pathname) && await c.match(url.pathname.replace(/index\.html$/, ''))));
    if (hit) return limpia(hit);
    try {
      const res = await limpia(await fetch(req));
      if (res.ok && c && url.pathname.startsWith(new URL(self.registration.scope).pathname)) c.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate' && c) return (await limpia(await c.match('./'))) || Response.error();
      return Response.error();
    }
  })());
});

// G61 a 📲 Confirma al servidor que el aviso llegó (así deja de reenviarlo). Sin red: el servidor reintenta.
function cfxAck(e, d) {
  if (!d || !d.ack || !/^https:\/\//.test(d.ackUrl || '')) return;
  e.waitUntil(fetch(d.ackUrl, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: d.ackKey || '', Authorization: 'Bearer ' + (d.ackKey || '') }, body: JSON.stringify({ p_grupo: d.ack }) }).catch(() => {}));
}
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: e.data && e.data.text() }; }
  cfxAck(e, d);
  e.waitUntil(self.registration.showNotification(d.title || 'Billetera', {
    body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/badge.png', tag: d.tag, renotify: !!d.tag, vibrate: [200, 100, 200],
    data: { url: new URL(d.url || 'app/', self.registration.scope).href },
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  // G151 🔔 Un enlace relativo ('app/#plan') se resuelve desde la raíz; antes new URL(relativo) fallaba y no abría nada.
  const url = new URL(((e.notification.data && e.notification.data.url) || './').replace(/^\//, ''), self.registration.scope).href;
  e.waitUntil((async () => {
    const lista = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const destino = new URL(url);
    for (const c of lista) {
      const u = new URL(c.url);
      if (u.pathname === destino.pathname && 'focus' in c) { if (destino.hash) c.navigate(destino.href).catch(() => {}); return c.focus(); }
    }
    return self.clients.openWindow(url);
  })());
});

// >>> CFX fallas del service worker (no editar aquí: nucleo/sw-errores.js con sincronizar.py)
// G214 parte 4 · 🛟 Fallas del service worker (avisos push, instalar la app en el teléfono, tocar una notificación). Antes nadie las veía: aquí no hay página ni CFX_ERRORES.
//   Se las pasa a una página abierta (errores.js decide: apagado no hace nada). Si no hay ninguna (llegó un push con la app cerrada), van directo a la base con la dirección que trae el push.
//   Sin internet no es falla. Envuelve waitUntil: mira la falla y la deja seguir igual. sincronizar.py lo copia al final del sw.js de cada app.
async function cfxFalla(err, donde, push) {
  try {
    const m = String((err && err.message) || err || '').slice(0, 300), lista = donde === 'install' ? (typeof ARCHIVOS !== 'undefined' ? ARCHIVOS : typeof FILES !== 'undefined' ? FILES : typeof BASE !== 'undefined' ? BASE : []) : [];
    if (!m || navigator.onLine === false || /aún se está publicando|AbortError/.test(m)) return;
    const f = { m, d: 'sw.js · ' + donde, lista: lista.map((x) => new URL(x, self.registration.scope).href) };
    const [c] = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (c) { c.postMessage({ cfxFalla: f }); return; }
    if (!push || !/^https:\/\/.+\/cfx_push_recibido$/.test(push.ackUrl || '') || /Failed to fetch|NetworkError|Load failed/i.test(m)) return;
    await fetch(push.ackUrl.replace(/cfx_push_recibido$/, 'cfx_error_lote'), { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: push.ackKey || '', Authorization: 'Bearer ' + (push.ackKey || '') },
      body: JSON.stringify({ p_lote: [{ t: 'js', m, d: f.d, b: 'service worker', n: 1 }] }) });
  } catch (e) { /* anotar nunca rompe el service worker */ }
}
(() => {
  try {
    const w0 = ExtendableEvent.prototype.waitUntil;
    ExtendableEvent.prototype.waitUntil = function (p) {
      let push = null; try { push = this.type === 'push' && this.data ? this.data.json() : null; } catch (e) { /* no era JSON */ }
      w0.call(this, Promise.resolve(p).then(() => {}, (e) => cfxFalla(e, this.type, push)));
      return w0.call(this, p);
    };
    self.addEventListener('error', (e) => { cfxFalla(e.error || e.message, 'error'); });
    self.addEventListener('unhandledrejection', (e) => { cfxFalla(e.reason, 'promesa'); });
  } catch (e) { /* navegador antiguo: igual que antes */ }
})();
// <<< CFX fallas del service worker
