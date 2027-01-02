/* Guardian's Library - UI fixes add-on (topics, reviewer, panels, mobile toolbar, copy buttons)
   Ilagay sa parehong folder ng index.html at idagdag bago ang </body>:
   <script src="ui-fix.js"></script> (pagkatapos ng librarian.js) */
(function(){'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=`
#sideClose{position:absolute;top:6px;right:8px;z-index:12;min-height:36px;padding:2px 10px;font-size:.9em}
#side{position:relative}
.pnlx{position:sticky;top:0;float:right;z-index:3;min-height:36px;padding:2px 10px;margin-bottom:4px}
#rbar .more{display:none}
@media(max-width:700px){
 #rbar{gap:6px}
 #rbar .extra{display:none}
 #rbar.expanded{flex-wrap:wrap!important;overflow:visible}
 #rbar.expanded .extra{display:inline-block}
 #rbar .more{display:inline-block}
 #rbar .t{flex:1 1 auto;max-width:none;min-width:0}
}
.tp-card{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px;margin:8px 0}
.tp-card h3{margin:0 0 6px;font-size:1.05em}
.tp-books{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.tp-books a,.tp-books button{font-size:.82em;padding:4px 10px;border-radius:14px;min-height:34px}
.rv-top{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px;margin:8px 0}
.rv-stat{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:8px;text-align:center}
.rv-stat b{display:block;font-size:1.3em}
.rv-card{background:var(--card);border:2px solid var(--bd);border-radius:16px;padding:16px;margin:8px 0}
.rv-q{font:600 1.15em/1.5 Georgia,serif;min-height:3em}
.rv-a{display:none;margin-top:10px;padding-top:10px;border-top:1px dashed var(--bd)}
.rv-a.show{display:block}
.rv-btns{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.rv-btns button{min-height:48px;font-size:.92em;padding:6px}
.rv-bar{height:8px;background:var(--bd);border-radius:5px;overflow:hidden;margin:8px 0}
.rv-bar i{display:block;height:8px;background:var(--acc)}
.rv-list div{display:flex;gap:8px;align-items:center;justify-content:space-between;border-bottom:1px solid var(--bd);padding:6px 0;font-size:.88em}
@media(max-width:700px){.rv-q{font-size:1.1em}.rv-btns button{min-height:52px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
// ---------- copy helpers ----------
function copyBtn(getText,label){const b=document.createElement('button');b.textContent=label||'📋 Kopyahin';b.style.cssText='min-height:34px;padding:2px 10px;font-size:.82em;margin-top:6px;border-radius:14px';b.onclick=async()=>{try{const t=typeof getText==='function'?getText():getText;await navigator.clipboard.writeText(t||'');b.textContent='✅ Nakopya';setTimeout(()=>b.textContent=label||'📋 Kopyahin',1500)}catch(e){b.textContent='❌';}};return b}
function watchCopy(sel,getText){const t=$(sel);if(!t)return;new MutationObserver(()=>{if(t.dataset.cp)return;if(!t.textContent.trim()||/Hinahanap|Isinasalin/.test(t.textContent))return;t.dataset.cp='1';t.appendChild(document.createElement('br'));t.appendChild(copyBtn(()=>t.innerText.replace(/📋.*|✅.*/,'').trim()))}).observe(t,{childList:true,characterData:true,subtree:true})}
['#sdo','#do'].forEach(s=>watchCopy(s));
// copy button inside librarian translation output
(function(){const obs=new MutationObserver(()=>{const g=document.getElementById('glOut');if(!g||!g.textContent.trim()||g.dataset.cp||/⏳/.test(g.textContent))return;g.dataset.cp='1';g.querySelectorAll('button[data-cp]').forEach(b=>b.remove());const b=copyBtn(()=>g.innerText.replace(/📋.*/,'').trim());b.dataset.cp='1';g.appendChild(b)});obs.observe(document.body,{childList:true,subtree:true})})();
// highlight note popup: add copy
(function(){const obs=new MutationObserver(()=>{const p=document.getElementById('glNote');if(!p||!p.classList.contains('show')||p.dataset.cp)return;p.dataset.cp='1';const row=p.querySelector('.row');if(row&&!row.querySelector('[data-cpn]')){const b=copyBtn(()=>p.querySelector('.q')?.textContent+' '+p.innerText,'📋 Kopyahin');b.dataset.cpn='1';b.className='go';row.insertBefore(b,row.firstChild)}});obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})})();
// ---------- panel close ----------
const _panel=window.panel;
if(typeof _panel==='function'){window.panel=function(k){const r=_panel.apply(this,arguments);try{const s=document.getElementById('side');if(s&&!s.querySelector('.pnlx')){const b=document.createElement('button');b.className='pnlx';b.textContent='✖ Isara';b.onclick=()=>s.classList.remove('open');s.insertBefore(b,s.firstChild)}if(s){const b=s.querySelector('.pnlx');if(b)s.insertBefore(b,s.firstChild)}}catch(e){}
 const sc=document.getElementById('sideClose');if(sc)sc.style.display='block';
 return r}}
// ---------- mobile toolbar collapse ----------
function toolbar(){const rb=document.getElementById('rbar');if(!rb||rb.dataset.tb)return;rb.dataset.tb='1';
 const keep=new Set(['rClose','rTitle','rNext','rPrev','moreBtn']);
 [...rb.children].forEach(el=>{if(keep.has(el.id)||el.classList.contains('t'))return;el.classList.add('extra')});
 const b=document.createElement('button');b.id='moreBtn';b.className='more';b.textContent='⋯';b.title='Iba pang tool';
 b.onclick=()=>rb.classList.toggle('expanded');rb.insertBefore(b,rb.querySelector('.t')?rb.querySelector('.t').nextSibling:null);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',toolbar);else toolbar();
new MutationObserver(()=>toolbar()).observe(document.body,{childList:true,subtree:true});
// ---------- topics (fixed) ----------
window.topics=async function(){
 let bs=[],ns=[];try{bs=await all('books');ns=await all('notes')}catch(e){}
 const map=new Map();
 const add=(t,b)=>{t=String(t||'').trim();if(!t)return;const k=t.toLowerCase();if(!map.has(k))map.set(k,{name:t,books:[],notes:0});const o=map.get(k);if(b&&!o.books.find(x=>x.id===b.id))o.books.push(b)};
 bs.forEach(b=>(b.tags||[]).forEach(t=>add(t,b)));
 ns.forEach(n=>{if(n.topic&&n.topic!=='Highlight'&&n.topic!=='Note')add(n.topic,null);const b=bs.find(x=>x.id===n.bookId);if(n.topic&&b)add(n.topic,b)});
 const arr=[...map.values()].sort((a,b)=>(b.books.length+b.notes)-(a.books.length+a.notes));
 window._tp=arr;
 M.innerHTML=`<h2>🏷️ Topics <span class="mut">(${arr.length})</span></h2>
 <div class="row"><input class="f" id="tpq" placeholder="Hanapin ang topic…"><button class="p" onclick="go('add')">➕ Magdagdag</button></div>
 <div id="tpl" style="margin-top:10px"></div>`;
 const draw=q=>{const f=q?arr.filter(t=>t.name.toLowerCase().includes(q.toLowerCase())):arr;
  $('#tpl').innerHTML=f.length?f.map((t,i)=>`<div class="tp-card"><h3>🏷️ ${E(t.name)}</h3><span class="mut">${t.books.length} libro · ${t.notes} notes</span><div class="tp-books">${t.books.slice(0,12).map(b=>`<button data-open="${b.id}">📖 ${E(b.title.slice(0,38))}</button>`).join('')||'<span class="mut" style="font-size:.85em">Walang librong naka-tag pa. Buksan ang libro at i-edit (✏️) para maglagay ng tag.</span>'}</div>${t.notes?`<div class="mut" style="font-size:.82em;margin-top:6px">${t.notes} note/highlight</div>`:''}</div>`).join(''):'<div class="card">Walang topic pa. Maglagay ng tags kapag nag-upload o sa ✏️ I-edit ng libro.</div>';
  $$('#tpl [data-open]').forEach(b=>b.onclick=()=>openBook(b.dataset.open))};
 draw('');$('#tpq').oninput=e=>draw(e.target.value);$('#tpq').focus()};
// ---------- reviewer (rebuilt) ----------
window.rev=async function(){
 let cards=[];try{cards=await all('cards')}catch(e){}
 const now=Date.now(),due=cards.filter(c=>!c.due||c.due<=now),learned=cards.filter(c=>c.box>0).length,news=cards.filter(c=>(c.box||0)===0).length;
 const mkCard=(q,a)=>{const S=window.__rv;S.q=q;S.a=a;S.i=0;S.showA=false;drawCard()};
 const deck=due.sort(()=>Math.random()-.5).slice(0,40);
 M.innerHTML=`<h2>🎓 Reviewer</h2>
 <div class="rv-top"><div class="rv-stat"><b>${cards.length}</b><span class="mut">cards</span></div><div class="rv-stat"><b>${due.length}</b><span class="mut">nakabinbin</span></div><div class="rv-stat"><b>${learned}</b><span class="mut">napag-aralan</span></div><div class="rv-stat"><b>${news}</b><span class="mut">bago</span></div></div>
 <div id="rvMain"></div>
 <div class="row" style="margin-top:14px"><button id="rvNew">➕ Bagong card</button><button id="rvAll">📋 Lahat ng cards</button><button id="rvExp">⬇️ Export (.csv)</button></div>`;
 const S=window.__rv={deck,i:0,showA:false,mode:'deck'};
 function drawCard(){
  if(!S.deck.length){ $('#rvMain').innerHTML=`<div class="card" style="text-align:center"><div style="font-size:2.4em">🎉</div><b>Tapos na ang review ngayon!</b><p class="mut">Bumalik bukas, o gumawa ng bagong card.</p><button class="p" id="rvNew2">➕ Gumawa ng card</button></div>`; $('#rvNew2')&&($('#rvNew2').onclick=()=>newCard());return}
  const c=S.deck[S.i%S.deck.length],pct=Math.round((S.i)/S.deck.length*100);
  $('#rvMain').innerHTML=`<div class="mut" style="font-size:.85em">Card ${S.i+1} / ${S.deck.length} · Box ${c.box||0}</div><div class="rv-bar"><i style="width:${pct}%"></i></div>
   <div class="rv-card"><div class="rv-q">${E(c.q)}</div><div class="rv-a ${S.showA?'show':''}" id="rvA">${E(c.a||'(walang sagot)').replace(/\n/g,'<br>')}</div></div>
   <div class="row" style="justify-content:center;margin-top:6px">${S.showA?'':'<button class="p" id="rvShow">👁️ Ipakita ang sagot</button>'}<button id="rvEdit">✏️</button><button id="rvDel">🗑️</button></div>
   ${S.showA?`<div class="rv-btns"><button id="r0">😕 Hindi ko alam</button><button id="r1">🤔 Medyo</button><button class="p" id="r2">😄 Alam ko!</button></div><div class="ai-hint">Space = ipakita · 1 2 3 = rating</div>`:''}`;
  const sh=$('#rvShow');if(sh)sh.onclick=()=>{S.showA=true;drawCard()};
  $('#rvEdit').onclick=()=>editCard(c);$('#rvDel').onclick=async()=>{if(!confirm('Burahin ang card?'))return;await del('cards',c.id);rev()};
  const rate=async v=>{c.box=v===2?Math.min((c.box||0)+1,5):v===1?(c.box||0):0;c.due=Date.now()+[0,1,3,7,14,30][c.box]*864e5+(v===0?60000:0);c.last=Date.now();await put('cards',c);S.i++;S.showA=false;
   if(S.i>=S.deck.length){S.deck=S.deck.filter(x=>x.due>Date.now());S.i=0;if(!S.deck.length)return rev()}drawCard()};
  if($('#r0'))$('#r0').onclick=()=>rate(0);if($('#r1'))$('#r1').onclick=()=>rate(1);if($('#r2'))$('#r2').onclick=()=>rate(2);
 }
 function editCard(c){const q=prompt('Tanong / salita:',c.q);if(q==null)return;const a=prompt('Sagot / kahulugan:',c.a||'');if(a==null)return;c.q=q;c.a=a;put('cards',c).then(()=>rev())}
 function newCard(){const q=prompt('Tanong / salita:');if(!q)return;const a=prompt('Sagot / kahulugan:')||'';put('cards',{id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),q,a,box:0,due:0,created:Date.now()}).then(()=>rev())}
 $('#rvNew').onclick=newCard;
 $('#rvAll').onclick=async()=>{const all_=(await all('cards')).sort((a,b)=>(a.q||'').localeCompare(b.q||''));
  $('#rvMain').innerHTML=`<h3>Lahat ng cards (${all_.length})</h3><input id="rvq" placeholder="Hanapin…"><div class="rv-list">${all_.map(c=>`<div data-c="${c.id}"><span><b>${E((c.q||'').slice(0,60))}</b><br><span class="mut">${E((c.a||'').slice(0,70))}</span></span><span><button data-e="${c.id}" style="min-height:32px;padding:0 8px">✏️</button> <button data-d="${c.id}" style="min-height:32px;padding:0 8px">🗑️</button></span></div>`).join('')||'<p class="mut">Wala pa.</p>'}</div>`;
  const bind=()=>{$$('#rvMain [data-e]').forEach(b=>b.onclick=()=>{const c=all_.find(x=>x.id===b.dataset.e);editCard(c)});$$('#rvMain [data-d]').forEach(b=>b.onclick=async()=>{await del('cards',b.dataset.d);rev()})};bind();
  $('#rvq').oninput=e=>{const q=e.target.value.toLowerCase();$$('#rvMain .rv-list div').forEach(d=>{d.style.display=d.textContent.toLowerCase().includes(q)?'':'none'})}};
 $('#rvExp').onclick=()=>{const q=s=>'"'+String(s==null?'':s).replace(/"/g,'""')+'"';const csv='Question,Answer,Box,Due\n'+cards.map(c=>[c.q,c.a,c.box||0,c.due?new Date(c.due).toISOString():''].map(q).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='guardian-cards.csv';a.click()};
 if(deck.length){drawCard()}else{$('#rvMain').innerHTML=`<div class="card" style="text-align:center"><div style="font-size:2.2em">🎉</div><b>Wala nang card na dapat reviewin ngayon.</b><p class="mut">Gumawa ng bagong card, o mag-select ng teksto sa libro at i-card.</p></div>`}
 document.onkeydown=e=>{if(cur!=='rev')return;if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.code==='Space'){e.preventDefault();if(!S.showA){S.showA=true;drawCard()}}else if(S.showA&&['1','2','3'].includes(e.key)){const b=$({1:'#r0',2:'#r1',3:'#r2'}[e.key]);b&&b.click()}};
};
})();
