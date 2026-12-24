/* Awards: 50 goals that carry over between leagues, plus the archive of finished leagues. Kept in this browser. */
const TIER={b:['Bronze',10,'#e0935a'],s:['Silver',25,'#cfd9e6'],g:['Gold',75,'#ffcf4a'],x:['Secret',25,'#ab93ff'],p:['Platinum',200,'#bdf0ff']};
const LEVELS=[[0,'Rookie'],[100,'Backup'],[250,'Starter'],[450,'Captain'],[700,'All-Star'],[1000,'MVP'],[1350,'Legend'],[1705,'Hall of Famer']];
// id, tier, name, what you do, metric (a running best), goal. Metrics listed in LESS want a small number
const AW=[
 ['draft','b','On the Clock','Finish your first draft'],['win','b','First Blood','Win your first game'],['trade','b',"Let's Make a Deal",'Complete a trade'],['add','b','Off the Street','Add a free agent'],
 ['p100','b','Triple Digits','Score 100 in a week','score',100],['st3','b','Winning Streak','Win 3 straight','streak',3],['rand','b','Leave It to Fate','Draft from a randomized slot'],['h30','b','Big Day','Have a starter score 30','hit',30],
 ['live','b','Film Session','Watch a full live matchup without skipping'],['news','b','Extra, Extra','Read a weekly newsletter'],['wrec','b','Above .500','Finish the regular season with a winning record'],['m40','b','Blowout','Win by 40','margin',40],
 ['c5','b','Squeaker','Win by less than 5','close',5],['wrap','b',"That's a Wrap",'Watch your whole Season Wrapped'],['fin','b','Full Season','Finish a league'],['stack','b','Stacked','Start a QB and his receiver, and both score 15','stack',15],
 ['dst','b','Defense Wins','Get 15 from your defense','dst',15],['kick','b','Leg Day','Get 15 from your kicker','kick',15],
 ['play','s','Clinched','Make the playoffs'],['st5','s','On Fire','Win 5 straight','streak',5],['p180','s','Fireworks','Score 180 in a week','score',180],['h40','s','Forty Burger','Have a starter score 40','hit',40],['top','s','Top Dog','Post the highest score of the week','rank',2],
 ['c1','s',"Hair's Breadth",'Win by less than 1','close',1],['deal5','s','Wheeler Dealer','Make 5 trades in one season','deals',5],['wire','s','Waiver Wizard','Have a pickup score 25 in your lineup','wire',25],['steal','s','Draft Steal','Have a pick finish 20 spots better at his position than you drafted him','steal',20],
 ['perf','s','Perfect Lineup','Leave zero points on the bench','left',.05],['back','s','Comeback','Win after falling to a 10% win chance','low',10.5],['m70','s','Demolition','Win by 70','margin',70],['short','s','Bye, Everybody','Win while missing 5 players to byes or injuries','miss',5],
 ['fmt','s','All Formats','Finish leagues in PPR, Half and Standard','fmt',3],['reg','s','Regular','Finish 5 leagues','done',5],
 ['champ','g','Champion','Win a title'],['p200','g','Two Hundred Club','Score 200 in a week','score',200],['h50','g','Fifty Piece','Have a starter score 50','hit',50],['seed','g','Number One Seed','Finish first in the regular season'],['worst','g','Worst to First','Lose 3 of your first 4 and win the title'],
 ['last','g','Last Pick, Last Laugh','Win a title from the last draft slot'],['deep','g','Deep Waters','Win a title in a league of 20 or more'],['home','g','Homegrown','Win a title without making a trade'],['b2b','g','Back to Back','Win 2 titles in a row','row',2],['perfect','g','Untouchable','Finish the regular season with 2 losses or fewer'],['king','g','King of 32','Win a 32-team league'],
 ['rob','x','Robbed','Lose with the second-highest score of the week'],['bw','x','Benchwarmer','Have one benched player beat all of your starting running backs combined by 10'],['egg','x','Goose Egg','Win with a starter who played and scored 0 or less'],['rev','x','Revenge Game','Lose to a team starting a player you traded them'],['rock','x','Rock Bottom','Finish the regular season dead last'],
 ['hof','p','Hall of Famer','Unlock the other 49']
].map(([id,t,n,d,m,goal])=>({id,t,n,d,m,goal}));
const AWI=Object.fromEntries(AW.map(a=>[a.id,a])),LESS=new Set(['close','rank','left','low']);
const newCareer=()=>({v:1,got:{},m:{},past:[],gone:[],snd:0});
const awPts=C=>AW.reduce((a,x)=>a+(C.got[x.id]?TIER[x.t][1]:0),0),AWMAX=AW.reduce((a,x)=>a+TIER[x.t][1],0);
const awLevel=C=>{const p=awPts(C);let i=0;while(i<LEVELS.length-1&&p>=LEVELS[i+1][0])i++;return{i,n:LEVELS[i][1],p,next:LEVELS[i+1]}};
// my games so far, oldest first. x marks weeks and players that were boosted on request, so they never earn anything
function myGames(){const g=[],me=S.me;for(let w=1;w<18;w++){const R=S.results[w]||[],r=R.find(x=>x.a===me||x.b===me);if(!r)continue;const f=r.a===me,s=f?r.sa:r.sb,gift=S.bx&&S.bx.w===w;
  g.push({w,o:f?r.b:r.a,s,os:f?r.sb:r.sa,l:(f?r.la:r.lb)||[],ol:(f?r.lb:r.la)||[],xa:(f?r.xa:r.xb)||[],xo:(f?r.xb:r.xa)||[],b:((f?r.ba:r.bb)||[[]])[0]||[],x:gift||s>=300,xi:gift?S.bx.i:-1,xx:s>=300,R})}return g}
function awardScan(C,o={}){ // reads the whole current league, so nothing is missed however it was simmed
  const fresh=[],give=(id,s)=>{if(!C.got[id]){C.got[id]={t:Date.now(),s:s||'',lg:S&&S.lid};fresh.push(id)}};
  const put=(m,v,s)=>{if(v==null||!isFinite(v))return;const less=LESS.has(m);if(C.m[m]==null||(less?v<C.m[m]:v>C.m[m]))C.m[m]=+v.toFixed(2);for(const a of AW)if(a.m===m&&!C.got[a.id]&&(less?v<a.goal:v>=a.goal))give(a.id,s)};
  if(o.flag)give(o.flag,o.note);
  if(S&&S.phase!=='draft'){
    const me=S.me,G=myGames(),pt=(i,w)=>(S.pts[i]||[])[w],T=t=>S.teams[t].name,R=regWeeks(),N=i=>P[i].n,wn=w=>w>R?(w===LW()?'Championship':'Playoffs, week '+w):'Week '+w;let run=0;
    give('draft',`${S.n}-team league, ${scLbl()}`);if(S.rs)give('rand',`Slot ${S.order.indexOf(me)+1} of ${S.n}`);
    if((S.fa||[]).length)give('add',N(S.fa[0]));if(S.tr)give('trade',S.trs||'');put('deals',S.tr||0,`${S.tr} trades in a ${S.n}-team league`);
    for(const g of G){const won=g.s>g.os,k=`${wn(g.w)}, ${won?'beat':g.s<g.os?'lost to':'tied'} ${T(g.o)} ${g.s.toFixed(1)} to ${g.os.toFixed(1)}`,L=g.l.filter(i=>i!=null),val=i=>g.xx||i===g.xi?0:pt(i,g.w)||0,at=i=>`${N(i)}, ${val(i).toFixed(1)} in ${wn(g.w).replace(/^W/,'w')}`;
      const rk=1+g.R.flatMap(r=>[r.sa,r.sb]).filter(v=>v>g.s).length;
      if(!g.x){put('score',g.s,k);put('rank',rk,k);if(won)put('margin',g.s-g.os,k);if(!won&&g.s<g.os&&rk===2)give('rob',k)}
      if(won){give('win',k);put('close',g.s-g.os,k)}run=won?run+1:0;put('streak',run,`${k}, ${run} in a row`);
      for(const i of L){put('hit',val(i),at(i));const q=P[i].pos;if(q==='DST')put('dst',val(i),at(i));if(q==='K')put('kick',val(i),at(i));if((S.fa||[]).includes(i))put('wire',val(i),at(i));if(won&&q!=='DST'&&pt(i,g.w)!=null&&pt(i,g.w)<=0)give('egg',`${N(i)}, ${k}`)}
      const qb=L.find(i=>P[i].pos==='QB');if(qb!=null)for(const i of L)if(['WR','TE'].includes(P[i].pos)&&team(P[i])===team(P[qb]))put('stack',Math.min(val(qb),val(i)),`${N(qb)} ${val(qb).toFixed(1)}, ${N(i)} ${val(i).toFixed(1)} in ${wn(g.w).replace(/^W/,'w')}`);
      const rb=L.filter(i=>P[i].pos==='RB'),rs=rb.reduce((a,i)=>a+(pt(i,g.w)||0),0),tb=g.b.filter(i=>i!=null).sort((a,b)=>(pt(b,g.w)||0)-(pt(a,g.w)||0))[0];if(rb.length>1&&tb!=null&&pt(tb,g.w)>=rs+10)give('bw',`${N(tb)} ${pt(tb,g.w).toFixed(1)}, starters ${rs.toFixed(1)} in ${wn(g.w).replace(/^W/,'w')}`);
      if(g.b.length>3&&L.length===g.l.length){const all=L.concat(g.b.filter(i=>i!=null)),top=best(all,p=>pt(p.id,g.w)||0).reduce((a,i)=>a+(i==null?0:pt(i,g.w)||0),0);put('left',Math.max(0,top-L.reduce((a,i)=>a+(pt(i,g.w)||0),0)),k)}
      if(won&&g.b.length){const out=L.concat(g.b).filter(i=>i!=null&&pt(i,g.w)==null&&!['K','DST'].includes(P[i].pos)&&(S.bye[team(P[i])]===g.w||(S.pts[i]||[]).some(v=>v!=null)&&P[i].pos!=='QB'));put('miss',out.length,`${out.slice(0,3).map(N).join(', ')} out. ${k}`)}
      if(won&&(S.awk||0)<g.w&&g.xa.length){const pre={};g.l.forEach((i,j)=>{if(i!=null)pre[i]=g.xa[j]});g.ol.forEach((i,j)=>{if(i!=null)pre[i]=g.xo[j]});try{const lo=Math.min(...gamePlan(g.w,pre).ev.map(e=>e.w1));put('low',lo,`Down to ${Math.round(lo)}%. ${k}`)}catch(e){}}
      if(g.s<g.os&&(S.gv||[]).some(v=>v.t===g.o&&v.w<=g.w&&g.ol.includes(v.i)))give('rev',`${N(S.gv.find(v=>v.t===g.o&&v.w<=g.w&&g.ol.includes(v.i)).i)}, ${k}`)}
    S.awk=G.length?G[G.length-1].w:0;
    if(S.seeds){const st=standings(),r=st.findIndex(x=>x.t===me),row=st[r],rec=`${row.w}-${row.l} in a ${S.n}-team league`;if(row.w>row.l)give('wrec',rec);if(row.l<=2)give('perfect',rec);if(S.seeds.includes(me))give('play',rec);if(r===0)give('seed',rec);if(r===S.n-1)give('rock',rec)}
    if(S.phase==='done'&&!C.past.some(x=>x.id===S.lid)&&!(C.gone||[]).includes(S.lid)){const F=seasonFacts(),st=F.st;C.past.push({id:S.lid,md:S.nopo?2:RM?1:0,t:Date.now(),n:S.n,sc:scLbl(),sl:S.order.indexOf(me)+1,nm:T(me),w:F.row.w,l:F.row.l,d:F.row.d||0,rk:F.rank,end:F.end,ch:T(S.champ),tot:Math.round(F.tot),hi:[F.by[0].s,F.by[0].w],hit:[N(F.hit.i),F.hit.v],mvp:[N(F.mvp[0].i),+F.mvp[0].v.toFixed(1)],ty:F.type.n,ros:S.teams[me].roster.filter(i=>S.tot[i]).sort((a,b)=>S.tot[b].fp-S.tot[a].fp).map(i=>[N(i),P[i].pos,team(P[i]),S.tot[i].fp]),top:st.slice(0,8).map(x=>[T(x.t),x.w,x.l])});
      if(S.nopo)return fresh;const lg=`${S.n}-team league, ${scLbl()}`;give('fin',lg);put('done',C.past.filter(x=>x.md!==2).length,`${C.past.length} leagues finished`);put('fmt',new Set(C.past.map(x=>x.sc)).size,'All three finished');if(F.steal&&S.tot[F.steal.p.id])put('steal',F.steal.as-F.steal.end,`${F.steal.p.n}, ${F.steal.p.pos}${F.steal.as} to ${F.steal.p.pos}${F.steal.end}`);
      let rw=0,mr=0;for(const x of C.past.filter(x=>x.md!==2)){rw=x.end==='champ'?rw+1:0;mr=Math.max(mr,rw)}put('row',mr,'Two straight titles');
      if(S.champ===me){give('champ',lg);if(G.slice(0,4).filter(g=>g.s<g.os).length>=3)give('worst',lg);if(S.order.indexOf(me)===S.n-1)give('last',lg);if(S.n>=20)give('deep',lg);if(!S.tr)give('home',lg);if(S.n===32)give('king',lg)}
      }}
  if(AW.every(a=>a.t==='p'||C.got[a.id]))give('hof','All 49 done');return fresh}
// how full each bar is, and the words beside it
function awProg(a,C){if(C.got[a.id])return[1,'Done'];const v=C.m[a.m],has=S&&S.phase!=='draft',f=x=>(+x).toFixed(1),n=Object.keys(C.got).length;
  if(a.id==='hof')return[n/49,`${n} of 49`];
  if(a.m){const cnt={streak:'in a row',deals:'trades',fmt:'formats',done:'leagues',row:'titles',miss:'players out',steal:'spots'}[a.m];
    if(a.m==='rank')return v==null?[0,'Best: none yet']:[1/v,`Best: ${v}${v%100>10&&v%100<14?'th':['th','st','nd','rd'][v%10]||'th'}`];
    if(a.m==='close')return v==null?[0,'No wins yet']:[Math.min(.98,a.goal/v),`Closest win: ${f(v)}`];if(a.m==='left')return v==null?[0,'No games yet']:[Math.min(.98,1/(1+v/6)),`Best: ${f(v)} left`];if(a.m==='low')return v==null?[0,'No wins yet']:[Math.max(0,Math.min(.98,(100-v)/90)),`Lowest in a win: ${Math.round(v)}%`];
    if(a.m==='deals'){const t=has?S.tr||0:0;return[t/a.goal,`${t} of ${a.goal} this season`]}
    return[Math.max(0,Math.min(.99,(v||0)/a.goal)),cnt?`${Math.max(0,Math.round(v||0))} of ${a.goal} ${cnt}`:`Best: ${f(v||0)} of ${a.goal}`]}
  if(!has||S.phase==='done')return[0,'Not yet'];
  const G=myGames(),w=G.filter(g=>g.s>g.os).length,l=G.filter(g=>g.s<g.os).length,R=regWeeks();
  if(S.nopo&&['fin','play','seed','perfect','wrec'].includes(a.id))return[0,'Needs a full season'];if(a.id==='fin')return[(S.week-1)/LW(),`Week ${S.week-1} of ${LW()}`];if(a.id==='wrec'&&!S.seeds){const need=Math.floor(R/2)+1;return[Math.min(.99,w/need),`${w} of ${need} wins`]}
  if(a.id==='perfect'&&G.length&&!S.seeds)return l>2?[0,'Not this season']:[w/R,`${w}-${l} so far`];
  if((a.id==='play'||a.id==='seed')&&!S.seeds&&G.length){const r=standings().findIndex(x=>x.t===S.me)+1,c=a.id==='seed'?1:PLAYOFF(S.n);return[Math.min(.95,c/r*(S.week-1)/R),`${r}${r%100>10&&r%100<14?'th':['th','st','nd','rd'][r%10]||'th'} now${a.id==='play'?`, top ${c} make it`:''}`]}
  if(a.id==='worst'&&G.length){const x=G.slice(0,4),b=x.filter(g=>g.s<g.os).length;return b>=3?[.4,'Rough start done. Now win it all']:x.length-b>1?[0,'Not this season']:[b*.1,`${x.length-b}-${b} so far`]};
  return[0,'Not yet']}
if(typeof module!=='undefined')module.exports={AW,TIER,awardScan,awProg};
