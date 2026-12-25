/* Live leagues: the real calendar, kickoff locks, scores while games are on, and weeks that finish by themselves. */
const kickOf=(p,w=S.week)=>((REAL.kick||{})[w]||{})[teamW(p,w)]||0,locked=p=>!!(S&&S.rt&&S.phase==='season'&&kickOf(p)&&Date.now()>=kickOf(p));
const edge=(w,f)=>{const k=Object.values((REAL.kick||{})[w]||{});return k.length?Math[f](...k):0};
// the next week that has not kicked off yet, or 0 when the season is over
const nextWk=()=>{if(typeof REAL==='undefined'||!FRIENDS_DB)return 0;for(let w=REAL.last+1;w<=REAL.end;w++)if(edge(w,'min')>Date.now())return w;return 0};
const whenTxt=ms=>new Date(ms).toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit'}),dayTxt=ms=>new Date(ms).toLocaleString('en-US',{weekday:'long',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'});
/* ---- newest season file: from the website's own GitHub, where the updater saves it ---- */
const Season={busy:false,at:0,
  url(){const h=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i),r=location.pathname.split('/').filter(x=>x&&!/\.html$/.test(x))[0]||(h&&h[0].toLowerCase());return h?`https://raw.githubusercontent.com/${h[1]}/${r}/main/data26.json`:/^http/.test(location.protocol)?'data26.json':''},
  good(d){return d&&d.season===REAL.season&&Number.isInteger(d.last)&&d.last>=REAL.last&&d.last<=18&&typeof d.rows==='string'&&Array.isArray(d.sched)&&d.sched.length===18&&d.kick&&d.dvp&&d.bye&&!/[<>]/.test(d.rows)&&(()=>{const k=r=>r.split('|').slice(0,2).join('|'),a=d.rows.split('\n'),b=REAL.rows.split('\n');return a.length>=b.length&&b.every((r,i)=>k(r)===k(a[i]))})()},
  // true when something new came in
  async refresh(force){if(Season.busy||typeof REAL==='undefined'||!RM||!force&&Date.now()-Season.at<6e5)return false;const u=Season.url();if(!u)return false;Season.busy=true;Season.at=Date.now();
    try{const r=await fetch(u+'?t='+Math.floor(Date.now()/6e4),{cache:'no-store'});if(!r.ok)return false;const d=await r.json();if(!(d.stamp>(REAL.stamp||0))||!Season.good(d))return false;for(const k in REAL)delete REAL[k];Object.assign(REAL,d);RP=null;usePool(true);if(typeof Ring!=='undefined')Ring.fresh();if(S){S.opp=REAL.opp;S.bye={...REAL.bye};realPpg();calcBoard();if(S.rt&&S.phase!=='draft')rebuild();else if(S.rt)setOuts(1)}return true}catch(e){return false}finally{Season.busy=false}}};
/* ---- live box scores while games are on. This feed is unofficial, so nothing depends on it: final results always come from the season file ---- */
const Feed={w:0,G:{},L:{},T:{},ok:null,got:{},all:false,extra:'',
  reset(w){Feed.w=w;Feed.G={};Feed.L={};Feed.T={};Feed.got={};Feed.ok=null},
  async get(id){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const r=await fetch(`https://site.api.espn.com/apis/site/v2/sports/football/nfl/summary?event=${encodeURIComponent(id)}`,{signal:c.signal});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}},
  read(id,d){const FX={WSH:'WAS',LA:'LAR',JAC:'JAX'},ab=t=>FX[t]||t,N=x=>{const n=parseFloat(x);return isFinite(n)?n:0},h=d.header.competitions[0],st=h.status.type.state,sc={},opp={};h.competitors.forEach(c=>sc[ab(c.team.abbreviation)]=N(c.score));const tm=Object.keys(sc);if(tm.length!==2||!tm.every(t=>NFL[t]))throw 0;opp[tm[0]]=tm[1];opp[tm[1]]=tm[0];
    const per=N(h.status.period),clk=String(h.status.displayClock||'').match(/^(\d+):(\d+)/),left=st==='post'?0:st==='pre'?1:per>4?.02:Math.max(0,Math.min(1,((4-per)*15+(clk?+clk[1]+clk[2]/60:0))/60)),g={st,left,txt:st==='post'?'Final':st==='pre'?'':/half/i.test(h.status.type.shortDetail||'')?'Halftime':per>4?'Overtime':`Q${per} ${h.status.displayClock||''}`,sc};
    const ret={},L={};for(const side of(d.boxscore&&d.boxscore.players)||[]){const t=ab(side.team.abbreviation);for(const c of side.statistics||[])for(const a of c.athletes||[]){const v={};(c.keys||[]).forEach((k,i)=>v[k]=a.stats[i]);const id2=String(a.athlete.id),o=L[id2]=L[id2]||{cmp:0,att:0,py:0,pt:0,int:0,car:0,ry:0,rt:0,rec:0,tgt:0,cy:0,ct:0,fl:0,fg:0,fga:0,xp:0,rd:0,far:[],n:a.athlete.displayName},two=x=>String(x||'').split('/').map(N);
        if(c.name==='passing'){[o.cmp,o.att]=two(v['completions/passingAttempts']);o.py=N(v.passingYards);o.pt=N(v.passingTouchdowns);o.int=N(v.interceptions)}if(c.name==='rushing'){o.car=N(v.rushingAttempts);o.ry=N(v.rushingYards);o.rt=N(v.rushingTouchdowns)}if(c.name==='receiving'){o.rec=N(v.receptions);o.cy=N(v.receivingYards);o.ct=N(v.receivingTouchdowns);o.tgt=N(v.receivingTargets)}
        if(c.name==='fumbles')o.fl=N(v.fumblesLost);if(c.name==='kicking'){[o.fg,o.fga]=two(v['fieldGoalsMade/fieldGoalAttempts']);o.xp=two(v['extraPointsMade/extraPointAttempts'])[0]}if(c.name==='kickReturns'||c.name==='puntReturns'){const r=N(v.kickReturnTouchdowns)+N(v.puntReturnTouchdowns);o.rd+=r;ret[t]=(ret[t]||0)+r}}}
    for(const p of d.scoringPlays||[]){const m=String(p.text||'').match(/^(.+?) (\d+) (?:Yd|Yard) Field Goal/i);if(m)for(const k in L)if(L[k].n===m[1])L[k].far.push(+m[2])}
    for(const s of(d.boxscore&&d.boxscore.teams)||[]){const t=ab(s.team.abbreviation),v={};(s.statistics||[]).forEach(x=>v[x.name]=x.displayValue);const o=opp[t];if(!o)continue;const D=Feed.T[o]=Feed.T[o]||{};D.sk=N(v.sacksYardsLost);D.to=N(v.interceptions)+N(v.fumblesLost);D.pa=sc[t];const M=Feed.T[t]=Feed.T[t]||{};M.dt=N(v.defensiveTouchdowns)+(ret[t]||0)}
    tm.forEach(t=>Feed.G[t]=g);Object.assign(Feed.L,L);Feed.done=Feed.done||{};if(st==='post')Feed.done[id]=1},
  // the games my matchup cares about, so phones do not burn data. Looking at free agents or the league asks for every game, a player card for his
  need(){if(!S||!S.rt||S.phase!=='season'||S.week<=REAL.last)return[];if(Feed.w!==S.week)Feed.reset(S.week),Feed.done={};const g=(games4(S.week)||[]).find(x=>x.includes(S.me))||[];const T=new Set(g.flatMap(t=>S.teams[t].roster).map(i=>teamW(P[i],S.week)));return Object.entries(REAL.ev[S.week]||{}).filter(([id,[h,a,k]])=>Date.now()>=k&&!Feed.done[id]&&(Feed.all||T.has(h)||T.has(a)||Feed.extra===h||Feed.extra===a)).map(x=>x[0])},
  // on the Game tab, games that only matter to other matchups can wait a little longer
  old(id,ms){const g=Feed.slow&&(games4(S.week)||[]).find(x=>x.includes(S.me)),[h,a]=(REAL.ev[S.week]||{})[id]||[],m=!g||S.teams[g[0]].roster.concat(S.teams[g[1]].roster).some(i=>[h,a].includes(teamW(P[i],S.week)));return Date.now()-(Feed.got[id]||0)>(m?ms:15e4)},
  async poll(){if(Feed.busy||typeof document!=='undefined'&&document.hidden)return false;const l=Feed.need().filter(id=>Feed.old(id,4e4));if(!l.length)return false;Feed.busy=true;let ok=0;try{for(const id of l)try{const d=await Feed.get(id);Feed.read(id,d);Feed.got[id]=Date.now();ok++}catch(e){}}finally{Feed.busy=false}Feed.ok=ok>0;Feed.at=Date.now();return true}};
// what a player has right now: points, how much game is left, and the words beside it
function liveOf(p,w=S.week){const t=teamW(p,w),k=kickOf(p,w),x=proj(p,w),g=Feed.w===w&&Feed.G[t],o=outWeeks(p)>0;if(o&&!(Feed.w===w&&Feed.L[p.eid]))return{v:0,pj:0,txt:'Out',on:0};if(!k)return{v:0,pj:0,txt:'Bye',on:0};if(Date.now()<k)return{v:0,pj:x,txt:whenTxt(k),on:0};if(!g||g.st==='pre')return{v:null,pj:x,txt:Date.now()-k<144e5?'Started':'Played',on:1};
  let v=0,l=null;if(p.pos==='DST'){const d=Feed.T[t]||{};l={sk:d.sk||0,to:d.to||0,dt:d.dt||0,pa:d.pa||0};v=ptsOf(p,l)}else{l=Feed.L[p.eid];if(l){const r=recW(p);if(p.pos==='K'){v=l.xp;for(let i=0;i<l.fg;i++)v+=(l.far[i]||0)>=50?5:(l.far[i]||0)>=40?4:3}else v=l.py/25+l.pt*ptdV()-l.int*2+(l.ry+l.cy)/10+(l.rt+l.ct)*6+l.rec*r-l.fl*2+l.rd*6}}
  v=Math.round(v*10)/10;const pj=p.pos==='DST'?(g.left?v+(x-10)*g.left:v):v+x*g.left;return{v,pj:Math.round(pj*10)/10,txt:g.txt,on:g.st==='in'?2:3,l}}
// true once his real game has kicked off this week, so his row shows points instead of a projection
const begun=(p,w=S.week)=>!!(S&&S.rt&&S.phase==='season'&&w===S.week&&kickOf(p,w)&&Date.now()>=kickOf(p,w));
/* ---- waivers: once a man's game kicks off he can not be added until the next Wednesday morning, only claimed ---- */
// the first Wednesday at 3 AM Central after a moment
const wedAfter=ms=>{const d=new Date(ms);let t=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),9);while(new Date(t).getUTCDay()!==3||t<=ms)t+=864e5;return t};
const lastKick=p=>{for(const w of[S.week,S.week-1]){const k=w>0&&kickOf(p,w);if(k&&k<=Date.now())return k}return 0};
// when he can be picked up again, or 0 when he is free right now
const wvUntil=p=>{if(!S||!S.rt||S.phase!=='season')return 0;const k=lastKick(p),t=k?wedAfter(k):0;return t>Date.now()?t:0};
const myClaims=(t=S.me)=>(S.cl&&S.cl[t])||[];
const claimDue=c=>S.week>c.w&&Date.now()>=c.at,wvDue=()=>!!(S&&S.rt&&S.phase==='season'&&((S.aim&&Date.now()>=S.aim)||Object.values(S.cl||{}).some(l=>l.some(claimDue))));
// worst record picks first. Whoever gets a man goes to the back of the line. AI teams shop after every person has had a turn
function runWaivers(){const line=standings().map(r=>r.t).reverse(),got={},cl=S.cl||{};let go=true;
  const out=(t,c,ok,why)=>{cl[t]=cl[t].filter(x=>x!==c);(got[t]=got[t]||[]).push({a:c.a,d:c.d,ok:ok?1:0,why})};
  while(go){go=false;for(const t of[...line]){let c;while((c=(cl[t]||[]).find(claimDue))){const o=owner(c.a),r=S.teams[t].roster;
        if(o>=0){out(t,c,0,o===t?'He is already on your team.':`${S.teams[o].name} got him first.`);continue}
        if(c.d!=null&&!r.includes(c.d)&&r.length>=S.rounds){out(t,c,0,`${P[c.d].n} was already off your team, so there was no open spot.`);continue}
        if(c.d==null&&r.length>=S.rounds){out(t,c,0,'Your roster was full.');continue}
        const d=c.d!=null&&r.includes(c.d)?c.d:null;addDrop(t,c.a,d);S.log[0].x=S.log[0].x.replace(' added ',' claimed ');out(t,c,1,'');line.splice(line.indexOf(t),1);line.push(t);go=true;break}if(go)break}}
  for(const t in cl)if(!cl[t].length)delete cl[t];S.cl=cl;if(Object.keys(got).length){S.cr=S.cr||{};for(const t in got)S.cr[t]={at:Date.now(),l:got[t]}}
  if(S.aim&&Date.now()>=S.aim){delete S.aim;aiMoves()}fixLineup()}
