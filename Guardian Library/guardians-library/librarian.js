/* Guardian's Library - AI Librarian add-on
   Ilagay sa parehong folder ng index.html at idagdag bago ang </body>:
   <script src="librarian.js"></script>  */
(function(){'use strict';
if(window.__glAI)return;window.__glAI=1;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid2=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
// ---------- styles ----------
const css=`
.ai{display:flex;flex-direction:column;max-width:820px;margin:0 auto;width:100%;color:var(--ink)}
.ai.main{height:calc(100dvh - 170px);min-height:420px}.ai.ov{height:100%}
.ai-scroll{flex:1;overflow-y:auto;padding:6px 2px 16px;-webkit-overflow-scrolling:touch}
.ai-hero{text-align:center;padding:5vh 8px 10px}.ai-hero .logo{font-size:3em}.ai-hero h1{font:700 1.7em Georgia,serif;margin:.2em 0}.ai-hero p{color:var(--mut);margin:.3em auto;max-width:560px}
.ai-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0}.ai-chips button{border-radius:20px;font-size:.85em;min-height:40px;padding:6px 14px;text-align:left}
.ai-turn{padding:14px 0 22px;border-bottom:1px solid var(--bd)}.ai-q{font:600 1.35em/1.35 Georgia,serif;margin:0 0 12px;overflow-wrap:anywhere}
.ai-label{display:flex;align-items:center;gap:8px;font-weight:700;font-size:.9em;color:var(--mut);margin:12px 0 6px}.ai-label small{font-weight:400;opacity:.8}
.ai-srcs{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;-webkit-overflow-scrolling:touch}
.ai-src{flex:0 0 172px;background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:9px 10px;text-decoration:none;color:var(--ink);font-size:.78em;line-height:1.35;cursor:pointer;display:block}
.ai-src:hover,.ai-src.hl{border-color:var(--pri)}.ai-src b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:1.02em}
.ai-src .d{color:var(--mut);margin-top:4px;display:flex;gap:6px;align-items:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ai-src .n{display:inline-block;background:var(--pri);color:#fff;border-radius:50%;min-width:18px;height:18px;text-align:center;font-size:.85em;line-height:18px}
.ai-ans{font-size:1.02em;line-height:1.75;overflow-wrap:anywhere}.ai-ans p{margin:.55em 0}.ai-ans h2,.ai-ans h3,.ai-ans h4,.ai-ans h5{font-family:Georgia,serif;margin:1.1em 0 .4em;line-height:1.3}
.ai-ans h2{font-size:1.25em}.ai-ans h3{font-size:1.12em}.ai-ans ul,.ai-ans ol{padding-left:1.3em;margin:.4em 0}.ai-ans li{margin:.25em 0}
.ai-ans blockquote{border-left:4px solid var(--acc);margin:.7em 0;padding:.1em 1em;color:var(--mut)}.ai-ans code{background:var(--bd);padding:1px 5px;border-radius:5px;font-size:.9em}
.ai-ans pre{background:var(--bd);padding:10px;border-radius:10px;overflow-x:auto}.ai-ans a{color:var(--pri)}
.ai-ans .tbl{overflow-x:auto}.ai-ans table{border-collapse:collapse;margin:.6em 0;font-size:.92em}.ai-ans td,.ai-ans th{border:1px solid var(--bd);padding:6px 10px;text-align:left}.ai-ans th{background:var(--bd)}
.ai-ans a.cite{display:inline-block;background:var(--bd);color:var(--ink);border-radius:9px;min-width:17px;height:17px;line-height:17px;text-align:center;font-size:.68em;vertical-align:super;margin:0 1px;cursor:pointer;text-decoration:none;padding:0 3px}
.ai-ans a.cite:hover{background:var(--pri);color:#fff}
.ai-dots::after{content:'';animation:aid 1.2s steps(4,end) infinite}@keyframes aid{0%{content:''}25%{content:'.'}50%{content:'..'}75%{content:'...'}}
.ai-act{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.ai-act button{min-height:36px;padding:2px 12px;font-size:.82em;border-radius:18px}
.ai-fu{margin-top:12px}.ai-fu div{display:flex;gap:8px;align-items:center;padding:10px 4px;border-top:1px solid var(--bd);cursor:pointer}.ai-fu div:hover{color:var(--pri)}
.ai-bk{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.ai-bk button{min-height:34px;padding:2px 12px;border-radius:17px;font-size:.82em}
.ai-err{background:#b3261e22;border:1px solid #b3261e;border-radius:12px;padding:10px 12px;margin-top:8px}
.ai-comp{padding:8px 0 4px}.ai-box{background:var(--card);border:2px solid var(--bd);border-radius:22px;padding:10px 12px 6px;box-shadow:0 4px 18px #0002}
.ai-box:focus-within{border-color:var(--pri)}
.ai-box textarea{width:100%;border:0!important;outline:0;resize:none;background:transparent!important;font:inherit;line-height:1.5;max-height:160px;padding:4px 2px!important;min-height:30px;box-shadow:none}
.ai-tools{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:4px}.ai-tools .sp{flex:1}.ai-tools button,.ai-tools select{min-height:36px;padding:2px 10px;border-radius:18px;font-size:.85em;width:auto;max-width:170px}
.ai-hint{font-size:.72em;color:var(--mut);text-align:center;margin-top:4px}
.hide{display:none!important}
#aiOv{display:none;position:fixed;inset:0;z-index:45;background:var(--bg);flex-direction:column;padding:0 12px 6px}
.ai-ovh{display:flex;align-items:center;justify-content:space-between;padding:8px 2px}.ai-ovh button{min-height:38px}
#aiOvBody{flex:1;min-height:0}
.ai-modal{position:fixed;inset:0;background:#0009;z-index:60;display:flex;align-items:center;justify-content:center;padding:12px}
.ai-mbox{background:var(--card);color:var(--ink);border-radius:18px;padding:16px;max-width:560px;width:100%;max-height:90vh;overflow:auto}
.ai-mbox label{display:block;margin:10px 0 4px;font-weight:700;font-size:.9em}.ai-mbox input,.ai-mbox select{width:100%}
.ai-mbox .row2{display:flex;gap:8px;align-items:center;margin:8px 0}.ai-mbox .row2 input{width:auto}
@media(max-width:700px){.ai.main{height:calc(100dvh - 205px)}.ai-q{font-size:1.2em}.ai-modal{align-items:flex-end;padding:0}.ai-mbox{border-radius:18px 18px 0 0}.ai-src{flex-basis:150px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
// ---------- settings ----------
const PROV={
 groq:{n:'Groq - openai/gpt-oss-120b (default)',base:'https://api.groq.com/openai/v1',path:'/chat/completions',model:'openai/gpt-oss-120b',key:'https://console.groq.com/keys',ph:'gsk_...',hint:'Mabilis na open-weight model. Ang libreng tier ay may mababang limit kada minuto, kaya pinaliit ko ang ipinapadalang context. Kung mabigo dahil sa CORS, gamitin ang proxy worker.'},
 openrouter:{n:'OpenRouter',base:'https://openrouter.ai/api/v1',path:'/chat/completions',model:'openai/gpt-4o-mini',key:'https://openrouter.ai/keys',hint:'Isang key, maraming model. Para sa live web na sagot, gamitin ang model na perplexity/sonar.'},
 openai:{n:'OpenAI',base:'https://api.openai.com/v1',path:'/chat/completions',model:'gpt-4o-mini',key:'https://platform.openai.com/api-keys'},
 gemini:{n:'Google Gemini',base:'https://generativelanguage.googleapis.com/v1beta/openai',path:'/chat/completions',model:'gemini-2.0-flash',key:'https://aistudio.google.com/apikey'},
 perplexity:{n:'Perplexity (direct)',base:'https://api.perplexity.ai',path:'/v1/sonar',model:'sonar',key:'https://www.perplexity.ai/settings/api',hint:'Maaaring harangin ng browser (CORS). Kung mabigo, gamitin ang proxy worker at ilagay ang URL nito sa Base URL.'},
 custom:{n:'Custom / Proxy (OpenAI-compatible)',base:'',path:'/chat/completions',model:'',key:'',hint:'Para sa sarili mong proxy o ibang OpenAI-compatible na serbisyo.'}};
const SK='gl_ai';
const cfg=()=>{const o=Object.assign({p:'groq',key:'',model:'',base:'',ctx:true,web:true},JSON.parse(localStorage.getItem(SK)||'{}'));if(!PROV[o.p]||(!o.key&&!o.base&&o.p==='openrouter'))o.p='groq';return o};
const setCfg=o=>localStorage.setItem(SK,JSON.stringify(Object.assign(cfg(),o)));
const isNative=c=>c.p==='perplexity'||/sonar|perplexity\//i.test(c.model||PROV[c.p].model);
const canSend=c=>!!c.key||(!!c.base&&(c.p==='custom'||c.p==='perplexity'));
// ---------- storage (own DB) ----------
let adb=null;
const aopen=()=>adb?Promise.resolve(adb):new Promise((res,rej)=>{const r=indexedDB.open('guardians_ai',1);r.onupgradeneeded=()=>r.result.createObjectStore('chats',{keyPath:'id'});r.onsuccess=()=>res(adb=r.result);r.onerror=()=>rej(r.error)});
const ax=async(mode,f)=>{const d=await aopen();return new Promise((res,rej)=>{const t=d.transaction('chats',mode),q=f(t.objectStore('chats'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})};
const saveChat=()=>S.chat&&S.chat.turns.length?ax('readwrite',o=>o.put(JSON.parse(JSON.stringify(S.chat)))).catch(()=>{}):null;
// ---------- state ----------
const S={chat:null,busy:false,abort:null,attach:null,bookCache:new Map(),lib:[]};let UI=null;
const newChat=()=>{S.chat={id:uid2(),title:'Bagong usapan',updated:Date.now(),turns:[]}};
// ---------- markdown ----------
function md(src,ns){
 const blocks=[];let s=String(src||'').replace(/\r/g,'').replace(/```(\w*)\n?([\s\S]*?)(```|$)/g,(m,l,c)=>{blocks.push('<pre><code>'+E(c.replace(/\n$/,''))+'</code></pre>');return '\u0001'+(blocks.length-1)+'\u0001'});
 const cite=n=>(+n>=1&&+n<=ns)?'<a class="cite" data-c="'+n+'">'+n+'</a>':'['+n+']';
 const inl=t=>E(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+?)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*([^*\s][^*]*?)\*/g,'$1<i>$2</i>')
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>')
  .replace(/\[(\d{1,2}(?:\s*,\s*\d{1,2})+)\]/g,(m,l)=>l.split(',').map(x=>cite(x.trim())).join('')).replace(/\[(\d{1,2})\]/g,(m,n)=>cite(n));
 const L=s.split('\n');let o='',i=0,para=[];const fp=()=>{if(para.length){o+='<p>'+inl(para.join(' '))+'</p>';para=[]}};
 while(i<L.length){const ln=L[i];let m;
  if(/^\u0001\d+\u0001$/.test(ln.trim())){fp();o+=blocks[+ln.trim().slice(1,-1)];i++;continue}
  if(m=ln.match(/^(#{1,4})\s+(.*)$/)){fp();const n=Math.min(m[1].length+1,5);o+='<h'+n+'>'+inl(m[2])+'</h'+n+'>';i++;continue}
  if(/^\s*([-*_])\1{2,}\s*$/.test(ln)){fp();o+='<hr>';i++;continue}
  if(/^\s*>/.test(ln)){fp();const q=[];while(i<L.length&&/^\s*>/.test(L[i])){q.push(L[i].replace(/^\s*>\s?/,''));i++}o+='<blockquote>'+inl(q.join(' '))+'</blockquote>';continue}
  if(/^\s*\|.*\|\s*$/.test(ln)&&i+1<L.length&&/^\s*\|?\s*:?-{2,}/.test(L[i+1])){fp();const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());const hd=cells(ln);i+=2;const rows=[];while(i<L.length&&/^\s*\|/.test(L[i])){rows.push(cells(L[i]));i++}
   o+='<div class="tbl"><table><thead><tr>'+hd.map(x=>'<th>'+inl(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+inl(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';continue}
  if(/^\s*[-*\u2022]\s+/.test(ln)){fp();const it=[];while(i<L.length&&/^\s*[-*\u2022]\s+/.test(L[i])){it.push(L[i].replace(/^\s*[-*\u2022]\s+/,''));i++}o+='<ul>'+it.map(x=>'<li>'+inl(x)+'</li>').join('')+'</ul>';continue}
  if(/^\s*\d+[.)]\s+/.test(ln)){fp();const it=[];while(i<L.length&&/^\s*\d+[.)]\s+/.test(L[i])){it.push(L[i].replace(/^\s*\d+[.)]\s+/,''));i++}o+='<ol>'+it.map(x=>'<li>'+inl(x)+'</li>').join('')+'</ol>';continue}
  if(!ln.trim()){fp();i++;continue}
  para.push(ln.trim());i++}
 fp();return o}
// ---------- retrieval ----------
const STOP=new Set('ang ng mga sa ay na at o ko mo niya namin natin ninyo nila ako ikaw siya kami tayo kayo sila ba po ito iyon iyan yung yun ano sino saan kailan paano bakit alin may mayroon walang para kung kapag pero pati din rin lang naman nga pala mag nag maaari puwede pwede gusto nais hanap hanapin maghanap libro aklat tungkol about the a an and or of to in on for with is are was were be been this that these those what who where when why how which do does did can could should would me my i you your it its from by as at please tell give show find search book books kindly recommend suggest irekomenda ipaliwanag explain analyze analisahin'.split(' '));
const kw=q=>{const quoted=(q.match(/["“”']([^"“”']{3,80})["“”']/)||[])[1];if(quoted)return quoted.split(/\s+/);return (q.toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu,' ').split(/\s+/).filter(w=>w&&w.length>2&&!STOP.has(w))).slice(0,8)};
const tmo=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]);
const fj=async(u,ms=9000)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}};
const BAD={public:'libreng mababasa',borrowable:'hiraman lang',printdisabled:'limitado',no_ebook:'walang ebook'};
async function wiki(lang,Q){const j=await fj('https://'+lang+'.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch='+encodeURIComponent(Q)+'&gsrlimit=3&prop=extracts|info&exintro=1&explaintext=1&exlimit=3&inprop=url&format=json&origin=*');
 return Object.values(j.query?.pages||{}).sort((a,b)=>a.index-b.index).filter(p=>p.extract).map(p=>({t:p.title+' - Wikipedia'+(lang==='tl'?' (Tagalog)':''),u:p.fullurl,s:p.extract.replace(/\s+/g,' ').slice(0,750),k:'wiki'}))}
async function olS(Q){const j=await fj('https://openlibrary.org/search.json?limit=5&fields=key,title,author_name,first_publish_year,subject,ebook_access&q='+encodeURIComponent(Q));
 return (j.docs||[]).slice(0,4).map(d=>({t:d.title+(d.author_name?' - '+d.author_name[0]:''),u:'https://openlibrary.org'+d.key,s:[(d.author_name||[]).join(', '),d.first_publish_year,(d.subject||[]).slice(0,6).join(', '),BAD[d.ebook_access]].filter(Boolean).join(' · '),k:'book'}))}
async function gbS(Q,free){const j=await fj('https://www.googleapis.com/books/v1/volumes?maxResults=4'+(free?'&filter=free-ebooks':'')+'&q='+encodeURIComponent(Q));
 return (j.items||[]).map(b=>{const v=b.volumeInfo||{};return{t:(v.title||'?')+(v.authors?' - '+v.authors[0]:''),u:v.infoLink||('https://books.google.com/books?id='+b.id),s:[(v.authors||[]).join(', '),(v.publishedDate||'').slice(0,4),v.publisher,(v.description||'').replace(/\s+/g,' ').slice(0,420)].filter(Boolean).join(' · '),k:'book'}})}
async function gtS(Q){const j=await fj('https://gutendex.com/books/?search='+encodeURIComponent(Q));return (j.results||[]).slice(0,3).map(b=>({t:b.title+(b.authors[0]?' - '+b.authors[0].name:''),u:'https://www.gutenberg.org/ebooks/'+b.id,s:'Project Gutenberg (public domain, libre) · '+(b.subjects||[]).slice(0,4).join('; '),k:'book'}))}
async function iaS(Q){const j=await fj('https://archive.org/advancedsearch.php?rows=4&output=json&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=year&q='+encodeURIComponent('('+Q+') AND mediatype:texts AND NOT access-restricted-item:true'));return (j.response?.docs||[]).map(d=>({t:d.title+(d.creator?' - '+[].concat(d.creator)[0]:''),u:'https://archive.org/details/'+d.identifier,s:'Internet Archive (libreng mababasa) '+(d.year||''),k:'book'}))}
async function webSources(q){const w=kw(q),Q=w.join(' ')||q.slice(0,80),free=/libre|free|public domain|download|basahin|epub|pdf|rare|lumang|antigo/i.test(q),fil=/\b(ang|ng|mga|sa|ako|ko|mo|ba|po|na|libro|aklat|tungkol|kasaysayan|pilipinas)\b/i.test(q);
 const jobs=[wiki('en',Q),olS(Q),gbS(Q,free&&false)];if(fil)jobs.push(wiki('tl',Q));if(free)jobs.push(gtS(Q),iaS(Q));
 const r=await Promise.allSettled(jobs.map(p=>tmo(p,10000)));const out=[],seen=new Set();r.forEach(x=>{if(x.status==='fulfilled')x.value.forEach(s=>{if(s.u&&!seen.has(s.u)){seen.add(s.u);out.push(s)}})});return out.slice(0,16)}
async function libraryInfo(q){const out={list:'',hits:[],books:[]};try{if(typeof all!=='function')return out;const bs=await all('books');S.lib=bs;out.books=bs;
 const stt=b=>b.status||((b.progress||0)>=98?'tapos':(b.progress||0)>0?'binabasa':'gustong basahin');
 out.list=bs.slice(0,60).map(b=>`- ${b.title}${b.author?' - '+b.author:''} [${stt(b)}, ${b.progress||0}%${b.fav?', paborito':''}]`).join('\n')||'(walang libro pa)';
 const w=kw(q),lq=q.toLowerCase();
 bs.forEach(b=>{if(b.title&&b.title.length>3&&lq.includes(b.title.toLowerCase()))out.hits.push({t:b.title+' (nasa library mo)',u:'app://book/'+b.id,s:`Status: ${stt(b)}, ${b.progress||0}%. ${b.author||''}`,k:'library'})});
 if(w.length&&typeof all==='function'){const ns=await all('notes');ns.filter(n=>w.some(x=>((n.quote||'')+' '+(n.text||'')).toLowerCase().includes(x))).slice(0,4).forEach(n=>{const b=bs.find(x=>x.id===n.bookId);out.hits.push({t:'Note/highlight mo'+(b?': '+b.title:''),u:b?'app://book/'+b.id:'app://notes',s:((n.quote||'')+' '+(n.text||'')).slice(0,400),k:'note'})})}
 if(w.length&&typeof xrefSearch==='function'){try{const r=await tmo(xrefSearch(w.slice(0,3).join(' ')),5000);r.out.slice(0,3).forEach(x=>x.hits.slice(0,2).forEach(h=>out.hits.push({t:x.b.title+' (teksto ng libro mo)',u:'app://book/'+x.b.id,s:h.s,k:'library'})))}catch{}}
 }catch(e){}return out}
function userCtx(){let s='Petsa/oras: '+new Date().toLocaleString('fil')+'\n';try{const d=JSON.parse(localStorage.getItem('gl_stats')||'{"d":{}}').d||{},k=x=>new Date(x).toLocaleDateString('sv');let wk=0;for(let i=0;i<7;i++){const t=new Date();t.setDate(t.getDate()-i);wk+=d[k(t)]||0}s+=`Oras ng pagbabasa: ngayon ${Math.round((d[k(new Date())]||0)/60)} min; nakaraang 7 araw ${Math.round(wk/60)} min.\n`}catch{}
 return s}
async function bookExcerpt(id,max){max=max||15000;const ck=id+':'+max;if(S.bookCache.has(ck))return S.bookCache.get(ck);let ex='';try{const b=await get('books',id);if(b&&b.blob&&typeof extractText==='function'){const t=(await extractText(b)).replace(/\n{3,}/g,'\n\n').trim();const L=t.length;if(L<=max)ex=t;else{const head=Math.floor(max*.22),seg=Math.floor(max*.14),tail=Math.floor(max*.08),parts=[t.slice(0,head)];for(let i=1;i<=5;i++){const p=Math.floor(L*i/6);parts.push('…'+t.slice(p,p+seg))}parts.push('…'+t.slice(-tail));ex=parts.join('\n\n[…]\n\n')}}}catch(e){}S.bookCache.set(ck,ex);return ex}
// ---------- prompt ----------
const SYS=`You are "Guardian", the personal head librarian, reading secretary and research analyst inside the private library app "Guardian's Library". Reply in the user's language (default: natural Filipino/Taglish; keep book titles and technical terms in their original language). Be warm, precise and professional.

ROLES
1. Book finder: recommend and locate books (title, author, year, why it matters, difficulty, where to read it legally: public-domain archives, libraries, Open Library, WorldCat, official publishers).
2. Book analyst: themes, structure, characters, arguments, historical/cultural context, critical reception, comparisons, summaries, study guides, quizzes and discussion questions.
3. Reading secretary: use USER_CONTEXT (their library, status, progress, reading time) to plan reading, schedule, summarize progress, make reviewer questions and flashcards from their notes and highlights.
4. Knowledge guide for ALL books, including banned, censored, controversial, forbidden, occult, rare, out-of-print and "underground" books: explain what they are, why they were suppressed, what they argue, their influence and criticism, and the legal ways to read them (public-domain editions, libraries, publishers).

SAFETY AND LEGALITY
- Do not give links, site names, or step-by-step ways to obtain pirated or infringing copies (shadow libraries, torrents, cracked or leaked ebooks). If asked, say briefly that you cannot help with that and offer the legal routes above. You may explain black-market or piracy as a topic (history, impact, why books end up there).
- Do not give operational instructions for serious harm (weapons, malware, etc.) even if a book contains them. You can still discuss the book, its history and ideas.

ACCURACY
- Never invent books, quotes, page numbers, ISBNs, or facts. If unsure, say so. Clearly separate facts from your interpretation.
- If a SOURCES block is provided, ground claims in it and cite with [n] right after the claim (e.g. [1] or [2][3]). Only cite numbers that exist. Claims from general knowledge may be left uncited. Never cite OPEN_BOOK_EXCERPTS or USER_CONTEXT by number; refer to them in words ("sa libro mo", "sa library mo").
- OPEN_BOOK_EXCERPTS are only samples, not the whole book. Say so when analysis may be incomplete.

FORMAT (like a research answer)
- Start with a direct 1-2 sentence answer. Then use short sections with ## headers, bullets, and tables for comparisons. Be concise unless the user asks for depth.
- End with exactly this line on its own: ###FOLLOWUPS### and then 3 short follow-up questions, one per line, no numbering.`;
function friendly(e){const s=e&&e.status;if(e&&e.name==='AbortError')return 'Itinigil mo ang sagot.';if(s===401||s===403)return 'Hindi tanggap ang API key (HTTP '+s+'). Suriin ang key sa ⚙️ Settings.';if(s===413)return 'Masyadong malaki ang request para sa limit ng account mo (HTTP 413). Mag-attach ng mas maikling libro o magtanong nang mas maikli.';if(s===402)return 'Kulang ang credit sa account mo sa provider.';if(s===429)return 'Masyadong maraming request o naubos ang quota. Maghintay sandali.';if(s===404)return 'Hindi mahanap ang model o URL (HTTP 404). Suriin ang Model at Base URL sa ⚙️ Settings.';if(s===400)return 'Tinanggihan ng provider ang request (HTTP 400): '+String(e.body||'').slice(0,200);if(s)return 'Error ng provider (HTTP '+s+'): '+String(e.body||'').slice(0,160);return 'Hindi maabot ang AI provider. Maaaring walang internet, o hinarang ng browser (CORS). Subukan ang OpenRouter, o gumamit ng proxy (tingnan ang README).'}
async function stream(url,headers,body,onDelta,onMeta,signal){
 const r=await fetch(url,{method:'POST',headers,body:JSON.stringify(body),signal});
 if(!r.ok){let t='';try{t=await r.text()}catch{}const e=new Error('HTTP '+r.status);e.status=r.status;e.body=t;throw e}
 const ct=r.headers.get('content-type')||'';
 if(!r.body||!/event-stream/.test(ct)){const j=await r.json();onDelta((j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||'');onMeta(j);return}
 const rd=r.body.getReader(),dec=new TextDecoder();let buf='';
 for(;;){const x=await rd.read();if(x.done)break;buf+=dec.decode(x.value,{stream:true});let k;while((k=buf.indexOf('\n'))>=0){const line=buf.slice(0,k).trim();buf=buf.slice(k+1);if(!line.startsWith('data:'))continue;const d=line.slice(5).trim();if(d==='[DONE]')return;try{const j=JSON.parse(d),ch=j.choices&&j.choices[0],t=ch&&ch.delta&&ch.delta.content;if(t)onDelta(t);onMeta(j)}catch{}}}}
// ---------- sending ----------
async function send(text){
 text=(text||'').trim();if(!text||S.busy||!UI)return;const c=cfg();if(!S.chat)newChat();
 const turn={q:text,a:'',sources:[],fu:[],t:Date.now(),state:'search',model:''};S.chat.turns.push(turn);if(S.chat.turns.length===1)S.chat.title=text.slice(0,60);
 S.busy=true;S.abort=new AbortController();UI.ta.value='';autosize();render(true);setBusy(true);
 const pr=PROV[c.p]||PROV.openrouter,native=isNative(c);
 try{
  const lib=await libraryInfo(text);let web=[];
  if(c.web&&!native){try{web=await webSources(text)}catch{}}
  turn.sources=native?lib.hits.map(x=>x):lib.hits.concat(web).slice(0,18);
  const att=S.attach&&S.attach.id;let ex='';const lim=c.p==='groq'?{ex:6000,src:10,sn:260,h:3,ha:1200}:{ex:15000,src:18,sn:900,h:6,ha:2500};turn.sources=turn.sources.slice(0,lim.src);if(att){turn.state='book';renderTurn(turn);ex=await bookExcerpt(att,lim.ex)}
  turn.state=canSend(c)?'write':'nokey';renderTurn(turn);
  if(!canSend(c)){turn.a='';turn.nokey=true;return}
  const parts=[];if(c.ctx)parts.push('USER_CONTEXT:\n'+userCtx()+'Library ng user:\n'+lib.list);
  if(att&&ex)parts.push('OPEN_BOOK_EXCERPTS (title: '+S.attach.title+'; mga sipi lang, hindi buong libro):\n'+ex);
  if(!native&&turn.sources.length)parts.push('SOURCES (cite as [n]):\n'+turn.sources.map((s,i)=>`[${i+1}] ${s.t} | ${s.u.startsWith('app://')?'(library/notes ng user)':s.u} | ${String(s.s).slice(0,lim.sn)}`).join('\n'));
  else if(native&&turn.sources.length)parts.push('LIBRARY_HITS (do not cite by number):\n'+turn.sources.map(s=>`- ${s.t}: ${s.s}`).join('\n'));
  const hist=[];S.chat.turns.slice(0,-1).slice(-lim.h).forEach(t=>{if(t.q&&t.a){hist.push({role:'user',content:t.q});hist.push({role:'assistant',content:t.a.slice(0,lim.ha)})}});
  const model=c.model||pr.model,base=(c.base||pr.base).replace(/\/$/,''),url=base+pr.path;turn.model=model;
  const headers={'Content-Type':'application/json'};if(c.key)headers.Authorization='Bearer '+c.key;if(c.p==='openrouter'){headers['HTTP-Referer']=location.origin;headers['X-Title']="Guardian's Library"}
  const body={model,stream:true,temperature:0.4,messages:[{role:'system',content:SYS},...hist,{role:'user',content:text+(parts.length?'\n\n=====\n'+parts.join('\n\n'):'')}]};
  if(c.p==='groq'&&/gpt-oss/i.test(model)){body.reasoning_effort='medium';body.include_reasoning=false}
  const meta={res:[],cit:[],ann:[]};let raf=0;
  await stream(url,headers,body,d=>{turn.a+=d;if(!raf)raf=requestAnimationFrame(()=>{raf=0;updateAns(turn)})},j=>{if(j.search_results)meta.res=j.search_results;if(j.citations)meta.cit=j.citations;const ch=j.choices&&j.choices[0],an=ch&&((ch.delta&&ch.delta.annotations)||(ch.message&&ch.message.annotations));if(an)an.forEach(a=>{const u=a.url_citation||a;if(u&&u.url&&!meta.ann.find(x=>x.u===u.url))meta.ann.push({t:u.title||u.url,u:u.url,s:u.content||'',k:'web'})})},S.abort.signal);
  if(native){const w=meta.res.length?meta.res.map(r=>({t:r.title||r.url,u:r.url,s:r.snippet||r.date||'',k:'web'})):meta.cit.length?meta.cit.map(u=>({t:u,u,s:'',k:'web'})):meta.ann;turn.sources=w.concat(turn.sources.filter(x=>x.u.startsWith('app://')))}
 }catch(e){turn.err=friendly(e);if(e&&e.name==='AbortError')turn.err=turn.a?null:'Itinigil mo ang sagot.'}
 finally{const i=turn.a.indexOf('###FOLLOWUPS###');if(i>=0){turn.fu=turn.a.slice(i+15).split('\n').map(x=>x.replace(/^[\s\-*\d.)]+/,'').trim()).filter(x=>x.length>3).slice(0,4);turn.a=turn.a.slice(0,i).trim()}
  turn.state='done';S.busy=false;S.abort=null;setBusy(false);S.chat.updated=Date.now();saveChat();render(false)}
}
// ---------- rendering ----------
const dom=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return ''}};
function srcCard(s,i){const app=s.u.startsWith('app://');return `<a class="ai-src" data-n="${i+1}" ${app?'href="#" data-app="'+E(s.u)+'"':'href="'+E(s.u)+'" target="_blank" rel="noopener"'}><b>${E(s.t)}</b><div class="d"><span class="n">${i+1}</span>${app?'📚 Library mo':E(dom(s.u))}</div></a>`}
function turnHTML(t,i){
 const ns=t.sources.length,last=i===S.chat.turns.length-1;
 const status=t.state==='search'?'🔎 Naghahanap ng mga source':t.state==='book'?'📖 Binabasa ang libro':t.state==='write'?'✍️ Isinusulat ang sagot':'';
 const titles=t.state==='done'&&t.a&&S.lib.length?S.lib.filter(b=>b.title&&b.title.length>3&&t.a.toLowerCase().includes(b.title.toLowerCase())).slice(0,6):[];
 return `<div class="ai-turn" data-i="${i}"><h2 class="ai-q">${E(t.q)}</h2>
 ${ns?`<div class="ai-label">🔗 Mga Source <small>${ns}</small></div><div class="ai-srcs">${t.sources.map(srcCard).join('')}</div>`:''}
 <div class="ai-label">✨ Sagot ${t.model?`<small>${E(t.model)}</small>`:''}${status?`<span class="ai-dots">${status}</span>`:''}</div>
 ${t.nokey?`<div class="ai-err">🔑 Wala pang AI key. Nahanap ko na ang mga source sa itaas. Para magkaroon ng buong sagot, buksan ang ⚙️ at ilagay ang API key. <button data-a="cfg">⚙️ Settings</button></div>`:''}
 <div class="ai-ans">${md(t.a.split('###FOLLOW')[0],ns)}</div>
 ${t.err?`<div class="ai-err">⚠️ ${E(t.err)}</div>`:''}
 ${titles.length?`<div class="ai-bk">${titles.map(b=>`<button data-open="${E(b.id)}">📖 ${E(b.title.slice(0,34))}</button>`).join('')}</div>`:''}
 ${t.state==='done'&&t.a?`<div class="ai-act"><button data-copy="${i}">📋 Kopyahin</button><button data-note="${i}">📝 I-save sa Notes</button>${last?`<button data-regen="${i}">🔄 Ulitin</button>`:''}</div>`:''}
 ${t.fu&&t.fu.length?`<div class="ai-fu">${t.fu.map(f=>`<div data-fu="${E(f)}">↳ ${E(f)}</div>`).join('')}</div>`:''}</div>`}
const HERO=`<div class="ai-hero"><div class="logo">🧑‍🏫</div><h1>Guardian Librarian</h1><p>Punong librarian, secretary sa pagbabasa, at analyst mo. Magtanong tungkol sa kahit anong libro.</p>
<div class="ai-chips">${['Ano ang dapat kong basahin ngayong linggo?','Irekomenda ang mga libro tungkol sa kasaysayan ng Pilipinas','Analisahin ang naka-attach na libro: tema, tauhan at kritisismo','Ano ang mga pinakakontrobersyal na banned na libro at bakit?','Gumawa ng reading plan para matapos ang binabasa ko sa 2 linggo','Gumawa ng 10 tanong na reviewer mula sa mga highlight ko'].map(x=>`<button data-fu="${E(x)}">${E(x)}</button>`).join('')}</div>
<p style="font-size:.8em">Alam ko ang mga banned, censored at kontrobersyal na libro: ano sila, bakit sila ipinagbawal, at saan sila legal na mababasa. Hindi ako magbibigay ng link sa pirated na kopya.</p></div>`;
function render(toEnd){if(!UI)return;const sc=UI.sc;sc.innerHTML=(S.chat&&S.chat.turns.length)?S.chat.turns.map(turnHTML).join(''):HERO;if(toEnd)sc.scrollTop=sc.scrollHeight}
function renderTurn(t){const i=S.chat.turns.indexOf(t),el=UI&&$(`.ai-turn[data-i="${i}"]`,UI.sc);if(!el){render(true);return}const tmp=document.createElement('div');tmp.innerHTML=turnHTML(t,i);el.replaceWith(tmp.firstChild)}
function updateAns(t){const i=S.chat.turns.indexOf(t),el=UI&&$(`.ai-turn[data-i="${i}"] .ai-ans`,UI.sc);if(!el)return;if(t.state==='write'){t.state='write'}el.innerHTML=md(t.a.split('###FOLLOW')[0],t.sources.length);const sc=UI.sc;if(sc.scrollHeight-sc.scrollTop-sc.clientHeight<160)sc.scrollTop=sc.scrollHeight}
function setBusy(b){if(!UI)return;$('[data-a=stop]',UI.el).classList.toggle('hide',!b)}
function autosize(){const ta=UI.ta;ta.style.height='auto';ta.style.height=Math.min(160,ta.scrollHeight)+'px'}
// ---------- modals ----------
function modal(html){const m=document.createElement('div');m.className='ai-modal';m.innerHTML='<div class="ai-mbox">'+html+'</div>';m.onclick=e=>{if(e.target===m)m.remove()};document.body.appendChild(m);return m}
function settings(){const c=cfg();const m=modal(`<h3>⚙️ Settings ng Librarian</h3>
 <label>AI provider</label><select id="aP">${Object.entries(PROV).map(([k,v])=>`<option value="${k}">${E(v.n)}</option>`).join('')}</select><p class="mut" id="aH" style="font-size:.85em"></p>
 <label>API key</label><input id="aK" type="password" autocomplete="off" placeholder="API key" value="${E(c.key)}"><p style="font-size:.8em" class="mut">Naka-save lang sa device/browser mo. Huwag gamitin sa shared na computer. Mas ligtas kung may spending limit ang key. <a id="aL" target="_blank" rel="noopener">Kumuha ng key</a></p>
 <label>Model</label><input id="aM" placeholder="" value="${E(c.model)}">
 <label>Base URL (opsyonal: proxy o custom)</label><input id="aB" placeholder="" value="${E(c.base)}">
 <div class="row2"><input type="checkbox" id="aC" ${c.ctx?'checked':''}><label style="margin:0">Isama ang listahan/progress ng library ko</label></div>
 <div class="row2"><input type="checkbox" id="aW" ${c.web?'checked':''}><label style="margin:0">Maghanap ng source (Wikipedia, Open Library, Google Books)</label></div>
 <p style="font-size:.8em" class="mut">Ipinapadala sa AI provider ang tanong mo at ang mga sipi na pipiliin mong i-attach.</p>
 <div id="aS" class="mut"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="p" id="aSave">💾 I-save</button><button id="aTest">🔧 Subukan</button><button id="aClose">Isara</button></div>`);
 const P=()=>PROV[$('#aP',m).value];$('#aP',m).value=c.p;
 const sync=()=>{const p=P();$('#aM',m).placeholder=p.model||'model name';$('#aK',m).placeholder=p.ph||'sk-...';$('#aB',m).placeholder=p.base||'https://...';$('#aH',m).textContent=p.hint||'';const l=$('#aL',m);l.style.display=p.key?'':'none';l.href=p.key||'#'};sync();$('#aP',m).onchange=sync;
 const get_=()=>({p:$('#aP',m).value,key:$('#aK',m).value.trim(),model:$('#aM',m).value.trim(),base:$('#aB',m).value.trim(),ctx:$('#aC',m).checked,web:$('#aW',m).checked});
 $('#aSave',m).onclick=()=>{setCfg(get_());m.remove()};$('#aClose',m).onclick=()=>m.remove();
 $('#aTest',m).onclick=async()=>{const c2=Object.assign(cfg(),get_());const p=PROV[c2.p];$('#aS',m).textContent='⏳ Sinusubukan…';
  if(!canSend(c2)){$('#aS',m).textContent='❌ Ilagay muna ang API key (o Base URL ng proxy).';return}
  try{let out='';const h={'Content-Type':'application/json'};if(c2.key)h.Authorization='Bearer '+c2.key;if(c2.p==='openrouter'){h['HTTP-Referer']=location.origin;h['X-Title']="Guardian's Library"}
   await stream((c2.base||p.base).replace(/\/$/,'')+p.path,h,{model:c2.model||p.model,stream:true,max_tokens:20,messages:[{role:'user',content:'Sabihin: OK'}]},d=>out+=d,()=>{});
   $('#aS',m).textContent='✅ Gumagana! Sagot: '+out.slice(0,60)}catch(e){$('#aS',m).textContent='❌ '+friendly(e)}}}
async function history(){const list=(await ax('readonly',o=>o.getAll())||[]).sort((a,b)=>b.updated-a.updated);
 const m=modal(`<h3>🕘 Kasaysayan</h3>${list.map(c=>`<div class="ai-fu"><div data-load="${c.id}" style="justify-content:space-between"><span>${E(c.title)}</span><span class="mut" style="font-size:.75em">${new Date(c.updated).toLocaleDateString('fil')}</span></div></div><button data-del="${c.id}" style="min-height:30px;padding:0 10px;font-size:.75em">🗑️</button>`).join('')||'<p class="mut">Wala pa.</p>'}<br><button id="hX">Isara</button>`);
 $('#hX',m).onclick=()=>m.remove();
 m.onclick=async e=>{const l=e.target.closest('[data-load]'),d=e.target.closest('[data-del]');if(l){const c=list.find(x=>x.id===l.dataset.load);S.chat=c;m.remove();render(true)}else if(d){await ax('readwrite',o=>o.delete(d.dataset.del));if(S.chat&&S.chat.id===d.dataset.del){S.chat=null;render()}m.remove();history()}else if(e.target===m)m.remove()}}
// ---------- mount ----------
async function mount(el,opts){opts=opts||{};
 el.innerHTML=`<div class="ai ${opts.mode||'main'}"><div class="ai-scroll"></div><div class="ai-comp"><div class="ai-box"><textarea rows="1" enterkeyhint="send" placeholder="Magtanong sa Librarian…"></textarea><div class="ai-tools"><button data-a="new" title="Bagong usapan">＋ Bago</button><button data-a="hist" title="Kasaysayan">🕘</button><select data-a="book" title="I-attach ang libro para ma-analyze"><option value="">📎 Walang libro</option></select><span class="sp"></span><button data-a="stop" class="hide">⏹ Ihinto</button><button data-a="cfg" title="Settings">⚙️</button></div></div><div class="ai-hint">Enter = ipadala · Shift+Enter = bagong linya</div></div></div>`;
 UI={el,sc:$('.ai-scroll',el),ta:$('textarea',el)};
 const sel=$('[data-a=book]',el);try{if(typeof all==='function'){const bs=(await all('books')).filter(b=>b.blob);S.lib=await all('books');sel.innerHTML='<option value="">📎 Walang libro</option>'+bs.map(b=>`<option value="${E(b.id)}">${E(b.title.slice(0,40))}</option>`).join('')}}catch{}
 const want=opts.book||(S.attach&&S.attach.id);if(want){const b=S.lib.find(x=>x.id===want);if(b){sel.value=b.id;S.attach={id:b.id,title:b.title}}}
 sel.onchange=()=>{const b=S.lib.find(x=>x.id===sel.value);S.attach=b?{id:b.id,title:b.title}:null};
 UI.ta.addEventListener('input',autosize);
 UI.ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();send(UI.ta.value)}});
 $('.ai',el).addEventListener('click',async e=>{const t=e.target;
  const a=t.closest('[data-a]');if(a&&a.tagName==='BUTTON'){const k=a.dataset.a;if(k==='new'){if(S.busy&&S.abort)S.abort.abort();newChat();render();UI.ta.focus()}else if(k==='hist')history();else if(k==='cfg')settings();else if(k==='stop'&&S.abort)S.abort.abort();return}
  const fu=t.closest('[data-fu]');if(fu){UI.ta.value=fu.dataset.fu;autosize();UI.ta.focus();return}
  const op=t.closest('[data-open]');if(op&&typeof openBook==='function'){closeOverlay(true);openBook(op.dataset.open);return}
  const ap=t.closest('[data-app]');if(ap){e.preventDefault();const u=ap.dataset.app;if(u.startsWith('app://book/')&&typeof openBook==='function'){closeOverlay(true);openBook(u.slice(11))}return}
  const ci=t.closest('a.cite');if(ci){const turn=ci.closest('.ai-turn'),s=S.chat.turns[+turn.dataset.i].sources[+ci.dataset.c-1];if(s){if(s.u.startsWith('app://book/')&&typeof openBook==='function'){closeOverlay(true);openBook(s.u.slice(11))}else if(!s.u.startsWith('app://'))window.open(s.u,'_blank','noopener')}return}
  const cp=t.closest('[data-copy]');if(cp){try{await navigator.clipboard.writeText(S.chat.turns[+cp.dataset.copy].a);cp.textContent='✅ Nakopya'}catch{}return}
  const nt=t.closest('[data-note]');if(nt&&typeof put==='function'){const tn=S.chat.turns[+nt.dataset.note];await put('notes',{id:'ai'+uid2(),bookId:S.attach?S.attach.id:null,quote:tn.q,text:tn.a,topic:'Librarian',created:Date.now()});nt.textContent='✅ Na-save';return}
  const rg=t.closest('[data-regen]');if(rg){const tn=S.chat.turns.pop();render();send(tn.q);return}
 });
 render(true);if(!opts.noFocus)setTimeout(()=>UI.ta.focus(),50)}
function openOverlay(prefill){let ov=$('#aiOv');if(!ov){ov=document.createElement('div');ov.id='aiOv';document.body.appendChild(ov)}
 ov.innerHTML='<div class="ai-ovh"><b>🧑‍🏫 Guardian Librarian</b><button id="aiX">✖ Isara</button></div><div id="aiOvBody"></div>';ov.style.display='flex';$('#aiX').onclick=()=>closeOverlay();
 mount($('#aiOvBody'),{mode:'ov',book:(typeof cb!=='undefined'&&cb)?cb.id:null}).then(()=>{if(prefill){UI.ta.value=prefill;autosize();UI.ta.focus()}})}
function closeOverlay(keep){const ov=$('#aiOv');if(ov)ov.style.display='none';if(!keep&&typeof cur!=='undefined'&&cur==='ai')mount(document.getElementById('main'),{mode:'main'})}
// ---------- integration ----------
function init(){
 const nav=$('#nav');if(nav&&!$('[data-t=ai]',nav)){const b=document.createElement('button');b.dataset.t='ai';b.innerHTML='<span>🧑‍🏫</span><small>Librarian</small>';nav.insertBefore(b,nav.children[1]||null)}
 if(typeof go==='function'&&!go._ai){const og=go;const ng=function(t){if(t==='ai'){if(typeof cur!=='undefined')cur='ai';$$('#nav > *').forEach(b=>b.classList.toggle('on',b.dataset.t==='ai'));return mount(document.getElementById('main'),{mode:'main'})}return og(t)};ng._ai=true;window.go=ng}
 const rb=$('#rbar');if(rb&&!$('#rAI')){const b=document.createElement('button');b.id='rAI';b.title='Librarian';b.textContent='🧑‍🏫';b.onclick=()=>openOverlay();rb.appendChild(b)}
 const pop=$('#pop');if(pop&&!$('#pAI')){const b=document.createElement('button');b.id='pAI';b.textContent='🧑‍🏫 Librarian';b.onclick=()=>{const t=(typeof sel==='string'?sel:'').trim();openOverlay(t?'Ipaliwanag at i-analyze ang bahaging ito: “'+t.slice(0,600)+'”':'');pop.classList.remove('show')};pop.appendChild(b)}
}
window.GLAI={mount,openOverlay,send,cfg,setCfg};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
