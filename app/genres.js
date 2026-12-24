/* Géneros. nombre | escala | velocidad | ritmo | sonido | gusto | sensación | progresiones típicas (separadas por ;) */
{
const F = [
['Rock', '#ff7f6e', `
indie:Indie rock|mayor|116|rasgueo|guitarra2|sueno,mezcla|Guitarras, energía|0:add9 9:m7 5:add9 7:sus4;0:maj7 3:maj7 5:add9 8:maj7;0:add9 4:m7 5:maj7 5:m6;5:maj7 0:add9 7:sus2 9:m7;0:add9 10:sus2 5:add9 0:sus4
chile:Indie chileno|mayor|136|movido|guitarra2|sueno,simple|Tenso, luminoso, a coro|5:maj7 4:m7 2:m 0:maj7;0: 0:maj7 5:maj7 4:m7;0: 7: 9:m 5:maj7;5: 0: 3: 10:
clasico:Rock clásico|mixo|122|rasgueo|guitarra4|simple|Riff y carretera|0: 10: 5: 0:;0: 5: 10: 5:
alter:Alternativo|menor|112|rasgueo|guitarra4|simple,power|Intenso, noventero|0:m 8: 3: 10:;0:m 3: 5: 8:
grunge:Grunge|menor|108|rasgueo|guitarra4|power|Sucio, pesado|0:5 5:5 3:5 8:5;0:5 3:5 10:5 5:5
punk:Punk|mayor|176|punk|guitarra4|power|Rápido y directo|0:5 5:5 7:5 5:5;0:5 7:5 9:5 5:5
poppunk:Pop punk|mayor|164|punk|guitarra4|power,simple|Rápido y pegajoso|0:5 7:5 9:5 5:5;5:5 7:5 0:5 9:5
postpunk:Post-punk|menor|138|pulso|guitarra2|simple|Frío, bajo al frente|0:m 3: 10: 5:m;0:m 8: 0:m 10:
garage:Garage rock|mixo|140|punk|guitarra4|simple|Crudo, en vivo|0: 3: 5: 0:;0: 10: 5: 0:
hard:Hard rock|menor|128|pulso|guitarra4|power|Estadio|0:5 3:5 5:5 10:5;0:5 8:5 10:5 0:5
metal:Metal|frigia|150|punk|guitarra4|power|Oscuro, filoso|0:5 1:5 0:5 10:5;0:5 8:5 1:5 0:5
prog:Progresivo|dorica|118|arpegio|guitarra2|sueno,jazz|Viaje largo|0:m9 5:9 3:maj7 10:add9;0:madd9 2:m7 8:maj7 5:9
math:Math rock|mayor|142|arpegio|guitarra2|sueno|Tapping, nervioso|5:maj9 0:maj9 4:m7 9:m9;0:maj9:6 7:add9:2 5:maj9:6 4:m7:2
emo:Emo|menor|132|rasgueo|guitarra2|sueno|A corazón abierto|0:madd9 8:maj7 3: 10:;8:maj7 10: 0:m 3:
midwest:Midwest emo|mayor|126|arpegio|guitarra2|sueno|Arpegios nostálgicos|0:maj9 5:maj7 9:m9 7:sus4;5:maj9 7:add9 4:m7 9:m7
postrock:Post-rock|mayor|96|arpegio|guitarra3|sueno|Crece y explota|0:add9 9:m7 5:maj7 7:sus4;5:maj7:8 0:add9:8
britpop:Britpop|mayor|108|rasgueo|guitarra|simple,|Coros para gritar|0: 10: 5: 0:;0: 4:m 9:m 5:
surf:Surf rock|menor|156|pulso|guitarra2|simple|Reverb y playa|0:m 10: 8: 7:;0:m 5:m 7: 0:m
psico:Psicodélico|mixo|104|arpegio|guitarra3|sueno|Mareo de colores|0: 10:maj7 5:maj7 0:;0:7 3: 5: 0:7`],
['Shoegaze y dream', '#b39bff', `
shoegaze:Shoegaze|mayor|104|muro|guitarra3|sueno|Muro de guitarras|0:add9 5:add9 9:m7 7:add11;0:maj7:8 5:maj7:8;0:add9 4:m7 5:maj9 5:m6;5:maj7 0:sus2 9:m11 7:sus4
dream:Dream pop|mayor|84|sostenido|guitarra3|sueno|Flota, suave|0:maj7 9:m7 5:maj7 7:sus4;0:maj7 5:maj9 0:maj7 5:m6;5:maj7 4:m7 9:m9 7:sus4
nugaze:Nu gaze|menor|118|muro|guitarra3|sueno|Shoegaze moderno|0:madd9 8:maj7 3:add9 10:sus2;8:maj7:8 0:m11:8
blackgaze:Blackgaze|menor|152|punk|guitarra3|sueno|Furia luminosa|0:madd9 8:maj7 3:maj7 10:add9;8:maj7 10: 0:m 7:m
grungegaze:Grungegaze|menor|98|muro|guitarra3|power,sueno|Pesado y borroso|0:5 8:maj7 3:add9 10:5;0:5 1:maj7 0:5 8:maj7
slowcore:Slowcore|mayor|66|sostenido|guitarra2|sueno|Lento, íntimo|0:add9:8 5:maj7:8;9:m7:8 5:maj7 0:add9
ethereal:Ethereal wave|menor|100|arpegio|guitarra3|sueno|Gótico, etéreo|0:madd9 10:add9 8:maj7 7:m7;0:m 3:add9 8:maj7 10:sus2
space:Space rock|dorica|94|muro|guitarra3|sueno|Órbita|0:m11:8 5:add9:8;0:m7 10:add9 5: 0:m7
ambient:Ambient|lidia|60|sostenido|electrico|sueno|Quietud|0:maj9:8 2:add9:8;0:maj7#11:8 9:m11:8
dreamwave:Chillwave|mayor|92|lofi|electrico|sueno,jazz|Verano borroso|5:maj9 4:m7 2:m9 0:maj9;0:maj7 9:m9 5:maj9 5:m6`],
['Indie', '#8fb4ff', `
triste:Indie triste|menor|92|arpegio|guitarra|sueno|Nostalgia, noche|0:m7 3:maj7 7:m7 5:add9;0:madd9 8:maj7 3:add9 10:sus2;0:m7 5:m7 8:maj7 7:m7;0:m 0:m:4:10 8:maj7 7:7
indiepop:Indie pop|mayor|120|rasgueo|guitarra2|,sueno|Liviano, tierno|0:maj7 9:m7 2:m7 7:;5:maj7 4:m7 2:m7 0:maj7
indiefolk:Indie folk|mayor|94|arpegio|guitarra|simple,sueno|Madera y voz|0: 5:add9 9:m 7:;0: 0::4:4 5:add9 0:
bedroom:Bedroom pop|mayor|88|lofi|guitarra2|jazz,sueno|En la pieza|5:maj7 4:m7 2:m7 0:maj7;0:maj7 4:7 9:m7 5:m6
lofiindie:Indie lo-fi|mayor|102|rasgueo|guitarra|simple|Casete, imperfecto|0: 4: 5: 5:m;0: 10: 5: 5:m
chamber:Chamber pop|mayor|90|pulso|piano|,sueno|Cuerdas y piano|0: 0:maj7:4:11 9:m7 5:;0: 4:7 9:m 5:m
synthindie:Indie electrónico|menor|118|house|electrico|sueno|Baile melancólico|0:m7 8:maj7 3:maj7 10:;8:maj7 10: 0:m7 7:m7`],
['Jangle', '#7fe0b8', `
jangle:Jangle pop|mayor|132|jangle|guitarra2|sueno|Guitarras que brillan|0:sus2 9:m7 5:add9 7:sus2;0: 2:m7 5:add9 7:sus4;5:maj9 7:6 9:m7 0:add9
paisley:Paisley Underground|mixo|118|jangle|guitarra3|sueno|Jangle psicodélico|0:add9 10:add9 5: 0:sus4;0: 3:maj7 5:add9 10:sus2
dunedin:Dunedin sound|mayor|140|pulso|guitarra2|sueno,simple|Nueva Zelanda, lo-fi|0: 5:add9 0:sus4 7:;0:add11 9:m7 5:add9 0:
c86:C86|mayor|152|punk|guitarra2|sueno,simple|Rápido y tímido|0:add9 7: 5:add9 7:sus4;0: 4:m 5: 7:
twee:Twee pop|mayor|126|rasgueo|guitarra|sueno,simple|Tierno, hecho en casa|0:maj7 5:maj7 2:m7 7:;0: 9:m 2:m7 7:7
college:College rock|mayor|128|jangle|guitarra2|sueno|Radio universitaria|9:m7 0:add9 5:add9 7:;0:sus2 7:sus4 2:m7 5:add9
dolewave:Dolewave|mayor|122|jangle|guitarra2|simple,sueno|Suburbio australiano|0: 5:maj7 0:add9 7:;0: 2:m7 5: 0:
folkrock:Folk rock 60s|mixo|120|jangle|guitarra2|sueno|Doce cuerdas|0: 10: 5: 0:sus4;0: 2:m7 5: 7:sus4
powerpop:Power pop|mayor|136|rasgueo|guitarra4|simple,sueno|Coros y energía|0: 4:m 5: 7:sus4;0: 0:maj7 5: 5:m
janglemod:Jangle moderno|mayor|112|jangle|guitarra2|mezcla,siete|maj7, chorus, tarde|0:maj7 5:add9 2:m7 7:sus4;5:maj7 4:m7 2:m7 0:maj9
janglesad:Jangle triste|menor|120|jangle|guitarra2|sueno|Lluvia con brillo|0:madd9 3:add9 8:maj7 10:sus2;0:m7 10:add9 8:maj7 7:m7`],
['Pop', '#ff9edb', `
pop:Pop|mayor|108|pulso|piano|simple,|Pegajoso, claro|=
balada:Balada pop|mayor|72|arpegio|piano|simple,|Para cantar fuerte|0: 7::4:11 9:m 5:;0: 4:m 5: 5:m
synthpop:Synthpop|menor|118|house|electrico|simple|Neón y sintes|0:m 8: 3: 10:;8: 10: 0:m 0:m
citypop:City pop|mayor|108|disco|electrico|jazz|Noche en Tokio|5:maj7 4:7 9:m7 0:7;5:maj9 7:13 4:m7 9:m9
kpop:K-pop|menor|124|house|electrico|jazz,|Brillante, giros|8:maj7 10: 7:m7 0:m7;5:m7 10:7 3:maj7 8:maj7
disco:Disco|menor|118|disco|electrico|jazz|Pista de baile|0:m7 5:m7 10:7 3:maj7;0:m9 8:maj7 5:m9 7:7sus4
hyperpop:Hyperpop|mayor|160|trap|electrico|simple|Saturado, azúcar|5: 7: 9:m 0:;5: 7: 4:m 9:m
latinpop:Pop latino|menor|98|dembow|guitarra|simple|Verano en español|0:m 8: 3: 10:;0:m 5:m 8: 7:`],
['Jazz', '#ffcf8a', `
jazz:Jazz|mayor|120|swing|piano|jazz|Elegante, cálido|=
jazzm:Jazz menor|menor|104|swing|piano|jazz|Humo, misterio|=
bebop:Bebop|mayor|184|swing|piano|jazz|Rápido, virtuoso|0:maj7:2 9:7b9:2 2:m7:2 7:7:2 4:m7:2 9:7:2 2:m7:2 7:7:2;2:m9 7:13 0:maj9 9:7b9
modal:Jazz modal|dorica|128|swing|piano|jazz|Espacio, calma|0:m11:8 0:m9:8;0:m11:8 1:m11:8
cool:Cool jazz|mayor|96|swing|piano|jazz|Relajado|0:maj9 5:9 0:maj9 9:7#9;2:m9 1:7 0:maj9:8
fusion:Jazz fusión|dorica|108|disco|electrico|jazz|Eléctrico, groove|0:m9 5:13 0:m9 3:maj9;0:m11 10:maj9 8:maj7#11 7:7#9
smooth:Smooth jazz|mayor|88|lofi|electrico|jazz|Copa de vino|5:maj9 4:m7 2:m9 0:maj9;2:m9 7:13 4:m7 9:7b9
manouche:Jazz manouche|armonica|180|pulso|guitarra|jazz|París, guitarras|0:m6 5:m6 7:7 0:m6;0:m6 2:m7b5 7:7b9 0:m6
latinjazz:Latin jazz|menor|116|bossa|piano|jazz|Percusión y calor|0:m9 10:13 8:maj7 7:7b9;2:m7b5 7:7b9 0:m9:8`],
['Soul, blues y funk', '#f0a58f', `
soul:Neo-soul|menor|82|lofi|electrico|jazz|Beat lento, groove|=
soulcl:Soul clásico|mayor|96|pulso|piano|,jazz|Voz y corazón|0: 9:m 2:m 7:7;0: 4:m 5: 7:7
rnb:R&B|menor|74|trap|electrico|jazz|Suave, nocturno|8:maj9 7:m7 0:m9 5:m9;5:m9 7:m7 8:maj9 0:m9
funk:Funk|dorica|106|disco|guitarra2|jazz|Puro ritmo|0:m9 5:9 0:m9 5:9;0:9:8 5:9:8
blues:Blues|mixo|92|shuffle|guitarra2|blues|Doce compases|0:7 0:7 0:7 0:7 5:7 5:7 0:7 0:7 7:7 5:7 0:7 7:7;0:7 5:7 0:7 7:7
gospel:Gospel|mayor|78|seis|piano|jazz|Iglesia, coros|0: 4:7 9:m7 5:maj9;5:maj9 6:dim7 0::4:7 9:7`],
['Urbano y electrónica', '#7fd6ff', `
lofi:Lo-fi hip hop|menor|78|lofi|electrico|jazz|Estudiar con lluvia|5:m9 10:13 3:maj9 8:maj7;0:m9 8:maj7 5:m9 7:7#9
boombap:Boom bap|menor|90|lofi|piano|jazz|Hip hop de los 90|0:m7:8 5:m7:8;0:m9 8:maj7 0:m9 7:7#9
trap:Trap|menor|140|trap|piano|simple|Oscuro, 808|0:m:8 8::8;0:m 0:m 8: 7:
drill:Drill|menor|142|trap|piano|simple|Tenso, callejero|0:m 8: 5:m 7:;0:m:8 1:maj7:8
reggaeton:Reggaetón|menor|94|dembow|electrico|simple|Perreo|0:m 8: 3: 10:;0:m 5:m 8: 7:
house:House|menor|124|house|piano|jazz,|Piano y bombo|0:m7 3:maj7 5:m7 10:;5:m9 0:m9 8:maj7 10:
deephouse:Deep house|dorica|120|house|electrico|jazz|Hondo, tibio|0:m9:8 5:9:8;0:m11 10:maj9 8:maj7 7:m7
techno:Techno|frigia|132|house|electrico|simple|Hipnótico|0:m:8 1::8;0:m:8 10:m:8
dnb:Drum and bass|menor|174|dnb|electrico|sueno,jazz|Veloz y atmosférico|0:m9:8 8:maj7:8;5:m9:8 3:maj9:8
futurebass:Future bass|mayor|150|trap|electrico|jazz,sueno|Explota en colores|5:maj9 7:add9 4:m7 9:m9;5:maj7 7: 9:m7 0:maj7
synthwave:Synthwave|menor|100|pulso|electrico|simple|Auto, noche, 1984|0:m 8: 3: 10:;8: 10: 0:m 3:
triphop:Trip hop|menor|84|lofi|electrico|jazz|Humo, tensión|0:m7:8 8:maj7 7:7b9;0:mmaj7 0:m7 0:m6 8:maj7`],
['Latino', '#6fe3dd', `
bossa:Bossa nova|mayor|126|bossa|guitarra|jazz|Playa, relajo|=
bolero:Bolero|armonica|96|bossa|guitarra|simple,jazz|Drama, romance|=
samba:Samba|mayor|168|bossa|guitarra|jazz|Fiesta|0:6/9 9:7b9 2:m7 7:7;0:maj7 1:dim7 2:m7 7:13
cumbia:Cumbia|menor|94|cumbia|guitarra2|simple|Para bailar|0:m 10: 8: 7:;0:m 5:m 7: 0:m
salsa:Salsa|menor|180|bossa|piano|simple,jazz|Montuno|0:m7 5:m7 7:7 0:m7;0:m 10: 8: 7:7
bachata:Bachata|menor|126|arpegio|guitarra2|simple|Requinto y pena|0:m 10: 8: 7:;0:m 5:m 10: 3:
tango:Tango|armonica|118|pulso|piano|simple,jazz|Arrabal|0:m 7:7 0:m 5:m;0:m 2:m7b5 7:7 0:m
cancion:Nueva canción|menor|88|seis|guitarra|simple|Guitarra y mensaje|0:m 10: 3: 7:;0:m 5:m 10: 3:
cueca:Cueca|mayor|132|seis|guitarra|simple|Pañuelo al viento|0: 7:7 7:7 0:;0: 5: 7:7 0:
trova:Trova|mayor|92|arpegio|guitarra|sueno,jazz|Poesía|0:maj7 4:7 9:m7 2:9;0:add9 11:m7b5 4:7 9:m
flamenco:Flamenco|frigia|110|rasgueo|guitarra|simple|Cadencia andaluza|5:m 3: 1: 0:;0: 1: 3: 1:
mpb:MPB|mayor|104|bossa|guitarra|jazz|Brasil íntimo|0:maj9 5:m6 0:maj9 9:7b9;2:m9 5:m6 0:maj9 9:m9`],
['Raíz, reggae y cine', '#a9e09a', `
folk:Folk|mayor|102|rasgueo|guitarra|simple|Fogata|0: 5: 0: 7:;0: 9:m 5: 7:
country:Country|mayor|116|rasgueo|guitarra|simple|Camino de tierra|0: 5: 0: 7:7;0: 0:7 5: 7:
celta:Celta|dorica|112|seis|guitarra|simple|Niebla verde|0:m 10: 0:m 7:m;0:m 3: 10: 0:m
reggae:Reggae|mayor|76|reggae|guitarra2|simple|Contratiempo|0: 5: 0: 7:;0: 9:m 5: 7:
ska:Ska|mayor|152|reggae|guitarra2|simple|Salta|0: 9:m 5: 7:;0: 5: 7: 5:
dub:Dub|menor|72|reggae|guitarra3|simple,jazz|Eco y bajo|0:m7:8 5:m7:8;0:m 10: 0:m 7:m
clasica:Clásica|mayor|80|arpegio|piano|simple|Piano de salón|0: 7: 9:m 4:m 5: 0: 5: 7:;0: 5::4:0 7::4:11 0:
cine:Banda sonora|menor|76|sostenido|piano|sueno|Escena final|0:madd9 8:maj7 3:add9 10:;0:m 8: 5:m 7:
fantasia:Fantasía|lidia|84|arpegio|piano|sueno|Bosque mágico|0:add9 2: 0:add9 11:m;0:maj7#11:8 2:add9:8
terror:Terror|armonica|64|sostenido|piano|simple|Algo se acerca|0:m 11:dim7 0:m 8:;0:m:8 6:dim7:8`]];
const old = Object.fromEntries(M.PRE.map(p => [p.id, p])); M.FAMS = []; M.PRE.length = 0;
for (const [n, c, t] of F) { const g = t.trim().split('\n').map(l => { const [a, m, bpm, rh, snd, ta, feel, pr] = l.split('|'), i = a.indexOf(':'), id = a.slice(0, i); return { id, n: a.slice(i + 1), m, bpm: +bpm, rh, snd, taste: ta.split(','), feel, fam: M.FAMS.length, c, p: pr === '=' ? old[id].p : pr.split(';').map((s, i) => ({ n: 'Típica ' + (i + 1), s })) }; }); M.FAMS.push({ n, c, g }); M.PRE.push(...g); }
}
