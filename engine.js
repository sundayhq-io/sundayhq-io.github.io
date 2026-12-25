// League engine: draft logic, weekly simulation, waivers, trades, playoffs. No page code here.
if(typeof require!=='undefined'&&typeof P==='undefined')Object.assign(globalThis,require('./players.js'));
const rnd=Math.random,gauss=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(6.28318*rnd()),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),pickOf=a=>a[Math.floor(rnd()*a.length)];
const pois=m=>{let l=Math.exp(-m),k=0,p=1;do{k++;p*=rnd()}while(p>l);return k-1};
const shuffle=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const NAMES=['Fourth and Wrong','Blitz Biscuits','Gravel Road Gang','Midnight Audibles','Couch Coordinators','Turf Burn','Hail Marias','Iron Possums','Pocket Presents','Sunday Scaries','The Long Snappers','Brass Pigeons','Two Minute Warning','Bye Week Bandits','Muffed Punts','River City Rams Up','Gas Station Sushi','Encroachment','Tackling Dummies','Lucky Laces','Neutral Zone','Waiver Wolves','Icy Kickers','Victory Formation','Porch Lights','Snow Game','Backyard Legends','Chain Movers','Red Zone Raccoons','Flea Flickers','Prevent Offense','Garbage Time'];
const ROUNDS=n=>n<=12?16:n<=16?15:n<=20?14:n<=26?13:12;
const PLAYOFF=n=>n<=8?4:n<=12?6:n<=20?8:16;
const PRNDS={4:2,6:3,8:3,16:4};
let S=null;
/* ---- Gameday: the same league engine, fed by the real 2026 season instead of dice ---- */
let RM=false;const SIMP=typeof P==='undefined'?[]:[...P];let RP=null;
const human=t=>S.mp?!!S.mp.h[t]:t===S.me;
const LW=()=>S&&S.lw||17,teamW=(p,w)=>{let t=p.tw[0][0];for(const[a,x]of p.tw)if(x<=w)t=a;return t};
function realPool(){if(RP)return RP;RP=REAL.rows.split('\n').map((l,id)=>{const[n,pos,t,now,pre,rs,rk,ws,out,eid]=l.split('|'),p={id,n,pos,col:null,note:rk?'Rookie in 2026.':'',y26:null,br:'',now:+now,pre:+pre,ppg:+now,rs:rs/100,tw:t.split(',').map(x=>{const m=x.match(/^([A-Z]+)(\d*)$/);return[m[1],+m[2]||1]}),wk:ws.split(';').map(x=>x?x.split(','):null),out:{},ir:{},eid:eid||''};
  if(out)out.split(',').forEach(x=>{const m=x.match(/^(\d+)([^*]*)(\*?)$/);p.out[m[1]]=m[2];if(m[3])p.ir[m[1]]=1});Object.defineProperty(p,'nfl',{get(){return teamW(p,S?S.week:1)}});return p});
  REAL.opp=[];REAL.sched.forEach((l,i)=>{const m=REAL.opp[i+1]={};l.split(' ').forEach(g=>{const[h,a]=g.split('@');m[h]='vs '+a;m[a]='at '+h})});return RP}
function usePool(real){RM=real;P.length=0;P.push(...(real?realPool():SIMP));for(const k in DR)delete DR[k]}
const realPpg=()=>P.forEach(p=>p.ppg=S.brd==='pre'?p.pre:p.now);
// who sits this week: anyone whose team plays and who has no stat line, like the inactives list that comes out before kickoff
function setOuts(quiet){const w=S.week,was=S.inj;S.inj={};S.news=[];if(w>LW())return;for(const p of P){const o=REAL.opp[w][teamW(p,w)];if(!o||p.pos==='DST')continue;if(S.rt){const k=p.out[w];if(!k)continue;const n=p.ir[w]?4:1;S.inj[p.id]={k,until:w+n-1};const t=S.phase==='season'?owner(p.id):-1;if(!was[p.id]&&t>=0&&k!=='inactive')S.news.push([p.id,k,n,t]);continue}if(p.wk[w-1])continue;let g=0,b=0;for(let x=w;x<=REAL.last;x++){if(p.wk[x-1])break;if(REAL.opp[x][teamW(p,x)])g++;else b++}
    const k=p.out[w]||'inactive',n=Math.min(g,4);S.inj[p.id]={k,until:w+n-1};let l=w-1;while(l>0&&!REAL.opp[l][teamW(p,l)])l--;const t=S.phase==='season'?owner(p.id):-1;if(!was[p.id]&&l>0&&p.wk[l-1]&&t>=0&&k!=='inactive')S.news.push([p.id,k,n,t])}
  if(quiet)return;const soft=/^(illness|concussion|injured reserve|personal)/;for(const[id,k,n,t]of S.news)note(`${P[id].n} (${S.teams[t].name}) ${soft.test(k)?`is out (${k})`:`hurt his ${k}`}, out ${n>3?'4 or more weeks':n+' week'+(n>1?'s':'')}`,t===S.me)}
function playReal(w){const on={},L={},X={};for(const p of P){const l=p.wk[w-1];if(!l||!REAL.opp[w][teamW(p,w)])continue;on[p.id]=p;const s=L[p.id]={};GL[p.pos].forEach((k,i)=>s[k]=+l[i]);X[p.id]=+l[GL[p.pos].length]/10}
  return{on,L,M:{},derive(){},pts:p=>Math.round((ptsOf(p,L[p.id])+X[p.id])*10)/10}}
const SLOTS=['QB','RB','RB','WR','WR','TE','FLEX','FLEX','DST','K'],slots=()=>SLOTS;
const fits=(slot,pos)=>slot===pos||(slot==='FLEX'&&(pos==='RB'||pos==='WR'||pos==='TE'));
const regWeeks=()=>S.nopo?LW():LW()-PRNDS[PLAYOFF(S.n)];
const team=p=>p.nfl||S.land[p.id];
const RECW={PPR:1,Half:.5,Standard:0},RECSH={RB:.19,WR:.35,TE:.38},YPR={RB:7.5,WR:12.5,TE:10.3};
// league scoring: points per catch (tight ends can earn extra) and points per passing touchdown
const recW=p=>RECW[S.scoring]+(p.pos==='TE'?S.tep||0:0),ptdV=()=>S.ptd||4;
// player averages are kept in standard PPR with 4-point passing scores; this turns them into this league's points
const scMul=p=>p.pos==='QB'?1+(ptdV()-4)*(p.tsh??=clamp(styleLine(p,p.ppg).pt/Math.max(4,p.ppg),.02,.14)):1-recSh(p)*(1-recW(p));
const scored=(p,m)=>m*scMul(p);
const scLbl=(x=S)=>`${x.scoring}${(x.ptd||4)!==4?`, ${x.ptd}-point passing TDs`:''}${x.tep?`, TE premium +${x.tep}`:''}`;

const AVG={QB:[31,64,7.2,2.2,3.3,4.3,.18,4.7],RB:[9,4.25,2.1,2.3,78,7.5,3.3,4],WR:[5,62,12.9,18,11,8],TE:[4,71,10.2,11,6.3,7.7]},styleOf=p=>STYLE[p.sk??=sKey(p.pos,p.n)]||AVG[p.pos];
// the line a man is expected to post when he is worth m PPR points: his own touches and efficiency, with touchdowns making up the rest
let mxC={};function styleLine(p,m){const key=p.pos+p.n+m;if(mxC.k===key)return mxC.v;const s=styleOf(p);let o;
  if(p.pos==='QB'){const[at,cp,ya,ip,ca,yc,rt,tp]=s,r0=ca*yc/10+rt*6,t0=at*ya/25+at*tp*.04-at*ip*.02,k=clamp(m/(r0+t0),.25,1.7),rk=Math.pow(k,.6),it=at*ip/100,rush=r0*rk,A=Math.max(3,m-rush+2*it),j=A/(at*ya/25+at*tp*.04),py=at*ya*Math.pow(j,.7),pt=Math.max(.25,(A-py/25)/4);
    o={py,pt,int:it,ry:ca*yc*rk,rt:rt*rk,car:ca*Math.pow(k,.3),acc:cp/100,yc}}
  else{const rb=p.pos==='RB',[ca,yc,rl,tg,c,yr,rp,cp]=rb?s:[0,0,0,s[0],s[1],s[2],0,s[5]],cr=c/100,T=tg*cr,n0=ca*yc/10+T*(1+yr/10),d0=(ca*rp+T*cp)*.06,k=m/(n0+d0),top=Math.min(rb?21.5/ca:9,(rb?8.5:12.3)/tg);
    // more points come first from more work, up to what a real workload allows, then from big plays and scores
    let v=Math.min(top,Math.max(.03,k<1?Math.pow(k,.95):Math.pow(k,.72))),e=clamp(Math.pow(Math.max(.2,k/v),.4),.75,1.22),y=v*(ca*yc*e/10+T*(1+yr*e/10));const cap=Math.max(0,m*.97);if(y>cap){v*=cap/y;y=cap}
    const td=(m-y)/6,rs=ca*rp/(ca*rp+T*cp||1);o={car:ca*v,ry:ca*v*yc*e,tgt:tg*v,rec:T*v,cy:T*v*yr*e,rt:td*rs,ct:td*(1-rs),yc:yc*e,yr:yr*e,cr,rl:rl/100,cl:rb?.05:s[3]/100}}
  mxC={k:key,v:o};return o}
const recSh=p=>RM?p.rs||0:RECSH[p.pos]?p.rsh??=clamp(styleLine(p,p.ppg).rec/p.ppg,.02,.5):0;
const passE=(p,m)=>styleLine(p,m),catchE=(p,m)=>styleLine(p,m);
// what kind of player he is, in a couple of words
function kind(p){const s=STYLE[p.sk??=sKey(p.pos,p.n)];if(!s||p.pos==='K'||p.pos==='DST')return'';if(p.pos==='QB')return s[4]*s[5]>=29?'Dual threat':s[4]*s[5]>=20?'Mobile passer':s[2]>=7.7?'Downfield passer':s[1]>=66.5?'Accurate passer':'Pocket passer';
  if(p.pos==='RB')return s[3]>=4.4&&s[0]>=12?'Every-down back':s[3]>=3.2&&s[0]<11?'Pass-catching back':s[0]>=14?'Workhorse':s[2]>=3?'Home run hitter':s[6]>=5?'Goal-line back':s[0]>=11?'Lead back':'Rotation back';
  if(p.pos==='WR')return s[4]>=13.2||s[2]>=15.5?'Deep threat':s[4]<8.8?'Slot and short game':s[0]>=8&&s[1]>=66?'Volume target':s[5]>=11.5?'Red zone target':s[3]>=20?'Big-play receiver':s[0]>=7.5?'Go-to receiver':'Possession receiver';
  return s[0]>=6.5?'Volume target':s[4]>=8.3||s[2]>=11.8?'Seam stretcher':s[5]>=10.5?'Red zone target':s[1]>=76?'Safety valve':'All-around tight end'}
const live=p=>RM?true:!(p.gone&&S.y>=2)&&p.id<(S.np||436); // players added later join new leagues only
let mates={};
function buildMates(){mates={};if(RM){use={};return}for(const p of P){if(!live(p))continue;const k=team(p)+p.pos;(mates[k]=mates[k]||[]).push(p)}for(const k in mates)mates[k].sort((a,b)=>b.ppg-a.ppg);
  // one quarterback can only feed so many: past a team's top four pass catchers, workloads shrink to fit his yards
  use={};if(S.fit)for(const t in NFL){const q=(mates[t+'QB']||[])[0];if(!q)continue;const l=['RB','WR','TE'].flatMap(x=>mates[t+x]||[]).map(p=>[p,catchE(p,p.ppg).cy]).sort((a,b)=>b[1]-a[1]),B=passE(q,q.ppg).py,top=l.slice(0,4).reduce((a,x)=>a+x[1],0),rest=l.slice(4).reduce((a,x)=>a+x[1],0),f=clamp((B-top)/(rest||1),.5,1);l.slice(4).forEach(([p])=>{use[p.id]=p.pos==='RB'?1-(1-f)*.35:f})}}
let use={};const load=p=>RM?1:use[p.id]??1;
const depth=p=>RM?0:mates[team(p)+p.pos].indexOf(p);

function newLeague(o){
  S={v:2,y:2,fit:1,np:P.length,n:o.n,scoring:o.scoring,kd:true,tot:{},issues:[],clock:o.clock,phase:'draft',week:1,picks:[],land:{},talent:{},inj:{},pts:{},lines:{},results:[],log:[],offers:[],queue:[],lineup:[],rounds:ROUNDS(o.n),me:o.team};
  if(o.ptd===5||o.ptd===6)S.ptd=o.ptd;if(o.tep===.5||o.tep===1)S.tep=o.tep;
  if(RM){S.rm=1;S.lw=Math.min(17,REAL.last);if(o.rt&&nextWk()){S.rt=1;S.w0=nextWk();S.lw=REAL.end;if(S.lw-S.w0<8)S.nopo=1}S.brd=o.brd==='pre'&&!S.rt?'pre':'now';realPpg()}
  S.teams=[...Array(o.n)].map((_,i)=>({name:i===o.team?o.name||NAMES[i]:NAMES[i],roster:[],style:rnd()}));
  const others=shuffle([...Array(o.n).keys()].filter(i=>i!==o.team));others.splice(o.slot,0,o.team);S.order=Array.isArray(o.ord)&&o.ord.length===o.n&&o.ord[o.slot]===o.team&&new Set(o.ord).size===o.n&&o.ord.every(i=>Number.isInteger(i)&&i>=0&&i<o.n)?o.ord.slice():others;
  // 2027 rookies land somewhere believable: quarterbacks go to teams that need one
  const qb=shuffle(['NYJ','ARI','PIT','CLE','MIA','MIN','SEA','LAR','ATL','NO','IND','NYG']),all=shuffle(Object.keys(NFL));let q=0,k=0;
  for(const p of P)if(p.col&&live(p))S.land[p.id]=p.pos==='QB'?qb[q++]:all[k++%32];
  buildMates();
  // breakout picks carry a real chance to pop, and some still miss
  for(const p of P)S.talent[p.id]=+clamp(1+gauss()*(p.pos==='K'||p.pos==='DST'?.1:p.col?.24:.15)+(p.br?(rnd()<.4?.24:-.05):0),p.col?.6:.74,1.6).toFixed(3);
  // byes in weeks 5-14, then random NFL pairings each week
  if(RM){S.bye={...REAL.bye};S.opp=REAL.opp;S.sched=roundRobin(o.n,regWeeks());calcBoard();return}
  S.bye={};let t=shuffle(Object.keys(NFL));[4,4,4,2,4,2,4,4,2,2].forEach((c,i)=>t.splice(0,c).forEach(x=>S.bye[x]=5+i));
  S.opp=[];for(let w=1;w<=17;w++){const l=shuffle(Object.keys(NFL).filter(x=>S.bye[x]!==w)),m={};for(let i=0;i<l.length;i+=2){m[l[i]]='vs '+l[i+1];m[l[i+1]]='at '+l[i]}S.opp[w]=m}
  S.sched=roundRobin(o.n,regWeeks());
  calcBoard();
}
function migrate(){ // leagues saved before two-flex lineups and season stats
  if(S.v>1)return;const old=['QB','RB','RB','WR','WR','TE','FLEX',...(S.kd?['K','DST']:[])];
  S.results.forEach(g=>g&&g.forEach(x=>x.sl=old));S.v=2;S.kd=true;S.tot={};S.issues=[];S.rounds=ROUNDS(S.n);
  const ts=Object.keys(NFL);for(const p of P)if(S.talent[p.id]==null){S.land[p.id]=pickOf(ts);S.talent[p.id]=1}
  buildMates();calcBoard();if(S.phase!=='draft')S.lineup=S.week<=LW()?best(S.teams[S.me].roster):S.lineup;
}
function roundRobin(n,weeks){const ids=shuffle([...Array(n).keys()]),out=[];let r=[...ids];for(let w=0;w<weeks;w++){const g=[];for(let i=0;i<n/2;i++)g.push(rnd()<.5?[r[i],r[n-1-i]]:[r[n-1-i],r[i]]);out.push(g);r=[r[0],r[n-1],...r.slice(1,n-1)]}return out}

/* ---- values ---- */
let repl={},board=[],rank={};
const draftPts=p=>scored(p,p.ppg)*load(p)*(p.pos==='QB'&&depth(p)>0?.45:1);
function calcBoard(){
  const need={QB:1.05,RB:2.9,WR:3.05,TE:1.05,K:1,DST:1};
  for(const pos in need){const l=P.filter(p=>p.pos===pos&&live(p)).map(draftPts).sort((a,b)=>b-a);repl[pos]=l[Math.min(l.length-1,Math.round(need[pos]*S.n))]}
  const W={QB:.62+.09*(ptdV()-4),RB:1.06,WR:1,TE:.8};
  for(const p of P){if(!live(p))continue;const x=draftPts(p)-repl[p.pos];p.bs=p.pos==='K'||p.pos==='DST'?-7+x*.3:x>0?x*W[p.pos]:x*(p.pos==='QB'?1.3:1)}
  board=P.filter(live).sort((a,b)=>b.bs-a.bs);
  rank={};board.forEach((p,i)=>rank[p.id]=i+1);
}
const games=p=>(S.pts[p.id]||[]).filter(x=>x!=null);
// what everyone in the league believes a player is worth per game right now
function est(p){const g=games(p),b=draftPts(p);const k=RM?6:10;return g.length?(b*k+g.reduce((a,x)=>a+Math.min(x,75),0))/(k+g.length):b}
const outWeeks=(p,w=S.week)=>S.inj[p.id]?Math.max(0,S.inj[p.id].until-w+1):0;
function promo(p,w){if(RM)return 1; // depth-chart bump when someone ahead of him is hurt
  const l=mates[team(p)+p.pos],i=l.indexOf(p),ahead=l.slice(0,i),out=ahead.filter(q=>outWeeks(q,w)>0).length;
  if(p.pos==='QB')return ahead.length===out?1:0;
  if(p.pos==='RB')return out&&i<4?1+.55*Math.min(out,2):1;
  return out&&i<5?1.12:1;
}
const matchup=(p,w)=>{const o=S.opp[w][RM?teamW(p,w):team(p)];if(!o)return 0;if(RM)return .9+((REAL.dvp[p.pos]||{})[o.slice(3)]-1)*.0064+(o[0]==='v'?.015:0);const h=(o.charCodeAt(3)*7+o.charCodeAt(4)*13+p.pos.charCodeAt(0)*5)%13;return .9+h*.0165+(o[0]==='v'?.015:0)};
// 1 = toughest defense against that position, 32 = easiest. Same number the sim uses to move points.
const DR={};function defRank(t,pos){if(RM)return(REAL.dvp[pos]||{})[t]||16;if(!DR[pos]){const h=x=>(x.charCodeAt(0)*7+(x.charCodeAt(1)||0)*13+pos.charCodeAt(0)*5)%13,tie=x=>(x.charCodeAt(1)*31+(x.charCodeAt(2)||9)*17+pos.charCodeAt(0))%97;DR[pos]={};Object.keys(NFL).sort((a,b)=>h(a)-h(b)||tie(a)-tie(b)||(a<b?-1:1)).forEach((x,i)=>DR[pos][x]=i+1)}return DR[pos][t]}
function proj(p,w=S.week){if(w>LW()||S.bye[team(p)]===w||outWeeks(p,w)>0)return 0;
  const k=promo(p,w);if(!k)return 0;let e=est(p);if(p.pos==='QB'&&depth(p)>0)e=Math.max(e,scored(p,p.ppg));return e*k*matchup(p,w)}
// trade value, about 1 to 110. The curve over replacement level is fitted to redraft charts built from real trades:
// stars bunch together at the top, solid starters sit near 40 to 50, and only one QB starts so QBs count less
function tv(p){const x=est(p)-repl[p.pos];let v=x>0?12+78*(1-Math.exp(-Math.pow(x/6.2,1.6)))+1.1*x:Math.max(1,12*Math.exp(x/2.2));
  if(p.pos==='QB')v*=.7+.05*(ptdV()-4);if(p.pos==='TE')v*=.76;if(p.pos==='K'||p.pos==='DST')v=clamp(1.5+x*.5,1,4);
  const o=outWeeks(p);if(o&&S.phase==='season')v*=clamp(1-o/(LW()+2-S.week),.08,1);return v}

/* ---- draft ---- */
const total=()=>S.n*S.rounds;
const slotAt=k=>{const r=Math.floor(k/S.n),i=k%S.n;return r%2?S.n-1-i:i};
const teamAt=k=>S.order[slotAt(k)];
const taken=()=>new Set(S.picks);
const rosterDuring=t=>S.picks.filter((_,k)=>teamAt(k)===t).map(i=>P[i]);
function needs(r){const s=slots(),left=[...r],un=[];for(const x of s.filter(x=>x!=='FLEX')){const i=left.findIndex(p=>p.pos===x);if(i<0)un.push(x);else left.splice(i,1)}for(let i=left.filter(p=>fits('FLEX',p.pos)).length;i<2;i++)un.push('FLEX');return un}
function cap(pos){return{QB:S.n>=22?1:2,TE:2,K:1,DST:1,RB:7,WR:7}[pos]}
function canDraft(p,t=S.me){const r=rosterDuring(t),un=needs(r),left=S.rounds-r.length;return un.length<left||un.some(s=>fits(s,p.pos))}
function aiChoose(t){
  const tk=taken(),r=rosterDuring(t),left=S.rounds-r.length,un=needs(r),kdU=un.filter(x=>x==='K'||x==='DST').length,forced=un.length>=left,rd=S.rounds-left,sty=S.teams[t].style;
  const c={};for(const p of r)c[p.pos]=(c[p.pos]||0)+1;
  const seen={},cand=[];for(const p of board){if(tk.has(p.id))continue;if((seen[p.pos]=(seen[p.pos]||0)+1)<=5)cand.push(p)}
  let best=null,bs=-1e9;
  for(const p of cand){const have=c[p.pos]||0;let s=p.bs+gauss()*(.45+rd*.1);
    if(forced&&!un.some(x=>fits(x,p.pos)))continue;
    if(have>=cap(p.pos))s-=60;
    if(p.pos==='K'||p.pos==='DST'){if(left>kdU+(rnd()<.12?1:0))s-=60;else s+=30}
    else if(un.includes(p.pos))s+=rd<2?0:p.pos==='QB'||p.pos==='TE'?Math.min(3,rd*.3):1.1;
    if(have&&p.pos==='QB')s-=rd>9?1.5:9;if(have&&p.pos==='TE')s-=rd>8?1.5:6;
    if(p.pos==='RB')s+=(sty-.5)*1.4-(have>4?2:0);if(p.pos==='WR')s+=(.5-sty)*1.4-(have>4?2:0);
    if(s>bs){bs=s;best=p}}
  return best||board.find(p=>!tk.has(p.id));
}
function autoMine(){const tk=taken();for(const q of S.queue){if(!tk.has(q)&&canDraft(P[q]))return P[q]}return aiChoose(S.me)}
function draft(p){S.picks.push(p.id);S.queue=S.queue.filter(q=>q!==p.id);if(S.picks.length>=total())startSeason()}
function undoPick(){let k=S.picks.length-1;while(k>=0&&teamAt(k)!==S.me)k--;if(k>=0)S.picks.length=k}
function startSeason(){S.teams.forEach((t,i)=>t.roster=rosterDuring(i).map(p=>p.id));S.phase='season';S.week=1;if(S.rt){S.week=S.w0=nextWk()||S.w0;rebuild()}else if(RM)setOuts();if(S.mp){S.hl={};for(const t in S.mp.h)S.hl[t]=best(S.teams[t].roster)}S.lineup=S.me>=0?best(S.teams[S.me].roster):[];S.grades=S.teams.map((t,i)=>[i,strength(t.roster)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);makeOffer()}

/* ---- rosters ---- */
function best(ids,val=p=>proj(p)+est(p)*.001){ // best lineup; returns ids by slot, null if empty
  const l=ids.map(i=>P[i]).sort((a,b)=>val(b)-val(a)),used=new Set();
  return slots().map(s=>[s,s==='FLEX'?1:0]).map(([s,f],i)=>({s,f,i})).sort((a,b)=>a.f-b.f).map(o=>{const p=l.find(p=>!used.has(p.id)&&fits(o.s,p.pos));if(p)used.add(p.id);return[o.i,p?p.id:null]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
const strength=ids=>{const v=p=>est(p)*(outWeeks(p)>3?.4:1),b=best(ids,v),st=b.reduce((a,i)=>a+(i==null?0:v(P[i])),0);return st+.06*ids.filter(i=>!b.includes(i)).reduce((a,i)=>a+v(P[i]),0)};
const owner=id=>S.teams.findIndex(t=>t.roster.includes(id));
const freeAgents=()=>{const o=new Set(S.teams.flatMap(t=>t.roster));return board.filter(p=>!o.has(p.id))};
function fixLineup(){if(S.me<0)return;const r=S.teams[S.me].roster;S.lineup=slots().map((_,i)=>r.includes(S.lineup[i])?S.lineup[i]:null);
  S.lineup.forEach((x,i)=>{if(x==null){const c=r.map(j=>P[j]).filter(p=>!S.lineup.includes(p.id)&&fits(slots()[i],p.pos)).sort((a,b)=>proj(b)-proj(a))[0];if(c)S.lineup[i]=c.id}})}
function addDrop(t,a,d){if(t===S.me)(S.fa=S.fa||[]).push(a);const r=S.teams[t].roster;if(d!=null)r.splice(r.indexOf(d),1);r.push(a);note(`${S.teams[t].name} added ${P[a].n}${d!=null?`, dropped ${P[d].n}`:''}`,t===S.me);if(t===S.me)fixLineup()}
const note=(x,mine)=>{S.log.unshift({w:S.week,x,m:mine?1:0});S.log.length=Math.min(S.log.length,250)};
function aiMoves(){
  for(const t of shuffle([...Array(S.n).keys()])){if(human(t))continue;const T=S.teams[t];
    for(let go=0;go<2;go++){const b=best(T.roster),sl=slots(),hole=b.findIndex(x=>x==null||proj(P[x])<.5),fa=freeAgents();let a=null,d=null;
      if(hole>=0)a=fa.filter(p=>fits(sl[hole],p.pos)).sort((x,y)=>proj(y)-proj(x))[0];
      if(a&&proj(a)<1)a=null;
      if(!a&&hole<0&&rnd()<.4){a=[...fa.filter(p=>p.pos!=='K'&&p.pos!=='DST'&&p.pos!=='QB').slice(0,60)].sort((x,y)=>tv(y)-tv(x))[0]}
      if(!a)break;
      if(T.roster.length>=S.rounds){const c=T.roster.map(i=>P[i]).filter(p=>!b.includes(p.id)||(proj(p)<.5&&p.pos===a.pos)).sort((x,y)=>tv(x)-tv(y))[0];if(!c||(hole<0?tv(a)<tv(c)+4:tv(c)>24))break;d=c.id}
      addDrop(t,a.id,d)}}
  if(S.week<=11&&rnd()<.5)aiTrade();
}

/* ---- trades: evaluated from the AI team's side ---- */
// the best player in a deal counts for more: someone worth half as much carries about a third of the weight
const PW=1.6,eff=ids=>Math.pow(ids.reduce((a,i)=>a+Math.pow(tv(P[i]),PW),0),1/PW);
// how good a single player you would have to add to the lighter side to make it even
const topUp=(lo,hi)=>Math.pow(Math.max(0,ids2(hi)-ids2(lo)),1/PW),ids2=ids=>ids.reduce((a,i)=>a+Math.pow(tv(P[i]),PW),0);
const FULL={QB:1,RB:3,WR:3,TE:1};let needC={k:''};
function teamNeeds(t){ // every team's position groups ranked against the league
  const k=S.week+S.teams.map(x=>x.roster.join()).join(';');
  if(needC.k!==k){const v=p=>est(p)*(outWeeks(p)>3?.4:1),res=S.teams.map(()=>({need:[],deep:[]}));
    for(const pos in FULL){const l=S.teams.map((x,i)=>[i,x.roster.map(j=>P[j]).filter(p=>p.pos===pos).map(v).sort((a,b)=>b-a).slice(0,FULL[pos]).reduce((a,b)=>a+b,0)]).sort((a,b)=>b[1]-a[1]);
      l.forEach(([i],r)=>{const q=(r+1)/S.n;if(q>.66)res[i].need.push(pos);else if(q<=.3)res[i].deep.push(pos)})}
    needC={k,res}}
  return needC.res[t]}
const effFor=(t,ids,up,dn)=>{const n=teamNeeds(t);return Math.pow(ids.reduce((a,i)=>a+Math.pow(tv(P[i])*(n.need.includes(P[i].pos)?up:n.deep.includes(P[i].pos)?dn:1),PW),0),1/PW)};
// 0 to 100. Only a full 100 gets a yes.
function interest(t,gets,gives){if(!gets.length||!gives.length)return 0;const j=judge(t,gets,gives);return j>=0?100:Math.round(clamp(100*(1+j/(eff(gives)*.7+5)),0,99))}
function judge(t,gets,gives){const r=S.teams[t].roster,after=r.filter(i=>!gives.includes(i)).concat(gets);
  // near-even value gets it done; what moves the price is their needs, their lineup and a little personality
  // an even deal gets a yes, and helping their lineup buys a little extra. They still will not be talked into a bad one
  const lg=clamp((strength(after)-strength(r))*2,-9,4.5);
  return effFor(t,gets,1.07,.94)+lg-effFor(t,gives,1.05,.96)*(.945+S.teams[t].style*.05)-Math.max(0,after.length-S.rounds)*1.5}
/* ---- trade tools: what a deal does to both teams, how to even it up, and deals worth asking for ---- */
const POSG={QB:1,RB:3,WR:3,TE:1},healthy=i=>est(P[i])*(outWeeks(P[i])>3?.4:1);
function squadLook(rs){const T=S.teams.map((t,i)=>rs[i]||t.roster),wk=T.map(r=>best(r,p=>healthy(p.id)).reduce((a,i)=>a+(i==null?0:healthy(i)),0)),g={};for(const p in POSG)g[p]=T.map(r=>r.filter(i=>P[i].pos===p).map(healthy).sort((a,b)=>b-a).slice(0,POSG[p]).reduce((a,b)=>a+b,0));
  const rk=(l,t)=>1+l.filter(x=>x>l[t]+1e-9).length;return t=>({pts:wk[t],rank:rk(wk,t),pos:Object.fromEntries(Object.keys(POSG).map(p=>[p,rk(g[p],t)]))})}
function tradeLook(t,give,get){const m=S.teams[S.me].roster,h=S.teams[t].roster,a=squadLook({}),b=squadLook({[S.me]:m.filter(i=>!give.includes(i)).concat(get),[t]:h.filter(i=>!get.includes(i)).concat(give)});return{me:[a(S.me),b(S.me)],them:[a(t),b(t)]}}
const freeToMove=i=>P[i].pos!=='K'&&P[i].pos!=='DST'&&!(S.rt&&typeof locked!=='undefined'&&locked(P[i]));
// small changes that turn this deal into one they say yes to, or that get you more when you are giving too much
function evenUp(t,give,get){const mine=S.teams[S.me].roster.filter(i=>!give.includes(i)&&freeToMove(i)),his=S.teams[t].roster.filter(i=>!get.includes(i)&&freeToMove(i)),o=[],hu=human(t),yes=(g,h)=>h.length&&g.length&&(hu?eff(g)>=eff(h)*.95:judge(t,g,h)>=0),ov=(g,h)=>eff(g)/eff(h)-1,size=(g,h)=>S.teams[S.me].roster.length-g.length+h.length<=S.rounds;
  if(!yes(give,get)){for(const i of mine){const g=[...give,i];if(yes(g,get)&&size(g,get))o.push({add:i,c:ov(g,get)+.02})}
    for(const i of give)for(const j of mine){const g=give.filter(x=>x!==i).concat(j);if(tv(P[j])>tv(P[i])&&yes(g,get))o.push({out:i,add:j,c:ov(g,get)})}
    for(const i of get)for(const j of his){const h=get.filter(x=>x!==i).concat(j);if(P[j].pos===P[i].pos&&tv(P[j])<tv(P[i])&&yes(give,h))o.push({out:i,ask:j,c:Math.abs(ov(give,h))+.12})}
    if(!o.length)for(let a=0;a<mine.length;a++)for(let b=a+1;b<mine.length;b++){const g=[...give,mine[a],mine[b]];if(yes(g,get))o.push({add:mine[a],add2:mine[b],c:ov(g,get)+.1})}}
  else if(ov(give,get)>.05){for(const j of his){const h=[...get,j];if(tv(P[j])>=3&&yes(give,h)&&size(give,h))o.push({ask:j,more:1,c:ov(give,h)})}
    for(const i of get)for(const j of his){const h=get.filter(x=>x!==i).concat(j);if(P[j].pos===P[i].pos&&tv(P[j])>tv(P[i])&&yes(give,h))o.push({out:i,ask:j,more:1,c:ov(give,h)})}}
  const seen={},sane=o.filter(x=>x.c<.4);return(sane.length?sane:o).sort((a,b)=>a.c-b.c).filter(x=>{const k=x.add??'g'+x.ask;if(seen[k])return false;return seen[k]=1}).slice(0,3)}
// deals that team would take and that make mine better, best ones first. who: one player to go get, or a position to upgrade
function findDeals(who,pos){const mine=S.teams[S.me].roster.filter(freeToMove),base=strength(S.teams[S.me].roster),packs=[];for(let a=0;a<mine.length;a++){packs.push([mine[a]]);for(let b=a+1;b<mine.length;b++)packs.push([mine[a],mine[b]])}const pk=packs.map(g=>[g,eff(g)]),o=[],room=S.rounds-S.teams[S.me].roster.length,
    lo=pos?S.teams[S.me].roster.filter(i=>P[i].pos===pos).map(healthy).sort((a,b)=>b-a).slice(0,POSG[pos]===3?2:1).pop()||0:0;
  let T=[];S.teams.forEach((t,k)=>{if(k!==S.me)for(const i of t.roster)if(freeToMove(i)&&(who!=null?i===who:P[i].pos===pos&&healthy(i)>lo+.3))T.push([i,k])});T=T.sort((a,b)=>tv(P[b[0]])-tv(P[a[0]]));if(who==null&&T.length>40)T=T.slice(0,40);
  for(const[i,t]of T){const v=eff([i]),hu=human(t),l=[];for(const[g,x]of pk)if(x>v*.86&&x<v*(who!=null?1.6:1.3)&&!(g.length===1&&g[0]===i))l.push([g,x]);l.sort((a,b)=>Math.abs(a[1]-v*1.03)-Math.abs(b[1]-v*1.03));let n=0;
    for(const[g,x]of l.slice(0,who!=null?160:70)){const after=S.teams[S.me].roster.filter(j=>!g.includes(j)).concat(i),gain=strength(after)-base;if(who==null&&gain<.15)continue;if(!(hu?x>=v*.95:judge(t,g,[i])>=0))continue;o.push({t,give:g,get:[i],gain,ov:x/v-1});if(++n>=(who!=null?14:3))break}}
  // no point adding a throw-in when one player already gets it done
  const solo=o.filter(d=>d.give.length===1),seen={};return o.filter(d=>d.give.length===1||!solo.some(x=>x.t===d.t&&x.get[0]===d.get[0]&&d.give.includes(x.give[0]))).sort((a,b)=>(b.gain-b.ov*6)-(a.gain-a.ov*6)).filter(d=>{const k=who!=null?d.give.join():d.get[0];if(seen[k])return false;return seen[k]=1}).slice(0,who!=null?5:8)}
const deadline=()=>S.phase==='season'&&!S.nopo&&S.week>(RM?9:11);
function whatWouldItTake(t,want,base=[]){ // cheapest package from my roster the AI would accept
  const mine=S.teams[S.me].roster.filter(i=>!base.includes(i)),ok=[];const tryIt=g=>{const all=base.concat(g);if(judge(t,all,want)>=0)ok.push([eff(all)+all.length*3-(strength(S.teams[S.me].roster.filter(i=>!all.includes(i)).concat(want))-strength(S.teams[S.me].roster))*3,all])};
  mine.forEach(a=>tryIt([a]));for(let i=0;i<mine.length;i++)for(let j=i+1;j<mine.length;j++)tryIt([mine[i],mine[j]]);
  return ok.length?ok.sort((a,b)=>a[0]-b[0])[0][1]:null}
function doTrade(a,give,b,get){if(a===S.me||b===S.me){const f=a===S.me,o=f?b:a;S.tr=(S.tr||0)+1;S.trs=S.trs||`${(f?get:give).map(i=>P[i].n).join(' and ')} from ${S.teams[o].name}`;S.gv=(S.gv||[]).concat((f?give:get).map(i=>({i,t:o,w:S.week})));S.fa=(S.fa||[]).filter(i=>!(f?give:get).includes(i))}const A=S.teams[a],B=S.teams[b];A.roster=A.roster.filter(i=>!give.includes(i)).concat(get);B.roster=B.roster.filter(i=>!get.includes(i)).concat(give);
  const nm=l=>l.map(i=>P[i].n).join(' and ');note(`Trade: ${A.name} sent ${nm(give)} to ${B.name} for ${nm(get)}`,a===S.me||b===S.me);
  for(const t of[a,b])if(t!==S.me)while(S.teams[t].roster.length>S.rounds){const r=S.teams[t].roster,bl=best(r,est),c=r.filter(i=>!bl.includes(i)).sort((x,y)=>tv(P[x])-tv(P[y]))[0];r.splice(r.indexOf(c),1);note(`${S.teams[t].name} dropped ${P[c].n}`)}
  S.offers=S.offers.filter(o=>o.give.every(i=>S.teams[S.me].roster.includes(i))&&o.get.every(i=>S.teams[o.t].roster.includes(i)));fixLineup()}
function aiTrade(){for(let k=0;k<60;k++){const[a,b]=shuffle([...Array(S.n).keys()].filter(i=>!human(i)));const x=pickOf(S.teams[a].roster),y=pickOf(S.teams[b].roster);
  if(P[x].pos===P[y].pos||tv(P[x])<18||tv(P[y])<18)continue;if(judge(a,[y],[x])>=-3&&judge(b,[x],[y])>=-3)return doTrade(a,[x],b,[y])}}
function makeOffer(){S.offers=[];if(S.mp||deadline()||S.phase!=='season')return;const mine=S.teams[S.me].roster;
  for(let k=0;k<260;k++){const t=Math.floor(rnd()*S.n);if(t===S.me)continue;const give=[pickOf(mine)],r=S.teams[t].roster,get=[pickOf(r)];if(rnd()<.35){const z=pickOf(mine);if(!give.includes(z))give.push(z)}
    if(P[give[0]].pos===P[get[0]].pos&&give.length===1||tv(P[give[0]])<18||tv(P[get[0]])<18)continue;
    if(judge(t,give,get)>=0&&eff(get)>=eff(give)*.92){S.offers.push({t,give,get});return}}}

/* ---- weekly simulation ---- */
// weekly stat lines are saved in this order for the game log
const GL={QB:['cmp','att','py','pt','int','car','ry','rt'],RB:['car','ry','rt','rec','tgt','cy','ct'],WR:['rec','tgt','cy','ct'],TE:['rec','tgt','cy','ct'],K:['fg','fga','xp'],DST:['sk','to','dt','pa']};
function projLine(p,w=S.week){ // expected stat line behind a weekly projection
  const v=proj(p,w),m=v/scMul(p),o={fp:v};if(!v)return o;
  if(p.pos==='K')return{...o,fg:m*.21,fga:m*.21+.3,xp:m*.3};if(p.pos==='DST')return{...o,sk:m*.33*dsty(p)[0],to:m*.17*dsty(p)[1],dt:m*.016,pa:Math.max(0,22-(m-7)*1.6)};
  const x=styleLine(p,m);if(p.pos==='QB')return{...o,py:x.py,pt:x.pt,int:x.int,ry:x.ry,rt:x.rt};
  return p.pos==='RB'?{...o,ry:x.ry,rt:x.rt,car:x.car,rec:x.rec,tgt:x.tgt,cy:x.cy,ct:x.ct}:{...o,rec:x.rec,tgt:x.tgt,cy:x.cy,ct:x.ct}}
const dsty=p=>STYLE['DST'+team(p).toLowerCase()]||[1,1];
const flips=(n,c)=>{let k=0;for(let i=0;i<n;i++)if(rnd()<c)k++;return k};
// yards on n touches: most go for a normal gain, and a few break long as often as they really do for him
function gain(n,avg,lr,lo,sd){if(n<=0)return 0;const big=33,l=Math.min(lr,avg*.45/big);let y=0,b=0;for(let i=0;i<n;i++)if(rnd()<l){y+=Math.min(80,20-13*Math.log(1-rnd()*.99));b++}const r=n-b;return Math.round(Math.max(lo,y+r*(avg-l*big)/(1-l)+gauss()*sd*Math.sqrt(r)))}
const squeeze=(x,a,b)=>x<=a?x:Math.min(b,Math.round(a+(x-a)*.4)); // busy days happen, silly ones do not
function play(p,m){ // m = expected PPR points this week; builds a stat line and scores it
  const R=Math.round;let pts,line,st;
  if(p.pos==='QB'){const E=styleLine(p,m),py=Math.max(40,R(E.py*Math.max(.35,1+gauss()*.24))),pt=pois(E.pt),it=pois(E.int),ca=squeeze(pois(E.car*Math.max(.3,1+gauss()*.2)),11,16),rt=Math.min(ca,pois(E.rt)),ry=ca?R(ca*E.ry/E.car+gauss()*4*Math.sqrt(ca)):0,cm=Math.max(1,R(py/clamp(E.py/28/E.acc+gauss()*1.1,8.5,15))),at=Math.max(cm+it,squeeze(R(cm/clamp(E.acc+gauss()*.05,.46,.86)),41,56));st={cmp:cm,att:at,py,pt,int:it,car:ca,ry,rt}}
  else if(p.pos==='K'){const fg=pois(m*.21),xp=pois(m*.3),fa=fg+pois(.3);st={fg,fga:fa,xp};pts=fg*3+xp+(fg?pois(fg*.22):0);line=`${fg} FG, ${xp} XP`}
  else if(p.pos==='DST'){let pa;const sk=pois(m*.33*dsty(p)[0]),to=pois(m*.17*dsty(p)[1]),td=pois(m*.016);pa=Math.max(0,R(22-(m-7)*1.6+gauss()*8));if(pa===1)pa=3;st={sk,to,dt:td,pa};pts=sk+to*2+td*6+(pa===0?10:pa<7?7:pa<14?4:pa<21?1:pa<28?0:pa<35?-1:-4);line=`${sk} sacks, ${to} takeaways${td?`, ${td} TD`:''}, ${pa} allowed`}
  else{const x=styleLine(p,m),rb=p.pos==='RB',g=clamp(1+gauss()*.2,.4,1.5),h=clamp(1+gauss()*.2,.4,1.5);
    const ca=rb?squeeze(Math.max(0,R(x.car*g+gauss()*Math.sqrt(x.car)*.45)),26,33):0,tg=squeeze(pois(x.tgt*h),rb?9:13,rb?13:19),rec=flips(tg,x.cr),rt=Math.min(ca,5,pois(x.rt*Math.sqrt(g))),ct=Math.min(rec,pois(x.ct*Math.sqrt(h)));
    const ry=ca?gain(ca,x.yc,x.rl,rt*2-3,3.3):0,cy=rec?gain(rec,x.yr,x.cl,Math.max(ct*2,1),rb?4:5):0;st=rb?{car:ca,ry,rt,rec,tgt:tg,cy,ct}:{rec,tgt:tg,cy,ct}}
  if(!line){pts=ptsOf(p,st);line=say1(p,st)}
  return[Math.round(pts*10)/10,line,st]}
// Weeks simmed before stat lines were saved: rebuild a line for every player who scored.
// Lines printed in the newsletter are kept as they were; the rest are drawn from the same model,
// fitted to that week's exact points and steered toward the season totals. Totals are then the sum.
const ptsOf=(p,s)=>{const r=recW(p),g=k=>s[k]||0;if(p.pos==='QB')return g('py')/25+g('pt')*ptdV()-g('int')*2+g('ry')/10+g('rt')*6;if(p.pos==='K')return g('fg')*3+g('xp');
  if(p.pos==='DST'){const a=g('pa');return g('sk')+g('to')*2+g('dt')*6+(a===0?10:a<7?7:a<14?4:a<21?1:a<28?0:a<35?-1:-4)}return g('ry')/10+g('cy')/10+g('rec')*r+(g('rt')+g('ct'))*6};
function readLine(p,l){const n=x=>{const m=l&&l.match(x);return m?+m[1]:0};
  if(p.pos==='QB'){const ry=n(/(-?\d+) rush\b(?! TD)/),rt=n(/(\d+) rush TD/);return{cmp:n(/^(\d+)\//),att:n(/\/(\d+)/),py:n(/(-?\d+) yds/),pt:n(/yds, (\d+) TD/),int:n(/(\d+) INT/),car:Math.max(rt,ry>0?Math.round(ry/5)+1:1),ry,rt}}
  if(p.pos==='RB'){const rec=n(/(\d+) rec/);return{car:n(/(\d+) car/),ry:n(/(\d+) yds/),rt:n(/(\d+) TD/),rec,tgt:Math.round(rec*1.28),cy:n(/rec for (\d+)/),ct:0}}
  if(p.pos==='K')return{fg:n(/(\d+) FG/),fga:n(/(\d+) FG/),xp:n(/(\d+) XP/)};
  if(p.pos==='DST')return{sk:n(/(\d+) sacks/),to:n(/(\d+) takeaways/),dt:n(/(\d+) TD/),pa:n(/(\d+) allowed/)};
  const rec=n(/(\d+) rec/);return{rec,tgt:Math.round(rec*1.5),cy:n(/(\d+) yds/),ct:n(/(\d+) TD/)}}
function fitLine(p,v,want){const near=(s)=>Math.abs(ptsOf(p,s)-v)<.051;let best=null,bd=1e9,ok=0;
  for(let k=0;k<(want==='big'?6000:400)&&ok<(want==='big'?1:14);k++){const m=Math.max(1.5,v/scMul(p))*(.7+rnd()*.7),s=play(p,m)[2],d=v-ptsOf(p,s);
    if(p.pos==='QB'){s.py+=Math.round(d*25);if(s.py<s.cmp*3||s.py>s.cmp*19)continue;}
    else if(p.pos==='K')s.xp+=Math.round(d);else if(p.pos==='DST')s.sk+=Math.round(d);
    else if(p.pos==='RB'){s.ry+=Math.round(d*10);if(s.ry>0&&!s.car)s.car=1;if(s.ry>s.car*11+12)continue}
    else{s.cy+=Math.round(d*10);if(s.cy>0&&!s.rec||s.cy>s.rec*26+15)continue}
    if(want==='big'){if(p.pos==='QB'){s.att=Math.round(s.py/(7+rnd()*2.4));s.cmp=Math.round(s.att*(.66+rnd()*.1));if(s.py<240||s.py>520||s.pt>6)continue}if(p.pos==='RB'){s.car=Math.max(s.rt,Math.round(s.ry/(5.2+rnd()*2.4)));if(s.car>32||s.ry<70||s.rec>12||s.ry>270)continue}if((p.pos==='WR'||p.pos==='TE')&&(s.rec>15||s.cy<80||s.cy>260||s.cy<s.rec*7))continue;if(p.pos==='DST'&&s.sk>8)continue}
    if(Object.values(s).some(x=>x<0)&&!(p.pos==='QB'&&s.py>0&&s.ry<0)||s.xp>8||s.sk>11||!near(s))continue;ok++;
    let q=0;if(want&&want!=='big')for(const t in want)q+=Math.abs((s[t]||0)-want[t])/(want[t]+1);if(q<bd){bd=q;best=s}}
  if(best)return best; // nothing natural fits, so build the plainest line with those points
  if(p.pos==='QB'){const s={cmp:0,att:3,py:0,pt:0,int:0,car:1,ry:0,rt:0};while(v-ptsOf(p,s)<0)s.int++;s.py=Math.round((v-ptsOf(p,s))*25);s.cmp=Math.ceil(s.py/12);s.att=Math.round(s.cmp*1.6)+3;return s}
  if(p.pos==='K')return{fg:Math.floor(v/3),fga:Math.floor(v/3),xp:Math.round(v%3)};
  if(p.pos==='DST'){const s={sk:0,to:0,dt:0,pa:v<-1?37:v<0?30:24};s.sk=Math.max(0,Math.round(v-ptsOf(p,s)));return s}
  const y=Math.max(0,Math.round(v*10));if(p.pos==='RB')return{car:Math.ceil(y/5),ry:y,rt:0,rec:0,tgt:0,cy:0,ct:0};
  const w=recW(p),r=y?Math.max(1,Math.floor(v/(w+1))):0;return{rec:r,tgt:r+1,cy:Math.max(0,Math.round((v-r*w)*10)),ct:0}}
// leagues from before projections were saved: starters have the real number on file, everyone else is worked out from the games he had played by then
function fillProj(){if(S.phase==='draft'||S.week<2||S.pj)return false;S.pj={};for(const p of P){if(!live(p))continue;const l=S.pts[p.id]||[],b=draftPts(p),a=S.pj[p.id]=[];let s=0,n=0;for(let w=1;w<S.week&&w<18;w++){a[w]=l[w]==null?0:+((b*10+s)/(10+n)*matchup(p,w)).toFixed(1);if(l[w]!=null){s+=l[w];n++}}}
  (S.results||[]).forEach((R,w)=>R&&R.forEach(r=>{for(const[l,x]of[[r.la,r.xa],[r.lb,r.xb],[(r.ba||[])[0],(r.ba||[])[1]],[(r.bb||[])[0],(r.bb||[])[1]]])if(l&&x)l.forEach((i,k)=>{if(i!=null&&x[k]!=null&&S.pj[i])S.pj[i][w]=x[k]})}));return true}
function backfill(){
  if(S.phase==='draft'||S.week<2)return false;S.gl=S.gl||{};const known={};
  (S.issues||[]).forEach((n,w)=>{if(!n)return;const k=known[w]={};[...n.stars,...(n.dud?[n.dud]:[]),...n.wire].forEach(s=>k[P[s.i].n]=s.x);
    for(const g of n.games){let m=g.x.match(/(?:\. |^)(?:The )?([^.]*?(?: [JS]r\.)?) led the way with [\d.]+ \((.+?)\)\./)||g.x.match(/came from (?:the )?(.+?), good for [\d.]+ \((.+?)\)\./)||g.x.match(/\. (?:The )?([^.]*?(?: [JS]r\.)?) did the damage: [\d.]+ points on (.+?)\./);if(m)k[m[1]]=m[2]}});
  let did=false;
  for(const p of P){if(!live(p)||!S.pts[p.id])continue;const a=S.pts[p.id],L=S.gl[p.id]=S.gl[p.id]||{},miss=[];for(let w=1;w<S.week;w++)if(a[w]!=null&&!L[w])miss.push(w);if(!miss.length)continue;did=true;
    const T=S.tot[p.id],gp=games(p).length,full=T&&T.g===gp,keys=GL[p.pos],rem={};if(full)keys.forEach(k=>rem[k]=T[k]||0);
    const put=(w,s)=>{L[w]=keys.map(k=>s[k]||0);if(full)keys.forEach(k=>rem[k]-=s[k]||0)};
    if(full)for(const w in L)keys.forEach((k,i)=>rem[k]-=L[w][i]);
    const left=miss.filter(w=>{const src=[w===S.week-1&&S.lines[p.id],known[w]&&known[w][p.n]].filter(Boolean);for(const x of src){const s=readLine(p,x.replace(/^.*?\. (?=\d)/,''));if(Math.abs(ptsOf(p,s)-a[w])<.051||p.pos==='K'&&s.fg){put(w,s);return false}}return true}).sort((x,y)=>a[y]-a[x]);
    const sum=left.reduce((t,w)=>t+Math.max(1,a[w]),0);let sl=sum;
    left.forEach(w=>{const sh=Math.max(1,a[w])/sl,want=full?Object.fromEntries(keys.map(k=>[k,Math.max(0,rem[k]*sh)])):null;put(w,fitLine(p,a[w],want));sl-=Math.max(1,a[w])});
    const N={g:gp,fp:+games(p).reduce((t,x)=>t+x,0).toFixed(1)};keys.forEach((k,i)=>N[k]=Object.values(L).reduce((t,l)=>t+l[i],0));S.tot[p.id]=N}
  return did}
// Players with a guaranteed season average (PPR points per game). A slow start is allowed,
// but the slack shrinks to nothing by the end of the year. Weekly lines stay real rolls of the same model.
const FLOOR={'Jahmyr Gibbs':19};
function playWeek(p,m,w){const fl=FLOOR[p.n];if(!fl)return play(p,m*S.talent[p.id]);
  const f=scored(p,fl),g=games(p),sum=g.reduce((a,x)=>a+x,0),slack=Math.min(9,2+g.length*1.5)*Math.min(1,(LW()-w)/5),need=Math.min(30,f*(g.length+1)-slack-sum);let best=null;
  for(let k=0;k<80;k++){const r=play(p,m*Math.max(1,S.talent[p.id]));if(!best||r[0]>best[0])best=r;if(r[0]>=need)return r}return best}
const HURT=[['ankle',1],['hamstring',2],['concussion',1],['knee',3],['shoulder',2],['ankle',4],['hamstring',1],['ribs',1],['knee',7],['foot',5],['ACL',18]];
const say1=(p,s)=>{const td=n=>n?`, ${n} TD`:'';return p.pos==='QB'?`${s.cmp}/${s.att}, ${s.py} yds, ${s.pt} TD, ${s.int} INT, ${s.ry} rush${s.rt?`, ${s.rt} rush TD`:''}`:p.pos==='K'?`${s.fg} FG, ${s.xp} XP`:p.pos==='DST'?`${s.sk} sacks, ${s.to} takeaways${td(s.dt)}, ${s.pa} allowed`:p.pos==='RB'?`${s.car} car, ${s.ry} yds, ${s.rec} rec for ${s.cy}${td(s.rt+s.ct)}`:`${s.rec} rec, ${s.cy} yds${td(s.ct)}`};
/* One NFL week as a single set of books. Backs and receivers are played first; everything else is derived:
   QB completions, yards and TDs = what his receivers caught, plus catches by players outside the pool.
   Extra points = touchdowns scored. Interceptions = the other defense's takeaways. Points allowed = what the other offense scored. */
function playAll(w){
  const on={},M={},L={},X={},T={},t0=()=>({rec:0,cy:0,ct:0,rt:0,ey:0,et:0});for(const t in NFL)T[t]=t0();
  for(const p of P){if(!live(p)||S.bye[team(p)]===w||outWeeks(p,w)>0)continue;const k=promo(p,w);if(!k)continue;on[p.id]=p;M[p.id]=p.ppg*S.talent[p.id]*k*matchup(p,w)*(k>1?Math.max(load(p),.8):load(p))}
  const all=Object.values(on),of=x=>all.filter(p=>x.includes(p.pos)),R=Math.round;
  for(const p of of('RB WR TE')){L[p.id]=playWeek(p,M[p.id]/S.talent[p.id],w)[2]}
  // one quarterback can only throw for so much: when a whole receiving corps goes off at once, trim it to a real team total
  for(const t in T){const l=of('WR TE').filter(p=>team(p)===t).map(p=>L[p.id]),c=of('RB').filter(p=>team(p)===t).reduce((a,p)=>a+L[p.id].cy,0),y=l.reduce((a,s)=>a+s.cy,0);if(y+c>300&&y>0){const f=Math.max(.6,(300+(y+c-300)*.4-c)/y);l.forEach(s=>s.cy=R(s.cy*f))}
    const all=of('RB WR TE').filter(p=>team(p)===t).map(p=>L[p.id]),tr=all.reduce((a,s)=>a+s.rec,0);if(tr>25){const f=(25+(tr-25)*.45)/tr;all.forEach(s=>{const r=Math.max(s.ct,s.rec?1:0,R(s.rec*f)),k=s.rec?r/s.rec:1;s.tgt=Math.max(r,R(s.tgt*k));s.rec=r})}
    l.forEach(s=>s.ct=Math.min(s.ct,4));let n=l.reduce((a,s)=>a+s.ct,0);while(n>5||n>4&&rnd()<.85){const s=l.filter(s=>s.ct).sort((a,b)=>b.ct-a.ct)[0];s.ct--;n--}}
  for(const p of all)if(!'RB WR TE'.includes(p.pos)){const m=M[p.id];X[p.id]=p.pos==='QB'?{a:rnd(),b:rnd(),it:pois(styleLine(p,m).int),u:Math.max(.2,1+gauss()*.34),z:gauss(),v:rnd(),ac:gauss()*.05}:p.pos==='K'?{fg:pois(m*.21),miss:pois(.3),long:rnd()}:{sk:pois(m*.33*dsty(p)[0]),fum:pois(Math.max(.12,(m*.17-.62)*dsty(p)[1])),td:pois(m*.016)}}
  const inv=(l,u)=>{let k=0,c=Math.exp(-l),s=c;while(u>s&&k<9){k++;c*=l/k;s+=c}return k};
  const derive=()=>{for(const t in T)T[t]=t0();
    for(const p of of('RB WR TE')){const s=L[p.id],q=T[team(p)],c=catchE(p,M[p.id]);q.rec+=s.rec;q.cy+=s.cy;q.ct+=s.ct;q.rt+=s.rt||0;q.ey+=c.cy;q.et+=c.ct}
    for(const p of of('QB')){const q=T[team(p)],m=M[p.id],E=passE(p,m),x=X[p.id],oy=R(Math.max(0,E.py-q.ey)*(.4+1.2*x.a)*(q.cy>280?.4:.8)),ot=Math.min(inv(Math.max(0,E.pt-q.et),x.b),Math.max(0,5-q.ct)),oc=oy||ot?Math.max(ot,1,R(oy/13)):0,py=q.cy+Math.max(oy,ot*3),pt=q.ct+ot,cmp=q.rec+oc,r0=E.ry/10+E.rt*6,over=(Math.max(E.py,q.ey)-E.py)/25+4*(Math.max(E.pt,q.et)-E.pt),k=clamp(1-over*.25/Math.max(r0,.5),.82,1),ca=squeeze(R(E.car*k*x.u),11,16),ry=ca?R(ca*E.ry/E.car+x.z*4*Math.sqrt(ca)):0,rt=Math.min(ca,inv(E.rt*k,x.v));
      L[p.id]={cmp,att:Math.max(cmp+x.it,Math.ceil(cmp/.88),squeeze(R(cmp/clamp(E.acc+.015+x.ac*.9,.48,.85)),41,56)),py,pt,int:x.it,car:ca,ry,rt};q.pt=pt;q.rt+=rt;q.int=x.it}
    for(const t in T)T[t].td=(T[t].pt??T[t].ct)+T[t].rt;
    for(const p of of('K')){const q=T[team(p)],x=X[p.id];L[p.id]={fg:x.fg,fga:x.fg+x.miss,xp:Math.max(0,q.td-(x.long<.06?1:0))};q.fg=x.fg;q.xp=L[p.id].xp}
    for(const p of of('DST')){const f=(S.opp[w][team(p)]||'').slice(3),q=T[f]||t0(),x=X[p.id],to=(q.int||0)+x.fum;L[p.id]={sk:x.sk,to,dt:Math.min(x.td,Math.max(1,to)),pa:(q.td||0)*6+(q.xp??q.td??0)+(q.fg||0)*3}}};
  const pts=p=>{const x=X[p.id];return R((ptsOf(p,L[p.id])+(p.pos==='K'?R(x.fg*.22*(x.long*2)):0))*10)/10};
  derive();return{on,L,M,derive,pts}}
// ONE-TIME: one of your starting backs or receivers has a 60-point day. His QB and the other defense are rebuilt to match
function bigDay(W,ids){const c=ids.map(i=>P[i]).filter(p=>p&&W.on[p.id]&&(p.pos==='RB'||p.pos==='WR')),wt=c.map(p=>Math.pow(est(p),3));if(!c.length)return false;let r=rnd()*wt.reduce((a,b)=>a+b,0),k=0;while(k<c.length-1&&(r-=wt[k])>0)k++;
  const p=c[k],v=Math.round((60.2+rnd()*rnd()*11)*10)/10,td=s=>s.ct+(s.rt||0);let b=null;for(let q=0;q<40;q++){const s=fitLine(p,v,'big');if(!b||td(s)<td(b))b=s;if(td(b)<=4)break}W.L[p.id]=b;S.bx={w:S.week,i:p.id};W.derive();return true}
// ONE-TIME: two of your starters post 323.4 and 173.5 in the same week, almost all of it on huge catches
function hugeLine(p,v,s0){const r=recW(p),rb=p.pos==='RB',g=rb?{car:s0.car,ry:s0.ry,rt:s0.rt}:{},left=v-(rb?g.ry/10+g.rt*6:0),n0=v>250?33:21,lo=v>250?34:24;
  for(let k=0;k<400;k++){const rec=n0+Math.floor(rnd()*4),ct=Math.min(rec-3,Math.round((left-rec*r-rec*(lo+rnd()*7)/10)/6)),y=(left-rec*r-ct*6)*10,cy=Math.round(y);if(ct<1||Math.abs(y-cy)>.01||cy/rec>46||cy/rec<20)continue;return{...g,rec,tgt:rec+1+Math.floor(rnd()*3),cy,ct}}return null}
function hugeDay(W,ids){const o={WR:0,TE:1,RB:2},c=ids.filter(i=>i!=null).map(i=>P[i]).filter(p=>W.on[p.id]&&p.pos in o).sort((a,b)=>o[a.pos]-o[b.pos]||est(b)-est(a));if(c.length<2)return false;
  const a=c[0],b=c.find(p=>p!==a&&p.pos!=='RB'&&team(p)!==team(a))||c[1],x=hugeLine(a,323.4,W.L[a.id]),y=hugeLine(b,173.5,W.L[b.id]);if(!x||!y)return false;W.L[a.id]=x;W.L[b.id]=y;S.bx={w:S.week,i:a.id,j:b.id};W.derive();return true}
// who got hurt this week: player and what happened
function rollHurt(on){const l=[];for(const p of P){if(!live(p)||!on[p.id]||p.pos==='K'||p.pos==='DST'||S.bx&&S.bx.j===p.id&&S.bx.w===S.week||S.bx&&S.bx.j!=null&&S.bx.i===p.id&&S.bx.w===S.week)continue;if(rnd()<{QB:.022,RB:.05,WR:.038,TE:.036}[p.pos]){const h=pickOf(HURT);if(h[1]>9&&rnd()<.5)continue;l.push([p.id,h])}}return l}
function simWeek(){
  const w=S.week,sl=slots();S.news=[];if(!S.rt)aiMoves();fixLineup();
  // friends who forget: empty spots and players who are out get the best healthy bench player
  const fill=(l,r)=>{l=slots().map((_,i)=>r.includes((l||[])[i])?l[i]:null);l.forEach((x,i)=>{if(x!=null&&proj(P[x])>=.5)return;const c=r.map(j=>P[j]).filter(p=>!l.includes(p.id)&&fits(slots()[i],p.pos)&&proj(p)>=.5).sort((a,b)=>proj(b)-proj(a))[0];if(c)l[i]=c.id});return l};
  if(S.mp&&S.me>=0)S.hl[S.me]=[...S.lineup];
  const lus=S.teams.map((t,i)=>S.mp&&human(i)?fill(S.hl[i],t.roster):S.rt&&i===S.me?fill(S.lineup,t.roster):i===S.me?[...S.lineup]:best(t.roster));
  const ex=ids=>ids.map(i=>i==null?0:+proj(P[i],w).toFixed(1)),bn=t=>S.teams[t].roster.filter(i=>!lus[t].includes(i)),before={};S.teams.forEach((_,t)=>before[t]=[ex(lus[t]),bn(t),ex(bn(t))]);
  S.pj=S.pj||{};for(const p of P)if(live(p))(S.pj[p.id]=S.pj[p.id]||[])[w]=+proj(p,w).toFixed(1);
  S.lines={};const W=S.fk?Fk.play(w):RM?playReal(w):playAll(w);const big=S.big;delete S.big;delete S.once;if(big&&(big.two?hugeDay:bigDay)(W,lus[S.me]))big();
  for(const p of P){if(!live(p))continue;const a=S.pts[p.id]=S.pts[p.id]||[];if(!W.on[p.id]){a[w]=null;continue}
    const x=W.pts(p),st=W.L[p.id];a[w]=x;S.lines[p.id]=say1(p,st);const T=S.tot[p.id]=S.tot[p.id]||{g:0,fp:0};T.g++;T.fp=+(T.fp+x).toFixed(1);for(const q in st)T[q]=(T[q]||0)+st[q];const G=S.gl=S.gl||{};(G[p.id]=G[p.id]||{})[w]=GL[p.pos].map(q=>st[q]||0)}
  const sc=t=>Math.round(lus[t].reduce((a,i)=>a+(i==null?0:S.pts[i][w]||0),0)*10)/10;
  const g=games4(w);S.results[w]=g.map(([a,b])=>({a,b,sa:sc(a),sb:sc(b),la:lus[a],lb:lus[b],xa:before[a][0],xb:before[b][0],...(human(a)||human(b)?{ba:before[a].slice(1),bb:before[b].slice(1)}:{}),sl:SLOTS}));
  if(w>regWeeks())for(const r of S.results[w])if(r.sa===r.sb)S.seeds.indexOf(r.a)<S.seeds.indexOf(r.b)?r.sa=+(r.sa+.1).toFixed(1):r.sb=+(r.sb+.1).toFixed(1);
  if(!RM)for(const[i,h]of S.fk?W.hurt:rollHurt(W.on)){const p=P[i];S.inj[i]={k:h[0],until:w+h[1]};(S.hurts=S.hurts||[]).push([w,i,h[0],h[1]]);const o=owner(i);if(o>=0&&(tv(p)>9||o===S.me))S.news.push([i,h[0],h[1],o])}
  for(const[id,k,n,o]of S.news)note(`${P[id].n} (${S.teams[o]?S.teams[o].name:'free agent'}) hurt his ${k==='ACL'?'knee, torn ACL':k==='concussion'?'head, concussion':k}, out ${n>9?'for the season':n+' week'+(n>1?'s':'')}`,o===S.me);
  S.week++;if(RM)setOuts();if(S.mp){S.mp.rd={};for(const t in S.mp.h)S.hl[t]=best(S.teams[t].roster)}
  if(S.rt&&w<LW()){if(typeof wedAfter==='undefined')aiMoves();else S.aim=wedAfter(edge(w,'max'))}
  if(S.nopo){if(w>=LW()){S.champ=standings()[0].t;S.phase='done';note(`${S.teams[S.champ].name} finished in first place`,S.champ===S.me)}}
  else if(w===regWeeks()){S.seeds=standings().map(r=>r.t).slice(0,PLAYOFF(S.n));S.alive=[...S.seeds]}
  else if(w>regWeeks()){for(const r of S.results[w]){const L=r.sa>r.sb?r.b:r.a;S.alive=S.alive.filter(t=>t!==L)}if(S.alive.length===1){S.champ=S.alive[0];S.phase='done';note(`${S.teams[S.champ].name} won the championship`,S.champ===S.me)}}
  writeIssue(w);if(S.phase==='season')makeOffer();
}
/* ---- weekly newsletter: every sentence comes from the week's real results ---- */
function writeIssue(w){
  const T=t=>S.teams[t].name,n1=x=>x.toFixed(1),pt=i=>S.pts[i][w]||0,G=S.results[w],post=w>regWeeks(),bags={},say=(k,l)=>{if(!bags[k]||!bags[k].length)bags[k]=shuffle([...l.keys()]);return l[bags[k].pop()]};
  const nm=i=>(P[i].pos==='DST'?'the ':'')+P[i].n,cap1=s=>s[0].toUpperCase()+s.slice(1);
  const st=standings(),rec=t=>{const r=st.find(r=>r.t===t);return`${r.w}-${r.l}${r.d?'-'+r.d:''}`};
  const top=l=>l.filter(i=>i!=null).sort((a,b)=>pt(b)-pt(a))[0];
  const gs=G.map(g=>{const aw=g.sa>=g.sb,W=aw?g.a:g.b,L=aw?g.b:g.a,a=aw?g.sa:g.sb,b=aw?g.sb:g.sa,lw=aw?g.la:g.lb,ll=aw?g.lb:g.la;return{W,L,a,b,d:+(a-b).toFixed(1),lw,ll}});
  const games=gs.map(g=>{const{W,L,a,b,d}=g,sc=`${n1(a)} to ${n1(b)}`,x=[];
    if(!d)x.push(`${T(W)} and ${T(L)} tied at ${n1(a)}.`);
    else if(d<6)x.push(say('c',[`${T(W)} survived ${T(L)}, ${sc}.`,`${T(W)} edged ${T(L)} by ${n1(d)}, ${sc}.`,`${T(L)} came up ${n1(d)} short against ${T(W)}, ${sc}.`]));
    else if(d>=35)x.push(say('b',[`${T(W)} flattened ${T(L)}, ${sc}.`,`${T(W)} ran away from ${T(L)}, ${sc}.`,`${T(L)} never had a chance against ${T(W)}, ${sc}.`]));
    else x.push(say('m',[`${T(W)} beat ${T(L)}, ${sc}.`,`${T(W)} handled ${T(L)}, ${sc}.`,`${T(W)} took down ${T(L)}, ${sc}.`,`${T(W)} got past ${T(L)}, ${sc}.`]));
    const s=top(g.lw),l=top(g.ll);
    if(s!=null)x.push(say('s',[`${cap1(nm(s))} led the way with ${n1(pt(s))} (${S.lines[s]}).`,`${cap1(nm(s))} did the damage: ${n1(pt(s))} points on ${S.lines[s]}.`,`The big day came from ${nm(s)}, good for ${n1(pt(s))} (${S.lines[s]}).`]));
    let bg=null;for(const i of S.teams[L].roster)if(!g.ll.includes(i)&&P[i].pos!=='K'&&P[i].pos!=='DST')g.ll.forEach((j,k)=>{if(fits(SLOTS[k],P[i].pos)){const q=pt(i)-(j==null?0:pt(j));if(!bg||q>bg.q)bg={q,i,j}}});
    if(d&&bg&&bg.q>d)x.push(`${T(L)} had ${P[bg.i].n} and ${n1(pt(bg.i))} points on the bench${bg.j!=null?`, and starting him over ${P[bg.j].n} would have won it`:', which would have won it'}.`);
    else{const du=g.ll.filter(i=>i!=null&&est(P[i])>12&&pt(i)<5).sort((a,b)=>pt(a)-pt(b))[0];if(du!=null)x.push(`${P[du].n} gave ${T(L)} only ${n1(pt(du))}.`);else if(l!=null)x.push(`${cap1(nm(l))} had ${n1(pt(l))} in the ${d?'loss':'tie'}.`)}
    if(post)x.push(S.champ===W?`The title goes to ${T(W)}.`:`That sends ${T(W)} through and ends the season for ${T(L)}.`);else x.push(`That makes it ${rec(W)} for ${T(W)} and ${rec(L)} for ${T(L)}.`);
    return{W,L,a,b,x:x.join(' ')}});
  const all=gs.flatMap(g=>[[g.W,g.a],[g.L,g.b]]).sort((a,b)=>b[1]-a[1]),hi=all[0],lo=all[all.length-1],cl=[...gs].sort((a,b)=>a.d-b.d)[0],bl=[...gs].sort((a,b)=>b.d-a.d)[0];
  let head=S.champ!=null?`The 2027 title goes to ${T(S.champ)}`:bl.d>=60?`${T(bl.W)} crushed ${T(bl.L)} by ${Math.round(bl.d)}`:cl.d<2&&cl.d>0?`${T(cl.W)} escaped by ${n1(cl.d)}`:`${T(hi[0])} put up ${n1(hi[1])}`;
  const lead=[`${T(hi[0])} posted the high score of the week at ${n1(hi[1])}${G.length>1?`, and ${T(lo[0])} brought up the rear with ${n1(lo[1])}`:''}.`];
  if(G.length>1)lead.push(cl.d?`The tightest finish was ${T(cl.W)} over ${T(cl.L)} by ${n1(cl.d)}, and the biggest gap was ${T(bl.W)} over ${T(bl.L)} by ${n1(bl.d)}.`:`${T(cl.W)} and ${T(cl.L)} could not be separated.`);
  if(!post){const c=PLAYOFF(S.n);lead.push(`First place belongs to ${T(st[0].t)} at ${rec(st[0].t)}. The last playoff spot belongs to ${T(st[c-1].t)} at ${rec(st[c-1].t)}, with ${T(st[c].t)} next in line at ${rec(st[c].t)}.`)}
  const own=i=>{const o=owner(i);return o<0?'Free agent':T(o)},pl=P.filter(p=>live(p)&&S.pts[p.id][w]!=null);
  const stars=[...pl].sort((a,b)=>pt(b.id)-pt(a.id)).slice(0,3).map(p=>({i:p.id,v:pt(p.id),x:`${own(p.id)}. ${S.lines[p.id]}`}));
  const started=new Set(G.flatMap(g=>[...g.la,...g.lb])),dud=pl.filter(p=>started.has(p.id)&&p.pos!=='K'&&p.pos!=='DST').sort((a,b)=>(est(b)-pt(b.id))-(est(a)-pt(a.id)))[0];
  const wire=pl.filter(p=>owner(p.id)<0&&p.pos!=='K'&&p.pos!=='DST').sort((a,b)=>pt(b.id)-pt(a.id)).slice(0,3).map(p=>({i:p.id,v:pt(p.id),x:S.lines[p.id]}));
  const lg=S.log.filter(l=>l.w===w),moves=[...lg.filter(l=>l.x.startsWith('Trade')),...lg.filter(l=>l.x.includes(' added '))].slice(0,6).map(l=>l.x),hurt=lg.filter(l=>l.x.includes(' hurt his ')).slice(0,8).map(l=>l.x);
  let next='';if(S.phase==='season'){const g=games4(S.week).map(([a,b])=>{const q=t=>{const r=st.find(r=>r.t===t);return r.w*1000+r.pf};return[a,b,q(a)+q(b)]}).sort((a,b)=>b[2]-a[2])[0];if(g)next=`${T(g[0])} (${rec(g[0])}) against ${T(g[1])} (${rec(g[1])}) is the one to watch.`}
  S.issues[w]={head,lead:lead.join(' '),games,stars,dud:dud?{i:dud.id,v:pt(dud.id),x:`${own(dud.id)}. ${S.lines[dud.id]}`}:null,wire,moves,hurt,next};
}
function games4(w){if(w<=regWeeks())return S.sched[w-1];if(!S.alive)return[];let l=[...S.alive];if(l.length===6)l=l.slice(2);const o=[];while(l.length>1)o.push([l.shift(),l.pop()]);return o}
function standings(){const r=S.teams.map((_,t)=>({t,w:0,l:0,d:0,pf:0,pa:0,st:''}));
  S.results.forEach((g,w)=>{if(!g||w>regWeeks())return;for(const x of g)for(const[t,f,a]of[[x.a,x.sa,x.sb],[x.b,x.sb,x.sa]]){const q=r[t];q.pf+=f;q.pa+=a;const c=f>a?'W':f<a?'L':'T';c==='W'?q.w++:c==='L'?q.l++:q.d++;q.st=q.st[0]===c?c+(+q.st.slice(1)+1):c+'1'}});
  return r.sort((a,b)=>b.w+b.d/2-a.w-a.d/2||b.pf-a.pf)}
if(typeof module!=='undefined')module.exports={tradeLook,evenUp,findDeals,topUp,scMul,recW,scLbl,styleLine,kind,styleOf,usePool,playReal,setOuts,LW,teamW,get RM(){return RM},bigDay,passE,load,scored,backfill,live,team,RECW,GL,ptsOf,buildMates,interest,teamNeeds,newLeague,get S(){return S},set S(x){S=x},aiChoose,draft,teamAt,total,simWeek,best,standings,board:()=>board,rank:()=>rank,whatWouldItTake,judge,tv,freeAgents,proj,slots,rosterDuring,doTrade,regWeeks,est,strength,eff};
