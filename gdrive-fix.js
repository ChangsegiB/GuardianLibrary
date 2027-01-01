/* Guardian's Library - Google Drive backup fix.
   Ilagay sa parehong folder ng index.html, tapos idagdag sa index.html bago ang </body>:
   <script src="gdrive-fix.js"></script> */
(function(){
 const SC='https://www.googleapis.com/auth/drive.appdata';
 let gisReady=null,tokExp=0;
 const load=()=>gisReady||(gisReady=new Promise((res,rej)=>{
  if(window.google&&google.accounts&&google.accounts.oauth2)return res();
  const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;
  s.onload=res;s.onerror=()=>{gisReady=null;rej(new Error('Walang internet o hinarang ang Google login script.'))};document.head.appendChild(s)}));
 window.gisLoad=load;
 const MSG={
  popup_closed:'Isinara ang login window bago natapos. Subukan ulit at tapusin ang login.',
  popup_failed_to_open:'Pinigilan ng browser ang login window. Payagan ang pop-ups para sa site na ito, tapos subukan ulit.',
  access_denied:'Tinanggihan ang access. Kung "Testing" ang status ng app mo sa Google Cloud, idagdag ang Gmail na ginagamit mo sa Test users (OAuth consent screen / Audience).',
  invalid_client:'Mali ang Client ID. Siguraduhing "Web application" ang uri at kopyahin nang buo.',
  invalid_request:'Hindi wasto ang request. Suriin ang Client ID at ang Authorized JavaScript origins.'};
 const gErr=(c,d)=>MSG[c]||('Error: '+c+(d?' - '+d:''));
 window.driveAuth=function(){
  const id=(localStorage.cid||'').trim();
  if(!id)return Promise.reject('Ilagay muna ang Google Client ID.');
  if(tok&&Date.now()<tokExp)return Promise.resolve();
  if(!(window.google&&google.accounts&&google.accounts.oauth2))return Promise.reject('Hindi pa na-load ang Google login. Hintayin ang ilang segundo at subukan ulit (kailangan ng internet).');
  return new Promise((res,rej)=>{
   const c=google.accounts.oauth2.initTokenClient({client_id:id,scope:SC,
    callback:r=>{
     if(r.error)return rej(gErr(r.error,r.error_description));
     if(!google.accounts.oauth2.hasGrantedAllScopes(r,SC))return rej('Hindi na-check ang pahintulot sa Drive sa login window. Ulitin, at i-check ang lahat ng pahintulot.');
     tok=r.access_token;tokExp=Date.now()+((+r.expires_in||3000)*1000)-60000;res()},
    error_callback:e=>rej(gErr(e.type,e.message))});
   c.requestAccessToken({prompt:''})})};
 window.dErr=async function(r){
  const t=await r.text();
  if(r.status===401){tok=null;return 'Nag-expire o hindi tanggap ang login. Pindutin ulit ang button.'}
  if(/accessNotConfigured|has not been used|SERVICE_DISABLED/.test(t))return 'Naka-off ang Google Drive API sa project mo. I-enable ito: Google Cloud Console > APIs & Services > Library > Google Drive API > Enable.';
  if(r.status===403&&/insufficient|scope/i.test(t)){tok=null;return 'Kulang ang pahintulot. Mag-login ulit at i-check ang pahintulot sa Drive.'}
  return 'Drive error '+r.status+': '+t.slice(0,180)};
 const H=()=>({Authorization:'Bearer '+tok});
 window.driveFind=async function(){
  const r=await fetch('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&fields=files(id,modifiedTime)&q='+encodeURIComponent("name='guardians-backup.zip'"),{headers:H()});
  if(!r.ok)throw await dErr(r);return (await r.json()).files?.[0]};
 window.driveUp=async function(blob){
  const ex=await driveFind(),bd='gl'+Date.now(),meta=JSON.stringify(ex?{}:{name:'guardians-backup.zip',parents:['appDataFolder']});
  const body=new Blob([`--${bd}\r\nContent-Type: application/json\r\n\r\n${meta}\r\n--${bd}\r\nContent-Type: application/zip\r\n\r\n`,blob,`\r\n--${bd}--`]);
  const r=await fetch(ex?`https://www.googleapis.com/upload/drive/v3/files/${ex.id}?uploadType=multipart`:'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',{method:ex?'PATCH':'POST',headers:{...H(),'Content-Type':'multipart/related; boundary='+bd},body});
  if(!r.ok)throw await dErr(r)};
 window.driveDown=async function(){
  const f=await driveFind();if(!f)throw 'Walang backup sa Google Drive.';
  const r=await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media`,{headers:H()});
  if(!r.ok)throw await dErr(r);return r.blob()};
 const oc=window.cloud;
 window.cloud=function(){
  load().catch(()=>{});oc();
  const up=document.getElementById('dUp');if(!up)return;const row=up.parentElement;
  row.insertAdjacentHTML('beforebegin','<p class="mut">📍 Origin ng site na ito (ito ang ilalagay sa <i>Authorized JavaScript origins</i>): <b>'+location.origin+'</b></p>');
  row.insertAdjacentHTML('afterend','<div class="row" style="margin-top:8px"><button id="dTest">🔧 Subukan ang login</button></div>');
  document.getElementById('dTest').onclick=async()=>{
   try{localStorage.cid=document.getElementById('cid').value.trim();stat('🔑 Sinusubukan…');await driveAuth();await driveFind();stat('✅ Gumagana ang login at ang Google Drive!')}
   catch(e){stat('❌ '+(typeof e==='string'?e:(e&&e.message)||JSON.stringify(e)))}}};
})();
