/* Sección: Nosotros */
P.nosotros=()=>{const n=D.nosotros,s=D.site;return ph('Nosotros',n.subt)+`<div class="pg"><div class="g2"><div class="card"><h2>${esc(n.titulo)}</h2><h3>Horarios de Secretaría:</h3><table>${ln(n.secretaria)}</table><h3>Dirección:</h3><p>${esc(s.direccion)}</p><p>${esc(s.tel)}<br>${esc(s.emailNos)}</p></div><img class="pic" src="${esc(n.img||phImg(11))}" alt=""></div>
<h2 class="c">Directorio</h2><p class="c tag">Conoce a nuestro equipo pastoral</p><div class="g3">${n.directorio.map(x=>`<div class="card c"><img class="pic pp" src="${esc(x.foto||phImg(12))}" alt=""><h3>${esc(x.nombre)}</h3><span class="tag">${esc(x.cargo)}</span></div>`).join('')}</div>
<h2 class="c">Identidad / Misión / Espiritualidad</h2><div class="g3"><div class="card"><h3>Identidad</h3>${esc(n.identidad)}</div><div class="card"><h3>Misión</h3>${esc(n.mision)}</div><div class="card"><h3>Espiritualidad</h3>${esc(n.espiritualidad)}</div></div>
<h2 class="c">Grupos Parroquiales</h2><p class="c tag">Únete a nuestra comunidad</p><div class="g3">${n.grupos.map(g=>`<div class="card"><h3>${esc(g.nombre)}</h3>${esc(g.desc)}</div>`).join('')}</div>
<h2>Un poco de historia</h2>${n.historia.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="g2">${n.fotosHist.map(f=>`<img class="pic" src="${esc(f||phImg(13))}" alt="">`).join('')}</div>
<h2>Los Claretianos</h2>${n.claretianos.map(c=>`<div class="card" style="margin:10px 0"><h3>${esc(c.t)}</h3>${esc(c.p)}</div>`).join('')}</div>`};
PAGE='nosotros';boot();
