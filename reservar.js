/* Sección: Reservar Misa */
const STEPS=['Fecha y Hora','Datos Personales','Detalles de Misa','Pago','Confirmación'];
P.reservar=()=>{const v=D.reservar,r=S.r;let b='';
if(v.demo&&!S.demoOk)return ph('Página en Construcción','')+`<div class="pg"><div class="warn"><b>⚠️ Aviso Importante</b><p>${esc(v.aviso)}</p><p>Para reservar una misa, por favor comunícate directamente con la parroquia a través de nuestro teléfono o WhatsApp.</p></div><button class="btn" onclick="S.demoOk=true;R()">Entendido, quiero explorar</button></div>`;
const i=S.step,I=(n,l,t='text',req=1)=>`<label>${l}<input name="${n}" type="${t}" value="${esc(r[n]||'')}" ${req?'required':''}></label>`,Sel=(n,l,a)=>`<label>${l}<select name="${n}" required><option value="">Selecciona</option>${a.map(x=>`<option ${r[n]==x?'selected':''}>${esc(x)}</option>`).join('')}</select></label>`;
if(i==0)b=`<h2>Selecciona Fecha y Hora</h2>${I('fecha','Fecha de la Misa *','date')}${Sel('hora','Hora de la Misa *',v.horas)}`;
if(i==1)b=`<h2>Datos Personales</h2>${I('nombre','Nombre completo *')}${I('tel','Teléfono *','tel')}${I('correo','Correo electrónico','email',0)}`;
if(i==2)b=`<h2>Detalles de Misa</h2>${Sel('intencion','Intención *',v.intenciones)}<label>Descripción de la intención<textarea name="detalle" rows="3">${esc(r.detalle||'')}</textarea></label>`;
if(i==3)b=`<h2>Pago</h2><p>${esc(v.ofrenda)}</p><p class="tag">${esc(v.pagoInfo)}</p>${Sel('pago','Método de pago *',v.pagos)}`;
if(i==4)b=`<h2>Confirmación</h2><table>${Object.entries(r).map(([k,x])=>`<tr><td><b>${esc(k)}</b></td><td>${esc(x)}</td></tr>`).join('')}</table>${v.demo?'<p class="warn">Reserva demostrativa: no será procesada.</p>':''}`;
return ph('Reservar Misa','Complete el formulario para reservar una misa en nuestra parroquia')+`<div class="pg"><div class="st">${STEPS.map((t,k)=>`<span class="${k==i?'on':''}">${k+1}. ${t}</span>`).join('')}</div><form class="card f" onsubmit="return nextStep(this)">${b}<p>${i>0?'<button type="button" class="btn s" onclick="S.step--;R()">Anterior</button> ':''}<button class="btn">${i==4?'Confirmar reserva':'Siguiente'}</button></p></form></div>`};
window.nextStep=f=>{Object.assign(S.r,Object.fromEntries(new FormData(f)));if(S.step==4){guardarRes({...S.r,creada:new Date().toLocaleString('es-PE')});S.r={};S.step=0;}else S.step++;R();return false};
async function guardarRes(o){try{if(!FB)throw 0;await FB.db.collection('reservas').add({...o,creado:FB.ts()});toast('Reserva registrada')}catch(e){toast('No se pudo registrar la reserva. Comunícate con la parroquia.')}}
PAGE='reservar';boot();
