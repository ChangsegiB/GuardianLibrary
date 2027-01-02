/* Guardian's Library - UI fixes add-on (topics, reviewer, panels, mobile toolbar, copy buttons)
   Ilagay sa parehong folder ng index.html at idagdag bago ang </body>:
   <script src="ui-fix.js"></script> (pagkatapos ng librarian.js) */
(function(){'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=`
#sideClose,.pnlx{position:absolute!important;top:10px!important;right:10px!important;left:auto!important;z-index:14;min-height:32px!important;height:32px;padding:0 10px!important;font-size:12px!important;line-height:30px!important;border-radius:16px!important;width:auto!important;max-width:96px;float:none!important;box-shadow:none;white-space:nowrap;overflow:hidden}
#side{padding-top:48px!important}
#side:not(.open)+#sideClose{display:none!important}
#side.open+#sideClose{display:block}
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
.rv-meta{display:flex;justify-content:space-between;font-size:.82em;color:var(--mut);margin-top:8px}
.rv-box{background:var(--bd);border-radius:12px;padding:1px 10px;color:var(--ink)}
.rv-flip{position:relative;min-height:240px;margin:8px 0;cursor:pointer;outline:none}
.rv-face{position:absolute;inset:0;background:var(--card);border:2px solid var(--bd);border-radius:18px;padding:20px 18px;display:flex;flex-direction:column;box-shadow:0 6px 20px #0002;overflow:auto;transition:opacity .26s ease,transform .26s cubic-bezier(.2,.8,.2,1)}
.rv-front{opacity:1;transform:translateY(0) scale(1);pointer-events:auto}
.rv-back{opacity:0;transform:translateY(14px) scale(.985);pointer-events:none;border-color:var(--acc)}
.rv-flip.flipped .rv-front{opacity:0;transform:translateY(-14px) scale(.985);pointer-events:none}
.rv-flip.flipped .rv-back{opacity:1;transform:translateY(0) scale(1);pointer-events:auto}
.rv-flip:active .rv-face{transform:scale(.995)}
.rv-tag{font-size:.68em;letter-spacing:.12em;color:var(--mut);font-weight:700}
.rv-txt{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font:600 1.18em/1.55 Georgia,serif;padding:12px 0;overflow-wrap:anywhere}
.rv-back .rv-txt{font:400 1.06em/1.65 system-ui,Segoe UI,sans-serif}
.rv-hint{text-align:center;font-size:.75em;color:var(--mut)}
.rv-tools{display:flex;gap:6px;justify-content:flex-end;margin:2px 0 8px}.rv-tools button{min-height:36px;padding:0 12px;border-radius:14px;font-size:.9em}
.rv-btns{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;transition:opacity .2s}.rv-btns.off{opacity:.35}
.rv-btns button{min-height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:.82em;line-height:1.2;padding:6px 4px}
.rv-btns button span{font-size:1.35em}
.rv-key{text-align:center;font-size:.72em;color:var(--mut);margin-top:6px}
.rv-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.rv-actions button{flex:1;min-width:120px}
.rv-empty{text-align:center;background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:28px 16px;margin:10px 0}
.rv-list{margin-top:4px}.rv-list [data-row]{display:flex;gap:8px;align-items:center;justify-content:space-between;border-bottom:1px solid var(--bd);padding:8px 0;font-size:.9em}
.rv-listbtns{display:flex;gap:4px}.rv-listbtns button{min-height:34px;padding:0 9px}
@media(max-width:700px){.rv-flip{min-height:270px}.rv-txt{font-size:1.16em}.rv-btns button{min-height:58px}.rv-stat b{font-size:1.2em}}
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
if(typeof _panel==='function'){window.panel=function(k){const r=_panel.apply(this,arguments);try{
  const side=document.getElementById('side'),sc=document.getElementById('sideClose');
  if(sc){sc.style.display='block';if(!sc.dataset.bound){sc.dataset.bound='1';sc.onclick=()=>side&&side.classList.remove('open')}}
  // isang ✖ lang: gamitin ang existing #sideClose kung meron
  if(side&&!sc&&!side.querySelector('.pnlx')){const b=document.createElement('button');b.className='pnlx';b.textContent='✖ Isara';b.onclick=()=>side.classList.remove('open');side.insertBefore(b,side.firstChild)}
  if(side)side.querySelectorAll('.pnlx').forEach((b,i)=>{if(i>0)b.remove()});
 }catch(e){}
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
// ---------- reviewer (rebuild: flip card + clean ui) ----------
window.rev=async function(){
 let cards=[];try{cards=await all('cards')}catch(e){}
 const now=Date.now(),due=cards.filter(c=>!c.due||c.due<=now),learned=cards.filter(c=>(c.box||0)>0).length,news=cards.filter(c=>(c.box||0)===0).length;
 const deck=due.slice().sort(()=>Math.random()-.5).slice(0,50);
 M.innerHTML=`<h2>🎓 Reviewer</h2>
 <div class="rv-top"><div class="rv-stat"><b>${cards.length}</b><span class="mut">cards</span></div><div class="rv-stat"><b>${due.length}</b><span class="mut">nakabinbin</span></div><div class="rv-stat"><b>${learned}</b><span class="mut">napag-aralan</span></div><div class="rv-stat"><b>${news}</b><span class="mut">bago</span></div></div>
 <div id="rvMain"></div>
 <div class="rv-actions"><button id="rvNew">➕ Bagong card</button><button id="rvAll">📋 Lahat</button><button id="rvExp">⬇️ Export</button></div>`;
 const S=window.__rv={deck,i:0,flipped:false};
 function draw(){
  const box=$('#rvMain');
  if(!S.deck.length){box.innerHTML=`<div class="rv-empty"><div style="font-size:2.6em">🎉</div><b>Tapos na ang review ngayon!</b><p class="mut">Bumalik bukas o gumawa ng bagong card.</p><button class="p" id="rvNew2">➕ Gumawa ng card</button></div>`;const b=$('#rvNew2');if(b)b.onclick=newCard;return}
  const c=S.deck[S.i],pct=Math.round(S.i/S.deck.length*100),bx=c.box||0,boxName=['Bago','1 araw','3 araw','1 linggo','2 linggo','1 buwan'][Math.min(bx,5)];
  box.innerHTML=`<div class="rv-meta"><span>Card ${S.i+1} / ${S.deck.length}</span><span class="rv-box">Box ${bx} · ${boxName}</span></div>
   <div class="rv-bar"><i style="width:${pct}%"></i></div>
   <div class="rv-flip ${S.flipped?'flipped':''}" id="rvFlip" role="button" tabindex="0" aria-label="Pindutin para baliktarin">
    <div class="rv-face rv-front"><span class="rv-tag">TANONG</span><div class="rv-txt">${E(c.q)}</div><div class="rv-hint">Pindutin para makita ang sagot</div></div>
    <div class="rv-face rv-back"><span class="rv-tag">SAGOT</span><div class="rv-txt">${E(c.a||'(walang sagot)').replace(/\n/g,'<br>')}</div><div class="rv-hint">Pindutin para bumalik sa tanong</div></div>
   </div>
   <div class="rv-tools"><button data-rv="edit" title="I-edit">✏️</button><button data-rv="del" title="Burahin">🗑️</button><button data-rv="card" title="Gawan ng bagong card">＋</button></div>
   <div class="rv-btns ${S.flipped?'':'off'}"><button id="r0"><span>😕</span>Hindi ko alam</button><button id="r1"><span>🤔</span>Medyo</button><button class="p" id="r2"><span>😄</span>Alam ko!</button></div>
   <div class="rv-key">Space = baliktarin · 1 2 3 = rating</div>`;
  const flip=()=>{S.flipped=!S.flipped;draw()};
  $('#rvFlip').onclick=flip;$('#rvFlip').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};
  box.querySelectorAll('[data-rv]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.rv;
   if(k==='edit')editCard(c);else if(k==='del')delCard(c.id);else newCard()});
  const rate=async v=>{c.box=v===2?Math.min((c.box||0)+1,5):v===1?(c.box||0):0;
   c.due=now+[0,1,3,7,14,30][c.box]*864e5+(v===0?60000:0);c.last=Date.now();try{await put('cards',c)}catch(e){}
   S.i++;S.flipped=false;
   if(S.i>=S.deck.length){const left=S.deck.filter(x=>x.due>Date.now());S.deck=left;S.i=0;if(!S.deck.length)return final()}
   draw();
   const el=$('#rvFlip');if(el)el.classList.add('fly')};
  const b0=$('#r0'),b1=$('#r1'),b2=$('#r2');
  if(S.flipped){if(b0)b0.onclick=()=>rate(0);if(b1)b1.onclick=()=>rate(1);if(b2)b2.onclick=()=>rate(2)}
  else{[b0,b1,b2].forEach(b=>{if(b)b.onclick=flip})}
 }
 function final(){const done=window.__rv.doneCount;rev()}
 async function delCard(id){if(!confirm('Burahin ang card na ito?'))return;try{await del('cards',id)}catch(e){}rev()}
 function cardModal(c){ // c = null para bagong card
  const isNew=!c;
  const m=document.createElement('div');m.className='rv-modal';
  m.innerHTML='<div class="rv-mbox"><div class="rv-mh"><b>'+(isNew?'➕ Bagong card':'✏️ I-edit ang card')+'</b><button data-x>✖</button></div>'+
   '<label>Tanong / salita</label><textarea id="rq" rows="3" placeholder="Hal. Ano ang tema ng Noli Me Tangere?">'+E(c?c.q:'')+'</textarea>'+
   '<label>Sagot / kahulugan</label><textarea id="ra" rows="6" placeholder="Isulat ang buong sagot, kahulugan, o paliwanag…">'+E(c?c.a||'':'')+'</textarea>'+
   '<div class="rv-mr"><button class="p" data-save>💾 I-save</button><button data-x>Kanselahin</button></div><div id="rerr" class="mut"></div></div>';
  document.body.appendChild(m);
  const close=()=>m.remove();m.querySelectorAll('[data-x]').forEach(b=>b.onclick=close);m.onclick=e=>{if(e.target===m)close()};
  const ta=m.querySelector('#rq');ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);
  const auto=e=>{e.target.style.height='auto';e.target.style.height=Math.min(260,e.target.scrollHeight+2)+'px'};[m.querySelector('#rq'),m.querySelector('#ra')].forEach(t=>{t.oninput=auto;auto({target:t})});
  m.querySelector('[data-save]').onclick=async()=>{const q=m.querySelector('#rq').value.trim(),a=m.querySelector('#ra').value.trim();
   if(!q){m.querySelector('#rerr').textContent='❌ Kailangan ng tanong.';return}
   const obj=c?Object.assign(c,{q:q,a:a}):{id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),q:q,a:a,box:0,due:0,created:Date.now()};
   try{await put('cards',obj);close();rev()}catch(e){m.querySelector('#rerr').textContent='❌ '+e.message}}
  ta.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')m.querySelector('[data-save]').click()});
 }
 function editCard(c){cardModal(c)}
 function newCard(){cardModal(null)}
 $('#rvNew').onclick=newCard;
 $('#rvAll').onclick=async()=>{const all_=(await all('cards')).slice().sort((a,b)=>String(a.q||'').localeCompare(String(b.q||'')));
  $('#rvMain').innerHTML=`<h3 style="margin-top:10px">Lahat ng cards (${all_.length})</h3><input id="rvq" placeholder="Hanapin…" style="margin-bottom:8px"><div class="rv-list">${all_.map(c=>`<div data-row><span><b>${E(String(c.q||'').slice(0,70))}</b><br><span class="mut">${E(String(c.a||'').slice(0,80))}</span></span><span class="rv-listbtns"><button data-e="${c.id}">✏️</button><button data-d="${c.id}">🗑️</button></span></div>`).join('')||'<p class="mut">Wala pa.</p>'}</div><button id="rvBack" style="margin-top:10px">← Balik sa review</button>`;
  $('#rvBack').onclick=()=>rev();
  $$('#rvMain [data-e]').forEach(b=>b.onclick=()=>{const c=all_.find(x=>x.id===b.dataset.e);editCard(c)});
  $$('#rvMain [data-d]').forEach(b=>b.onclick=()=>delCard(b.dataset.d));
  $('#rvq').oninput=e=>{const q=e.target.value.toLowerCase();$$('#rvMain .rv-list [data-row]').forEach(d=>d.style.display=d.textContent.toLowerCase().includes(q)?'':'none')}};
 $('#rvExp').onclick=()=>{const q=s=>'"'+String(s==null?'':s).replace(/"/g,'""')+'"';const csv='Question,Answer,Box,Due\n'+cards.map(c=>[c.q,c.a,c.box||0,c.due?new Date(c.due).toISOString():''].map(q).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='guardian-cards.csv';a.click()};
 if(deck.length)draw();else final();
 function keyh(e){if(typeof cur!=='undefined'&&cur!=='rev')return;if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.code==='Space'){e.preventDefault();if(S.deck.length){S.flipped=!S.flipped;draw()}}
  else if(S.flipped&&['1','2','3'].includes(e.key)){const b=$({1:'#r0',2:'#r1',3:'#r2'}[e.key]);b&&b.click()}}
 document.removeEventListener('keydown',window.__rvKey||(()=>{}),true);window.__rvKey=keyh;document.addEventListener('keydown',keyh,true);
};
})();
