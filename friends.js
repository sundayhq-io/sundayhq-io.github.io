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
    watch(c,cb){let es=null,dead=false,quiet=0;const poll=setInterval(async()=>{if(document.hidden||dead)return;if(es&&es.readyState===1&&++quiet%6)return;try{const r=await req(u(c,'/v'));if(r.ok)cb(await r.json())}catch(e){}},4000);
      const open=()=>{if(dead||typeof EventSource==='undefined')return;try{es=new EventSource(u(c,'/v'));es.addEventListener('put',e=>{quiet=0;try{cb(JSON.parse(e.data).data)}catch(x){}})}catch(e){}};open();
      return()=>{dead=true;clearInterval(poll);es&&es.close()}}}})();
const newCode=()=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint8Array(12));return[...r].map(x=>a[x%a.length]).join('')},codeOk=c=>/^[A-Z0-9]{12}$/.test(c||'');
const myId=(()=>{let id='';try{id=localStorage.getItem('sundayhq-me')||''}catch(e){}if(!/^[a-z0-9]{16}$/.test(id)){id=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>'abcdefghijklmnopqrstuvwxyz0123456789'[x%36]).join('');try{localStorage.setItem('sundayhq-me',id)}catch(e){}}return id})();
/* What gets shared is only what can't be worked out: picks, rosters, lineups, results. Every stat is rebuilt from the real season. */
const LOCAL=['me','lineup','pts','tot','gl','pj','lines','opp','bye','inj','queue','offers','news','pre','preW','awk','awd','fa','tr','trs','gv','rs','lid','big','once','bx','talent','land','fit'];
function packLeague(){const o={...S};if(S.me>=0){o.hl={...S.hl,[S.me]:S.lineup};o.per={...S.per,[S.me]:{fa:S.fa,tr:S.tr,trs:S.trs,gv:S.gv}}}for(const k of LOCAL)delete o[k];return JSON.stringify(o)}
function unpackLeague(s,code){
  const o=JSON.parse(s),I=x=>Number.isInteger(x)&&x>=0&&x<P.length,T=x=>Number.isInteger(x)&&x>=0&&x<o.n,str=(x,n)=>String(x??'').slice(0,n),ids=l=>(Array.isArray(l)?l:[]).filter(I);
  if(!(Number.isInteger(o.n)&&o.n>=8&&o.n<=32)||!o.mp||!Array.isArray(o.teams)||o.teams.length!==o.n||!['draft','season','done'].includes(o.phase)||!Number.isInteger(o.week)||o.week<1||o.week>19)throw Error('bad league');
  if(!['PPR','Half','Standard'].includes(o.scoring))o.scoring='PPR';if(![5,6].includes(o.ptd))delete o.ptd;if(![.5,1].includes(o.tep))delete o.tep;o.brd=o.brd==='pre'?'pre':'now';o.picks=ids(o.picks);o.teams.forEach(t=>{t.name=str(t.name,24);t.roster=ids(t.roster);t.style=+t.style||0});
  const h={};for(const k in o.mp.h){const x=o.mp.h[k];if(T(+k)&&x)h[k]={u:str(x.u,16),lg:Number.isInteger(x.lg)&&LOGOS[x.lg]?x.lg:null,lc:/^#[0-9a-f]{6}$/i.test(x.lc)?x.lc:null}}
  o.mp={code,host:str(o.mp.host,16),h,lob:o.mp.lob?1:0,clk:Math.max(20,Math.min(300,+o.mp.clk||90)),rd:o.mp.rd||{},tr:(Array.isArray(o.mp.tr)?o.mp.tr:[]).slice(-20).filter(x=>x&&T(x.a)&&T(x.b)).map(x=>({id:str(x.id,12),a:x.a,b:x.b,give:ids(x.give),get:ids(x.get)}))};
  (o.results||[]).forEach(R=>R&&R.forEach(r=>{r.sl=SLOTS}));o.log=(o.log||[]).slice(0,250).map(l=>({w:+l.w||1,x:str(l.x,300),m:0}));
  const old=S;S=o;S.rm=1;S.opp=REAL.opp;S.bye={...REAL.bye};S.inj={};S.pts={};S.tot={};S.gl={};S.pj={};S.lines={};S.news=[];S.talent={};S.land={};S.lid='mp-'+code;S.hl=S.hl||{};S.per=S.per||{};S.awd=1;
  S.me=+(Object.keys(h).find(k=>h[k].u===myId)??-1);const me=S.me,p=S.per[me]||{};Object.assign(S,{fa:ids(p.fa),tr:+p.tr||0,trs:str(p.trs,120),gv:Array.isArray(p.gv)?p.gv:[],queue:old&&old.lid===S.lid?old.queue||[]:[],lineup:me>=0?slots().map((_,i)=>{const x=(S.hl[me]||[])[i];return S.teams[me].roster.includes(x)?x:null}):[]});
  if(me>=0)S.log.forEach(l=>{if(l.x.includes(S.teams[me].name))l.m=1});
  S.offers=S.mp.tr.filter(x=>x.b===me&&x.give.every(i=>S.teams[x.a].roster.includes(i))&&x.get.every(i=>S.teams[me].roster.includes(i))).map(x=>({t:x.a,give:x.get,get:x.give,id:x.id}));
  if(S.rt){S.rt=1;S.w0=+S.w0||1}S.lw=Math.max(1,Math.min(18,+S.lw||17));realPpg();calcBoard();if(S.phase!=='draft')rebuild();else if(S.rt){const w=S.week;S.week=S.w0;setOuts(1);S.week=w}}
// replay the real weeks so every stat page, projection and game log is there
function rebuild(){const end=S.week,ph=S.phase;S.pts={};S.tot={};S.gl={};S.pj={};S.lines={};S.talent=S.talent||{};for(let w=1;w<end&&w<=LW();w++){S.week=w;if(w>REAL.last){for(const p of P)(S.pts[p.id]=S.pts[p.id]||[])[w]=null;continue}setOuts(1);for(const p of P)(S.pj[p.id]=S.pj[p.id]||[])[w]=+proj(p,w).toFixed(1);const W=playReal(w);S.lines={};for(const p of P){const a=S.pts[p.id]=S.pts[p.id]||[];if(!W.on[p.id]){a[w]=null;continue}const x=W.pts(p),st=W.L[p.id];a[w]=x;S.lines[p.id]=say1(p,st);const T=S.tot[p.id]=S.tot[p.id]||{g:0,fp:0};T.g++;T.fp=+(T.fp+x).toFixed(1);for(const q in st)T[q]=(T[q]||0)+st[q];(S.gl[p.id]=S.gl[p.id]||{})[w]=GL[p.pos].map(q=>st[q]||0)}}
  S.week=end;S.phase=ph;setOuts(1);S.news=[];if(end>1){const w=end-1;S.preW=w;S.pre={};for(const p of P)S.pre[p.id]=(S.pj[p.id]||[])[w]||0}}
