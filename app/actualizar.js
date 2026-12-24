/* Versión y actualizaciones. Pregunta a GitHub por la última versión publicada; si no hay internet, no molesta. */
const VER = '1.6', REPO = 'peree12/acordariovst', UP = { st: '', v: '', url: '', notes: '' };
const verN = v => String(v).replace(/^\D+/, '').split('.').map(Number), newer = (a, b) => { const x = verN(a), y = verN(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
const canUp = () => !window.claude && (window.desk || window.HOST);
async function checkUp(man) {
  if (!canUp() || UP.st === 'baja') return; UP.st = 'mira'; upDraw();
  try {
    const r = await fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' });
    if (r.status === 404) { UP.st = 'aldia'; } else if (!r.ok) throw 0; else { const j = await r.json(), v = String(j.tag_name || ''), a = (j.assets || []).find(x => /\.exe$/i.test(x.name)); if (/^v?\d+(\.\d+){1,2}$/.test(v) && newer(v, VER) && a) { UP.st = 'hay'; UP.v = v.replace(/^v/, ''); UP.url = a.browser_download_url; UP.sha = String(a.digest || ''); UP.mb = Math.round(a.size / 1e6); UP.notes = String(j.body || '').replace(/[#*_`>]/g, '').trim().slice(0, 600); } else UP.st = 'aldia'; }
  } catch { UP.st = 'red'; }
  upDraw(); if (man && UP.st === 'hay') upDlg();
}
const upTxt = () => ({ '': 'Versión ' + VER, mira: 'Buscando…', aldia: 'Tienes la última versión, ' + VER, hay: 'Hay una versión nueva: ' + UP.v, red: 'No pude conectarme para buscar. Revisa tu internet', baja: 'Descargando ' + (UP.pc || 0) + ' %', lista: 'Abriendo el instalador…', falla: 'No se pudo descargar. Prueba de nuevo' })[UP.st];
function upDraw() { const h = $('#upd'); if (h) { h.hidden = !['hay', 'baja', 'lista', 'falla'].includes(UP.st) || !UP.v; h.textContent = UP.st === 'baja' ? 'Bajando ' + (UP.pc || 0) + ' %' : 'Actualizar a ' + UP.v; } $$('.uptx').forEach(e => e.textContent = upTxt()); }
const upRow = () => canUp() ? `<div class="row between uprow"><span class="uptx">${upTxt()}</span><button data-a="upchk">Buscar actualización</button></div>` : `<p class="mut">Versión ${VER}</p>`;
function upDlg() { const d = $('#dlg'); d.classList.remove('wide'); d.innerHTML = `<div class="gap"><h2>Acordario ${esc(UP.v)}</h2><p>Tienes la ${VER}. La nueva actualiza el programa y el plugin. Tus canciones se quedan donde están.</p>${UP.notes ? `<h3>Qué cambia</h3><p style="white-space:pre-line">${esc(UP.notes)}</p>` : ''}<p class="mut">${window.HOST ? 'Se abre la página de descarga en tu navegador. Cierra el DAW antes de instalar.' : 'Pesa ' + UP.mb + ' MB. Windows te pedirá permiso para instalar. Cierra tu DAW antes de seguir.'}</p><p class="uptx" role="status"></p><div class="row"><button class="big" data-a="upgo">${window.HOST ? 'Ir a descargar' : 'Descargar e instalar'}</button><button class="ghost" data-a="close">Ahora no</button></div></div>`; if (!d.open) d.showModal(); }
async function upGo() {
  if (window.HOST) return HOST.open('https://github.com/' + REPO + '/releases/latest'); if (!desk.update || UP.st === 'baja') return; UP.st = 'baja'; UP.pc = 0; upDraw();
  desk.onUpdate(p => { UP.pc = p; upDraw(); }); const ok = await desk.update(UP.url, UP.sha).catch(() => false); UP.st = ok ? 'lista' : 'falla'; upDraw();
}
if (canUp()) setTimeout(checkUp, 2500);
