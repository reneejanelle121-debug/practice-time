const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const html=fs.readFileSync(process.argv[2]||'index.html','utf8')
let code=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n')
const web=html.includes('studio.js?')
if(web)code+=fs.readFileSync('studio.js','utf8').replace(/^boot\(\)\s*$/m,'')
const elements={},storage={},requests=[]
const ctx={assert,console,web,requests,URL,URLSearchParams,structuredClone,location:{search:''},
fetch:async(url,o)=>{requests.push({url,...o});return {ok:true,status:204}},
window:{scrollTo(){}},document:{addEventListener(){},getElementById(id){return elements[id]??={value:'guest',showModal(){}}}},
localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}}
vm.runInNewContext(code+'\n;('+run.toString()+')()',ctx)
function run(){
 const unique=fn=>assert.equal(new Set(bank.map(fn)).size,bank.length)
 unique(x=>x.q.trim().toLowerCase());unique(x=>[x.a,x.b,x.c].sort().join('|'));unique(x=>x.a)
 for(const x of bank){
 assert.equal(bank[x.id],x);assert(x.q.endsWith('?')&&x.why&&x.a&&x.b&&x.c);assert.equal(new Set([x.a,x.b,x.c]).size,3)
 evidence(x.id);assert(x.subject.startsWith('https://'));assert($('proof').innerHTML.includes('href="'+x.subject+'"'))
 }
 for(let t=0;t<9;t++)for(let d=0;d<3;d++){
 const subset=bank.filter(x=>x.t===t&&x.d===d);assert(subset.length>=17);assert(new Set(subset.map(x=>x.subject)).size>=6)
 }
 const old={edition:3,players:[{log:[{id:316}],due:{316:4}}],g:{hist:[[316]],card:{id:316}},deck:[316]}
 upgrade(old);upgrade(old);assert.equal(old.g.card.id,-2316);assert.equal(old.players[0].due[-2316],4);assert.equal(old.players[0].log[0].id,-2316)
 const clean=structuredClone(data);function reset(size){data=structuredClone(clean);upgrade(data);P=data.players;g=null;n=size;home();start()}
 for(const size of [1,2,3,4]){
 reset(size)
 const seen=new Set()
 for(let k=0;k<bank.length;k++){
 const z=g.card,x=bank[z.id],p=P[k%size]
 assert(!seen.has(x.id));seen.add(x.id)
 answer(z.opts.indexOf(x.a));answer(0)
 assert.equal(p.log.at(-1).id,x.id);assert(p.log.at(-1).ok);assert.equal(p.log.length,1+Math.floor(k/size))
 advance()
 if(g.turn===10*size){assert(g.scores.every(s=>s===10));g.level++;g.turn=0;g.scores.fill(0);play()}
 }
 console.log(size+' players, '+seen.size+' unique cards')
 reset(size)
 let first=g.card.id
 for(let k=0;k<=4*size;k++){
 const z=g.card,c=z.opts.indexOf(bank[z.id].a)
 if(k===4*size)assert(z.retry&&z.id===first)
 else if(k)assert.notEqual(z.id,first)
 answer(k?c:(c+1)%3);advance()
 }
 assert(P.every(p=>!Object.keys(p.due).length));assert(P[0].log.at(-1).retry);assert(!P[0].log[0].ok)
 for(let p of P.slice(1,size))assert(!p.log.some(l=>l.id===first))
 assert.equal(JSON.parse(localStorage.getItem(key)).g.card.id,g.card.id)
 }
 if(web){
 assert.equal(requests.length,0);assert.equal(($('screenBox').innerHTML.match(/countStart\(/g)||[]).length,0)
 home();assert($('screenBox').innerHTML.includes('start();countStart()'))
 for(let tag of ['instagram','tiktok','unknown','']){
 location.search='?via='+tag;countStart();let r=requests.at(-1)
 assert.equal(r.body,JSON.stringify({channel_name:['instagram','tiktok'].includes(tag)?tag:'direct'}))
 assert.equal(r.credentials,'omit');assert.equal(r.referrerPolicy,'no-referrer');assert(!r.headers.Authorization)
 }
 assert.equal(requests.length,4);assert(weekly([{day:'2026-01-01',clicks:12}],'2026-01-02').includes('<b>12</b>'))
 }
 console.log('Passed evidence, migration, logs, retries and persistence'+(web?' plus simulated analytics':''))
}


