/* Pone el icono, el nombre y la versión en Acordario.exe */
import * as R from 'resedit'; import fs from 'fs'; import path from 'path';
const d = process.argv[2], src = [path.join(d, 'electron.exe'), path.join(d, 'Acordario.exe')].find(f => fs.existsSync(f));
const exe = R.NtExecutable.from(fs.readFileSync(src)), res = R.NtExecutableResource.from(exe), ico = R.Data.IconFile.from(fs.readFileSync('acordario.ico'));
const g = R.Resource.IconGroupEntry.fromEntries(res.entries)[0]; R.Resource.IconGroupEntry.replaceIconsForResource(res.entries, g.id, g.lang, ico.icons.map(i => i.data));
const v = R.Resource.VersionInfo.fromEntries(res.entries)[0]; v.setFileVersion(1, 5, 0, 0); v.setProductVersion(1, 5, 0, 0); v.setStringValues({ lang: 1033, codepage: 1200 }, { ProductName: 'Acordario', FileDescription: 'Acordario', CompanyName: 'foco.andrés', LegalCopyright: 'foco.andrés, focoandres.cl', OriginalFilename: 'Acordario.exe', InternalName: 'Acordario' }); v.outputToResourceEntries(res.entries);
res.outputResource(exe); fs.writeFileSync(path.join(d, 'Acordario.exe'), Buffer.from(exe.generate())); if (path.basename(src) === 'electron.exe') fs.unlinkSync(src);
