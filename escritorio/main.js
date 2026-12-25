const { app, BrowserWindow, protocol, net, shell, ipcMain, nativeImage, Menu } = require('electron');
const path = require('path'), fs = require('fs'), os = require('os'), crypto = require('crypto'), { pathToFileURL } = require('url');
protocol.registerSchemesAsPrivileged([{ scheme: 'acordario', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
const ROOT = path.join(__dirname, 'app');
if (!app.requestSingleInstanceLock()) app.quit();
app.whenReady().then(() => {
  protocol.handle('acordario', r => { const f = path.normalize(path.join(ROOT, decodeURIComponent(new URL(r.url).pathname))); return f.startsWith(ROOT) ? net.fetch(pathToFileURL(f).href) : new Response('', { status: 404 }); });
  Menu.setApplicationMenu(null);
  const w = new BrowserWindow({ width: 1440, height: 900, minWidth: 420, minHeight: 600, backgroundColor: '#efecf4', title: 'Acordario', icon: path.join(__dirname, 'icon.png'), webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, autoplayPolicy: 'no-user-gesture-required' } });
  w.loadURL('acordario://app/index.html');
  const out = u => { if (/^https:\/\//.test(u)) shell.openExternal(u); };
  w.webContents.setWindowOpenHandler(({ url }) => { out(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, u) => { if (!u.startsWith('acordario://')) { e.preventDefault(); out(u); } });
  app.on('second-instance', () => { if (w.isMinimized()) w.restore(); w.focus(); });
  ipcMain.on('drag', (e, name, data) => { const d = path.join(os.tmpdir(), 'Acordario'); fs.mkdirSync(d, { recursive: true }); const f = path.join(d, String(name).replace(/[^\p{L}\p{N} ._-]/gu, '').slice(0, 80) + '.mid'); fs.writeFileSync(f, Buffer.from(data)); e.sender.startDrag({ file: f, icon: nativeImage.createFromPath(path.join(__dirname, 'icon.png')).resize({ width: 48 }) }); });
  /* Actualizar: solo desde las versiones publicadas en el GitHub de Acordario, y solo si el archivo llega entero (huella sha256 que publica GitHub). */
  const REL = 'https://github.com/peree12/acordariovst/releases/download/'; let bajando = false;
  ipcMain.handle('update', async (e, url, sha) => {
    if (bajando || typeof url !== 'string' || !url.startsWith(REL) || url.includes('..') || !/^sha256:[0-9a-f]{64}$/i.test(String(sha))) return false; bajando = true;
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'Acordario-')), f = path.join(d, 'Instalar Acordario.exe');
    try {
      const r = await net.fetch(url); if (!r.ok || !r.body) return false; const tot = +r.headers.get('content-length') || 0, h = crypto.createHash('sha256'), o = fs.createWriteStream(f); let n = 0, last = -1;
      for await (const c of r.body) { const b = Buffer.from(c); h.update(b); n += b.length; if (!o.write(b)) await new Promise(k => o.once('drain', k)); const pc = tot ? Math.floor(n / tot * 100) : 0; if (pc !== last) e.sender.send('update-pc', last = pc); }
      await new Promise((k, x) => { o.on('error', x); o.end(k); }); if (h.digest('hex') !== String(sha).slice(7).toLowerCase()) { fs.rmSync(d, { recursive: true, force: true }); return false; }
      if (process.env.ACORDARIO_SHOT || process.env.ACORDARIO_UP) return true; if (await shell.openPath(f)) return false; setTimeout(() => app.quit(), 1200); return true;
    } catch { return false; } finally { bajando = false; }
  });
  if (process.env.ACORDARIO_UP) setTimeout(async () => { console.log('actualizador', await w.webContents.executeJavaScript("(async()=>{const o=VER;await checkUp();const r=[UP.st,UP.v];const j=await (await fetch('https://api.github.com/repos/'+REPO+'/releases/latest')).json();const a=(j.assets||[]).find(x=>/\\.exe$/.test(x.name));if(!a)return [r,'sin instalador'];let pc=0;desk.onUpdate(p=>pc=p);const ok=await desk.update(a.browser_download_url,a.digest),bad=await desk.update(a.browser_download_url,'sha256:'+'0'.repeat(64)),ajeno=await desk.update('https://example.com/a.exe',a.digest);return [r,ok,pc,bad,ajeno]})()")); app.quit(); }, 3500);
  if (process.env.ACORDARIO_SHOT) w.webContents.on('console-message', (e, l, m) => console.log('consola:', m)); 
  if (process.env.ACORDARIO_SHOT) setTimeout(async () => { console.log('prueba', await w.webContents.executeJavaScript("(async()=>{document.querySelector('#hplay').click();await new Promise(r=>setTimeout(r,2500));return [document.fonts.check('20px Familjen'),A.ready(),!!window.desk,document.querySelectorAll('.pad.go').length]})()")); fs.writeFileSync(process.env.ACORDARIO_SHOT, (await w.webContents.capturePage()).toPNG()); app.quit(); }, 3500);
});
app.on('window-all-closed', () => app.quit());
