/* CodeFix · Núcleo · 💬 Ofertas con plazo (G209 f · módulo 'ofertas'; SQL: sql/ofertas.sql).
   Panel del negocio: CFX_OFERTAS.panel(zona, { rpc: (f, a) => datos, probar?: (k) => abre el módulo, link?: (token) => 'https://…#oferta=' + token, negocio?: 'Nombre' })
   - Por responder primero, con lo que queda de plazo (3 días). ✅ Aceptar · ❌ Rechazar · 🔁 Contraofertar (el cliente tiene 3 días para aceptarla).
   - Si nadie responde a tiempo, vence sola. 📲 WhatsApp con la respuesta y su link · ➕ Anotar una oferta que llegó por otro lado · CFX_FILTRO.
   Página pública: CFX_OFERTAS.publico(zona, { rpc, llave, productos?: [{ ref, que, precio }] | () => [...] , link?: (token) => url })
     → "💬 Haz una oferta" + "Tus ofertas" (guardadas en este teléfono; #oferta=<token> o ?oferta=<token> en la dirección abre una). Sin el módulo no muestra nada.
     Sin llave (solo el link del cliente): muestra solo "Tus ofertas".
   Botón para la ficha de un producto: CFX_OFERTAS.boton(zona, { rpc, llave, que, ref, precio, link? }) → "💬 Hacer una oferta" ya lleno con ese producto. */
(function () {
  'use strict';
  if (window.CFX_OFERTAS && !window.CFX_OFERTAS.cargador) return;
  const CSS = '.cfx-of{display:grid;gap:10px;min-width:0;max-width:760px;margin:0 auto}.cfx-of h3{margin:4px 0;font-size:16px}.cfx-of p{margin:2px 0}' +
    '.cfx-of-c{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:var(--cfx-radio,14px);padding:12px;display:grid;gap:8px;min-width:0;background:var(--cfx-tarjeta,transparent)}' +
    '.cfx-of-k{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cfx-of-k div{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:12px;padding:8px;min-width:0}' +
    '.cfx-of-k b{display:block;font-size:18px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.cfx-of-sut{color:var(--cfx-texto-2,#71717a);font-size:13px;overflow-wrap:anywhere}' +
    '.cfx-of input,.cfx-of textarea{width:100%;box-sizing:border-box;min-height:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;padding:8px 10px}' +
    '.cfx-of textarea{min-height:64px;resize:vertical}.cfx-of label{display:grid;gap:4px;font-size:13px;color:var(--cfx-texto-2,#71717a);min-width:0}' +
    '.cfx-of-bt{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:44px;min-width:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:6px 12px;box-sizing:border-box;text-decoration:none}' +
    '.cfx-of-bt.pri{border:0;background:var(--brand,var(--marca,#059669));color:#fff;font-weight:800}.cfx-of-bt.anc{width:100%}.cfx-of-bt:disabled{opacity:.5}' +
    '.cfx-of-dos{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cfx-of-l{display:grid;gap:8px}.cfx-of-acc{display:flex;flex-wrap:wrap;gap:6px}' +
    '.cfx-of-cab{display:flex;align-items:flex-start;gap:8px;min-width:0}.cfx-of-cab>div{flex:1;min-width:0}.cfx-of-cab b{overflow-wrap:anywhere}' +
    '.cfx-of-cod{font-family:ui-monospace,monospace;letter-spacing:.5px}.cfx-of-big{font-family:ui-monospace,monospace;font-size:22px;font-weight:800;letter-spacing:1px;text-align:center}' +
    '.cfx-of-est{flex:none;font-size:12px;font-weight:700;border-radius:999px;padding:3px 9px;border:1px solid currentColor;white-space:nowrap}' +
    '.cfx-of-est.pendiente{color:#d97706}.cfx-of-est.contra{color:#2563eb}.cfx-of-est.aceptada{color:#16a34a}.cfx-of-est.rechazada,.cfx-of-est.vencida,.cfx-of-est.retirada{color:var(--cfx-texto-2,#71717a)}' +
    '.cfx-of [hidden]{display:none!important}.cfx-of-off{opacity:.6}.cfx-of-plata{display:flex;flex-wrap:wrap;gap:4px 12px;font-variant-numeric:tabular-nums}.cfx-of-plata b{font-size:17px}' +
    '@media (max-width:420px){.cfx-of-dos{grid-template-columns:1fr}.cfx-of-k b{font-size:16px}}';
  function estilo() { if (!document.getElementById('cfx-of-css')) { const s = document.createElement('style'); s.id = 'cfx-of-css'; s.textContent = CSS; document.head.appendChild(s); } }
  function h(tag, at, ...hijos) {
    const e = document.createElement(tag);
    Object.entries(at || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v); });
    hijos.flat().forEach((x) => { if (x != null && x !== false) e.append(x.nodeType ? x : String(x)); });
    return e;
  }
  const plata = (n) => '$' + Math.round(+n || 0).toLocaleString('es-CL');
  const num = (v) => Math.round(+String(v == null ? '' : v).replace(/\D/g, '') || 0);
  const aviso = (t) => (window.CFX_AVISO ? window.CFX_AVISO(t) : window.CFX_DIALOGO ? window.CFX_DIALOGO.avisar(t) : console.log(t));
  const confirmar = (t) => (window.CFX_DIALOGO && window.CFX_DIALOGO.confirmar ? window.CFX_DIALOGO.confirmar(t) : Promise.resolve(false));
  const NOMBRE = { pendiente: 'Por responder', contra: 'Contraoferta', aceptada: 'Aceptada', rechazada: 'Rechazada', vencida: 'Vencida', retirada: 'Retirada' };
  const ABIERTA = (e) => e.estado === 'pendiente' || e.estado === 'contra';
  const wa = (t) => { let d = String(t || '').replace(/\D/g, ''); if (d.length === 9 && d[0] === '9') d = '56' + d; else if (d.length === 8) d = '569' + d; return d.length >= 10 ? d : ''; };
  // Lo que queda del plazo: "2 días", "5 h", "40 min".
  function queda(iso) {
    const ms = new Date(iso).getTime() - Date.now();
    if (!(ms > 0)) return 'vence ya';
    const hrs = ms / 36e5;
    return hrs >= 24 ? 'quedan ' + Math.floor(hrs / 24) + (Math.floor(hrs / 24) === 1 ? ' día' : ' días') : hrs >= 1 ? 'quedan ' + Math.floor(hrs) + ' h' : 'quedan ' + Math.max(1, Math.round(ms / 6e4)) + ' min';
  }
  const linkDe = (o, e) => (typeof o.link === 'function' ? String(o.link(e.token) || '') : '');

  function mensaje(e, o) {
    const l = linkDe(o, e), n = String(e.nombre || '').split(' ')[0];
    const t = e.estado === 'aceptada' ? '✅ aceptamos tu oferta de ' + plata(e.final) + ' por ' + e.que + '. Pasa a buscarlo.' :
      e.estado === 'contra' ? 'por ' + e.que + ' no podemos en ' + plata(e.oferta) + ', pero te lo dejamos en ' + plata(e.contra) + ' (tienes 3 días para aceptar).' :
      e.estado === 'rechazada' ? 'esta vez no podemos aceptar tu oferta por ' + e.que + '.' : 'sobre tu oferta por ' + e.que + ' (' + e.codigo + ').';
    return 'Hola ' + n + ', ' + t + (o.negocio ? ' · ' + o.negocio : '') + (l ? ' Responde o mira aquí: ' + l : '');
  }

  function montos(e) {
    return h('div', { class: 'cfx-of-plata' },
      e.precio ? h('span', { class: 'cfx-of-sut' }, 'Precio ' + plata(e.precio)) : null,
      h('span', null, 'Ofrece ', h('b', null, plata(e.oferta))),
      e.contra ? h('span', null, 'Contra ', h('b', null, plata(e.contra))) : null,
      e.final ? h('span', null, '✅ ', h('b', null, plata(e.final))) : null);
  }

  // ➕ Anotar una oferta que llegó por WhatsApp o en persona.
  function formulario(z, o, listo) {
    const f = {
      que: h('input', { maxlength: '200', placeholder: 'Ej: bici usada Trek talla M', 'aria-label': 'Producto' }),
      precio: h('input', { inputmode: 'numeric', placeholder: 'Opcional', 'aria-label': 'Precio publicado' }),
      oferta: h('input', { inputmode: 'numeric', placeholder: '$', 'aria-label': 'Cuánto ofrece' }),
      nombre: h('input', { maxlength: '60', placeholder: 'Nombre del cliente', 'aria-label': 'Nombre del cliente' }),
      tel: h('input', { inputmode: 'tel', maxlength: '20', placeholder: '9 1234 5678', 'aria-label': 'WhatsApp del cliente' }),
      nota: h('textarea', { maxlength: '300', placeholder: 'Opcional', 'aria-label': 'Nota' })
    };
    const bt = h('button', { type: 'button', class: 'cfx-of-bt pri anc', onclick: async () => {
      bt.disabled = true;
      try {
        const r = await o.rpc('cfx_oferta_guardar', { p: { que: f.que.value, precio: f.precio.value.trim() ? num(f.precio.value) : null, oferta: num(f.oferta.value), nombre: f.nombre.value, tel: f.tel.value, nota: f.nota.value } });
        aviso('💬 Oferta ' + r.codigo + ' anotada · tienes 3 días'); listo(r);
      } catch (er) { window.CFX_ERRORES && CFX_ERRORES.falla(er, 'ofertas'); aviso('⚠️ ' + (er.message || er)); } finally { bt.disabled = false; }
    } }, 'Guardar oferta');
    z.replaceChildren(h('div', { class: 'cfx-of-c' }, h('h3', null, '➕ Anotar oferta'), h('label', null, 'Producto', f.que),
      h('div', { class: 'cfx-of-dos' }, h('label', null, 'Precio publicado', f.precio), h('label', null, 'Ofrece', f.oferta)),
      h('div', { class: 'cfx-of-dos' }, h('label', null, 'Cliente', f.nombre), h('label', null, 'WhatsApp', f.tel)),
      h('label', null, 'Nota', f.nota), bt, h('button', { type: 'button', class: 'cfx-of-bt', onclick: () => listo(null) }, 'Cancelar')));
    f.que.focus();
  }

  function tarjeta(e, o, recargar) {
    const zona = h('div');
    const acc = h('div', { class: 'cfx-of-acc' });
    const responder = async (k, monto, nota) => {
      try {
        const r = await o.rpc('cfx_oferta_responder', { p_id: e.id, p_accion: k, p_monto: monto || null, p_nota: nota || null });
        aviso((k === 'aceptar' ? '✅ Aceptada' : k === 'contra' ? '🔁 Contraoferta enviada' : '❌ Rechazada') + (r.avisado ? ' · el cliente ya recibió el aviso' : wa(e.tel) ? ' · avísale por WhatsApp' : ''));
        recargar();
      } catch (er) { window.CFX_ERRORES && CFX_ERRORES.falla(er, 'ofertas'); aviso('⚠️ ' + (er.message || er)); }
    };
    if (e.estado === 'pendiente') {
      acc.append(
        h('button', { type: 'button', class: 'cfx-of-bt pri', onclick: async () => { if (await confirmar('¿Aceptar ' + plata(e.oferta) + ' por ' + e.que + '?')) responder('aceptar'); } }, '✅ Aceptar'),
        h('button', { type: 'button', class: 'cfx-of-bt', onclick: () => {
          const m = h('input', { inputmode: 'numeric', placeholder: 'Ej: ' + plata(Math.round(((e.precio || e.oferta * 1.2) + e.oferta) / 2 / 1000) * 1000), 'aria-label': 'Tu contraoferta' });
          const nt = h('input', { maxlength: '200', placeholder: 'Mensaje (opcional)', 'aria-label': 'Mensaje' });
          const ok = h('button', { type: 'button', class: 'cfx-of-bt pri anc', onclick: () => responder('contra', num(m.value), nt.value) }, 'Enviar contraoferta');
          zona.replaceChildren(h('div', { class: 'cfx-of-c' }, h('label', null, '🔁 Te lo dejo en…', m), h('label', null, 'Mensaje', nt), ok));
          m.focus();
        } }, '🔁 Contraofertar'),
        h('button', { type: 'button', class: 'cfx-of-bt', onclick: async () => { if (await confirmar('¿Rechazar la oferta de ' + plata(e.oferta) + '?')) responder('rechazar'); } }, '❌ Rechazar'));
    }
    const n2 = wa(e.tel);
    if (n2 && e.estado !== 'pendiente' && e.estado !== 'retirada' && e.estado !== 'vencida') {
      acc.append(h('a', { class: 'cfx-of-bt' + (e.avisado_at ? '' : ' pri'), href: 'https://wa.me/' + n2 + '?text=' + encodeURIComponent(mensaje(e, o)), target: '_blank', rel: 'noopener',
        onclick: () => { o.rpc('cfx_oferta_avisado', { p_id: e.id }).catch(() => {}); } }, e.avisado_at ? '📲 Avisar de nuevo' : '📲 Avisar por WhatsApp'));
    } else if (n2 && e.estado === 'pendiente') {
      acc.append(h('a', { class: 'cfx-of-bt', href: 'https://wa.me/' + n2, target: '_blank', rel: 'noopener', 'aria-label': 'Escribir a ' + e.nombre }, '📲'));
    }
    return h('div', { class: 'cfx-of-c' + (ABIERTA(e) || e.estado === 'aceptada' ? '' : ' cfx-of-off'), 'data-cfx-estado': e.estado, 'data-cfx-fecha': e.created_at, 'data-cfx-nombre': e.nombre,
      'data-cfx-buscar': [e.codigo, e.tel, e.que].filter(Boolean).join(' ') },
      h('div', { class: 'cfx-of-cab' }, h('div', null, h('b', null, e.que),
        h('div', { class: 'cfx-of-sut' }, h('span', { class: 'cfx-of-cod' }, e.codigo), ' · ' + e.nombre + (e.tel ? ' · ' + e.tel : '') + (e.origen === 'publico' ? ' · 🌐 desde tu página' : ''))),
        h('span', { class: 'cfx-of-est ' + e.estado }, NOMBRE[e.estado] || e.estado)),
      montos(e),
      ABIERTA(e) ? h('div', { class: 'cfx-of-sut' }, '⏳ ' + queda(e.vence_at) + (e.estado === 'contra' ? ' para que el cliente responda' : ' para responder')) : null,
      e.nota ? h('div', { class: 'cfx-of-sut' }, '💬 ' + e.nota) : null,
      e.respuesta ? h('div', { class: 'cfx-of-sut' }, 'Tu respuesta: ' + e.respuesta) : null,
      acc.childNodes.length ? acc : null, zona);
  }

  async function panel(z, o) {
    o = Object.assign({}, o || {});
    estilo();
    z.replaceChildren(h('p', { class: 'cfx-of-sut' }, 'Cargando…'));
    let d;
    try { d = await o.rpc('cfx_oferta_lista', {}); } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'ofertas'); z.replaceChildren(h('p', { class: 'cfx-of-sut' }, '⚠️ ' + (e.message || e))); return; }
    const recargar = () => panel(z, o);
    const R = h('div', { class: 'cfx-of' });
    const cu = d.cuenta || {};
    if (!d.activo) {
      R.append(h('div', { class: 'cfx-of-c' }, h('h3', null, '💬 Ofertas con plazo'),
        h('p', null, 'Tus clientes te ofrecen un precio por un producto o un usado desde tu página. Tienes 3 días para aceptar, rechazar o contraofertar; si no respondes, vence sola.'),
        typeof o.probar === 'function' ? h('button', { type: 'button', class: 'cfx-of-bt pri anc', onclick: () => o.probar('ofertas') }, '🧩 Ver el módulo') : null));
    } else {
      R.append(h('div', { class: 'cfx-of-k' },
        h('div', null, h('small', { class: 'cfx-of-sut' }, 'Por responder'), h('b', null, String(cu.pendiente || 0))),
        h('div', null, h('small', { class: 'cfx-of-sut' }, 'Esperan al cliente'), h('b', null, String(cu.contra || 0))),
        h('div', null, h('small', { class: 'cfx-of-sut' }, 'Aceptado (30 días)'), h('b', null, plata(d.aceptado)))));
      const form = h('div');
      R.append(h('button', { type: 'button', class: 'cfx-of-bt anc', onclick: () => formulario(form, o, (r) => (r ? recargar() : form.replaceChildren())) }, '➕ Anotar oferta (WhatsApp o en persona)'), form);
    }
    const lista = h('div', { class: 'cfx-of-l' });
    (d.lista || []).forEach((e) => lista.append(tarjeta(e, o, recargar)));
    const barra = h('div');
    R.append(h('div', { class: 'cfx-of-c' }, h('h3', null, 'Ofertas recibidas'), (d.lista || []).length ? [barra, lista] : h('p', { class: 'cfx-of-sut' }, 'Aún no hay ofertas.')));
    z.replaceChildren(R);
    if ((d.lista || []).length && window.CFX_FILTRO && window.CFX_FILTRO.montar) {
      window.CFX_FILTRO.montar(barra, { en: lista, buscar: 'Buscar producto, cliente o código…', fecha: true, orden: true, clave: 'cfx-ofertas', min: 4,
        grupos: [{ k: 'estado', t: 'Estado', op: [['abiertas', 'Abiertas', ['pendiente', 'contra']]].concat(Object.entries(NOMBRE)) }],
        inicial: { g: { estado: 'abiertas' }, o: '', f: '' }, vacio: 'Ninguna oferta coincide' });
    }
  }

  // ---------- Página pública ----------
  const GUARDA = 'cfx-ofertas';
  const leer = () => { try { return JSON.parse(localStorage.getItem(GUARDA) || '[]').filter((t) => /^[0-9a-f]{32}$/.test(t)); } catch (e) { return []; } };
  const guardar = (t) => { try { localStorage.setItem(GUARDA, JSON.stringify([t].concat(leer().filter((x) => x !== t)).slice(0, 10))); } catch (e) { /* sin espacio */ } };

  // Una oferta vista por el cliente (con aceptar/rechazar la contraoferta o retirar la suya).
  function suya(e, o, repintar) {
    const t = e._t;
    const acc = h('div', { class: 'cfx-of-acc' });
    const hacer = async (k, txt) => {
      if (!(await confirmar(txt))) return;
      try { await o.rpc('cfx_oferta_cliente', { p_token: t, p_accion: k }); aviso(k === 'aceptar' ? '✅ ¡Listo! Pasa a buscarlo' : k === 'retirar' ? 'Oferta retirada' : 'Respuesta enviada'); }
      catch (er) { window.CFX_ERRORES && CFX_ERRORES.falla(er, 'ofertas'); aviso('⚠️ ' + (er.message || er)); }
      repintar();
    };
    if (e.estado === 'contra') acc.append(
      h('button', { type: 'button', class: 'cfx-of-bt pri', onclick: () => hacer('aceptar', '¿Aceptar ' + plata(e.contra) + ' por ' + e.que + '?') }, '✅ Acepto ' + plata(e.contra)),
      h('button', { type: 'button', class: 'cfx-of-bt', onclick: () => hacer('rechazar', '¿No aceptar la contraoferta?') }, 'No, gracias'));
    if (e.estado === 'pendiente') acc.append(h('button', { type: 'button', class: 'cfx-of-bt', onclick: () => hacer('retirar', '¿Retirar tu oferta?') }, 'Retirar oferta'));
    const txt = e.estado === 'pendiente' ? '⏳ El negocio responde en máx. 3 días (' + queda(e.vence_at) + ').' :
      e.estado === 'contra' ? '🔁 Te lo dejan en ' + plata(e.contra) + ' · ' + queda(e.vence_at) + ' para aceptar.' :
      e.estado === 'aceptada' ? '✅ Aceptada en ' + plata(e.final) + ': pasa a buscarlo' + (e.negocio ? ' a ' + e.negocio : '') + ' con tu código.' :
      e.estado === 'rechazada' ? 'No se aceptó esta vez.' : e.estado === 'vencida' ? '⌛ Venció sin respuesta.' : 'La retiraste.';
    return h('div', { class: 'cfx-of-c' + (ABIERTA(e) || e.estado === 'aceptada' ? '' : ' cfx-of-off') },
      h('div', { class: 'cfx-of-cab' }, h('div', null, h('b', null, e.que), h('div', { class: 'cfx-of-sut' }, h('span', { class: 'cfx-of-cod' }, e.codigo), e.negocio ? ' · ' + e.negocio : '')),
        h('span', { class: 'cfx-of-est ' + e.estado }, NOMBRE[e.estado] || e.estado)),
      montos(e), h('div', { class: 'cfx-of-sut' }, txt), e.respuesta ? h('div', { class: 'cfx-of-sut' }, '💬 ' + e.respuesta) : null, acc.childNodes.length ? acc : null);
  }

  async function misOfertas(cont, o, ref) {
    const l = leer(); if (!l.length) { cont.replaceChildren(); return; }
    const vs = (await Promise.all(l.map((t) => o.rpc('cfx_oferta_ver', { p_token: t }).then((v) => (v ? Object.assign(v, { _t: t }) : null)).catch(() => null))))
      .filter((v) => v && (!ref || v.ref === ref));
    cont.replaceChildren(...(vs.length ? [h('h3', null, '💬 Tus ofertas')] : []), ...vs.map((e) => suya(e, o, () => misOfertas(cont, o, ref))));
  }

  // Formulario del cliente. fijo = { que, ref, precio } (botón de la ficha) o null (elige o escribe el producto).
  function formCliente(zona, o, llave, fijo, alListo) {
    const prods = (typeof o.productos === 'function' ? o.productos() : o.productos) || [];
    const dl = 'cfx-of-pr-' + Math.random().toString(36).slice(2, 7);
    let elegido = fijo || null;
    const f = {
      que: h('input', { maxlength: '200', placeholder: '¿Qué producto?', list: prods.length ? dl : null, 'aria-label': 'Producto', value: fijo ? fijo.que || '' : '' }),
      oferta: h('input', { inputmode: 'numeric', placeholder: '$', 'aria-label': 'Cuánto ofreces' }),
      nombre: h('input', { maxlength: '60', placeholder: 'Tu nombre', autocomplete: 'name', 'aria-label': 'Tu nombre' }),
      tel: h('input', { inputmode: 'tel', maxlength: '20', placeholder: 'Tu WhatsApp: 9 1234 5678', autocomplete: 'tel', 'aria-label': 'Tu WhatsApp' }),
      nota: h('textarea', { maxlength: '300', placeholder: 'Algo más (opcional)', 'aria-label': 'Nota' })
    };
    const precio = h('div', { class: 'cfx-of-sut' }, fijo && fijo.precio ? 'Precio publicado: ' + plata(fijo.precio) : '');
    if (fijo) f.que.readOnly = true;
    f.que.addEventListener('input', () => {
      if (fijo) return;
      const p = prods.find((x) => String(x.que || x.nombre || '').toLowerCase() === f.que.value.trim().toLowerCase());
      elegido = p ? { que: p.que || p.nombre, ref: p.ref != null ? String(p.ref) : null, precio: +p.precio || null } : null;
      precio.textContent = elegido && elegido.precio ? 'Precio publicado: ' + plata(elegido.precio) : '';
    });
    const env = h('button', { type: 'button', class: 'cfx-of-bt pri anc', onclick: async () => {
      env.disabled = true;
      try {
        const r = await o.rpc('cfx_oferta_pedir', { p_llave: llave, p: { que: f.que.value, ref: elegido ? elegido.ref : null, precio: elegido ? elegido.precio : null,
          oferta: num(f.oferta.value), nombre: f.nombre.value, tel: f.tel.value, nota: f.nota.value } });
        guardar(r.token);
        zona.replaceChildren(h('div', { class: 'cfx-of-c' }, h('p', null, '✅ ¡Oferta enviada! El negocio tiene 3 días para responder; te avisamos por WhatsApp.'), h('div', { class: 'cfx-of-big' }, r.codigo)));
        alListo();
      } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'ofertas'); aviso('⚠️ ' + (e.message || e)); } finally { env.disabled = false; }
    } }, 'Enviar oferta');
    zona.replaceChildren(h('div', { class: 'cfx-of-c' }, h('label', null, 'Producto', f.que), prods.length && !fijo ? h('datalist', { id: dl }, prods.slice(0, 300).map((p) => h('option', { value: String(p.que || p.nombre || '') }))) : null,
      precio, h('label', null, '¿Cuánto ofreces?', f.oferta), h('div', { class: 'cfx-of-dos' }, h('label', null, 'Tu nombre', f.nombre), h('label', null, 'WhatsApp', f.tel)),
      h('label', null, 'Nota', f.nota), env));
    (fijo ? f.oferta : f.que).focus();
  }

  async function abierto(o, llave) { try { return !!(await o.rpc('cfx_ofertas_abierto', { p_llave: llave })); } catch (e) { return false; } }

  async function publico(z, o) {
    o = Object.assign({}, o || {});
    const llave = String(o.llave || o.negocio || '');
    if (!z || !o.rpc) return;
    estilo();
    const m = /(?:^|[#&?])oferta=([0-9a-f]{32})/.exec((location.hash || '') + '&' + (location.search || ''));
    if (m) guardar(m[1]);
    if (!llave && !m) return;
    const ab = llave ? await abierto(o, llave) : false;
    if (!ab && !leer().length) { z.replaceChildren(); return; }
    const R = h('div', { class: 'cfx-of' });
    const mios = h('div', { class: 'cfx-of-l' });
    if (ab) {
      const zona = h('div');
      const bt = h('button', { type: 'button', class: 'cfx-of-bt pri anc', onclick: () => { bt.hidden = true; formCliente(zona, o, llave, null, () => { bt.hidden = false; misOfertas(mios, o); }); } }, '💬 Hacer una oferta');
      R.append(h('div', { class: 'cfx-of-c' }, h('h3', null, '¿Tienes un precio en mente?'), h('p', { class: 'cfx-of-sut' }, 'Haz tu oferta: te respondemos en máx. 3 días.'), bt, zona));
    }
    R.append(mios);
    z.replaceChildren(R);
    misOfertas(mios, o);
    if (m) z.scrollIntoView({ block: 'start' });
  }

  async function boton(z, o) {
    o = Object.assign({}, o || {});
    const llave = String(o.llave || o.negocio || '');
    if (!z || !o.rpc || !llave || !o.que) return;
    estilo();
    const ref = o.ref != null ? String(o.ref) : null;
    const ab = await abierto(o, llave);
    const mios = h('div', { class: 'cfx-of-l' });
    if (!ab) { z.replaceChildren(h('div', { class: 'cfx-of' }, mios)); misOfertas(mios, o, ref); return; }
    const zona = h('div');
    const bt = h('button', { type: 'button', class: 'cfx-of-bt anc', onclick: () => { bt.hidden = true; formCliente(zona, o, llave, { que: o.que, ref, precio: +o.precio || null }, () => { bt.hidden = false; misOfertas(mios, o, ref); }); } }, '💬 Hacer una oferta');
    z.replaceChildren(h('div', { class: 'cfx-of' }, bt, zona, mios));
    misOfertas(mios, o, ref);
  }

  window.CFX_OFERTAS = { panel, publico, boton };
})();
