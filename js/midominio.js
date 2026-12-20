/* CodeFix · Núcleo · 🌐 Mi dominio (G206 · para TODOS, Gratis y Premium; SQL: sql/dominio_negocio.sql).
   Pantalla del dueño: CFX_MI_DOMINIO.panel(zona, { rpc: (f, a) => datos }) · CFX_MI_DOMINIO.abrir({ rpc }) en una hoja.
   1) Escribe su dominio → cfx_dominio_pedir → ⏳ pedido (avisa al Centro de Mando).
   2) El admin toca ✅ Activar en el CM → 🔧 activando: aquí aparecen los 2 servidores DNS + los pasos de SU proveedor (G209: detectado solo
      por DNS sobre HTTPS; .cl = NIC Chile). Avanzado (modo 'cname', G206): el registro CNAME.
   3) Cloudflare lo ve listo → ✅ activo: https://su-dominio/ abre SOLO su negocio. 🗑️ Quitar lo corta al tiro.
   ayuda.js carga este archivo recién al abrirlo (menú Cuenta y ayuda → 🌐 Mi dominio, solo dueños). */
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CSS = '.cfx-dm{display:grid;gap:12px;min-width:0}.cfx-dm p{margin:0}.cfx-dm h3{margin:0;font-size:16px}' +
    '.cfx-dm-c{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:var(--cfx-radio,14px);padding:12px;background:var(--cfx-tarjeta,transparent);display:grid;gap:8px;min-width:0}' +
    '.cfx-dm-sub{color:var(--cfx-texto-2,#71717a);font-size:13px}.cfx-dm ol{margin:0;padding-left:20px;display:grid;gap:4px}' +
    '.cfx-dm input{width:100%;min-height:44px;box-sizing:border-box;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;padding:8px 12px}' +
    '.cfx-dm-bt{min-height:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:6px 12px}' +
    '.cfx-dm-bt.pri{width:100%;border:0;background:var(--brand,var(--marca,#2563eb));color:#fff;font-weight:800}.cfx-dm-bt:disabled{opacity:.5}' +
    '.cfx-dm-fila{display:flex;justify-content:space-between;gap:8px;align-items:center;min-width:0}.cfx-dm-fila>b{overflow-wrap:anywhere;text-align:right}' +
    '.cfx-dm-host{font-weight:800;font-size:17px;overflow-wrap:anywhere}.cfx-dm-ok{color:var(--cfx-ok,#059669)}.cfx-dm-mal{color:var(--cfx-mal,#dc2626)}' +
    '.cfx-dm-dos{display:flex;flex-wrap:wrap;gap:8px}.cfx-dm-dos>*{flex:1 1 140px}' +
    '.cfx-dm-sel{min-height:40px;max-width:60%;border-radius:10px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit}.cfx-dm summary{cursor:pointer}';
  function estilo() { if (!document.getElementById('cfx-dm-css')) { const s = document.createElement('style'); s.id = 'cfx-dm-css'; s.textContent = CSS; document.head.appendChild(s); } }
  const aviso = (t) => (window.CFX_AYUDA && CFX_AYUDA.toast ? CFX_AYUDA.toast(t) : (window.toast ? window.toast(t) : null));
  const copiar = (t) => navigator.clipboard && navigator.clipboard.writeText(t).then(() => aviso('📋 Copiado: ' + t), () => aviso(t));
  const confirmar = (t, o) => (window.CFX_DIALOGO ? CFX_DIALOGO.confirmar(t, o) : Promise.resolve(false));
  const msj = (e) => String((e && (e.message || e.error_description)) || e || 'No se pudo').replace(/^.*?ERROR:\s*/, '');
  // "Nombre" del registro: lo que va antes del dominio comprado (www, reservas…). Dominios .com.cl / .co.uk / .com.ar tienen 3 partes.
  function nombreDns(host) {
    const p = String(host || '').split('.'), dos = p.length >= 3 && /^(com|net|org|gob|gov|co|edu)$/.test(p[p.length - 2]);
    return p.slice(0, -(dos ? 3 : 2)).join('.') || '@';
  }

  // G209 · 1 · ¿Dónde compró el dominio? .cl = NIC Chile siempre; si no, por sus servidores DNS actuales (DNS sobre HTTPS, sin cuenta).
  const PROV = {
    nic: { n: 'NIC Chile', pasos: ['Entra a <b>nic.cl</b> → <b>Ingresar</b> con tu cuenta.', 'Abre <b>Mis dominios</b> → tu dominio → <b>Modificar servidores DNS</b>.', 'Borra los que hay y pega los <b>2 servidores</b> de abajo.', 'Toca <b>Guardar</b>. Listo: no hay que hacer nada más.'] },
    godaddy: { n: 'GoDaddy', pasos: ['Entra a <b>godaddy.com</b> → <b>Mis productos</b> → <b>Dominios</b>.', 'Tu dominio → <b>DNS</b> → <b>Servidores de nombres</b> → <b>Cambiar</b>.', 'Elige <b>Usaré mis propios servidores</b> y pega los <b>2 servidores</b> de abajo.', 'Toca <b>Guardar</b>.'] },
    hostinger: { n: 'Hostinger', pasos: ['Entra a <b>hPanel</b> → <b>Dominios</b> → tu dominio.', 'Abre <b>DNS / Nameservers</b> → <b>Cambiar nameservers</b>.', 'Pega los <b>2 servidores</b> de abajo.', 'Toca <b>Guardar</b>.'] },
    namecheap: { n: 'Namecheap', pasos: ['Entra a <b>Domain List</b> → <b>Manage</b> en tu dominio.', 'En <b>Nameservers</b> elige <b>Custom DNS</b>.', 'Pega los <b>2 servidores</b> de abajo.', 'Toca el <b>✓</b> verde.'] },
    cloudflare: { n: 'Cloudflare', pasos: ['Si lo <b>compraste en Cloudflare</b>, no deja cambiar los servidores: elige abajo <b>Avanzado (CNAME)</b>.', 'Si solo usas su DNS, cambia los servidores donde lo compraste.'] },
    otro: { n: 'Otro proveedor', pasos: ['Entra donde compraste tu dominio.', 'Busca <b>Servidores DNS</b> o <b>Nameservers</b> y elige <b>personalizados</b>.', 'Borra los que hay y pega los <b>2 servidores</b> de abajo.', 'Guarda.'] },
  };
  const zonaDe = (host) => { const p = String(host || '').split('.'), n = p.length >= 3 && /^(com|net|org|gob|gov|co|edu)$/.test(p[p.length - 2]) ? 3 : 2; return p.slice(-n).join('.'); };
  function proveedorDeNs(dom, ns) {
    if (/\.cl$/.test(dom)) return 'nic';
    const t = (ns || []).join(' ').toLowerCase();
    if (/domaincontrol\.com/.test(t)) return 'godaddy';
    if (/hostinger|dns-parking\.com/.test(t)) return 'hostinger';
    if (/registrar-servers\.com/.test(t)) return 'namecheap';
    if (/ns\.cloudflare\.com/.test(t)) return 'cloudflare';
    return 'otro';
  }
  async function detectar(host) {
    const dom = zonaDe(host);
    let ns = [];
    try {
      const r = await fetch('https://cloudflare-dns.com/dns-query?type=NS&name=' + encodeURIComponent(dom), { headers: { accept: 'application/dns-json' } });
      const j = await r.json();
      ns = (j.Answer || []).filter((a) => a.type === 2).map((a) => String(a.data || '').replace(/\.$/, '').toLowerCase());
    } catch (e) { /* sin internet o bloqueado: queda "otro" (o NIC si es .cl) */ }
    return { dom, ns, prov: proveedorDeNs(dom, ns) };
  }
  const yaApunta = (actuales, nuestros) => !!(nuestros && nuestros.length && actuales.length && nuestros.every((n) => actuales.includes(String(n).toLowerCase())));
  function pasosNs(x, det) {
    const p = PROV[det.prov] || PROV.otro, ns = x.ns || [];
    const sel = '<select class="cfx-dm-sel" data-prov>' + Object.keys(PROV).map((k) => '<option value="' + k + '"' + (k === det.prov ? ' selected' : '') + '>' + esc(PROV[k].n) + '</option>').join('') + '</select>';
    return '<div class="cfx-dm-c"><div class="cfx-dm-fila"><span>Lo compraste en</span>' + sel + '</div>' +
      '<ol>' + p.pasos.map((t) => '<li>' + t + '</li>').join('') + '</ol>' +
      (ns.length ? ns.map((n, i) => '<div class="cfx-dm-fila"><span>Servidor ' + (i + 1) + '</span><b>' + esc(n) + '</b></div>').join('') +
        '<div class="cfx-dm-dos">' + ns.map((n, i) => '<button type="button" class="cfx-dm-bt" data-cop="' + esc(n) + '">📋 Copiar ' + (i + 1) + '</button>').join('') + '</div>' +
        (yaApunta(det.ns, ns) ? '<p class="cfx-dm-ok">✅ Ya apunta a CodeFix: falta que Cloudflare lo confirme (minutos a 24 h). Lo revisamos solos cada 10 min y te avisamos.</p>' : '<p class="cfx-dm-sub">Se pegan UNA vez. Puede tardar hasta 24 h; lo revisamos solos cada 10 min y te avisamos cuando funcione 🔒. Copiamos tus registros actuales (ej. correo): revisa que tu correo siga llegando.</p>')
        : '<p class="cfx-dm-sub">Cuando CodeFix lo active verás aquí los 2 servidores DNS para pegar (te avisamos por la campanita).</p>') + '</div>';
  }

  async function panel(z, o) {
    estilo();
    const rpc = o && o.rpc;
    z.innerHTML = '<p class="cfx-dm-sub">Cargando…</p>';
    let d;
    try { d = await rpc('cfx_dominio_mio'); } catch (e) { z.innerHTML = '<p class="cfx-dm-sub">⚠️ ' + esc(/cfx_dominio_mio|function|does not exist/i.test(msj(e)) ? 'Actualiza la app para usar esto.' : msj(e)) + '</p>'; return; }
    if (!d || !d.puede) { z.innerHTML = '<div class="cfx-dm"><p class="cfx-dm-sub">🌐 El dominio propio lo pone el dueño del negocio.</p></div>'; return; }
    const x = d.dominio || null, est = x ? x.estado : '';
    const pedir = (val) => '<div class="cfx-dm-c"><label for="cfxDmIn"><b>Tu dominio</b></label><input id="cfxDmIn" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="200" placeholder="www.minegocio.cl" value="' + esc(val || '') + '">' +
      '<label class="cfx-dm-sub"><input type="checkbox" id="cfxDmCn" style="width:auto;min-height:0"' + (x && x.modo === 'cname' ? ' checked' : '') + '> Avanzado: prefiero crear un registro CNAME (no sirve en NIC Chile)</label>' +
      '<button type="button" class="cfx-dm-bt pri" data-a="pedir">🌐 Pedir mi dominio</button></div>';
    const quitar = '<button type="button" class="cfx-dm-bt" data-a="quitar">🗑️ Quitar dominio</button>';
    let html = '<div class="cfx-dm">';
    if (!x || est === 'rechazado') {
      html += '<div class="cfx-dm-c"><h3>🌐 Tu negocio en tu propia dirección</h3><p class="cfx-dm-sub">Gratis en todos los planes. Tus clientes escriben tu dominio y llegan directo a ' + esc(d.nombre || 'tu negocio') + '.</p>' +
        '<ol class="cfx-dm-sub"><li>Compra tu dominio (los .cl en nic.cl).</li><li>Escríbelo aquí y toca <b>Pedir</b>.</li><li>Te damos 2 servidores DNS para pegar UNA vez donde lo compraste (con los pasos de tu proveedor).</li></ol></div>' +
        (est === 'rechazado' ? '<div class="cfx-dm-c"><p class="cfx-dm-mal"><b>No se pudo activar ' + esc(x.host) + '</b></p><p>' + esc(x.nota || '') + '</p></div>' : '') + pedir(x ? x.host : '');
    } else if (est === 'pedido') {
      html += '<div class="cfx-dm-c"><p class="cfx-dm-host">' + esc(x.host) + '</p><p>⏳ <b>Pedido.</b> CodeFix lo está activando: te avisamos por la campanita con el dato para tu proveedor.</p></div>' +
        (x.modo !== 'cname' ? '<div data-ns></div>' : '') +
        '<details class="cfx-dm-c"><summary class="cfx-dm-sub">¿Te equivocaste? Cámbialo</summary>' + pedir(x.host) + '</details>' + quitar;
    } else if (est === 'activando' && x.modo === 'ns') {
      html += '<div class="cfx-dm-c"><p class="cfx-dm-host">' + esc(x.host) + '</p><p>🔧 <b>Falta 1 paso:</b> donde compraste el dominio cambia los <b>servidores DNS</b> por los 2 de CodeFix.</p></div><div data-ns></div>' + quitar;
    } else if (est === 'activando') {
      const dest = d.destino || '';
      html += '<div class="cfx-dm-c"><p class="cfx-dm-host">' + esc(x.host) + '</p><p>🔧 <b>Falta 1 paso:</b> donde compraste el dominio (nic.cl, GoDaddy, Cloudflare…) crea este registro:</p>' +
        (dest ? '<div class="cfx-dm-fila"><span>Tipo</span><b>CNAME</b></div><div class="cfx-dm-fila"><span>Nombre</span><b>' + esc(nombreDns(x.host)) + '</b></div>' +
          '<div class="cfx-dm-fila"><span>Destino</span><b>' + esc(dest) + '</b></div><div class="cfx-dm-dos"><button type="button" class="cfx-dm-bt" data-cop="' + esc(dest) + '">📋 Copiar destino</button></div>' +
          '<p class="cfx-dm-sub">Puede tardar hasta 24 h en verse. Te avisamos cuando funcione con su candado 🔒.</p>'
          : '<p class="cfx-dm-sub">Estamos terminando de preparar el destino: te avisamos por la campanita.</p>') + '</div>' + quitar;
    } else if (est === 'activo') {
      html += '<div class="cfx-dm-c"><p class="cfx-dm-host">' + esc(x.host) + '</p><p class="cfx-dm-ok">✅ <b>Funciona.</b> Tu dominio abre tu negocio.</p>' +
        '<div class="cfx-dm-dos"><a class="cfx-dm-bt" style="text-align:center;text-decoration:none" target="_blank" rel="noopener" href="https://' + esc(x.host) + '/">🔗 Abrir</a><button type="button" class="cfx-dm-bt" data-cop="https://' + esc(x.host) + '/">📋 Copiar link</button></div></div>' + quitar;
    } else {  // baja
      html += '<div class="cfx-dm-c"><p class="cfx-dm-host">' + esc(x.host) + '</p><p>🗑️ <b>Quitado.</b> Ya no abre tu negocio; lo estamos sacando de nuestro lado. Después puedes poner otro.</p></div>';
    }
    z.innerHTML = html + '</div>';
    const enlazar = (el) => el.querySelectorAll('[data-cop]').forEach((b) => { b.onclick = () => copiar(b.dataset.cop); });
    enlazar(z);
    const zn = z.querySelector('[data-ns]');
    if (zn && x) {
      zn.innerHTML = '<p class="cfx-dm-sub">Buscando dónde compraste ' + esc(zonaDe(x.host)) + '…</p>';
      const det = await detectar(x.host);
      const pintar = () => { zn.innerHTML = pasosNs(x, det); enlazar(zn); const s = zn.querySelector('[data-prov]'); if (s) s.onchange = () => { det.prov = s.value; pintar(); }; };
      pintar();
    }
    const bp = z.querySelector('[data-a=pedir]');
    if (bp) bp.onclick = async () => {
      const v = z.querySelector('#cfxDmIn').value.trim();
      if (!v) { aviso('Escribe tu dominio, ej: www.minegocio.cl'); return; }
      bp.disabled = true;
      const cn = z.querySelector('#cfxDmCn'), modo = cn && cn.checked ? 'cname' : 'ns';
      try {
        const r = await rpc('cfx_dominio_pedir', { p_host: v });
        const m = r && r.dominio && r.dominio.modo;
        if (m && m !== modo) { try { await rpc('cfx_dominio_modo', { p_modo: modo }); } catch (e) { aviso(msj(e)); } }  // base vieja (sin modo): sigue CNAME
        aviso('✅ Pedido: te avisamos cuando esté listo'); panel(z, o);
      } catch (e) { aviso(msj(e)); bp.disabled = false; }
    };
    const bq = z.querySelector('[data-a=quitar]');
    if (bq) bq.onclick = async () => {
      if (!(await confirmar('¿Quitar ' + x.host + '? Deja de abrir tu negocio al tiro.', { si: 'Quitar', no: 'No', peligro: true }))) return;
      bq.disabled = true;
      try { await rpc('cfx_dominio_quitar'); aviso('🗑️ Dominio quitado'); panel(z, o); } catch (e) { aviso(msj(e)); bq.disabled = false; }
    };
  }

  window.CFX_MI_DOMINIO = { panel, nombreDns, zonaDe, proveedorDeNs, detectar, abrir(o) {
    const h = window.CFX_AYUDA && CFX_AYUDA.hoja ? CFX_AYUDA.hoja('🌐 Mi dominio') : null;
    if (h) return panel(h.zona, o);
  } };
})();
