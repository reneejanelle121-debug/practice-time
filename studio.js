const endpoint='https://ssbsorthitpnlilpbskt.supabase.co', publishable='sb_publishable_yDymlZg9h5q92arsIhOYpQ_P0x-GN86'
let refreshTimer,session='',revision=0,pubRevision=0,writes=Promise.resolve(),failed=false
async function api(path,method='GET',body){
 const headers={apikey:publishable,'Content-Type':'application/json',Prefer:'return=representation'}
 if(session && !path.startsWith("/auth/v1/token")) headers.Authorization='Bearer '+session
 const res=await fetch(endpoint+path,{method,headers,body:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error('Request failed')
 return res.status===204?null:res.json()
}
const route=slot=>'/rest/v1/quiz99?slot=eq.'+slot
async function update(slot,payload,v){
 const rows=await api(route(slot)+'&revision=eq.'+v,'PATCH',{payload,revision:v+1})
 if(rows.length!==1)throw Error('Refresh required')
 return v+1
}
function persist(){
 if(!session){try{localStorage.setItem(key,JSON.stringify(data))}catch{warn()}return}
 const copy=structuredClone(data);delete copy.live
 writes=writes.then(async()=>{if(!failed)revision=await update('owner',copy,revision)}).catch(()=>{failed=true;$('note').textContent='Private save failed. Download a backup before signing in again. Check for another open session.'})
}
function addCards(rows){
 bank.length=builtIn
 for(const row of rows){
 const {t,d,q,a,b,c,why,reading,author,title,url}=row
 if(!Number.isInteger(t)||!topics[t]||![0,1,2].includes(d)||!/^https:\/\//i.test(url))throw Error()
 const ref=[author,title,url].map(esc)
 bank.push({subject:ref[2],id:bank.length,t,d,q:esc(q),a:esc(a),b:esc(b),c:esc(c),why:esc(why)+"<br><br>"+esc(reading),reading:esc(reading),ref})
 }
}
async function boot(){
 if(endpoint)try{
 const [r]=await api(route('published'));addCards(r.payload);pubRevision=r.revision
 }catch{view('<h2>Question bank unavailable</h2><button onclick="location.reload()">Retry</button>');return}
 soundLabel();home()
}
function login(){
 if(!endpoint){view('<section><strong>Private studio</strong><h2>Sign-in pending setup</h2><p>The private database is not connected. Guest play is available in the lobby.</p><button onclick="home()">Lobby</button></section>');return}
 view(`<section><strong>Private studio / Meganoti</strong><h2>Sign in</h2><form onsubmit="signin(event)"><input required type=email placeholder="Email" name=email autocomplete=username> <input required type=password name=password placeholder="Password" autocomplete=current-password> <button class=go>Sign in</button></form><p id=msg></p></section>`)
}
async function signin(e){
 e.preventDefault();const form=e.target,body=Object.fromEntries(new FormData(form));form.reset()
 document.querySelector('nav').inert=true;view('<p>Checking access…</p>')
 try{
 const auth=await api('/auth/v1/token?grant_type=password','POST',body)
 remember(auth)
 const [r]=await api(route('owner'));if(!r){session='';throw Error()}
 revision=r.revision
 data=r.payload.players?r.payload:fresh()
 upgrade(data);data.players[0].name='Meganoti';data.drafts??=[];data.live??=[]
 const [published]=await api(route('published'))
 pubRevision=published.revision;data.live=published.payload
 addCards(data.live)
 P=data.players;g=data.g;n=1
 $('studio').textContent='Studio';$('lock').hidden=false;soundLabel();studio()
 }catch{if(session){location.reload();return}login();$('msg').textContent='Sign-in failed or account lacks studio access.'}finally{document.querySelector('nav').inert=false}
}
function remember(auth){
 session=auth.access_token
 clearTimeout(refreshTimer)
 refreshTimer=setTimeout(async()=>{
  try{remember(await api('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:auth.refresh_token}))}
  catch{failed=true;$('note').textContent='Session expired. Save a private backup, then sign in again.'}
 },Math.max(60,(auth.expires_in||3600)-180)*1000)
}
async function lock(){
 clearTimeout(refreshTimer)
 document.querySelector('nav').inert=true;view('<p>Closing studio…</p>');await writes
 try{await api('/auth/v1/logout?scope=local','POST')}catch{}
 location.reload()
}
const fields={author:'Authors and year',title:'Study and section',url:'HTTPS source URL',reading:'Study notes for evidence only',q:'Question',a:'Correct answer',b:'Alternative B',c:'Alternative C',why:'Explanation'}
function studio(){
 if(!session)return login()
 const drafts=data.drafts
 view(`<strong>Private / Meganoti</strong><h2>Research studio</h2><section><div class=row><strong>Start new game clicks</strong><button class=push onclick="loadStarts()">Refresh</button></div><div id=totals aria-live=polite>Loading…</div><small>Pacific time • Repeat starts count • No individual tracking</small><p>Use these links for future shares</p><button onclick="copyChannel(this,'instagram')">Copy Instagram link</button> <button onclick="copyChannel(this,'tiktok')">Copy TikTok link</button></section><div class=row><button onclick="archive(0)">My archive</button><button onclick="backup()">Private backup ↓</button><button class=go onclick="edit()">+ Add research</button></div>
 <p>${bank.length} published questions • ${drafts.filter(r=>r.status==='Pending').length} awaiting review</p>
 ${drafts.map((r,i)=>`<article><strong>${topics[r.t]} / ${esc(r.status)}</strong><h3>${esc(r.q)}</h3><p>${esc(r.reading)}</p><p>${esc(r.a)} — ${esc(r.why)}</p><a href="${esc(r.url)}" target=_blank rel=noreferrer>${esc(r.author)} • ${esc(r.title)}</a><div class=row><button onclick="edit(${i})">Edit</button><button onclick="review(${i},'Rejected')">Reject</button>${r.status==='Approved'?'<button class=go onclick="publishCard('+i+')">Publish publicly</button>':'<button onclick="review('+i+',&quot;Approved&quot;)">Approve</button>'}</div></article>`).join('')}
 <details><summary>Published bank</summary>${bank.map(x=>`<p>${topics[x.t]} · ${tiers[x.d]} · ${x.q} <button onclick="evidence(${x.id})">Evidence</button></p>`).join('')}</details>`)
 loadStarts()
}
function edit(i=data.drafts.length){
 const r=data.drafts[i]||{}
 view(`<section><h2>Research draft</h2><form onsubmit="draft(event,${i})"><select name=t>${topics.map((t,j)=>`<option value=${j} ${r.t===j?'selected':''}>${t}</option>`).join('')}</select><select name=d>${tiers.map((t,j)=>`<option value=${j} ${r.d===j?'selected':''}>${t}</option>`).join('')}</select>${Object.entries(fields).map(([k,v])=>`<p><label>${v}<textarea required maxlength=2500 name=${k}>${esc(r[k]||'')}</textarea></label></p>`).join('')}<button class=go>Save for review</button> <button type=button onclick="studio()">Cancel</button></form></section>`)
}
function draft(e,i){
 e.preventDefault();const r=Object.fromEntries(new FormData(e.target))
 for(const k in r)r[k]=r[k].trim()
 if(Object.values(r).some(v=>!v)||!/^https:\/\/\S+$/i.test(r.url)||!URL.canParse(r.url)||new Set([r.a,r.b,r.c]).size!==3)return alert('Use a valid HTTPS link, fill all fields and supply three different answers.')
 r.t=Number(r.t);r.d=Number(r.d);data.drafts[i]=r;review(i,'Pending')
}
function review(i,status){data.drafts[i].status=status;save();studio()}
async function publishCard(i){
 const r=data.drafts[i]
 if(r.status!=='Approved'||!confirm('Publish this question, answers, reading and citation to everyone?'))return
 const item=Object.fromEntries(['t','d',...Object.keys(fields)].map(k=>[k,r[k]]))
 if(bank.some(x=>x.q.toLowerCase()===esc(item.q).toLowerCase()||[x.a,x.b,x.c].sort().join('|')===[item.a,item.b,item.c].map(esc).sort().join('|')))return alert('Already published.')
 view('<p>Publishing…</p>');await writes
 try{
 if(failed)throw Error()
 const list=[...data.live,item]
 pubRevision=await update('published',list,pubRevision)
 data.live=list;addCards(list);data.drafts.splice(i,1);save()
 }catch{$('note').textContent='Could not verify publication. Sign in again to check the published bank.'}
 studio()
}
function backup(){
 const link=document.createElement('a');link.download='Meganoti-private.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
boot()


function countStart(){
 const tag=new URLSearchParams(location.search).get('via')
 const channel_name=['instagram','tiktok'].includes(tag)?tag:'direct'
 fetch(endpoint+'/rest/v1/rpc/quiz99_start',{method:'POST',headers:{apikey:publishable,'Content-Type':'application/json'},body:JSON.stringify({channel_name}),keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})
}
async function copyChannel(b,name){
 const link='https://reneejanelle121-debug.github.io/practice-time/?via='+name
 try{await navigator.clipboard.writeText(link);b.textContent='Copied '+name+' link'}catch{prompt('Copy link',link)}
}
async function loadStarts(){
 const panel=$('totals');if(!session||!panel)return
 try{
 let rows=[]
 for(let i=0;;i+=500){
 const batch=await api('/rest/v1/quiz99_starts?select=day,channel,clicks&order=day.desc,channel.asc&offset='+i+'&limit=500')
 rows.push(...batch);if(batch.length<500)break
 }
 if(!session||panel!==$('totals'))return
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Los_Angeles'}).format(new Date())
 const start=new Date(today+'T12:00Z');start.setUTCDate(start.getUTCDate()-6)
 const week=start.toISOString().slice(0,10)
 const sum=filter=>rows.filter(filter).reduce((v,x)=>v+Number(x.clicks),0).toLocaleString()
 panel.innerHTML=`<h2 style="color:#cbff40">${sum(()=>true)} total</h2><p>Today ${sum(x=>x.day===today)} · Last 7 days ${sum(x=>x.day>=week)}</p><p>Instagram ${sum(x=>x.channel==='instagram')} · TikTok ${sum(x=>x.channel==='tiktok')} · Untagged ${sum(x=>x.channel==='direct')}</p>`+weekly(rows,today)
 }catch{panel.textContent='Counts unavailable. Refresh or sign in again.'}
}

function weekly(rows,today){
 const days=Array.from({length:7},(_,i)=>{const d=new Date(today+'T12:00Z');d.setUTCDate(d.getUTCDate()-6+i);return d.toISOString().slice(0,10)})
 const totals=days.map(d=>rows.reduce((n,r)=>n+(r.day===d?Number(r.clicks):0),0)),max=Math.max(1,...totals)
 return '<details open><summary>Daily starts · Pacific time</summary>'+days.map((d,i)=>'<div style="display:grid;grid-template-columns:4em 1fr 4em;gap:.6em;align-items:center;margin:.5em 0"><span>'+d.slice(5)+'</span><span style="border-radius:6px;background:#302e43"><span style="display:block;height:12px;border-radius:6px;background:#39ebff;width:'+totals[i]/max*100+'%"></span></span><b>'+totals[i]+'</b></div>').join('')+'</details>'
}
