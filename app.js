{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx=v=>esc(v).replace(/\n/g,'<br>');
const https=u=>/^https:\/\//i.test(String(u||'').trim())?String(u).trim():'';
const PAGE=document.body.dataset.page||'inv',LOCAL={};
const REL=/^(fotos|musica)\/[\w.-]+$/;
const img=u=>{u=String(u||'');if(LOCAL[u])return LOCAL[u];if(REL.test(u))return u+'?v='+(S.savedAt||0);return(u.startsWith('data:image/')||https(u))?u:''};
const media=u=>{u=String(u||'');if(LOCAL[u])return LOCAL[u];if(REL.test(u))return u+'?v='+(S.savedAt||0);return https(u)};

const PALS={esmeralda:['Esmeralda y oro','#1d3d30','#fbf8f1','#1d2b24','#9c7a35','#e2c47e'],noche:['Noche y plata','#16181d','#f6f6f4','#1b1d22','#6f7682','#ccd2dc'],zafiro:['Zafiro y plata','#152a4a','#f7f8fb','#18213a','#3d5f94','#c9d3e3'],champan:['Champán y negro','#221d1a','#faf6ef','#261f1b','#a38450','#e4cc9a'],marfil:['Marfil y oro','#5a4a33','#fffdf8','#2e2619','#a8853d','#f1dfb4'],lavanda:['Lavanda y rosa','#6e4262','#fbf4f4','#3b2535','#8c6c9e','#cdbefa']};
const FONTS=['Pinyon Script','Great Vibes','Parisienne'];
const D={savedAt:0,ev:{name:'Nombre de la quinceañera',phrase:'El día más soñado por fin llegó',date:'2027-01-30',time:'19:00',wa:'3102905064',cover:''},
 theme:{pal:'esmeralda',font:'Pinyon Script'},music:{src:'',title:''},inbox:{url:''},
 sec:{reserva:{on:true,title:'Reservado para'},
 musica:{on:true,title:'Dale play',text:'La canción de mi noche',link:''},
 cuenta:{on:true,title:'Faltan'},
 bienvenida:{on:true,title:'Bienvenidos',text:'Hay noches que se esperan toda la vida. Esta es la mía, y no estaría completa sin ti. Acompáñame a celebrar el comienzo de una nueva etapa.'},
 padres:{on:true,title:'Con la bendición de mis padres',names:'Nombre del papá & Nombre de la mamá',text:'Tienen el honor de invitarte',photo:''},
 eventos:{on:true,title:'Dónde y cuándo',items:[{name:'Ceremonia religiosa',date:'2027-01-30',time:'16:00',place:'Nombre de la iglesia',addr:'',map:''},{name:'Recepción',date:'2027-01-30',time:'19:00',place:'Finca El Plan',addr:'',map:''}]},
 galeria:{on:true,title:'Momentos',text:'',photos:[]},
 cierre:{on:true,text:'Tu presencia hará de esta noche un recuerdo que guardaré para siempre.'},
 vestimenta:{on:true,title:'Código de vestimenta',text:'Formal o elegante.'},
 itinerario:{on:true,title:'Itinerario',text:'Así será la noche:',items:[{time:'19:00',what:'Llegada de invitados'},{time:'19:45',what:'Entrada de la quinceañera'},{time:'20:15',what:'Vals'},{time:'21:00',what:'Cena'},{time:'22:00',what:'Brindis y torta'},{time:'22:30',what:'¡A bailar!'}]},
 cancion:{on:true,title:'¿Qué canción no puede faltar?',text:'Ayúdame a armar la lista de la fiesta.',link:''},
 tips:{on:true,title:'Tips y notas',text:'Llega con tiempo para disfrutar la entrada.\nLa noche en el campo es fresca: lleva un abrigo.\nComparte tus fotos en el álbum de la fiesta.'},
 regalos:{on:true,title:'Lluvia de sobres',text:'Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo, habrá un buzón para sobres en la recepción.'},
 deseos:{on:true,title:'Buenos deseos',text:'Déjame un mensaje que pueda leer siempre.',link:''},
 album:{on:true,title:'Álbum de la fiesta',text:'Sube aquí las fotos que tomes esa noche.',link:''},
 confirmar:{on:true,title:'Confirma tu asistencia',text:'Por favor confírmanos antes de la fecha límite.',deadline:'2027-01-15',link:''},
 final:{on:true,text:'¡Te esperamos!'}},guests:[]};

function merge(d,s){if(Array.isArray(d))return Array.isArray(s)?s:d;if(d&&typeof d==='object'){const o={};for(const k in d)o[k]=merge(d[k],s&&s[k]);if(s&&typeof s==='object')for(const k in s)if(!(k in o))o[k]=s[k];return o}return s===undefined||s===null?d:s}
let S=merge(D,{}),dirty=false,status='',fromPanel=false,tab='inv';
try{tab=localStorage.getItem('xv-tab')||'inv'}catch(e){}

/* ---------- base64 y enlaces ---------- */
const b64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(s)};
const utf8b64=str=>b64(new TextEncoder().encode(str));
const fromb64=s=>new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/\s/g,'')),c=>c.charCodeAt(0)));
const b64url=str=>utf8b64(str).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64url=s=>{s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return fromb64(s)};
const siteBase=()=>location.origin+location.pathname.replace(/panel(\.html)?$/,'').replace(/index\.html$/,'');
function guestFromURL(){const P=new URLSearchParams(location.search),k=P.get('g');if(k){const g=(S.guests||[]).find(x=>x.id==='i'+k);if(g)return{name:g.name,n:g.n,id:'u'}}const q=P.get('i');if(!q)return null;try{const o=JSON.parse(unb64url(q));const n=Math.min(50,Math.max(1,parseInt(o.c)||1));return o.n?{name:String(o.n).slice(0,120),n,id:'u'}:null}catch(e){return null}}

/* ---------- GitHub ---------- */
const DET=(()=>{const h=location.hostname;if(!h.endsWith('.github.io'))return{};const owner=h.split('.')[0];const seg=location.pathname.split('/').filter(Boolean)[0];return{owner,repo:seg&&!/\.html$/.test(seg)?seg:h}})();
function cfg(){let c={};try{c=JSON.parse(localStorage.getItem('xv-gh')||'{}')}catch(e){}return{owner:c.owner||DET.owner||'',repo:c.repo||DET.repo||'',branch:c.branch||'main',token:c.token||''}}
const ready=()=>{const c=cfg();return!!(c.owner&&c.repo&&c.token)};
async function gh(path,opt={}){const c=cfg();const r=await fetch(`https://api.github.com/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(c.repo)}/contents/${path}`+(opt.method?'':'?ref='+encodeURIComponent(c.branch)+'&t='+Date.now()),{...opt,cache:'no-store',headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json',...(opt.body?{'Content-Type':'application/json'}:{})}});
 if(r.status===404&&!opt.method)return null;if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(r.status===401?'el token no es válido':r.status===403?'el token no tiene permiso de escritura en este repositorio':(j.message||'error '+r.status))}return r.json()}
async function putFile(path,content,msg){if(!ready())throw new Error('primero conecta GitHub en la pestaña Publicar');const c=cfg();const cur=await gh(path);return gh(path,{method:'PUT',body:JSON.stringify({message:msg,content,branch:c.branch,...(cur&&cur.sha?{sha:cur.sha}:{})})})}

/* ---------- fechas ---------- */
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const pd=s=>{const[y,m,d]=String(s||'').split('-').map(Number);return y?{y,m,d}:null};
const pt=s=>{const[h,m]=String(s||'').split(':').map(Number);return isNaN(h)?null:{h,m:m||0}};
function fdate(s,wd=true){const d=pd(s);if(!d)return'';const x=new Date(Date.UTC(d.y,d.m-1,d.d));return wd?x.toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):d.d+' de '+MES[d.m-1]}
function ftime(s){const t=pt(s);if(!t)return'';return(t.h%12||12)+':'+String(t.m).padStart(2,'0')+(t.h<12?' a. m.':' p. m.')}
function target(){const d=pd(S.ev.date),t=pt(S.ev.time)||{h:0,m:0};return d?Date.UTC(d.y,d.m-1,d.d,t.h+5,t.m):0}
const p2=n=>String(n).padStart(2,'0');
function cal(e){const d=pd(e.date),t=pt(e.time)||{h:19,m:0};if(!d)return'';const s=new Date(Date.UTC(d.y,d.m-1,d.d,t.h,t.m)),f=x=>x.getUTCFullYear()+p2(x.getUTCMonth()+1)+p2(x.getUTCDate())+'T'+p2(x.getUTCHours())+p2(x.getUTCMinutes())+'00',en=new Date(s.getTime()+4*36e5);
 return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(e.name+' · XV de '+S.ev.name)+'&dates='+f(s)+'/'+f(en)+'&ctz=America/Bogota&location='+encodeURIComponent(e.place+(e.addr?', '+e.addr:''))}
const mapU=e=>https(e.map)||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.place+(e.addr?', '+e.addr:''));
const waNum=()=>{const d=String(S.ev.wa||'').replace(/\D/g,'');return d.length===10?'57'+d:d};
const wa=t=>waNum()?'https://wa.me/'+waNum()+'?text='+encodeURIComponent(t):'';
/* Enlace corto: ?g=<id> busca al invitado en datos.json. Si el id no es del panel, usa el enlace largo ?i= */
const glink=g=>/^i[a-z0-9]+$/.test(g.id)?siteBase()+'?g='+g.id.slice(1):siteBase()+'?i='+b64url(JSON.stringify({n:g.name,c:g.n}));

/* ---------- invitación ---------- */
const ORN='<svg class="orn" viewBox="0 0 120 14" aria-hidden="true"><path d="M0 7H48M72 7H120" stroke="currentColor" stroke-width=".8"/><path d="M60 1L66 7L60 13L54 7Z" fill="none" stroke="currentColor"/><circle cx="60" cy="7" r="1.6" fill="currentColor"/></svg>';
const PLAY='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',PAUSE='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
const DK=new Set(['musica','cuenta','galeria','regalos','confirmar']);
function vars(){const p=PALS[S.theme.pal]||PALS.esmeralda;return`--deep:${p[1]};--paper:${p[2]};--ink:${p[3]};--acc:${p[4]};--acc2:${p[5]};--nf:'${FONTS.includes(S.theme.font)?S.theme.font:FONTS[0]}'`}
function sparkles(){let s='';for(let i=0;i<24;i++)s+=`<i style="left:${(Math.random()*100).toFixed(1)}%;--s:${(2+Math.random()*4).toFixed(1)}px;--t:${(7+Math.random()*8).toFixed(1)}s;--dl:${(-Math.random()*14).toFixed(1)}s;--x:${(Math.random()*90-45).toFixed(0)}px"></i>`;return`<div class="sp" aria-hidden="true">${s}</div>`}
const RV='h2,.orn,.vinyl,.play,.eqz,.gname,.seal,.cu,.qm,.ppic,.pnames,.ev,.gal button,.itn li,.tips li,.quote,.tiara,.final,.dl,.msg,.evi,.sec p,.row2';
let io=null;
function animate(root,instant){const iv=root.querySelector('.iv');if(!iv)return;
 for(const sc of iv.querySelectorAll('.sec')){let i=0;for(const el of sc.querySelectorAll(RV)){if(el.classList.contains('rv')||(el.parentElement&&el.parentElement.closest('.rv')))continue;el.classList.add('rv');el.style.setProperty('--d',Math.min(i++,8)*90+'ms');if(instant)el.classList.add('vis')}}
 if(instant){iv.classList.add('go');return}
 if(!io)io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target);if(e.target.classList.contains('seal'))countUp(e.target);if(e.target.classList.contains('final'))setTimeout(()=>confetti(e.target.closest('.sec')),300)}},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 for(const el of iv.querySelectorAll('.rv:not(.vis)'))io.observe(el)}
const go=root=>requestAnimationFrame(()=>requestAnimationFrame(()=>{const iv=root.querySelector('.iv');if(iv)iv.classList.add('go')}));
function confetti(sec){if(!sec||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='cf';c.setAttribute('aria-hidden','true');sec.appendChild(c);
 const W=c.width=sec.clientWidth,H=c.height=sec.clientHeight+240,x=c.getContext('2d'),cs=getComputedStyle(sec.closest('.iv')),cols=[cs.getPropertyValue('--acc').trim(),cs.getPropertyValue('--acc2').trim(),'#ffffff'];
 const P=Array.from({length:120},()=>({x:W/2+(Math.random()-.5)*80,y:H*.6,vx:(Math.random()-.5)*10,vy:-Math.random()*12-5,r:Math.random()*6.3,vr:(Math.random()-.5)*.3,w:5+Math.random()*6,h:3+Math.random()*4,c:cols[Math.random()*3|0]}));let t=0;
 (function f(){x.clearRect(0,0,W,H);for(const p of P){p.vy+=.26;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,1-t/190);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}if(++t<190)requestAnimationFrame(f);else c.remove()})()}
function sec(k,body,title=true){const s=S.sec[k];if(!s||!s.on)return'';return`<section class="sec${DK.has(k)?' dk':''}" id="s-${k}"><div class="in">${title&&s.title?`<h2>${esc(s.title)}</h2>${ORN}`:''}${body}</div></section>`}
/* ---------- Buzón: buenos deseos y canciones llegan a una hoja de Google y se leen en la pestaña Mensajes del panel ---------- */
const inboxURL=()=>{const u=String(S.inbox&&S.inbox.url||'').trim();return/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)?u:''};
const msgForm=(k,g)=>`<form class="msg" data-k="${k}"><label class="fl"><input name="nombre" placeholder=" " maxlength="120" autocomplete="name" value="${esc(g&&g.name||'')}" aria-label="Tu nombre" required><span aria-hidden="true">Tu nombre</span></label>${k==='cancion'?'<label class="fl"><input name="texto" placeholder=" " maxlength="200" aria-label="Canción y artista" required><span aria-hidden="true">Canción y artista</span></label>':'<label class="fl"><textarea name="texto" placeholder=" " maxlength="1000" aria-label="Tu mensaje" required></textarea><span aria-hidden="true">Escribe tu mensaje</span><em class="cnt" aria-hidden="true">0 / 1000</em></label>'}<button class="bt" type="submit">${k==='cancion'?ICO.note+'Sugerir canción':ICO.send+'Enviar buenos deseos'}</button>${ICO.ok}<p class="ok" role="status" aria-live="polite"></p></form>`;
document.addEventListener('input',e=>{const t=e.target;if(t.matches&&t.matches('.msg textarea')){const c=t.parentNode.querySelector('.cnt');if(c)c.textContent=t.value.length+' / 1000'}});
document.addEventListener('submit',async e=>{const f=e.target.closest&&e.target.closest('form.msg');if(!f)return;e.preventDefault();const ok=f.querySelector('.ok'),b=f.querySelector('button');
 if(fromPanel||f.closest('#pv')){ok.textContent='Vista previa: desde aquí no se envía.';return}
 const u=inboxURL(),d={tipo:f.dataset.k,nombre:f.elements.nombre.value.trim(),texto:f.elements.texto.value.trim()};if(!u||!d.nombre||!d.texto)return;
 b.disabled=true;ok.textContent='Enviando…';
 try{await fetch(u,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)});ok.textContent=d.tipo==='cancion'?'¡Gracias! Tu canción ya está en la lista.':'¡Gracias! Tu mensaje llegó.';f.elements.texto.value='';const cn=f.querySelector('.cnt');if(cn)cn.textContent='0 / 1000';f.classList.add('done');burstAt(b);setTimeout(()=>f.classList.remove('done'),4200)}
 catch(err){ok.textContent='No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.'}b.disabled=false});
/* Galería: la foto principal va sola con su forma real; las demás en dos columnas tipo revista, sin recortes. */
function galFit(im){const b=im.parentNode,w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)return;b.classList.toggle('land',w>h);im.style.aspectRatio=w+'/'+h;b.classList.add('ld')}
/* ---------- Fase 2: detalles visuales (iconos, sello de cera, palabras animadas) ---------- */
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICO={
 church:'<svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5v11M27 10h10"/><path d="M32 16 17 29v27h30V29z"/><path d="M27 56V45a5 5 0 0 1 10 0v11"/><path d="M11 56V38l6-5M53 56V38l-6-5M6 56h52"/><circle cx="32" cy="32" r="3"/></svg>',
 cheers:'<svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><g class="g1"><path d="M13 12h13l-1 11a5.5 5.5 0 0 1-11 0z"/><path d="M19.5 29v17M14 46h11"/></g><g class="g2"><path d="M38 12h13l-1 11a5.5 5.5 0 0 1-11 0z"/><path d="M44.5 29v17M39 46h11"/></g><path class="bb" d="M32 5v5M26 7l2.5 4M38 7l-2.5 4"/></svg>',
 gift:'<svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 22h48v32H8z"/><path d="m8 22 24 18 24-18"/><path d="M8 54l18-16M56 54 38 38"/><path class="hz" d="M32 18c-3-6-11-6-11-1s8 5 11 1c3 4 11 4 11-1s-8-5-11 1z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg>',
 cal:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
 wa:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.3 21.8l4.8-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z"/></svg>',
 send:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></svg>',
 note:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
 ok:'<svg class="okv" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="m15 27 7 7 15-16"/></svg>'};
const TIARA='<svg class="tiara" viewBox="0 0 140 70" aria-hidden="true"><path d="M14 58q56-12 112 0"/><path d="M18 55 26 28l16 18 12-30 16 24 16-24 12 30 16-18 8 27"/><circle cx="70" cy="12" r="5"/><circle cx="54" cy="16" r="2.5"/><circle cx="86" cy="16" r="2.5"/><circle cx="26" cy="26" r="2.5"/><circle cx="114" cy="26" r="2.5"/><path d="M62 50l8-9 8 9-8 7z"/></svg>';
const SEAL=k=>{let d='';for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,r=45+1.6*Math.sin(a*11)+1.1*Math.sin(a*5+1.3)+.7*Math.sin(a*23);d+=(i?'L':'M')+(50+Math.cos(a)*r).toFixed(1)+' '+(50+Math.sin(a)*r).toFixed(1)}
 return`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="wx${k}" cx="36%" cy="30%" r="78%"><stop offset="0" style="stop-color:var(--wx1)"/><stop offset=".55" style="stop-color:var(--wx2)"/><stop offset="1" style="stop-color:var(--wx3)"/></radialGradient><filter id="sh${k}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter></defs><path d="${d}Z" transform="translate(0 2.5)" fill="#000" opacity=".45" filter="url(#sh${k})"/><path d="${d}Z" fill="url(#wx${k})"/><circle cx="50" cy="50" r="34" class="r1"/><circle cx="50" cy="50" r="31" class="r2"/><text x="50" y="58" text-anchor="middle">Abrir</text></svg>`};
const words=t=>{let i=0;return String(t||'').split('\n').map(l=>l.split(/\s+/).filter(Boolean).map(w=>`<span class="w" style="--i:${i++}">${esc(w)}</span>`).join(' ')).join('<br>')};
function petals(){let s='';for(let i=0;i<9;i++)s+=`<i style="left:${(Math.random()*96).toFixed(1)}%;--s:${(9+Math.random()*9).toFixed(0)}px;--t:${(13+Math.random()*10).toFixed(1)}s;--dl:${(-Math.random()*20).toFixed(1)}s;--x:${(Math.random()*160-80).toFixed(0)}px;--r:${(Math.random()*360).toFixed(0)}deg"></i>`;return s}
function spark(x,y,n,big){if(RM())return;const w=document.createElement('div');w.className='spk'+(big?' big':'');w.setAttribute('aria-hidden','true');w.style.left=x+'px';w.style.top=y+'px';
 for(let i=0;i<n;i++){const a=Math.PI*2*i/n+Math.random()*.7,d=(big?60:26)+Math.random()*(big?90:34);w.insertAdjacentHTML('beforeend',`<i style="--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d).toFixed(0)}px;--r:${Math.random()*200|0}deg;--dl:${(Math.random()*.12).toFixed(2)}s"></i>`)}
 document.body.appendChild(w);setTimeout(()=>w.remove(),big?1500:950)}
const burstAt=el=>{const r=el.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,22,true)};
function countUp(el){const b=el.querySelector('[data-count]');if(!b)return;const n=+b.dataset.count;if(RM()||n<2)return;const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1200);b.textContent=Math.max(1,Math.round(n*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)};b.textContent='1';requestAnimationFrame(f)}

function invHTML(g){
 const e=S.ev,s=S.sec,n=g?g.n:0,cov=img(e.cover),msrc=media(S.music.src),ph=(s.galeria.photos||[]).map(img).filter(Boolean);
 const conf=g?`Hola, soy ${g.name}. Confirmo mi asistencia a los XV años de ${e.name} (${n} ${n===1?'persona':'personas'}).`:`Hola, confirmo mi asistencia a los XV años de ${e.name}.`;
 let h=`<div class="iv" style="${vars()}"><div class="ivg"><header class="hero">${cov?`<img src="${esc(cov)}" alt="Foto de ${esc(e.name)}" fetchpriority="high">`:`<div class="mono"><div>XV</div></div>`}
 ${sparkles()}<div class="hcap"><p>${esc(e.phrase)}</p><h1 class="hname">${esc(e.name)}</h1><div class="hxv">Mis XV años</div><div class="hsc" aria-hidden="true"><i></i></div></div></header><div class="body">`;
 if(g)h+=sec('reserva',`<p class="gname">${esc(g.name)}</p><div class="seal"><b data-count="${n}">${n}</b><span>${n===1?'cupo':'cupos'}<br>en tu honor</span></div>`);
 if(msrc||https(s.musica.link))h+=sec('musica',`<div class="vinyl"><div class="disc" aria-hidden="true">${cov?`<img src="${esc(cov)}" alt="" loading="lazy">`:'<span>XV</span>'}</div>${msrc?`<button class="play" data-play aria-label="Reproducir la canción">${PLAY}</button>`:''}</div><div class="eqz" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><p>${tx(s.musica.text)}</p>${S.music.title?`<p><em>${esc(S.music.title)}</em></p>`:''}${!msrc?`<div class="row2"><a class="bt" href="${esc(https(s.musica.link))}" target="_blank" rel="noopener">Escuchar canción</a></div>`:''}`);
 const ring=(u,l)=>`<div class="cu" data-r="${u}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" class="tr"/><circle cx="50" cy="50" r="45" class="pr" pathLength="100"/></svg><b data-u="${u}">0</b><span>${l}</span></div>`;
 if(target())h+=sec('cuenta',`<div class="cd" data-cd role="timer">${ring('d','días')}${ring('h','horas')}${ring('m','min')}${ring('s','seg')}</div><p class="cdd">${esc(fdate(e.date))}${ftime(e.time)?'<br>'+esc(ftime(e.time)):''}</p>`);
 h+=sec('bienvenida',`<div class="qm" aria-hidden="true">“</div><p class="lede cine">${words(s.bienvenida.text)}</p>`);
 const pn=String(s.padres.names||'').split('&');
 h+=sec('padres',`<div class="frame"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>${img(s.padres.photo)?`<img class="ppic" src="${esc(img(s.padres.photo))}" alt="Padres de ${esc(e.name)}">`:''}<p class="pnames">${pn.length===2&&pn[0].trim()&&pn[1].trim()?`<span>${esc(pn[0].trim())}</span><i class="amp">&amp;</i><span>${esc(pn[1].trim())}</span>`:tx(s.padres.names)}</p><p>${tx(s.padres.text)}</p></div>`);
 h+=sec('eventos',`<div class="evs">${(s.eventos.items||[]).map(v=>`<article class="ev"><div class="evi">${/eucar|misa|iglesia|ceremon|templo|parroq|capilla/i.test(v.name)?ICO.church:ICO.cheers}</div><h3>${esc(v.name)}</h3>${ftime(v.time)?`<p class="evt">${esc(ftime(v.time))}</p>`:''}<p class="when">${esc(fdate(v.date))}</p><p class="plc"><strong>${esc(v.place)}</strong>${v.addr?'<br>'+esc(v.addr):''}</p><div class="row2"><a class="bt" href="${esc(mapU(v))}" target="_blank" rel="noopener">${ICO.pin}Cómo llegar</a>${cal(v)?`<a class="bt o" href="${esc(cal(v))}" target="_blank" rel="noopener">${ICO.cal}Agendar</a>`:''}</div></article>`).join('')}</div>`);
 const gb=(u,i)=>`<button data-lb="${i}" aria-label="Ver foto ${i+1}"><img src="${esc(u)}" alt=""${i?' loading="lazy" decoding="async"':''} onload="galFit(this)"></button>`;
 if(ph.length)h+=sec('galeria',`${s.galeria.text?`<p>${tx(s.galeria.text)}</p>`:''}<div class="gal">${gb(ph[0],0)}${ph.length>1?`<div class="gm">${ph.slice(1).map((u,i)=>gb(u,i+1)).join('')}</div>`:''}</div><p class="ghint">Toca una foto para verla en grande</p>`);
 h+=sec('cierre',`<p class="quote">${tx(s.cierre.text)}</p>`,false);
 h+=sec('vestimenta',`<p class="lede">${tx(s.vestimenta.text)}</p>`);
 h+=sec('itinerario',`<p>${tx(s.itinerario.text)}</p><ul class="itn">${(s.itinerario.items||[]).map(v=>`<li><b>${esc(ftime(v.time))}</b><span>${esc(v.what)}</span></li>`).join('')}</ul>`);
 const cl=https(s.cancion.link)||(inboxURL()?'':wa('Hola, sugiero esta canción para la fiesta de '+e.name+': '));
 h+=sec('cancion',`<p>${tx(s.cancion.text)}</p>${!https(s.cancion.link)&&inboxURL()?msgForm('cancion',g):cl?`<div class="row2"><a class="bt" href="${esc(cl)}" target="_blank" rel="noopener">Sugerir canción</a></div>`:''}`);
 h+=sec('tips',`<ul class="tips">${String(s.tips.text||'').split('\n').filter(x=>x.trim()).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`);
 h+=sec('regalos',`<div class="evi gift">${ICO.gift}</div><p class="lede">${tx(s.regalos.text)}</p>`);
 const dl=https(s.deseos.link)||(inboxURL()?'':wa('Mis buenos deseos para '+e.name+': '));
 h+=sec('deseos',`<p>${tx(s.deseos.text)}</p>${!https(s.deseos.link)&&inboxURL()?msgForm('deseos',g):dl?`<div class="row2"><a class="bt" href="${esc(dl)}" target="_blank" rel="noopener">Enviar buenos deseos</a></div>`:''}`);
 if(https(s.album.link))h+=sec('album',`<p>${tx(s.album.text)}</p><div class="row2"><a class="bt" href="${esc(https(s.album.link))}" target="_blank" rel="noopener">Subir fotos</a></div>`);
 const cw=wa(conf),cf=https(s.confirmar.link),dd=pd(s.confirmar.deadline),left=dd?Math.ceil((Date.UTC(dd.y,dd.m-1,dd.d,23,59)-Date.now())/864e5):0;
 h+=sec('confirmar',`<p>${tx(s.confirmar.text)}</p>${dd?`<div class="dl"><div class="dcal" aria-hidden="true"><span>${MES[dd.m-1].slice(0,3)}</span><b>${dd.d}</b></div><div class="dtx"><p class="lede">Antes del ${esc(fdate(s.confirmar.deadline,false))}</p>${left>0?`<p class="dleft">${left===1?'Queda 1 día':'Quedan '+left+' días'} para confirmar</p>`:''}</div></div>`:''}${g?`<p class="rfor">Para <strong>${esc(g.name)}</strong> · ${n} ${n===1?'persona':'personas'}</p>`:''}<div class="row2">${cw?`<a class="bt big rsvp" href="${esc(cw)}" target="_blank" rel="noopener">${ICO.wa}Confirmar por WhatsApp</a>`:''}${cf?`<a class="bt o" href="${esc(cf)}" target="_blank" rel="noopener">Formulario</a>`:''}</div><p class="rok" role="status" aria-live="polite"></p>`);
 if(s.final.on)h+=`<section class="sec fin"><div class="in">${TIARA}<p class="final">${esc(s.final.text)}</p></div></section>`;
 h+=`<div class="foot">Con cariño, ${esc(e.name)}</div></div></div>${msrc?`<button class="mbtn" data-play aria-label="Música">${PLAY}</button>`:''}</div>`;
 return h}

let au=null;
function audio(){const u=media(S.music.src);if(!u)return null;if(!au||au.dataset.u!==u){if(au)au.pause();au=new Audio(u);au.loop=true;au.dataset.u=u;au.onplay=au.onpause=syncPlay}return au}
function syncPlay(){const on=au&&!au.paused;document.documentElement.classList.toggle('playing',!!on);for(const b of document.querySelectorAll('[data-play]')){b.innerHTML=on?PAUSE:PLAY;b.classList.toggle('on',!!on)}}
function tick(){const t=target();for(const c of document.querySelectorAll('[data-cd]')){let d=Math.max(0,t-Date.now())/1e3;const v={d:Math.floor(d/86400),h:Math.floor(d%86400/3600),m:Math.floor(d%3600/60),s:Math.floor(d%60)};for(const b of c.querySelectorAll('[data-u]')){const n=String(v[b.dataset.u]);if(b.textContent!==n){b.textContent=n;b.classList.remove('fl');void b.offsetWidth;b.classList.add('fl')}}for(const r of c.querySelectorAll('[data-r]')){const u=r.dataset.r,p=u==='d'?1:u==='h'?v.h/24:u==='m'?v.m/60:v.s/60,pr=r.querySelector('.pr');if(pr)pr.style.strokeDashoffset=(100-p*100).toFixed(2)}}}
setInterval(tick,1000);
function lightbox(i,root){const ph=(S.sec.galeria.photos||[]).map(img).filter(Boolean);if(!ph.length)return;const el=document.createElement('div');el.className='lb';el.setAttribute('role','dialog');el.setAttribute('aria-label','Foto');
 const show=d=>{const f=el.contains(document.activeElement)&&document.activeElement.className;el.innerHTML=`<figure class="${d>0?'fr':d<0?'fl':''}"><img src="${esc(ph[i])}" alt="Foto ${i+1} de ${ph.length}"></figure><p class="lbc">${i+1} / ${ph.length}</p><button class="x" aria-label="Cerrar">×</button><button class="pv" aria-label="Anterior">‹</button><button class="nx" aria-label="Siguiente">›</button>`;const b=f&&el.querySelector('.'+f);if(b)b.focus();new Image().src=ph[(i+1)%ph.length]};
 const go=d=>{i=(i+d+ph.length)%ph.length;show(d)};const close=()=>{el.remove();document.removeEventListener('keydown',k)};
 const k=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
 el.onclick=e=>{if(e.target.closest('.pv'))go(-1);else if(e.target.closest('.nx'))go(1);else if(e.target.closest('.x')||e.target===el||e.target.tagName==='FIGURE')close()};
 let sx=null,sy=0;el.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))go(dx<0?1:-1)});
 show(0);(root||document.body).appendChild(el);document.addEventListener('keydown',k);el.querySelector('.x').focus()}
document.addEventListener('click',e=>{const p=e.target.closest('[data-play]');if(p){const a=audio();if(a){a.paused?a.play().catch(()=>{}):a.pause()}return}
 const l=e.target.closest('[data-lb]');if(l){lightbox(+l.dataset.lb);return}
 const r=e.target.closest('.rsvp');if(r){burstAt(r);const ok=r.closest('.sec').querySelector('.rok');if(ok)ok.textContent='¡Gracias! Se abrió WhatsApp con tu confirmación lista para enviar.';return}
 const t=e.target.closest('.cq .cd,.cq .seal');if(t){burstAt(t);return}
 if(e.target.closest('.cq .iv')&&!e.target.closest('a,button,input,textarea,label'))spark(e.clientX,e.clientY,8)});
/* Efectos al desplazarse: barra de progreso, parallax de la portada y de los adornos */
let fxOn=false;
function fx(){if(fxOn)return;fxOn=true;let q=false;
 const upd=()=>{q=false;if(!$('.cq'))return;const H=document.documentElement.scrollHeight-innerHeight,bar=$('.fxp');if(bar)bar.style.transform='scaleX('+(H>0?Math.min(1,scrollY/H):0).toFixed(4)+')';if(RM())return;
  const hero=$('.cq .hero');if(hero)hero.style.setProperty('--hy',innerWidth>=880?0:Math.round(Math.min(scrollY,innerHeight*1.2)));
  for(const el of document.querySelectorAll('.cq .rv:not(.vis)')){if(el.getBoundingClientRect().top>innerHeight*.9)break;el.classList.add('vis');if(io)io.unobserve(el);if(el.classList.contains('seal'))countUp(el)}
  for(const s of document.querySelectorAll('.cq .sec')){const b=s.getBoundingClientRect();if(b.bottom<-60||b.top>innerHeight+60)continue;s.style.setProperty('--sp',((b.top+b.height/2-innerHeight/2)/innerHeight).toFixed(3))}};
 addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd()}

/* Desplazamiento vertical automático: la tarjeta va pasando sola. Se pausa si el invitado toca o desliza y sigue a los 6 s; se detiene al final. */
function autoScroll(){const SP=45,WAIT=6000,ev=['wheel','touchstart','pointerdown','keydown'];let y=scrollY,last=0,hold=0;
 const pause=()=>{hold=performance.now()+WAIT},end=()=>ev.forEach(e=>removeEventListener(e,pause));ev.forEach(e=>addEventListener(e,pause,{passive:true}));
 const step=t=>{if(!$('.cq'))return end();const dt=last?Math.min(.1,(t-last)/1000):0;last=t;
  if(Math.abs(scrollY-Math.round(y))>3&&dt)pause();if(t<hold||$('.lb')||/^(INPUT|TEXTAREA)$/.test(document.activeElement&&document.activeElement.tagName))y=scrollY;else{y+=SP*dt;scrollTo(0,y)}
  if(y+innerHeight>=document.documentElement.scrollHeight-2)return end();requestAnimationFrame(step)};
 requestAnimationFrame(step)}
function guestView(g){
 $('#app').innerHTML=(fromPanel?'<button class="b back" id="bk">Volver al panel</button>':'')+`<div class="cq">${invHTML(g)}</div><div class="fxl" style="${vars()}" aria-hidden="true"><b class="fxp"></b><div class="pet">${petals()}</div></div>`+(!fromPanel?`<div class="env" style="${vars()}" role="button" tabindex="0" aria-label="Abrir invitación">${sparkles()}<div class="ew"><p class="eq">${g?'Querido(a)':'Estás invitado(a) a los XV años de'}</p><h1>${esc(g?g.name:S.ev.name)}</h1><div class="eo"><div class="ebk"></div><div class="ecard"><span>XV</span><b>${esc(S.ev.name)}</b></div><div class="esd"></div><div class="efr"></div><div class="efl"><i class="f1"></i><i class="f2"></i></div><div class="es"><div class="esh sl">${SEAL('a')}</div><div class="esh sr">${SEAL('b')}</div><i class="esg"></i></div></div><p class="eh">Toca el sello para abrir</p></div></div>`:'');
 tick();fx();document.title='Mis XV años · '+S.ev.name;animate(document,false);if(!(g&&!fromPanel))go(document);
 const bk=$('#bk');if(bk)bk.onclick=()=>{fromPanel=false;if(au)au.pause();panel();scrollTo(0,0)};
 const env=$('.env');if(env){document.body.style.overflow='hidden';const cq=$('.cq');if(cq)cq.classList.add('pre');const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,T=rm?[0,0,300]:[2000,2100,3000];const open=()=>{if(env.classList.contains('open'))return;env.classList.add('open');if(!rm)setTimeout(()=>{const eo=env.querySelector('.eo');if(eo)burstAt(eo)},1250);const a=audio();if(a)a.play().catch(()=>{});setTimeout(()=>{scrollTo(0,0);if(cq)cq.classList.remove('pre');document.body.style.overflow=''},T[0]);setTimeout(()=>go(document),T[1]);setTimeout(()=>{env.remove();setTimeout(autoScroll,700)},T[2])};env.onclick=open;if(!rm&&matchMedia('(hover:hover)').matches){const eo=env.querySelector('.eo');env.onpointermove=e=>{eo.style.setProperty('--ry',((e.clientX/innerWidth-.5)*16).toFixed(1)+'deg');eo.style.setProperty('--rx',((.5-e.clientY/innerHeight)*12).toFixed(1)+'deg')}}env.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};env.focus()}
}

/* ---------- panel ---------- */
const SECS=[['reserva','Reservado para (nombre y cupos)',[['title','Título']]],
 ['musica','Música',[['title','Título'],['text','Texto','area'],['link','Enlace a la canción si no subes el audio (YouTube o Spotify)']]],
 ['cuenta','Cuenta regresiva',[['title','Título']]],
 ['bienvenida','Mensaje de bienvenida',[['title','Título'],['text','Mensaje','area']]],
 ['padres','Padres',[['title','Título'],['names','Nombres','area'],['text','Frase']]],
 ['eventos','Ceremonia y recepción',[['title','Título']],'ev'],
 ['galeria','Galería de fotos',[['title','Título'],['text','Texto (opcional)']]],
 ['cierre','Frase de cierre',[['text','Frase','area']]],
 ['vestimenta','Código de vestimenta',[['title','Título'],['text','Texto','area']]],
 ['itinerario','Itinerario',[['title','Título'],['text','Texto']],'it'],
 ['cancion','Sugerir canción',[['title','Título'],['text','Texto','area'],['link','Enlace a formulario externo (opcional; si no, llega a la pestaña Mensajes, o por WhatsApp si no está configurada)']]],
 ['tips','Tips y notas',[['title','Título'],['text','Una nota por línea','area']]],
 ['regalos','Sugerencia de regalo',[['title','Título'],['text','Texto','area']]],
 ['deseos','Buenos deseos',[['title','Título'],['text','Texto','area'],['link','Enlace a formulario externo (opcional; si no, llega a la pestaña Mensajes, o por WhatsApp si no está configurada)']]],
 ['album','Álbum de la fiesta',[['title','Título'],['text','Texto','area'],['link','Enlace al álbum (Google Fotos). Sin enlace no se muestra']]],
 ['confirmar','Confirmar asistencia',[['title','Título'],['text','Texto','area'],['deadline','Fecha límite','date'],['link','Formulario (opcional)']]],
 ['final','Despedida',[['text','Texto']]]];
const getP=p=>p.split('.').reduce((o,k)=>o==null?o:o[k],S);
function setP(p,v){const k=p.split('.');let o=S;for(let i=0;i<k.length-1;i++)o=o[k[i]];o[k[k.length-1]]=v}
function fld(p,l,t){const v=getP(p);const a=`data-p="${esc(p)}" aria-label="${esc(l)}"`;
 return`<label${t==='area'||t==='w'?' class="w"':''}>${esc(l)}${t==='area'?`<textarea ${a}>${esc(v)}</textarea>`:`<input ${a} type="${t==='date'||t==='time'?t:'text'}" value="${esc(v)}">`}</label>`}
const swc=(p,on,l)=>`<span class="sw" title="Mostrar u ocultar"><input type="checkbox" data-p="${esc(p)}" aria-label="${esc(l)}" ${on?'checked':''}><i></i></span>`;
function tabTexts(){
 const e='ev.';let h=`<div class="box"><h2>Portada</h2><p class="h">Lo primero que ven. La fecha y la hora mueven la cuenta regresiva.</p><div class="g2">${fld(e+'name','Nombre de la quinceañera')}${fld(e+'phrase','Frase de portada')}${fld(e+'date','Fecha de la fiesta','date')}${fld(e+'time','Hora','time')}${fld(e+'wa','WhatsApp que recibe confirmaciones')}</div></div>`;
 for(const[k,l,fs,list]of SECS){const s=S.sec[k];h+=`<details class="box"${openSec===k?' open':''} data-k="${k}"><summary>${swc('sec.'+k+'.on',s.on,'Mostrar '+l)}<span class="${s.on?'':'off'}">${esc(l)}</span></summary><div class="fs">`+fs.map(f=>fld('sec.'+k+'.'+f[0],f[1],f[2])).join('');
  if(list==='ev')h+=(s.items||[]).map((v,i)=>`<div class="li"><div class="g2">${fld(`sec.eventos.items.${i}.name`,'Nombre del evento')}${fld(`sec.eventos.items.${i}.place`,'Lugar')}${fld(`sec.eventos.items.${i}.date`,'Fecha','date')}${fld(`sec.eventos.items.${i}.time`,'Hora','time')}${fld(`sec.eventos.items.${i}.addr`,'Dirección')}${fld(`sec.eventos.items.${i}.map`,'Enlace de Google Maps (opcional)')}</div><div class="ra"><button class="b s del" data-act="rm" data-l="sec.eventos.items" data-i="${i}">Quitar evento</button></div></div>`).join('')+`<button class="b s" data-act="addev">Agregar evento</button>`;
  if(list==='it')h+=(s.items||[]).map((v,i)=>`<div class="li"><div class="g2">${fld(`sec.itinerario.items.${i}.time`,'Hora','time')}${fld(`sec.itinerario.items.${i}.what`,'Actividad')}</div><div class="ra"><button class="b s" data-act="up" data-i="${i}">Subir</button><button class="b s del" data-act="rm" data-l="sec.itinerario.items" data-i="${i}">Quitar</button></div></div>`).join('')+`<button class="b s" data-act="addit">Agregar actividad</button>`;
  h+='</div></details>'}
 return h+`<p class="note">Los textos que trae son de ejemplo: cámbialos a tu gusto. Ninguno menciona colores.</p>`}
function one(p,l){const u=img(getP(p));return`<div class="box"><h2>${esc(l)}</h2><div class="one" style="margin-top:10px">${u?`<img src="${esc(u)}" alt="">`:`<div class="ph">Sin foto</div>`}<div class="ra" style="justify-content:flex-start"><span class="b p up">${u?'Cambiar foto':'Subir foto'}<input type="file" accept="image/*" data-one="${esc(p)}" aria-label="${esc(l)}"></span>${u?`<button class="b del" data-act="clr" data-l="${esc(p)}">Quitar</button>`:''}</div></div></div>`}
function tabFotos(){const ph=S.sec.galeria.photos||[];const ms=media(S.music.src);
 return one('ev.cover','Foto de portada')+`<div class="box"><h2>Galería</h2><p class="h">Puedes elegir varias a la vez. La primera sale grande.</p><span class="b p up">Agregar fotos<input type="file" accept="image/*" multiple data-many aria-label="Agregar fotos a la galería"></span>
 ${ph.length?`<div class="th" style="margin-top:14px">${ph.map((u,i)=>`<figure><img src="${esc(img(u))}" alt="Foto ${i+1}"><div class="ra"><button data-act="mv" data-i="${i}" data-d="-1" aria-label="Mover antes">‹</button><button data-act="rm" data-l="sec.galeria.photos" data-i="${i}" aria-label="Eliminar foto">×</button><button data-act="mv" data-i="${i}" data-d="1" aria-label="Mover después">›</button></div></figure>`).join('')}</div>`:'<p class="empty">Aún no hay fotos en la galería.</p>'}</div>`
 +one('sec.padres.photo','Foto de los padres (opcional)')
 +`<div class="box"><h2>Música</h2><p class="h">Sube la canción (mp3, máximo 20 MB). Suena cuando el invitado abre el sobre.</p><div class="ra" style="justify-content:flex-start"><span class="b p up">${ms?'Cambiar canción':'Subir canción'}<input type="file" accept="audio/*" data-audio aria-label="Subir canción"></span>${ms?`<button class="b" data-play>Escuchar</button><button class="b del" data-act="clr" data-l="music.src">Quitar</button>`:''}</div><label style="margin-top:12px">Nombre de la canción (opcional)<input data-p="music.title" value="${esc(S.music.title)}"></label></div>`}
function tabEstilo(){return`<div class="box"><h2>Colores</h2><p class="h">Se aplican a toda la invitación.</p><div class="pals">${Object.entries(PALS).map(([k,p])=>`<label class="pal"><input type="radio" name="pal" data-p="theme.pal" value="${k}" ${S.theme.pal===k?'checked':''}><span class="sws">${p.slice(1).map(c=>`<i style="background:${c}"></i>`).join('')}</span><span>${p[0]}</span></label>`).join('')}</div></div>
 <div class="box"><h2>Letra del nombre</h2><div class="pals" style="margin-top:10px">${FONTS.map(f=>`<label class="pal"><input type="radio" name="fnt" data-p="theme.font" value="${f}" ${S.theme.font===f?'checked':''}><span class="fnt" style="font-family:'${f}',cursive">${esc(String(S.ev.name).split(' ')[0])}</span></label>`).join('')}</div></div>`}
/* La clave de lectura vive solo en este navegador: nunca va al repositorio. */
function msjKey(){let k='';try{k=localStorage.getItem('xv-inbox-key')||''}catch(e){}if(!k){const a=new Uint8Array(15);crypto.getRandomValues(a);k=[...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,24);try{localStorage.setItem('xv-inbox-key',k)}catch(e){}}return k}
const SCRIPT_GS="// Hoja de la invitación de XV: buenos deseos, canciones, datos privados de cada invitado, presupuesto y pendientes.\nconst VERSION = 2;\nconst CLAVE = '__CLAVE__'; // la misma clave que aparece en el panel\nconst MENS = ['Fecha', 'Tipo', 'Nombre', 'Mensaje'];\nconst INV = ['Id', 'Invitado', 'Cupos', 'Confirmados', 'Almuerzo', 'Nota', 'Teléfono', 'Invitación enviada', 'Ubicación enviada'];\nconst TABLAS = { Presupuesto: ['Concepto', 'Estimado', 'Pagado', 'Nota'], Pendientes: ['Hecho', 'Tarea', 'Fecha límite'] };\n\nfunction libro() {\n  const p = PropertiesService.getScriptProperties();\n  let ss = null, id = p.getProperty('HOJA');\n  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) {} }\n  if (!ss) { ss = SpreadsheetApp.create('Invitación XV'); p.setProperty('HOJA', ss.getId()); ss.getSheets()[0].setName('Mensajes'); }\n  return ss;\n}\nfunction hoja(nombre, titulos) {\n  const ss = libro();\n  const sh = ss.getSheetByName(nombre) || ss.insertSheet(nombre);\n  if (sh.getLastRow() === 0) { sh.appendRow(titulos); sh.setFrozenRows(1); sh.getRange(1, 1, 1, titulos.length).setFontWeight('bold'); }\n  else if (sh.getRange(1, 1, 1, titulos.length).getValues()[0].join('|') !== titulos.join('|')) sh.getRange(1, 1, 1, titulos.length).setValues([titulos]).setFontWeight('bold');\n  return sh;\n}\nfunction limpio(v, n) { v = String(v == null ? '' : v).slice(0, n); return /^[=+\\-@]/.test(v) ? \"'\" + v : v; }\n\nfunction doPost(e) {\n  const d = JSON.parse((e.postData && e.postData.contents) || '{}');\n  const lock = LockService.getScriptLock(); lock.waitLock(10000);\n  try {\n    if (d.k === CLAVE && d.accion === 'invitados') sincronizar(d.lista || []);\n    else if (d.k === CLAVE && d.accion === 'privado') privado(d);\n    else if (d.k === CLAVE && d.accion === 'tabla' && TABLAS[d.nombre]) tabla(d.nombre, d.filas || []);\n    else hoja('Mensajes', MENS).appendRow([new Date(), d.tipo === 'cancion' ? 'Canción' : 'Buenos deseos', limpio(d.nombre, 120), limpio(d.texto, 1000)]);\n  } finally { lock.releaseLock(); }\n  return ContentService.createTextOutput('ok');\n}\n// Copia la lista de invitados del panel y conserva tus columnas privadas (Confirmados, Almuerzo, Nota, Teléfono y lo enviado).\nfunction sincronizar(lista) {\n  const sh = hoja('Invitados', INV), viejo = {};\n  sh.getDataRange().getValues().slice(1).forEach(function (r) { viejo[String(r[0])] = r.slice(3, 9); });\n  const filas = lista.map(function (g) { return [limpio(g.id, 20), limpio(g.nombre, 120), Number(g.cupos) || 1].concat(viejo[String(g.id)] || ['', '', '', '', false, false]); });\n  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, INV.length).clearContent();\n  if (!filas.length) return;\n  sh.getRange(2, 7, filas.length, 1).setNumberFormat('@');\n  sh.getRange(2, 1, filas.length, INV.length).setValues(filas);\n  sh.getRange(2, 8, filas.length, 2).insertCheckboxes();\n}\nfunction privado(d) {\n  const sh = hoja('Invitados', INV);\n  const fila = [d.conf === '' || d.conf == null ? '' : Number(d.conf), limpio(d.alm, 200), limpio(d.nota, 1000), limpio(d.tel, 30), d.inv === true, d.ubi === true];\n  const i = sh.getDataRange().getValues().map(function (r) { return String(r[0]); }).indexOf(String(d.id));\n  const n = i > 0 ? i + 1 : sh.getLastRow() + 1;\n  if (i < 1) sh.getRange(n, 1, 1, 3).setValues([[limpio(d.id, 20), limpio(d.nombre, 120), Number(d.cupos) || 1]]);\n  sh.getRange(n, 7).setNumberFormat('@');\n  sh.getRange(n, 4, 1, 6).setValues([fila]);\n  sh.getRange(n, 8, 1, 2).insertCheckboxes();\n}\n// Reemplaza el contenido de la pestaña Presupuesto o Pendientes con lo que tienes en el panel.\nfunction tabla(nombre, filas) {\n  const t = TABLAS[nombre], sh = hoja(nombre, t);\n  const f = filas.slice(0, 500).map(function (r) { return t.map(function (_, i) { const v = r[i]; return typeof v === 'number' || typeof v === 'boolean' ? v : limpio(v, 500); }); });\n  if (sh.getLastRow() > 1) { const vieja = sh.getRange(2, 1, sh.getLastRow() - 1, t.length); vieja.clearContent(); if (nombre === 'Pendientes') vieja.offset(0, 0, vieja.getNumRows(), 1).removeCheckboxes(); }\n  if (!f.length) return;\n  if (nombre === 'Pendientes') sh.getRange(2, 3, f.length, 1).setNumberFormat('@');\n  sh.getRange(2, 1, f.length, t.length).setValues(f);\n  if (nombre === 'Pendientes') sh.getRange(2, 1, f.length, 1).insertCheckboxes();\n  if (nombre === 'Presupuesto') sh.getRange(2, 2, f.length, 2).setNumberFormat('$#,##0');\n}\nfunction leer(nombre) { return hoja(nombre, TABLAS[nombre]).getDataRange().getValues().slice(1); }\nfunction doGet(e) {\n  if ((e.parameter.k || '') !== CLAVE) return json({ error: 'clave' });\n  const m = hoja('Mensajes', MENS).getDataRange().getValues().slice(1).map(function (r) { return { fecha: r[0], tipo: r[1], nombre: r[2], texto: r[3] }; });\n  const inv = hoja('Invitados', INV).getDataRange().getValues().slice(1).map(function (r) { return { id: String(r[0]), nombre: String(r[1]), cupos: r[2], conf: r[3], alm: String(r[4]), nota: String(r[5]), tel: String(r[6] || ''), inv: r[7] === true, ubi: r[8] === true }; });\n  return json({ ok: true, version: VERSION, items: m, invitados: inv, presupuesto: leer('Presupuesto'), pendientes: leer('Pendientes'), hoja: libro().getUrl() });\n}\nfunction json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }\n";
function scriptCode(k){return SCRIPT_GS.replace('__CLAVE__',k)}
function tabMsj(){const u=inboxURL(),k=msjKey();
 return`<div class="box"><h2>Mensajes recibidos</h2>${u?'<p class="h">Buenos deseos y canciones que envían los invitados desde la invitación.</p><div class="ra" style="justify-content:flex-start;margin-top:10px"><button class="b p" type="button" id="mload">Actualizar</button></div><div id="msl"></div>':'<p class="h">Aún no está configurado. Sigue los pasos de abajo una sola vez; mientras tanto, los mensajes llegan por WhatsApp.</p>'}</div>
 <div class="box"><h2>${u?'Configuración':'Configurar la hoja de Google (una sola vez)'}</h2>
 <ol class="steps"><li>Abre <a href="https://script.google.com/home/projects/create" target="_blank" rel="noopener">script.google.com</a> con tu cuenta de Google. Se crea un proyecto nuevo.</li><li>Borra lo que trae, pega este código y guarda (ícono de disquete).</li></ol>
 <textarea id="mcode" readonly rows="6" aria-label="Código para Google">${esc(scriptCode(k))}</textarea><div class="ra" style="justify-content:flex-start;margin-top:8px"><button class="b" type="button" id="mcopy">Copiar código</button></div>
 <ol class="steps" start="3"><li>Toca <b>Implementar › Nueva implementación</b>. En el engranaje elige <b>Aplicación web</b>. "Ejecutar como": <b>Yo</b>. "Quién tiene acceso": <b>Cualquier persona</b>. Toca <b>Implementar</b> y autoriza con tu cuenta (si aparece "Google no verificó esta app", toca Configuración avanzada › Ir al proyecto).</li><li>Copia la <b>URL de la aplicación web</b> (termina en /exec), pégala aquí y toca <b>Guardar cambios</b>.</li></ol>
 <label>URL de la aplicación web<input data-p="inbox.url" value="${esc(S.inbox.url||'')}" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off"></label>
 <label style="margin-top:10px">Clave para leer los mensajes<input id="mkey" value="${esc(k)}" autocomplete="off"></label>
 <p class="note">La clave se guarda solo en este navegador y no se publica. Si abres el panel en otro dispositivo, escribe aquí la misma clave. Todo queda en la hoja «Invitación XV» de tu Google Drive: la pestaña «Mensajes» (buenos deseos y canciones) y la pestaña «Invitados» (con tus columnas privadas Confirmados, Almuerzo y Nota).</p></div>`}
/* ---------- Hoja de Google: lectura con clave, sincronización de invitados y datos privados ---------- */
let SHEET=null,PRIV={};
const blankP=()=>({conf:'',alm:'',nota:'',tel:'',inv:false,ubi:false});
/* WhatsApp directo al teléfono del invitado (guardado solo en la hoja de Google) y mensaje de ubicación */
/* El campo WhatsApp acepta número o @usuario. Con número abre el chat directo; con usuario abre WhatsApp con el mensaje escrito para elegir el chat (los enlaces por usuario aún no funcionan en todos los celulares). */
function waId(v){v=String(v||'').trim();if(!v)return{};if(/^[\d\s()+.-]+$/.test(v)){let d=v.replace(/\D/g,'');if(d.length===10&&d[0]==='3')d='57'+d;return d.length>=11&&d.length<=15?{tel:d}:{bad:true}}return{user:v.replace(/^@+/,'')}}
const telNum=v=>waId(v).tel||'';
const waTo=(g,t)=>'https://wa.me/'+telNum(PRIV[g.id]&&PRIV[g.id].tel)+'?text='+encodeURIComponent(t);
function locURL(){const e=(S.sec.eventos.items||[])[0]||{};return https(e.map)||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([e.place,e.addr].filter(Boolean).join(', ')||S.ev.name)}
function locMsg(g){const e=(S.sec.eventos.items||[])[0]||{};return'Hola '+g.name+', esta es la ubicación de los XV años de '+S.ev.name+(e.place?' en '+e.place:'')+': '+locURL()}
function setSent(id,f,v,note){const g=S.guests.find(x=>x.id===id);if(!g||!SHEET||sheetV()<2)return;const p=PRIV[id]=Object.assign(blankP(),PRIV[id]);if(p[f]===v){if(note)say(note);return}p[f]=v;
 for(const c of document.querySelectorAll('input[data-chk="'+f+'"][data-i="'+id+'"]'))c.checked=v;say('Guardando en tu hoja de Google…');
 postSheet({accion:'privado',id:g.id,nombre:g.name,cupos:g.n,...p}).then(()=>say((f==='inv'?'Invitación':'Ubicación')+(v?' marcada como enviada':' marcada como no enviada')+': '+g.name+(note?'. '+note:'')),()=>say('No se pudo guardar en la hoja. Revisa tu conexión.'))}
function sentLine(g){if(!SHEET||sheetV()<2)return'';const p=PRIV[g.id]||blankP();return`<div class="sent"><label><input type="checkbox" data-chk="inv" data-i="${esc(g.id)}" ${p.inv?'checked':''}> Invitación enviada</label><label><input type="checkbox" data-chk="ubi" data-i="${esc(g.id)}" ${p.ubi?'checked':''}> Ubicación enviada</label>${(()=>{const w=waId(p.tel);return w.tel?`<span>WhatsApp: ${esc(p.tel)}</span>`:w.user?`<span>Usuario de WhatsApp: @${esc(w.user)} (al enviar se copia para buscarlo)</span>`:w.bad?`<span class="warn">El número «${esc(p.tel)}» está incompleto: al enviar tendrás que elegir el chat</span>`:''})()}</div>`}
const postSheet=o=>fetch(inboxURL(),{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...o,k:msjKey()})});
async function fetchSheet(){const u=inboxURL();if(!u)return null;const r=await fetch(u+'?k='+encodeURIComponent(msjKey())+'&t='+Date.now());const j=await r.json();
 if(j.error)throw new Error(j.error==='clave'?'la clave no coincide con la del código de Google':j.error);
 SHEET=j;PRIV={};for(const x of j.invitados||[])PRIV[x.id]={conf:x.conf===''||x.conf==null?'':String(x.conf),alm:x.alm||'',nota:x.nota||'',tel:x.tel||'',inv:x.inv===true,ubi:x.ubi===true};syncSheet(j);return j}
function syncSheet(j){if(dirty)return;const a=(j.invitados||[]).map(x=>x.id+'|'+x.nombre+'|'+x.cupos).join('\n'),b=S.guests.map(g=>g.id+'|'+g.name+'|'+g.n).join('\n');
 if(a!==b)postSheet({accion:'invitados',lista:S.guests.map(g=>({id:g.id,nombre:g.name,cupos:g.n}))}).catch(()=>{})}
function privLine(g){const p=PRIV[g.id];if(!p)return'';const t=[];if(p.conf!=='')t.push('✓ '+p.conf+(p.conf==='1'?' confirmado':' confirmados'));if(p.alm)t.push('Almuerzo: '+p.alm);if(p.nota)t.push('Nota: '+p.nota);return t.length?`<span class="pv">${esc(t.join(' · '))}</span>`:''}
function privTot(){if(!SHEET)return'';let s=0,c=0;for(const g of S.guests){const p=PRIV[g.id];if(p&&p.conf!==''){s+=+p.conf||0;c++}}return` · ${s} confirmados (${c} de ${S.guests.length} invitaciones respondieron)`}
function privFields(g){if(!inboxURL())return'<p class="h fw">Para anotar confirmados, almuerzo y notas privadas, configura la hoja de Google en la pestaña Mensajes.</p>';
 if(!SHEET)return'<p class="h fw">Cargando tus datos privados de la hoja de Google…</p>';const p=PRIV[g.id]||blankP();
 return(sheetV()>=2?`<label class="fw">WhatsApp del invitado: número o @usuario<input name="pt" maxlength="40" autocapitalize="off" autocomplete="off" value="${esc(p.tel)}" placeholder="Ej.: 3001234567 o @usuario"></label>`:'')+`<label class="fw">Confirmados<input name="pc" type="number" min="0" max="20" inputmode="numeric" value="${esc(p.conf)}" placeholder="Sin respuesta"></label><label class="fw">Almuerzo<input name="pa" maxlength="200" value="${esc(p.alm)}" placeholder="Ej.: 2 adultos y 1 niño, uno vegetariano"></label><label class="fw">Nota privada<textarea name="pn" maxlength="1000" rows="2">${esc(p.nota)}</textarea></label><p class="h fw">Confirmados, almuerzo y nota solo los ves tú: se guardan en tu hoja de Google, no en la invitación.</p>`}
function refreshSheet(){fetchSheet().then(()=>{if(tab==='inv'&&!document.querySelector('.edf:not([hidden])'))drawList($('#q')?$('#q').value:'');const pt=$('#ptot');if(pt)pt.textContent=privTot()},e=>{const pt=$('#ptot');if(pt)pt.textContent=' · no se pudo leer la hoja de Google ('+e.message+')'})}
function renderMsgs(j){const box=$('#msl');if(!box)return;const L=(j.items||[]).slice().reverse(),grp=t=>L.filter(m=>(t==='c')===(m.tipo==='Canción')),f=d=>{const x=new Date(d);return isNaN(x)?'':x.toLocaleString('es-CO',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})};
 const list=(t,h)=>{const G=grp(t);return`<h3 class="mh">${h} (${G.length})</h3>`+(G.length?G.map(m=>`<div class="mi"><p>${esc(m.texto)}</p><span>${esc(m.nombre)} · ${esc(f(m.fecha))}</span></div>`).join(''):'<p class="empty">Todavía no hay.</p>')};
 box.innerHTML=list('d','Buenos deseos')+list('c','Canciones sugeridas')+(j.hoja?`<p class="note"><a href="${esc(j.hoja)}" target="_blank" rel="noopener">Abrir la hoja de Google</a> (pestañas «Mensajes» e «Invitados»)</p>`:'')}
async function loadMsgs(){const box=$('#msl');if(!box||!inboxURL())return;box.innerHTML='<p class="empty">Cargando…</p>';try{renderMsgs(await fetchSheet())}catch(e){box.innerHTML=`<p class="empty">No se pudieron cargar (${esc(e.message)}).</p>`}}
/* ---------- Pestaña Organización (privada): almuerzo y confirmados, presupuesto y pendientes, guardados en la hoja de Google ---------- */
let BUD=[],TODO=[],orgF='todos',orgQ='';const orgT={};
const cop=n=>new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n||0);
const num=v=>typeof v==='number'?v:parseInt(String(v||'').replace(/\D/g,''))||0;
const sheetV=()=>SHEET&&SHEET.version||1;
function orgSave(key,fn){clearTimeout(orgT[key]);say('Cambios sin guardar en la hoja…');orgT[key]=setTimeout(()=>{say('Guardando en tu hoja de Google…');fn().then(()=>say('Guardado en tu hoja de Google'),()=>say('No se pudo guardar en la hoja. Revisa tu conexión.'))},900)}
const saveBud=()=>orgSave('bud',()=>postSheet({accion:'tabla',nombre:'Presupuesto',filas:BUD.map(r=>[r[0],num(r[1]),num(r[2]),r[3]])}));
const saveTodo=()=>orgSave('todo',()=>postSheet({accion:'tabla',nombre:'Pendientes',filas:TODO.map(r=>[!!r[0],r[1],r[2]])}));
function orgSum(){let conf=0,resp=0,cup=0;for(const g of S.guests){cup+=g.n;const p=PRIV[g.id];if(p&&p.conf!==''){conf+=+p.conf||0;resp++}}
 const est=BUD.reduce((a,r)=>a+num(r[1]),0),pag=BUD.reduce((a,r)=>a+num(r[2]),0),pend=TODO.filter(r=>!r[0]).length;
 return`<div class="osum"><div><b>${conf}</b><span>confirmados de ${cup} cupos</span></div><div><b>${resp}/${S.guests.length}</b><span>invitaciones respondieron</span></div>${sheetV()>=2?`<div><b>${cop(pag)}</b><span>pagado de ${cop(est)}</span></div><div><b>${cop(Math.max(0,est-pag))}</b><span>falta por pagar</span></div><div><b>${pend}</b><span>${pend===1?'pendiente':'pendientes'} por hacer</span></div><div><b>${S.guests.filter(g=>PRIV[g.id]&&PRIV[g.id].inv).length}/${S.guests.length}</b><span>invitaciones enviadas</span></div><div><b>${S.guests.filter(g=>PRIV[g.id]&&PRIV[g.id].ubi).length}/${S.guests.length}</b><span>ubicaciones enviadas</span></div>`:''}</div>`}
function orgGuests(){const k=orgQ.trim().toLowerCase();const L=S.guests.filter(g=>{const p=PRIV[g.id]||{conf:''};if(k&&!g.name.toLowerCase().includes(k))return false;return orgF==='todos'||(orgF==='sin'?p.conf==='':orgF==='conf'?p.conf!==''&&+p.conf>0:orgF==='no'?p.conf==='0':orgF==='noinv'?!p.inv:orgF==='noubi'?!p.ubi:true)});
 return L.length?L.map(g=>{const p=PRIV[g.id]||blankP();return`<div class="og"><div class="on"><b>${esc(g.name)}</b><span>${g.n} ${g.n===1?'cupo':'cupos'}${sheetV()>=2?(p.inv?' · invitación ✓':'')+(p.ubi?' · ubicación ✓':''):''}</span></div>${sheetV()>=2?`<label>WhatsApp (número o @usuario)<input data-g="${esc(g.id)}" data-f="tel" maxlength="40" autocapitalize="off" autocomplete="off" value="${esc(p.tel)}" placeholder="3001234567 o @usuario"></label>`:''}<label>Confirmados<input data-g="${esc(g.id)}" data-f="conf" type="number" min="0" max="20" inputmode="numeric" value="${esc(p.conf)}" placeholder="—"></label><label>Almuerzo<input data-g="${esc(g.id)}" data-f="alm" maxlength="200" value="${esc(p.alm)}" placeholder="Ej.: 2 adultos, 1 niño"></label><label>Nota<input data-g="${esc(g.id)}" data-f="nota" maxlength="1000" value="${esc(p.nota)}"></label></div>`}).join(''):'<p class="empty">Ningún invitado en este filtro.</p>'}
function orgBud(){return(BUD.length?BUD.map((r,i)=>`<div class="ob"><label class="c1">Concepto<input data-b="${i}" data-f="0" value="${esc(r[0])}" placeholder="Ej.: Torta, DJ, decoración"></label><label>Estimado<input data-b="${i}" data-f="1" inputmode="numeric" value="${num(r[1])?num(r[1]).toLocaleString('es-CO'):''}" placeholder="0"></label><label>Pagado<input data-b="${i}" data-f="2" inputmode="numeric" value="${num(r[2])?num(r[2]).toLocaleString('es-CO'):''}" placeholder="0"></label><label class="c1">Nota<input data-b="${i}" data-f="3" value="${esc(r[3])}" placeholder="Proveedor, abono, fecha de pago…"></label><button class="b s del" type="button" data-bd="${i}" aria-label="Quitar">Quitar</button></div>`).join(''):'<p class="empty">Aún no hay gastos. Agrega el primero.</p>')
 +`<div class="ra" style="justify-content:space-between;align-items:center;margin-top:10px"><button class="b" type="button" id="badd">Agregar gasto</button><span class="h" id="btot"></span></div>`}
function orgTodo(){return(TODO.length?TODO.map((r,i)=>`<div class="ot${r[0]?' done':''}"><input type="checkbox" data-t="${i}" data-f="0" ${r[0]?'checked':''} aria-label="Hecho"><input data-t="${i}" data-f="1" value="${esc(r[1])}" placeholder="Ej.: Confirmar menú con el restaurante" aria-label="Tarea"><input data-t="${i}" data-f="2" type="date" value="${esc(String(r[2]||'').slice(0,10))}" aria-label="Fecha límite"><button class="b s del" type="button" data-td="${i}" aria-label="Quitar">Quitar</button></div>`).join(''):'<p class="empty">Sin pendientes. Agrega lo que falte por hacer.</p>')
 +`<div class="ra" style="justify-content:flex-start;margin-top:10px"><button class="b" type="button" id="tadd">Agregar pendiente</button></div>`}
function btot(){const e=BUD.reduce((a,r)=>a+num(r[1]),0),p=BUD.reduce((a,r)=>a+num(r[2]),0);return`Estimado ${cop(e)} · Pagado ${cop(p)} · Falta ${cop(Math.max(0,e-p))}`}
function tabOrg(){if(!inboxURL())return'<div class="box"><h2>Organización</h2><p class="h">Aquí organizas el almuerzo, el presupuesto y los pendientes; solo tú lo ves. Primero conecta la hoja de Google en la pestaña Mensajes.</p></div>';
 return'<div id="orgw"><div class="box"><h2>Organización</h2><p class="h">Solo tú ves esto: se guarda en tu hoja de Google, nunca en la invitación. Los cambios se guardan solos mientras escribes.</p><p class="empty">Cargando tu hoja de Google…</p></div></div>'}
function renderOrg(){const w=$('#orgw');if(!w)return;const up=sheetV()<2;
 w.innerHTML=`<div class="box"><h2>Resumen</h2><p class="h">Solo tú ves esto: se guarda en tu hoja de Google, nunca en la invitación. Los cambios se guardan solos mientras escribes.</p><div id="osum">${orgSum()}</div>${SHEET&&SHEET.hoja?`<p class="note"><a href="${esc(SHEET.hoja)}" target="_blank" rel="noopener">Abrir la hoja de Google</a></p>`:''}</div>`
 +`<div class="box"><h2>Almuerzo y confirmados</h2><p class="h">Anota cuántos confirmaron, qué comen y lo que quieras recordar de cada invitación. La suma de confirmados es el número de almuerzos.</p><div class="ofil"><select id="of" aria-label="Filtro"><option value="todos">Todas</option><option value="sin">Sin respuesta</option><option value="conf">Confirmaron</option><option value="no">No asisten (0)</option><option value="noinv">Invitación sin enviar</option><option value="noubi">Ubicación sin enviar</option></select><input id="oq" placeholder="Buscar invitado" value="${esc(orgQ)}"></div><div id="ogl">${orgGuests()}</div></div>`
 +(up?`<div class="box"><h2>Presupuesto y pendientes</h2><p class="h">Para usarlos, actualiza el código de Google una vez: en la pestaña <b>Mensajes</b> toca <b>Copiar código</b>; en script.google.com reemplaza todo el código, guarda y toca <b>Implementar › Gestionar implementaciones › lápiz › Versión: Nueva versión › Implementar</b>. La URL no cambia.</p></div>`
  :`<div class="box"><h2>Presupuesto</h2><div id="obl">${orgBud()}</div></div><div class="box"><h2>Pendientes</h2><div id="otl">${orgTodo()}</div></div>`);
 const of=$('#of');if(of)of.value=orgF;const bt=$('#btot');if(bt)bt.textContent=btot()}
const orgRefreshSum=()=>{const s=$('#osum');if(s)s.innerHTML=orgSum();const bt=$('#btot');if(bt)bt.textContent=btot()};
function bindOrg(){const w=$('#orgw');if(!w)return;
 fetchSheet().then(j=>{BUD=(j.presupuesto||[]).map(r=>[String(r[0]||''),num(r[1]),num(r[2]),String(r[3]||'')]);TODO=(j.pendientes||[]).map(r=>[r[0]===true||r[0]==='TRUE',String(r[1]||''),String(r[2]||'').slice(0,10)]);renderOrg()},e=>{w.innerHTML=`<div class="box"><h2>Organización</h2><p class="empty">No se pudo leer la hoja de Google (${esc(e.message)}).</p></div>`});
 w.oninput=e=>{const t=e.target,d=t.dataset;
  if(t.id==='oq'){orgQ=t.value;$('#ogl').innerHTML=orgGuests();return}
  if(d.g){const g=S.guests.find(x=>x.id===d.g);if(!g)return;const p=PRIV[g.id]=Object.assign(blankP(),PRIV[g.id]);p[d.f]=d.f==='conf'?(t.value===''?'':String(Math.max(0,parseInt(t.value)||0))):t.value.trim();orgRefreshSum();orgSave('g'+g.id,()=>postSheet({accion:'privado',id:g.id,nombre:g.name,cupos:g.n,...PRIV[g.id]}));return}
  if(d.b){BUD[+d.b][+d.f]=t.value;orgRefreshSum();saveBud();return}
  if(d.t){const r=TODO[+d.t];r[+d.f]=d.f==='0'?t.checked:t.value;if(d.f==='0')t.closest('.ot').classList.toggle('done',t.checked);orgRefreshSum();saveTodo()}};
 w.onchange=e=>{if(e.target.id==='of'){orgF=e.target.value;$('#ogl').innerHTML=orgGuests()}};
 w.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='badd'){BUD.push(['',0,0,'']);$('#obl').innerHTML=orgBud();$('#btot').textContent=btot();const L=w.querySelectorAll('[data-b][data-f="0"]');L[L.length-1].focus()}
  else if(b.id==='tadd'){TODO.push([false,'','']);$('#otl').innerHTML=orgTodo();const L=w.querySelectorAll('[data-t][data-f="1"]');L[L.length-1].focus()}
  else if(b.dataset.bd){BUD.splice(+b.dataset.bd,1);$('#obl').innerHTML=orgBud();orgRefreshSum();saveBud()}
  else if(b.dataset.td){TODO.splice(+b.dataset.td,1);$('#otl').innerHTML=orgTodo();orgRefreshSum();saveTodo()}}}

function bindMsj(){const k=$('#mkey'),c=$('#mcode');if(k)k.oninput=()=>{try{localStorage.setItem('xv-inbox-key',k.value.trim())}catch(e){}if(c)c.value=scriptCode(k.value.trim())};
 const cp=$('#mcopy');if(cp)cp.onclick=()=>{c.select();(navigator.clipboard?navigator.clipboard.writeText(c.value):Promise.reject()).then(()=>{cp.textContent='Código copiado';setTimeout(()=>cp.textContent='Copiar código',1800)},()=>document.execCommand&&document.execCommand('copy'))};
 const ld=$('#mload');if(ld)ld.onclick=loadMsgs;loadMsgs()}
function tabPub(){const c=cfg();return`<div class="box"><h2>Conexión con GitHub</h2><p class="h">El panel guarda textos, fotos e invitados directo en tu repositorio. Se configura una sola vez en este navegador; el token no sale de aquí.</p>
 <div class="g2"><label>Usuario de GitHub<input data-g="owner" value="${esc(c.owner)}" autocomplete="off"></label><label>Repositorio<input data-g="repo" value="${esc(c.repo)}" autocomplete="off"></label><label>Rama<input data-g="branch" value="${esc(c.branch)}"></label><label>Token<input data-g="token" type="password" value="${esc(c.token)}" autocomplete="off" placeholder="github_pat_…"></label></div>
 <div class="ra" style="justify-content:flex-start;margin-top:12px"><button class="b p" data-act="ghsave">Guardar y probar conexión</button><button class="b" data-act="ghout">Olvidar token</button></div>
 <p class="note">Para crear el token: GitHub › Settings › Developer settings › Personal access tokens › Fine-grained tokens › Generate new token. En "Repository access" elige solo este repositorio y en permisos pon <b>Contents: Read and write</b>.</p></div>
 <div class="box"><h2>Copia de seguridad</h2><p class="h">Descarga todos los textos e invitados en un archivo.</p><button class="b" data-act="dl">Descargar datos.json</button></div>`}
function tabInv(){const tot=S.guests.reduce((a,g)=>a+g.n,0);
 return`<div class="box"><h2>Agregar invitado</h2><form class="add" id="af" style="margin-top:10px"><label class="nm">Nombre en la invitación<input id="gn" autocomplete="off" placeholder="Ej.: Familia Gómez Rojas" required></label>
 <label>Cupos<div class="step"><button type="button" id="mn" aria-label="Quitar un cupo">−</button><input id="gc" type="number" min="1" max="20" value="2" inputmode="numeric"><button type="button" id="pl" aria-label="Sumar un cupo">+</button></div></label><button class="b p" type="submit">Agregar invitado</button></form></div>
 <div class="box"><h2>Lista de invitados</h2><p class="h">${S.guests.length} invitaciones, ${tot} cupos en total<span id="ptot">${privTot()}</span></p>${S.guests.length>5?'<label>Buscar<input id="q" placeholder="Escribe un nombre"></label>':''}<div id="ls"></div>
 <p class="note">Cada enlace lleva el nombre y los cupos del invitado. Los invitados nuevos se guardan en GitHub junto con lo demás.</p></div>`}
function drawList(q){const k=(q||'').trim().toLowerCase(),L=S.guests.filter(g=>!k||g.name.toLowerCase().includes(k));const ls=$('#ls');if(!ls)return;
 ls.innerHTML=L.length?L.map(g=>`<div class="gr"><div><b>${esc(g.name)}</b><span>${g.n} ${g.n===1?'cupo':'cupos'}</span>${privLine(g)}${sentLine(g)}</div><div class="ra"><button class="b s" data-act="cp" data-i="${esc(g.id)}">Copiar enlace</button><a class="b s p" target="_blank" rel="noopener" data-sent="inv" data-i="${esc(g.id)}" href="${esc(waTo(g,'Hola '+g.name+', te esperamos en los XV años de '+S.ev.name+'. Esta es tu invitación: '+glink(g)))}">Enviar por WhatsApp</a><a class="b s" target="_blank" rel="noopener" data-sent="ubi" data-i="${esc(g.id)}" href="${esc(waTo(g,locMsg(g)))}">Enviar ubicación</a><button class="b s" data-act="see" data-i="${esc(g.id)}">Ver</button><button class="b s" data-act="ed" data-i="${esc(g.id)}">Editar</button><button class="b s del" data-act="dg" data-i="${esc(g.id)}">Eliminar</button></div><div class="lnk" id="l-${esc(g.id)}" hidden></div><form class="edf" id="e-${esc(g.id)}" data-i="${esc(g.id)}" hidden><label class="nm">Nombre en la invitación<input name="nm" value="${esc(g.name)}" autocomplete="off" required></label><label>Cupos<div class="step"><button type="button" data-st="-1" aria-label="Quitar un cupo">−</button><input name="n" type="number" min="1" max="20" value="${g.n}" inputmode="numeric"><button type="button" data-st="1" aria-label="Sumar un cupo">+</button></div></label>${privFields(g)}<div class="eb"><button class="b s p" type="submit">Guardar cambios</button><button class="b s" type="button" data-act="edx" data-i="${esc(g.id)}">Cancelar</button></div><p class="h">El enlace no cambia: si ya lo enviaste, mostrará el nombre y los cupos nuevos.</p></form></div>`).join('')
 :`<p class="empty">${S.guests.length?'Ningún invitado coincide.':'Aún no hay invitados. Agrega el primero arriba.'}</p>`}
let openSec='';
function panel(){
 const T=[['inv','Invitados'],['txt','Textos y secciones'],['fot','Fotos y música'],['est','Estilo'],['org','Organización'],['msj','Mensajes'],['pub','Publicar']];
 const tot=S.guests.reduce((a,g)=>a+g.n,0),d=Math.max(0,Math.ceil((target()-Date.now())/864e5));
 $('#app').innerHTML=`<header class="top"><h1>Invitación de ${esc(S.ev.name)}</h1><div class="stats"><div><b>${S.guests.length}</b><span>invitaciones</span></div><div><b>${tot}</b><span>cupos</span></div><div><b>${d}</b><span>días para la fiesta</span></div></div>
 <nav class="tabs" role="tablist">${T.map(([k,l])=>`<button role="tab" data-tab="${k}" aria-selected="${tab===k}">${l}</button>`).join('')}</nav></header>
 <div class="pw has"><div class="col" id="pc">${tab==='inv'?tabInv():tab==='txt'?tabTexts():tab==='fot'?tabFotos():tab==='est'?tabEstilo():tab==='org'?tabOrg():tab==='msj'?tabMsj():tabPub()}</div><aside class="phone" id="pv" aria-label="Vista previa"></aside></div>
 <div class="bar"><span class="st" id="st" role="status">${esc(status)}</span><button class="b" id="see">Ver invitación</button><button class="b p" id="sv" ${dirty?'':'disabled style="opacity:.5"'}>Guardar cambios</button></div>`;
 drawList('');pvFirst=true;preview();bind();if(tab==='msj')bindMsj();else if(tab==='org')bindOrg();else if(tab==='inv'&&inboxURL())refreshSheet()}
let pvT=null,pvFirst=true;
function preview(){clearTimeout(pvT);pvT=setTimeout(()=>{const p=$('#pv');if(!p||getComputedStyle(p).display==='none')return;const st=p.scrollTop;p.innerHTML=`<div class="cq">${invHTML(S.guests[0]||{name:'Familia Ejemplo',n:2,id:'x'})}</div>`;p.scrollTop=st;animate(p,!pvFirst);if(pvFirst)go(p);pvFirst=false;tick()},200)}
function mark(){dirty=true;status='Cambios sin guardar';try{localStorage.setItem('xv-draft',JSON.stringify({base:S.savedAt,data:S}))}catch(e){}const st=$('#st');if(st)st.textContent=status;const sv=$('#sv');if(sv){sv.disabled=false;sv.style.opacity=''}preview()}
function bind(){
 for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>{tab=b.dataset.tab;try{localStorage.setItem('xv-tab',tab)}catch(e){}panel()};
 $('#sv').onclick=()=>save('Cambios guardados');
 $('#see').onclick=()=>{fromPanel=true;guestView(S.guests[0]||null);scrollTo(0,0)};
 const pc=$('#pc');
 pc.oninput=e=>{const t=e.target,p=t.dataset.p;if(!p)return;setP(p,t.type==='checkbox'?t.checked:t.value);if(t.type==='checkbox'){const sp=t.closest('summary')?.querySelector('span:last-child');if(sp)sp.className=t.checked?'':'off'}mark()};
 pc.onchange=async e=>{const t=e.target;if(t.type==='radio'&&tab==='est'){panel();return}
  if(t.dataset.one!==undefined&&t.files[0]){const p=t.dataset.one;await withBusy('Subiendo foto…',async()=>{setP(p,await upImg(t.files[0],p==='ev.cover'?'fotos/portada.jpg':'fotos/padres.jpg'))});mark();panel()}
  if(t.dataset.many!==undefined&&t.files.length){const fs=[...t.files];let i=0;await withBusy('',async()=>{for(const f of fs){i++;say(`Subiendo foto ${i} de ${fs.length}…`);S.sec.galeria.photos.push(await upImg(f))}});mark();panel()}
  if(t.dataset.audio!==undefined&&t.files[0]){await withBusy('Subiendo canción…',async()=>{S.music.src=await upAudio(t.files[0]);if(!S.music.title)S.music.title=t.files[0].name.replace(/\.[^.]+$/,'')});mark();panel()}};
 pc.onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;e.preventDefault();const a=b.dataset.act,i=+b.dataset.i;
  if(a==='rm'){getP(b.dataset.l).splice(i,1);keepOpen(b);mark();panel()}
  else if(a==='clr'){setP(b.dataset.l,'');mark();panel()}
  else if(a==='addev'){S.sec.eventos.items.push({name:'Nuevo evento',date:S.ev.date,time:'',place:'',addr:'',map:''});keepOpen(b);mark();panel()}
  else if(a==='addit'){S.sec.itinerario.items.push({time:'',what:''});keepOpen(b);mark();panel()}
  else if(a==='up'&&i>0){const L=S.sec.itinerario.items;[L[i-1],L[i]]=[L[i],L[i-1]];keepOpen(b);mark();panel()}
  else if(a==='ghsave'){const o={};for(const el of pc.querySelectorAll('[data-g]'))o[el.dataset.g]=el.value.trim();try{localStorage.setItem('xv-gh',JSON.stringify(o))}catch(e){}say('Probando conexión…');gh('').then(()=>{say('Conectado a '+o.owner+'/'+o.repo+'. Ya puedes guardar.')},err=>say('No se pudo conectar: '+err.message))}
  else if(a==='ghout'){try{const c=cfg();c.token='';localStorage.setItem('xv-gh',JSON.stringify(c))}catch(e){}panel()}
  else if(a==='dl'){const u=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));const l=document.createElement('a');l.href=u;l.download='datos.json';document.body.appendChild(l);l.click();l.remove()}
  else if(a==='mv'){const L=S.sec.galeria.photos,j=i+(+b.dataset.d);if(j>=0&&j<L.length){[L[i],L[j]]=[L[j],L[i]];mark();panel()}}
  else{const g=S.guests.find(x=>x.id===b.dataset.i);if(!g)return;
   if(a==='see'){fromPanel=true;guestView(g);scrollTo(0,0)}
   else if(a==='ed'||a==='edx'){const f=$('#e-'+g.id);if(!f)return;f.reset();f.hidden=a==='edx'||!f.hidden;if(!f.hidden)f.elements.nm.focus()}
   else if(a==='cp'){const u=glink(g),box=$('#l-'+g.id),show=()=>{box.hidden=false;box.innerHTML=`<input readonly value="${esc(u)}" aria-label="Enlace de la invitación">`;box.firstChild.select()};(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{b.textContent='Enlace copiado';setTimeout(()=>b.textContent='Copiar enlace',1800)},show)}
   else if(a==='dg'){if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='¿Eliminar?';setTimeout(()=>{b.classList.remove('sure');b.textContent='Eliminar'},3000);return}S.guests=S.guests.filter(x=>x!==g);save('Eliminado: '+g.name)}}};
 for(const d of pc.querySelectorAll('details[data-k]'))d.ontoggle=()=>{if(d.open)openSec=d.dataset.k};
 const af=$('#af');if(af){const gc=$('#gc');$('#mn').onclick=()=>gc.value=Math.max(1,(+gc.value||1)-1);$('#pl').onclick=()=>gc.value=Math.min(20,(+gc.value||0)+1);
  af.onsubmit=ev=>{ev.preventDefault();const name=$('#gn').value.trim();if(!name)return;S.guests.unshift({id:'i'+Math.random().toString(36).slice(2,8),name,n:Math.min(20,Math.max(1,parseInt(gc.value)||1))});save('Invitado agregado: '+name)}}
 const ls=$('#ls');if(ls){ls.addEventListener('click',e=>{const st=e.target.closest('.edf [data-st]');if(!st)return;const n=st.closest('.step').querySelector('input');n.value=Math.min(20,Math.max(1,(parseInt(n.value)||1)+(+st.dataset.st)))});
  ls.addEventListener('click',e=>{const a=e.target.closest('a[data-sent]');if(!a)return;const id=a.dataset.i,f=a.dataset.sent,w=waId(PRIV[id]&&PRIV[id].tel);if(w.user){const u='@'+w.user;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>setSent(id,f,true,'Copié '+u+': en WhatsApp toca buscar, pégalo, elige el chat y envía (el mensaje ya va escrito)'),()=>setSent(id,f,true,'En WhatsApp busca '+u+', elige el chat y envía (el mensaje ya va escrito)'))}else setSent(id,f,true,w.bad?'El número está incompleto: elige el chat en WhatsApp y envía':'')});ls.addEventListener('change',e=>{const c=e.target.closest('input[data-chk]');if(c)setSent(c.dataset.i,c.dataset.chk,c.checked)});
  ls.onsubmit=ev=>{const f=ev.target.closest('.edf');if(!f)return;ev.preventDefault();const g=S.guests.find(x=>x.id===f.dataset.i);if(!g)return;const name=f.elements.nm.value.trim();if(!name)return;const n=Math.min(20,Math.max(1,parseInt(f.elements.n.value)||1));const E=f.elements;if(E.pc&&SHEET){const old=PRIV[g.id]||blankP(),nw={...old,conf:E.pc.value===''?'':String(Math.max(0,parseInt(E.pc.value)||0)),alm:E.pa.value.trim(),nota:E.pn.value.trim(),tel:E.pt?E.pt.value.trim():old.tel};if(nw.conf!==old.conf||nw.alm!==old.alm||nw.nota!==old.nota||nw.tel!==old.tel){PRIV[g.id]=nw;say('Guardando en tu hoja de Google…');postSheet({accion:'privado',id:g.id,nombre:name,cupos:n,...nw}).then(()=>say('Datos privados guardados en tu hoja de Google'),()=>say('No se pudieron guardar los datos privados. Revisa tu conexión.'));const pt=$('#ptot');if(pt)pt.textContent=privTot()}}if(name===g.name&&n===g.n){f.hidden=true;drawList($('#q')?$('#q').value:'');return}g.name=name;g.n=n;save('Invitación actualizada: '+name)}}
 const q=$('#q');if(q)q.oninput=()=>drawList(q.value)}
function keepOpen(b){const d=b.closest('details[data-k]');if(d)openSec=d.dataset.k}
const say=m=>{status=m;const st=$('#st');if(st)st.textContent=m};
async function withBusy(m,f){if(m)say(m);try{await f()}catch(e){say('No se pudo subir: '+(e&&e.message||'archivo no válido'));throw e}}

/* ---------- subidas ---------- */
const loadImg=f=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(new Error('la imagen no se pudo leer'));i.src=URL.createObjectURL(f)});
function scale(i,max){const r=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*r);c.height=Math.round(i.naturalHeight*r);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c}
async function upImg(f,path){const i=await loadImg(f);const d=scale(i,1600).toDataURL('image/jpeg',.85);path=path||'fotos/g-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)+'.jpg';
 await putFile(path,d.split(',')[1],'Subir foto');LOCAL[path]=d;return path}
async function upAudio(f){if(f.size>20*1024*1024)throw new Error('la canción pesa más de 20 MB');const d=await new Promise((r,j)=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.onerror=j;fr.readAsDataURL(f)});const ext=((f.name.match(/\.(mp3|m4a|ogg|wav)$/i)||[,'mp3'])[1]).toLowerCase();const path='musica/cancion.'+ext;
 await putFile(path,d.split(',')[1],'Subir canción');LOCAL[path]=URL.createObjectURL(f);return path}

/* ---------- guardar ---------- */
async function save(m){
 if(!ready()){try{localStorage.setItem('xv-draft',JSON.stringify({base:S.savedAt,data:S}))}catch(e){}dirty=true;say(m+'. Falta conectar GitHub en la pestaña Publicar para guardarlo.');if(!fromPanel)panel();return}
 say(m+'. Guardando…');const prev=S.savedAt;S.savedAt=Date.now();
 try{await putFile('datos.json',utf8b64(JSON.stringify(S,null,1)),'Actualizar invitación');dirty=false;try{localStorage.removeItem('xv-draft')}catch(e){}say(m+'. Guardado: la invitación se actualiza en 1 a 2 minutos.')}
 catch(e){S.savedAt=prev;try{localStorage.setItem('xv-draft',JSON.stringify({base:S.savedAt,data:S}))}catch(_){}say('No se pudo guardar ('+e.message+'). Tus cambios siguen en este navegador.')}
 if(!fromPanel)panel()}

function render(){if(PAGE==='inv'){guestView(guestFromURL());return}if(fromPanel)return;panel()}
async function init(){
 $('#app').innerHTML='<p style="padding:48px 20px;text-align:center;font:16px Figtree,sans-serif;color:#7a827d">Cargando…</p>';
 let raw=null;
 if(PAGE==='panel'&&ready()){try{const f=await gh('datos.json');if(f&&f.content)raw=JSON.parse(fromb64(f.content))}catch(e){status='No se pudo leer desde GitHub: '+e.message}}
 if(!raw){try{const r=await fetch('datos.json?v='+Date.now(),{cache:'no-store'});if(r.ok)raw=await r.json()}catch(e){}}
 S=merge(D,raw||{});
 if(PAGE==='panel'){try{const l=JSON.parse(localStorage.getItem('xv-draft')||'null');if(l&&l.base===S.savedAt&&l.data){S=merge(D,l.data);dirty=true;status='Tienes cambios sin guardar'}}catch(e){}
  if(!ready()&&!status){tab='pub';status='Conecta GitHub para poder guardar.'}}
 render()}
init();
}
