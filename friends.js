/* Friends leagues: one shared copy of the league lives in a small online database, and every browser follows it.
   Put your own database address between the quotes to turn it on. */
const FRIENDS_DB='https://fantasy-5ff59-default-rtdb.firebaseio.com';
const Net=(()=>{
  const base=FRIENDS_DB.trim().replace(/\/+$/,''),ok=/^https:\/\/[a-z0-9.-]+\.(firebaseio\.com|firebasedatabase\.app)$/i.test(base)||/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base),u=(c,p='')=>`${base}/leagues/${c}/st${p}.json`;
  const req=async(url,o)=>{const a=new AbortController(),t=setTimeout(()=>a.abort(),12000);try{return await fetch(url,{cache:'no-store',...o,signal:a.signal})}finally{clearTimeout(t)}};
  return{on:ok,
    async get(c){const r=await req(u(c));if(!r.ok)throw Error('get '+r.status);const d=await r.json();return d&&typeof d.s==='string'?d:null},
    // the database only accepts version n+1, so two people can never overwrite each other
    async put(c,v,s){const r=await req(u(c),{method:'PUT',body:JSON.stringify({v,s})});if(r.ok)return true;if(r.status===401||r.status===403)return false;throw Error('put '+r.status)},
    // one week of a made-up season. It can only be written once, so nobody can reroll it
    async getW(c,w){const r=await req(`${base}/leagues/${c}/wk/${w}.json`);if(!r.ok)throw Error('week '+r.status);const d=await r.json();return typeof d==='string'?d:null},
    async putW(c,w,s){const r=await req(`${base}/leagues/${c}/wk/${w}.json`,{method:'PUT',body:JSON.stringify(s)});if(r.ok)return true;if(r.status===401||r.status===403)return false;throw Error('week '+r.status)},
    watch(c,cb){let es=null,dead=false,quiet=0;const poll=setInterval(async()=>{if(document.hidden||dead)return;if(es&&es.readyState===1&&++quiet%6)return;try{const r=await req(u(c,'/v'));if(r.ok)cb(await r.json())}catch(e){}},4000);
      const open=()=>{if(dead||typeof EventSource==='undefined')return;try{es=new EventSource(u(c,'/v'));es.addEventListener('put',e=>{quiet=0;try{cb(JSON.parse(e.data).data)}catch(x){}})}catch(e){}};open();
      return()=>{dead=true;clearInterval(poll);es&&es.close()}}}})();
const newCode=()=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint8Array(12));return[...r].map(x=>a[x%a.length]).join('')},codeOk=c=>/^[A-Z0-9]{12}$/.test(c||'');
const myId=(()=>{let id='';try{id=localStorage.getItem('sundayhq-me')||''}catch(e){}if(!/^[a-z0-9]{16}$/.test(id)){id=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>'abcdefghijklmnopqrstuvwxyz0123456789'[x%36]).join('');try{localStorage.setItem('sundayhq-me',id)}catch(e){}}return id})();
// this browser may have gone by another id before its owner signed in
const myOld=(()=>{try{const l=JSON.parse(localStorage.getItem('sundayhq-ids'));return Array.isArray(l)?l.filter(x=>/^[a-z0-9]{16}$/.test(x)):[]}catch(e){return[]}})(),isMe=u=>u===myId||myOld.includes(u);
// team pictures are small copies made on the owner's device, never links to somewhere else
const picOk=(s,n=4200)=>typeof s==='string'&&s.length<=n&&/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+\/]{40,}={0,2}$/.test(s);
/* What gets shared is only what can't be worked out: picks, rosters, lineups, results. Every stat is rebuilt from the real season. */
const LOCAL=['me','lineup','pts','tot','gl','pj','lines','opp','bye','inj','queue','offers','news','pre','preW','awk','awd','fa','tr','trs','gv','rs','lid','big','once','bx','talent','land','fit','hurts'];
function packLeague(){const o={...S};if(S.me>=0){o.hl={...S.hl,[S.me]:S.lineup};o.per={...S.per,[S.me]:{fa:S.fa,tr:S.tr,trs:S.trs,gv:S.gv}}}for(const k of LOCAL)delete o[k];return JSON.stringify(o)}
function unpackLeague(s,code){
  const o=JSON.parse(s),fk=o.fk===1;if(RM===fk)usePool(!fk);const I=x=>Number.isInteger(x)&&x>=0&&x<P.length,T=x=>Number.isInteger(x)&&x>=0&&x<o.n,str=(x,n)=>String(x??'').slice(0,n),ids=l=>(Array.isArray(l)?l:[]).filter(I);
  if(!(Number.isInteger(o.n)&&o.n>=8&&o.n<=32)||!o.mp||!Array.isArray(o.teams)||o.teams.length!==o.n||!['draft','season','done'].includes(o.phase)||!Number.isInteger(o.week)||o.week<1||o.week>19)throw Error('bad league');
  if(!['PPR','Half','Standard'].includes(o.scoring))o.scoring='PPR';if(![5,6].includes(o.ptd))delete o.ptd;if(![.5,1].includes(o.tep))delete o.tep;o.brd=o.brd==='pre'?'pre':'now';o.picks=ids(o.picks);o.teams.forEach(t=>{t.name=str(t.name,24);t.roster=ids(t.roster);t.style=+t.style||0});
  const h={};for(const k in o.mp.h){const x=o.mp.h[k];if(T(+k)&&x)h[k]={u:isMe(str(x.u,16))?myId:str(x.u,16),lg:Number.isInteger(x.lg)&&LOGOS[x.lg]?x.lg:null,lc:/^#[0-9a-f]{6}$/i.test(x.lc)?x.lc:null,...(x.nop?{nop:1}:picOk(x.pic)?{pic:x.pic}:{})}}
  o.mp={code,host:isMe(str(o.mp.host,16))?myId:str(o.mp.host,16),h,lob:o.mp.lob?1:0,...(o.mp.dg&&Number.isInteger(o.mp.dg.s)&&DGAMES.some(x=>x[0]===o.mp.dg.g)?{dg:{g:o.mp.dg.g,s:o.mp.dg.s}}:{}),clk:Math.max(20,Math.min(300,+o.mp.clk||90)),rd:o.mp.rd||{},tr:(Array.isArray(o.mp.tr)?o.mp.tr:[]).slice(-20).filter(x=>x&&T(x.a)&&T(x.b)).map(x=>({id:str(x.id,12),a:x.a,b:x.b,give:ids(x.give),get:ids(x.get)}))};
  (o.results||[]).forEach(R=>R&&R.forEach(r=>{r.sl=SLOTS}));o.log=(o.log||[]).slice(0,250).map(l=>({w:+l.w||1,x:str(l.x,300),m:0}));
  const old=S;S=o;if(fk){delete S.rm;delete S.rt;delete S.nopo;S.fk=1;S.y=2;S.v=2;S.fit=1;S.np=Math.min(P.length,Math.max(400,+S.np||P.length))}else{S.rm=1;delete S.fk;S.opp=REAL.opp;S.bye={...REAL.bye}}S.inj={};S.pts={};S.tot={};S.gl={};S.pj={};S.lines={};S.news=[];S.talent={};S.land={};S.lid='mp-'+code;S.hl=S.hl||{};S.per=S.per||{};S.awd=1;
  S.me=+(Object.keys(h).find(k=>h[k].u===myId)??-1);const me=S.me,p=S.per[me]||{};Object.assign(S,{fa:ids(p.fa),tr:+p.tr||0,trs:str(p.trs,120),gv:Array.isArray(p.gv)?p.gv:[],queue:old&&old.lid===S.lid?old.queue||[]:[],lineup:me>=0?slots().map((_,i)=>{const x=(S.hl[me]||[])[i];return S.teams[me].roster.includes(x)?x:null}):[]});
  if(me>=0)S.log.forEach(l=>{if(l.x.includes(S.teams[me].name))l.m=1});
  S.offers=S.mp.tr.filter(x=>x.b===me&&x.give.every(i=>S.teams[x.a].roster.includes(i))&&x.get.every(i=>S.teams[me].roster.includes(i))).map(x=>({t:x.a,give:x.get,get:x.give,id:x.id}));
  if(S.rt){S.rt=1;S.w0=+S.w0||1}S.lw=fk?17:Math.max(1,Math.min(18,+S.lw||17));if(fk)return Fk.rebuild();realPpg();calcBoard();if(S.phase!=='draft')rebuild();else if(S.rt){const w=S.week;S.week=S.w0;setOuts(1);S.week=w}}
// replay the real weeks so every stat page, projection and game log is there
function rebuild(){const end=S.week,ph=S.phase;S.pts={};S.tot={};S.gl={};S.pj={};S.lines={};S.talent=S.talent||{};for(let w=1;w<end&&w<=LW();w++){S.week=w;if(w>REAL.last){for(const p of P)(S.pts[p.id]=S.pts[p.id]||[])[w]=null;continue}setOuts(1);for(const p of P)(S.pj[p.id]=S.pj[p.id]||[])[w]=+proj(p,w).toFixed(1);const W=playReal(w);S.lines={};for(const p of P){const a=S.pts[p.id]=S.pts[p.id]||[];if(!W.on[p.id]){a[w]=null;continue}const x=W.pts(p),st=W.L[p.id];a[w]=x;S.lines[p.id]=say1(p,st);const T=S.tot[p.id]=S.tot[p.id]||{g:0,fp:0};T.g++;T.fp=+(T.fp+x).toFixed(1);for(const q in st)T[q]=(T[q]||0)+st[q];(S.gl[p.id]=S.gl[p.id]||{})[w]=GL[p.pos].map(q=>st[q]||0)}}
  S.week=end;S.phase=ph;setOuts(1);S.news=[];if(end>1){const w=end-1;S.preW=w;S.pre={};for(const p of P)S.pre[p.id]=(S.pj[p.id]||[])[w]||0}}

/* Made-up seasons. The schedule and every week's box scores are rolled by one browser, saved online once, and everyone
   builds the same season from them. Nothing here is trusted until it has been checked number by number. */
const Fk={c:null,W:{},
  use(c){if(Fk.c!==c){Fk.c=c;Fk.W={}}},
  world(){const o=[];for(let w=1;w<=17;w++)o.push(Object.entries(S.opp[w]).filter(x=>x[1][0]==='v').map(([h,a])=>h+'@'+a.slice(3)).join(' '));return JSON.stringify({np:S.np,o,b:S.bye,l:S.land,t:S.talent})},
  clean0(s){const d=JSON.parse(s),opp=[],bye={},land={},tal={},T=t=>typeof t==='string'&&Object.hasOwn(NFL,t);if(!Array.isArray(d.o)||d.o.length!==17)throw Error('bad schedule');
    d.o.forEach((l,i)=>{const m=opp[i+1]={};String(l).split(' ').forEach(g=>{const[h,a]=g.split('@');if(!T(h)||!T(a)||m[h]||m[a])throw Error('bad schedule');m[h]='vs '+a;m[a]='at '+h})});
    for(const t in NFL){const b=+(d.b||{})[t];if(Number.isInteger(b)&&b>0&&b<18)bye[t]=b}
    for(const p of P)if(p.id<d.np){const t=+(d.t||{})[p.id];tal[p.id]=t>=.4&&t<=2?t:1;if(p.col&&!p.gone){const l=(d.l||{})[p.id];if(!T(l))throw Error('bad rookie');land[p.id]=l}}
    return{opp,bye,land,tal}},
  // id, points in tenths, then the stat line. After the bar: who got hurt and how
  pack(W,hurt){return Object.keys(W.on).map(i=>[i,Math.round(W.pts(P[i])*10),...GL[P[i].pos].map(k=>W.L[i][k]||0)].join()).join(';')+'|'+hurt.map(([i,h])=>i+','+HURT.indexOf(h)).join(';')},
  clean(s){if(!/^[-\d,;]+\|[\d,;]*$/.test(s))throw Error('bad week');const[a,b]=s.split('|'),R=[],H=[];for(const r of a.split(';')){const v=r.split(',').map(Number),p=P[v[0]];if(!p||v.length!==2+GL[p.pos].length||!v.every(x=>Number.isInteger(x)&&Math.abs(x)<9999))throw Error('bad week');R.push(v)}
    if(b)for(const r of b.split(';')){const[i,k]=r.split(',').map(Number);if(P[i]&&HURT[k])H.push([i,HURT[k]])}return{R,H}},
  play(w){const d=Fk.W[w],on={},L={},X={};if(!d)throw Error('no week '+w);for(const[i,x,...v]of d.R){const p=P[i];on[i]=p;X[i]=x/10;L[i]={};GL[p.pos].forEach((k,j)=>L[i][k]=v[j])}return{on,L,M:{},derive(){},pts:p=>X[p.id],hurt:d.H}},
  put(w,s){if(!RM)Fk.W[w]=w?Fk.clean(s):Fk.clean0(s)},
  // make sure every finished week is on hand before the league opens
  async need(d,c){const o=JSON.parse(d.s);if(o.fk!==1)return;Fk.use(c);const l=[];for(let w=0;w<Math.min(18,o.week);w++)if(!Fk.W[w])l.push(w);if(!l.length)return;const got=await Promise.all(l.map(w=>Net.getW(c,w)));if(Fk.c!==c)return;if(got.some(x=>x==null))throw Error('missing week');if(RM)usePool(false);l.forEach((w,i)=>Fk.put(w,got[i]))},
  // the week about to be played: use the saved one, or roll it and save it
  async ready(w){const c=Fk.c;if(Fk.W[w])return true;let s=await Net.getW(c,w);if(s==null){if(!S||!S.fk||S.week!==w||Mp.code!==c)return false;const W=playAll(w),mine=Fk.pack(W,rollHurt(W.on));s=await Net.putW(c,w,mine)?mine:await Net.getW(c,w)}if(s==null)throw Error('week not saved');if(Fk.c!==c||!S||!S.fk)return false;Fk.put(w,s);return true},
  rebuild(){const o=Fk.W[0],end=S.week;if(!o)throw Error('no schedule');S.opp=o.opp;S.bye={...o.bye};S.land={...o.land};S.talent={...o.tal};S.inj={};S.news=[];S.hurts=[];buildMates();calcBoard();if(S.phase==='draft')return;
    for(let w=1;w<end&&w<=17;w++){S.week=w;S.news=[];for(const p of P)if(live(p))(S.pj[p.id]=S.pj[p.id]||[])[w]=+proj(p,w).toFixed(1);const W=Fk.play(w);S.lines={};
      for(const p of P){if(!live(p))continue;const a=S.pts[p.id]=S.pts[p.id]||[];if(!W.on[p.id]){a[w]=null;continue}const x=W.pts(p),st=W.L[p.id];a[w]=x;S.lines[p.id]=say1(p,st);const T=S.tot[p.id]=S.tot[p.id]||{g:0,fp:0};T.g++;T.fp=+(T.fp+x).toFixed(1);for(const q in st)T[q]=(T[q]||0)+st[q];(S.gl[p.id]=S.gl[p.id]||{})[w]=GL[p.pos].map(q=>st[q]||0)}
      for(const[i,h]of W.hurt){S.inj[i]={k:h[0],until:w+h[1]};S.hurts.push([w,i,h[0],h[1]]);const t=owner(i);if(t>=0&&(tv(P[i])>9||t===S.me))S.news.push([i,h[0],h[1],t])}}
    S.week=end;if(end>1){S.preW=end-1;S.pre={};for(const p of P)S.pre[p.id]=(S.pj[p.id]||[])[end-1]||0}}};
