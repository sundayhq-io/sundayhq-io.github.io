const globalTeam=p=>team(p);
// Live matchup: turns a finished week into play-by-play that adds up to the real scores, then plays it back.
// gamePlan() is pure data (no page code). runLive() draws it.
const WINS=[['Thursday night',0,.11],['Sunday early games',.13,.42],['Sunday late games',.44,.66],['Sunday night',.68,.82],['Monday night',.84,1]];
const phi=z=>{const t=1/(1+.2316419*Math.abs(z)),q=.3989423*Math.exp(-z*z/2)*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-q:q};
function gamePlan(w,pre){
  const team=RM?p=>teamW(p,w):globalTeam;
  const g=S.results[w].find(x=>x.a===S.me||x.b===S.me),mine=g.a===S.me,L=[mine?g.la:g.lb,mine?g.lb:g.la],opp=mine?g.b:g.a,fin=mine?[g.sa,g.sb]:[g.sb,g.sa],side={};
  L.forEach((l,s)=>l.forEach(i=>{if(i!=null)side[i]=s}));
  let sd=w*7919+L[0].reduce((a,i)=>a*31+(i||0)|0,7);const R=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},pick=a=>a[Math.floor(R()*a.length)];
  // give each NFL game a window
  const win={},used={};const of=t=>{if(win[t]!=null)return win[t];const o=(S.opp[w][t]||'').slice(3);let k;do k=pick([0,1,1,1,1,1,1,1,2,2,2,3,4]);while(k!==1&&k!==2&&used[k]);used[k]=1;win[t]=win[o]=k;return k};
  const line=id=>{const p=P[id],a=S.gl?.[id]?.[w];if(!a)return null;const o={};GL[p.pos].forEach((k,i)=>o[k]=a[i]);return o};
  const split=(n,y,td)=>{if(n<=0)return[];const e=[...Array(n)].map(()=>Math.pow(-Math.log(1-R()*.999),1.25)+.12),s=e.reduce((a,b)=>a+b,0),v=e.map(x=>Math.round(x/s*y));v[v.indexOf(Math.max(...v))]+=y-v.reduce((a,b)=>a+b,0);for(let k=0;k<300;k++){const h=v.findIndex(x=>x>88);if(h<0)break;if(v.length<2){v[0]=88;break}v[h]-=5;v[(h+1+k)%n===h?(h+1)%n:(h+1+k)%n]+=5}const o=v.map(x=>({y:x,td:0}));
    const c=o.filter(x=>x.y>0);for(let i=0;i<td;i++){const f=(c.length?c:o).filter(x=>!x.td);const x=f.length?pick(f):null;if(x)x.td=1}return o};
  const ev=[],pv=ptdV(),add=(t,e)=>{const[,a,b]=WINS[of(t)];e.t=a+(b-a)*(.02+.96*(e.u??R()));e.win=of(t);ev.push(e);return e},ben=(id,pts)=>side[id]==null?[]:[{id,side:side[id],pts}];
  const teams=[...new Set(Object.keys(side).map(i=>team(P[i])))],ints={};
  for(const t of teams){const m=P.filter(p=>live(p)&&team(p)===t&&line(p.id)),q=m.filter(p=>p.pos==='QB').sort((a,b)=>RM?line(b.id).att-line(a.id).att:0)[0],ql=q&&line(q.id),B=ql?{c:ql.cmp,y:ql.py,t:ql.pt}:null,qs=q&&side[q.id]!=null;
    const all=m.filter(p=>'RB WR TE'.includes(p.pos)).map(p=>line(p.id)),even=ql&&all.reduce((a,x)=>a+x.cy,0)<=ql.py&&all.reduce((a,x)=>a+x.ct,0)<=ql.pt&&all.reduce((a,x)=>a+x.rec,0)<=ql.cmp;const rc=m.filter(p=>'RB WR TE'.includes(p.pos)&&(qs||side[p.id]!=null)).sort((a,b)=>(side[a.id]==null)-(side[b.id]==null)),cs=[];
    for(const p of rc){const l=line(p.id);for(const c of split(l.rec,l.cy,l.ct))cs.push({p,...c})}
    for(const c of cs){const ok=B&&B.c>0&&c.y<=B.y&&c.td<=B.t&&(B.c>1||(B.y===c.y&&B.t===c.td))&&B.t-c.td<=B.c-1&&(even||B.y-c.y<=(B.c-1)*24+30);if(ok){B.c--;B.y-=c.y;B.t-=c.td}else if(side[c.p.id]==null)continue;
      add(t,{k:'pass',y:c.y,td:c.td,rc:c.p.id,qb:ok?q.id:null,nfl:t,ben:[...ben(c.p.id,recW(c.p)+c.y/10+c.td*6),...(ok?ben(q.id,c.y/25+c.td*pv):[])]})}
    if(qs){for(const c of split(B.c,B.y,B.t))add(t,{k:'pass',y:c.y,td:c.td,rc:null,qb:q.id,nfl:t,ben:ben(q.id,c.y/25+c.td*pv)});
      for(let i=0;i<ql.int;i++)(ints[t]=ints[t]||[]).push(add(t,{k:'int',qb:q.id,nfl:t,ben:ben(q.id,-2)}))}
    for(const p of m)if(side[p.id]!=null&&line(p.id).car!=null){const l=line(p.id);for(const c of split(l.car,l.ry,l.rt))add(t,{k:'rush',y:c.y,td:c.td,rc:p.id,nfl:t,ben:ben(p.id,c.y/10+c.td*6)})}}
  for(const i in side){const p=P[i],l=line(i),t=team(p),id=+i;if(!l)continue;
    if(p.pos==='K'){const far=RM?((p.wk[w-1]||[])[4]||'').split('.').map(Number):[],tot=S.pts[i][w],ex=Math.max(0,tot-l.fg*3-l.xp);for(let k=0;k<l.fg;k++){const b=RM&&far[k]?(far[k]>=50?2:far[k]>=40?1:0):Math.floor(ex/l.fg)+(k<ex%l.fg?1:0);add(t,{k:'fg',y:far[k]||(b?50+Math.floor(R()*7):22+Math.floor(R()*27)),rc:id,ben:ben(id,3+b)})}for(let k=0;k<l.xp;k++)add(t,{k:'xp',rc:id,ben:ben(id,1)})}
    if(p.pos==='DST'){const foe=(S.opp[w][t]||'').slice(3),q=[...(ints[foe]||[])].filter(e=>!e.dst),fq=P.find(p=>live(p)&&p.pos==='QB'&&team(p)===foe&&line(p.id));let td=l.dt,oi=fq&&side[fq.id]==null?line(fq.id).int:0;
      for(let k=0;k<l.to;k++){const e=q.shift(),d=td>0?1:0;td-=d;if(e){e.dst=id;e.td=d;e.ben.push(...ben(id,2+d*6))}else if(oi-->0)add(t,{k:'int',qb:fq.id,dst:id,td:d,nfl:foe,ben:ben(id,2+d*6)});else add(t,{k:'fum',dst:id,td:d,nfl:t,foe,ben:ben(id,2+d*6)})}
      for(;td>0;td--)add(t,{k:'ret',dst:id,td:1,nfl:t,foe,ben:ben(id,6)});
      for(let k=0;k<l.sk;k++)add(t,{k:'sack',rc:id,ben:ben(id,1)});
      const T=[[1,10],[7,7],[14,4],[21,1],[28,0],[35,-1],[1e9,-4]],n=T.findIndex(x=>l.pa<x[0]);add(t,{k:'pa0',rc:id,u:0,ben:ben(id,10)});for(let k=1;k<=n;k++)add(t,{k:'pa',rc:id,u:(k-.5)/(n+.3),ben:ben(id,T[k][1]-T[k-1][1])})}}
  // anything left from rounding lands with each player's last touch
  for(const i in side){const mineE=ev.filter(e=>e.ben.some(b=>b.id===+i)).sort((a,b)=>a.t-b.t),v=S.pts[i][w];if(v==null)continue;const d=v-mineE.reduce((a,e)=>a+e.ben.filter(b=>b.id===+i).reduce((x,b)=>x+b.pts,0),0);if(Math.abs(d)>1e-6){const t=team(P[i]);ev.push({k:'adj',t:WINS[of(t)][2]-.001,win:of(t),ben:ben(+i,d)})}}
  ev.sort((a,b)=>a.t-b.t);
  // win chance from the score so far plus what every starter still has left to play
  const st=Object.keys(side).map(i=>{const p=P[i],[,a,b]=WINS[of(team(p))],x=pre[i]||0;return{s:side[i],a,b,x:p.pos==='DST'?x-10:x,z:x}}),Z=st.reduce((a,p)=>a+p.z,0)||1;
  const chance=(sc,t)=>{const m=[sc[0],sc[1]];let r=0;for(const p of st){const f=Math.max(0,Math.min(1,(p.b-t)/(p.b-p.a)));m[p.s]+=p.x*f;r+=p.z*f}return Math.max(.3,Math.min(99.7,100*phi((m[0]-m[1])/Math.max(.8,36*Math.sqrt(r/Z)))))};
  const sc=[0,0];const w0=chance(sc,0);for(const e of ev){e.w0=chance(sc,e.t);for(const b of e.ben)sc[b.side]+=b.pts;e.sc=[...sc];e.w1=chance(sc,e.t);
    e.big=e.ben.length>0&&((e.k==='pass'||e.k==='rush')&&(e.y>10||e.td)||['int','fum','ret'].includes(e.k));e.seed=Math.floor(R()*1e9)}
  if(ev.length){const l=ev[ev.length-1];l.sc=[...fin];l.w1=fin[0]>fin[1]?100:fin[0]<fin[1]?0:50}
  return{w,opp,fin,ev,w0,sum:sc,L,pre,when:Object.fromEntries(Object.keys(side).map(i=>[i,win[team(P[i])]]))}
}

/* ---- one play drawn from above, in yards ---- */
const SPOT={slant:'a slant',go:'a go route',out:'an out route',in:'a dig route',post:'a post route',corner:'a corner route',curl:'a curl',screen:'a screen',flat:'a route to the flat'};
function drawPlay(e){
  let sd=e.seed;const R=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},r=(a,b)=>a+(b-a)*R(),lat=y=>Math.max(3,Math.min(50,y));
  const C=26.6,o={};
  const run=(a,b,j)=>{const n=Math.max(2,Math.min(5,Math.round(Math.abs(b[0]-a[0])/9)+1)),l=[a];for(let i=1;i<n;i++)l.push([a[0]+(b[0]-a[0])*i/n,lat(a[1]+(b[1]-a[1])*i/n+r(-j,j))]);l.push(b);return l};
  if(e.k==='pass'){
    const rb=e.rc!=null&&P[e.rc].pos==='RB',y=e.y,s=R()<.5?1:-1,L=e.td?100-y:Math.round(r(Math.max(2,Math.min(18,90-y)),Math.max(2,96-y)));let air=y*r(.45,.95);
    o.route=rb?(y>18?'out':'flat'):y<4?'screen':y>32?pickR(['go','go','post','corner'],R):y>14?pickR(['post','in','out','corner','curl','go','slant'],R):pickR(['slant','out','curl','in','slant'],R);
    if(!rb&&e.rc!=null){const s=STYLE[sKey(P[e.rc].pos,P[e.rc].n)],deep=s&&(P[e.rc].pos==='WR'?s[4]>=12.5:s[4]>=8.3),short=s&&(P[e.rc].pos==='WR'?s[4]<9.2:s[4]<5.6);if(deep&&y>14)o.route=pickR(['go','go','go','post','post','corner'],R);if(short&&y<26)o.route=y<7?pickR(['screen','slant','flat','curl'],R):pickR(['slant','slant','in','curl','out'],R);if(short)air=y*r(.25,.6)}
    if(o.route==='go')air=y*r(.72,.97);if(o.route==='screen'||o.route==='flat')air=Math.min(y,r(-1,3));if(o.route==='slant')air=Math.min(air,r(6,14));air=Math.max(o.route==='screen'?-2:1,air);
    const y0=rb?C+s*4:C+s*(o.route==='out'||o.route==='corner'?r(9,13):r(15,21)),d=-s,x=L+air;
    const rt={slant:[[L,y0],[L+Math.min(3,air*.35),y0],[x,y0+d*Math.min(13,air*.9+3)]],go:[[L,y0],[L+air*.35,y0+s*1.2],[x,y0+s*.5]],out:[[L,y0],[x,y0+s*.4],[x+.6,y0+s*8]],in:[[L,y0],[x,y0],[x+.4,y0+d*12]],post:[[L,y0],[L+air*.62,y0],[x,y0+d*8]],corner:[[L,y0],[L+air*.62,y0],[x,y0+s*8]],curl:[[L,y0],[x+3.5,y0],[x,y0+d*1.6]],screen:[[L,y0],[L-1.5,y0+d*2],[x,y0+d*6]],flat:[[L-6,y0],[L-3,y0+s*7],[x,y0+s*13]]}[o.route].map(([a,b])=>[a,lat(b)]);
    const c=rt[rt.length-1],end=[e.td?103.5:L+y,lat(c[1]+r(-9,9))];o.L=L;o.man=[{p:rt,a:180,b:1150},{p:run(c,end,3.4),a:1150,b:1150+Math.max(450,Math.min(1500,Math.abs(end[0]-c[0])*48))}];
    o.qb=[L-7,C];const mid=[(L-7+c[0])/2,(C+c[1])/2-s*Math.min(5,air*.16)];o.ball=[{p:[[L,C],[L-7,C]],a:0,b:240},{hold:[L-7,C],a:240,b:640},{q:[[L-7,C],mid,c],a:640,b:1150,air:1},{man:1,a:1150}];o.x1=end[0]}
  if(e.k==='rush'){const y=e.y,s=R()<.5?1:-1,qb=P[e.rc].pos==='QB',L=e.td?100-y:Math.round(r(Math.max(2,Math.min(15,90-y)),Math.max(2,96-y))),st=qb?[L-7,C]:[L-7,C+s*2],end=[e.td?103.5:L+y,lat(C+s*r(4,20))];
    const l=run([L+.5,C+s*r(2,8)],end,4);o.L=L;o.qb=qb?null:[L-5,C];o.man=[{p:[st,[L-4.5,C+s*1],l[0],...l.slice(1)],a:300,b:300+Math.max(1000,Math.min(2100,(y+7)*52))}];o.ball=[{p:[[L,C],qb?st:[L-5,C]],a:0,b:240},...(qb?[]:[{p:[[L-5,C],[L-4.5,C+s*1]],a:240,b:420}]),{man:1,a:qb?240:420}];o.x1=end[0]}
  if(e.k==='int'||e.k==='fum'||e.k==='ret'){
    if(e.k==='ret'){const a=[34,r(18,35)];o.L=34;o.def=1;o.man=[{p:run(a,[103.5,r(8,45)],6),a:250,b:2200}];o.ball=[{man:1,a:0}];o.x1=103.5}
    else{const L=e.td?Math.round(r(22,40)):Math.round(r(30,70)),s=R()<.5?1:-1;o.L=L;o.def=1;o.qb=[L-7,C];
      if(e.k==='int'){const c=[L+r(7,20),lat(C+s*r(5,18))],b=e.td?-4:c[0]-r(3,16);o.man=[{p:[[c[0]+7,lat(c[1]-s*7)],[c[0]+3,lat(c[1]-s*4)],c],a:200,b:1150},{p:run(c,[b,lat(c[1]+r(-9,9))],4),a:1150,b:1150+Math.max(600,Math.min(1700,(c[0]-b)*45))}];o.other=[[L,lat(c[1]+s*2)],[c[0]-2,lat(c[1]+s*3)]];o.ball=[{p:[[L,C],[L-7,C]],a:0,b:240},{hold:[L-7,C],a:240,b:640},{q:[[L-7,C],[(L-7+c[0])/2,(C+c[1])/2-s*3],c],a:640,b:1150,air:1},{man:1,a:1150}];o.x1=b}
      else{const f=[L+r(2,6),lat(C+s*r(2,9))],l=[f[0]+r(-2,2),lat(f[1]+s*4)],b=e.td?-4:l[0]-r(0,9);o.other=[[L-6,C],f];o.man=[{p:[[L+13,lat(f[1]-s*5)],l],a:200,b:1250},{p:run(l,[b,lat(l[1]+r(-6,6))],3),a:1250,b:1250+Math.max(450,Math.min(1700,(l[0]-b)*45))}];o.ball=[{p:[[L,C],[L-6,C],f],a:0,b:950},{p:[f,l],a:950,b:1250},{man:1,a:1250}];o.x1=b}}}
  if(e.td){const l=o.man[o.man.length-1].p,z=l[l.length-1];z[1]=Math.max(10,Math.min(44,z[1]))}if(o.man.length===2){const[a,b]=o.man;a.p=soft(a.p,2);b.p=soft(b.p,3)}else o.man[0].p=soft(o.man[0].p,3);if(o.other)o.other=soft(o.other,2);
  o.man[0].in=1;o.man[o.man.length-1].out=!e.td;o.end=o.man[o.man.length-1].b;return o}
const pickR=(a,R)=>a[Math.floor(R()*a.length)];
const soft=(p,n)=>{for(let k=0;k<n;k++){const q=[p[0]];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]];if(i)q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25]);if(i<p.length-2)q.push([a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(p[p.length-1]);p=q}return p};
const rev=(u,a)=>(u<a?u*u/(2*a):u-a/2)/(1-a/2),mix=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u);
const along=(p,u)=>{const d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const g=u*d[d.length-1];let i=1;while(i<p.length-1&&d[i]<g)i++;const k=d[i]===d[i-1]?0:(g-d[i-1])/(d[i]-d[i-1]);return[p[i-1][0]+(p[i][0]-p[i-1][0])*k,p[i-1][1]+(p[i][1]-p[i-1][1])*k]};
function manAt(o,t){let q=o.man[0].p[0];for(const m of o.man)if(t>=m.a){let u=Math.min(1,(t-m.a)/(m.b-m.a));if(m.in)u=rev(u,.35);if(m.out)u=1-rev(1-u,.3);q=along(m.p,u)}return q}
function ballAt(o,t){let s=o.ball[0];for(const b of o.ball)if(t>=b.a)s=b;if(s.man)return[...manAt(o,t),0];if(s.hold)return[...s.hold,0];const u=Math.max(0,Math.min(1,(t-s.a)/(s.b-s.a)));if(s.q){const[a,m,c]=s.q,v=1-u;return[v*v*a[0]+2*v*u*m[0]+u*u*c[0],v*v*a[1]+2*v*u*m[1]+u*u*c[1],Math.sin(u*Math.PI)]}return[...along(s.p,ease(u)),0]}

/* ---- playback ---- */
function runLive(plan,H,done){
  const team=RM?p=>teamW(p,plan.w):globalTeam;
  const el=document.getElementById('live'),q=s=>el.querySelector(s),{esc,f1,tav,av}=H,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let speed=H.speed||1,only=H.only||'all',paused=false,skip=false,over=false,cut=false,i=0;const ev=plan.ev,name=t=>esc(S.teams[t].name);
  const board=s=>`<aside class="ls ${s?'th':'me'}"><h3>${name(s?plan.opp:S.me)}</h3>${plan.L[s].map((i,k)=>i==null?'':`<div class="lp" data-p="${i}">${av(P[i])}<span><b>${esc(P[i].pos==='DST'?NFL[P[i].nfl]:P[i].n)}</b><small></small></span><span class="pv"><strong>0.0</strong><span class="lpj"></span></span></div>`).join('')}</aside>`;
  el.innerHTML=`<div class="lw">${board(0)}${board(1)}<header><div class="lt">${tav(S.me)}<b>${name(S.me)}</b><strong id="l0">0.0</strong><span class="lpj" id="j0"></span></div><div class="lm"><span id="lwin"></span><b id="lp"></b><span>win chance</span></div><div class="lt r">${tav(plan.opp)}<b>${name(plan.opp)}</b><strong id="l1">0.0</strong><span class="lpj" id="j1"></span></div></header>
  <div class="lc"><svg id="lch" viewBox="0 0 340 110" preserveAspectRatio="none" role="img" aria-label="Win chance through the week"></svg><span class="hi">100%</span><span class="mi">50%</span><span class="lo">0%</span></div>
  <div class="lf"><div id="lfeed" aria-live="off"></div><div id="lb"></div></div>
  <footer><button id="lpause">Pause</button><button id="lspeed" aria-label="Playback speed"></button><button id="lsnd"></button><button id="lonly"></button><button class="go" id="lskip">Skip to final</button></footer></div>`;
  if(!el.open)el.showModal();
  const pts=[[0,plan.w0]];
  const T={a:0,b:0,p:plan.w0,t:0},D={...T};let dirty=true,alive=true;
  q('#lch').innerHTML=`<defs><linearGradient id="lg" x1="0" y1="5" x2="0" y2="105" gradientUnits="userSpaceOnUse"><stop offset=".49" style="stop-color:var(--acc)"/><stop offset=".51" style="stop-color:var(--opp)"/></linearGradient></defs>${WINS.slice(1).map(x=>`<path d="M${(x[1]-.01)*340} 5V105" style="stroke:var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join('')}<path d="M0 55H340" style="stroke:var(--dim)" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/><path id="ca" fill="url(#lg)" opacity=".22"/><path id="cl" fill="none" stroke="url(#lg)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path id="cd" style="stroke:var(--ink)" stroke-width="10" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
  const chart=()=>{T.t=pts[pts.length-1][0];dirty=true};
  let last=performance.now();const amb=n=>{if(!alive)return;const d=Math.min(60,n-last);last=n;
    if(dirty){let mv=0;for(const k in T){const g=T[k]-D[k],lim=k==='t'?.0006:.05;if(Math.abs(g)<lim)D[k]=T[k];else{D[k]+=g*(still?1:1-Math.exp(-d*speed*.0075));mv=1}}dirty=!!mv;
      q('#l0').textContent=f1(D.a);q('#l1').textContent=f1(D.b);q('#lp').textContent=Math.round(D.p)+'%';q('#lp').style.color=D.p>=50?'var(--act)':'var(--oppt)';
      let l='';for(const[t,v]of pts){if(t>=D.t)break;l+=`${l?'L':'M'}${(t*340).toFixed(1)} ${(105-v).toFixed(1)}`}const x=(D.t*340).toFixed(1),y=(105-D.p).toFixed(1);l+=`${l?'L':'M'}${x} ${y}`;q('#cl').setAttribute('d',l);q('#ca').setAttribute('d',`${l}L${x} 55L0 55Z`);q('#cd').setAttribute('d',`M${x} ${y}h.01`)}
    requestAnimationFrame(amb)};requestAnimationFrame(amb);
  // both lineups down the sides on wide screens
  const got={},rows={};el.querySelectorAll('.lp').forEach(r=>rows[r.dataset.p]=r);let cw=-1;
  const status=w=>{if(w===cw)return;cw=w;for(const i in rows){const k=plan.when[i],out=(S.pts[i]||[])[plan.w]==null;rows[i].className='lp '+(out?'out':k<w?'fin2':k===w?'now':'');rows[i].querySelector('small').textContent=out?'Did not play':k<w?'Final':k===w?'Playing now':WINS[k][0].replace(' games','')}};
  // live projection: points so far plus the rest of his game, nudged by how the day is going
  const pre0=i=>plan.pre[i]||0,played=i=>(S.pts[i]||[])[plan.w]!=null,lpj=(i,t)=>{const x=pre0(i),g=got[i]||0;if(!played(i))return 0;const[,a,b]=WINS[plan.when[i]],left=Math.max(0,Math.min(1,(b-t)/(b-a)));if(P[i].pos==='DST')return left===1?x:g+(x-10)*left;const hot=x>0?(g-x*(1-left))/Math.max(5,x):0;return g+x*left*Math.max(.55,Math.min(1.5,1+hot*.5))};
  const pjs=t=>{const s=[0,0];plan.L.forEach((l,k)=>l.forEach(i=>{if(i==null)return;const v=lpj(i,t),x=pre0(i),r=rows[i];s[k]+=v;if(r&&played(i)){const o=r.querySelector('.lpj'),d=v-x,w=plan.when[i],n=(w<cw?'was ':'')+'proj '+f1(w<cw?x:v)+(w<=cw&&Math.abs(d)>=.3?d>0?' ▲':' ▼':'');if(o.textContent!==n){o.textContent=n;o.className='lpj '+(w<=cw&&Math.abs(d)>=.3?d>0?'up':'dn':'')}}}));if(cw<9)s.forEach((v,k)=>{q('#j'+k).textContent='proj '+f1(v)});return s};
  const tally=e=>{status(e.win);for(const b of e.ben){got[b.id]=(got[b.id]||0)+b.pts;const r=rows[b.id];if(!r)continue;r.querySelector('strong').textContent=f1(got[b.id]);if(e.big&&!still)r.animate([{background:`color-mix(in srgb,var(--${b.pts<0?'bad':b.side?'opp':'acc'}) 34%,transparent)`},{background:'transparent'}],1400)}pjs(e.t)};
  const settle=()=>{status(99);for(const e of ev)if(!e.tl){e.tl=1}for(const i in rows)got[i]=(S.pts[i]||[])[plan.w]||0;pjs(2);[0,1].forEach(k=>{q('#j'+k).textContent='was proj '+f1(plan.L[k].reduce((a,i)=>a+(i==null?0:pre0(i)),0))});for(const i in rows){const v=(S.pts[i]||[])[plan.w];rows[i].querySelector('strong').textContent=v==null?'-':f1(v)}};
  const show=(sc,wp,win)=>{T.a=sc[0];T.b=sc[1];T.p=wp;dirty=true;if(win!=null&&q('#lwin').textContent!==WINS[win][0]){q('#lwin').textContent=WINS[win][0];still||q('#lwin').animate([{opacity:0},{opacity:1}],400)}};
  const labels=()=>{q('#lpause').textContent=paused?'Play':'Pause';q('#lspeed').textContent=speed+'x';q('#lonly').textContent=only==='all'?'All big plays':'TDs, turnovers'};
  const snd=()=>{const b=q('#lsnd');b.innerHTML=SPK(SFX.on);b.setAttribute('aria-label',SFX.on?'Turn sound off':'Turn sound on')};snd();q('#lsnd').onclick=()=>{SFX.set(!SFX.on);snd();SFX.play('up')};SFX.crowd(.13);
  q('#lpause').onclick=()=>{paused=!paused;SFX.swell(paused?0:.13);labels()};q('#lspeed').onclick=()=>{speed={.5:1,1:2,2:4}[speed]||.5;H.set({speed});labels()};q('#lonly').onclick=()=>{only=only==='all'?'td':'all';H.set({only});labels()};
  q('#lskip').onclick=()=>{skip=true;paused=false};el.oncancel=e=>{e.preventDefault();if(over)finish();else{skip=true;paused=false}};q('#lb').onclick=()=>{cut=true};
  const run=(ms,fn)=>new Promise(ok=>{let e=0,l=performance.now();const f=n=>{if(!paused)e+=Math.min(80,n-l)*speed;l=n;if(skip||cut)e=ms;fn&&fn(Math.min(ms,e));e>=ms?ok():requestAnimationFrame(f)};requestAnimationFrame(f)});
  const nm=id=>P[id].pos==='DST'?NFL[P[id].nfl]+' defense':P[id].n;
  const said=e=>{const Y=e.y+'-yard ';if(e.k==='pass'){const via=e.route?` on ${SPOT[e.route]}`:'';if(e.rc!=null&&e.ben.some(b=>b.id===e.rc))return[e.rc,`${Y}${e.td?'touchdown ':''}catch${via}${e.qb!=null?` from ${nm(e.qb)}`:''}`];return[e.qb,`${Y}${e.td?'touchdown ':''}pass${e.rc!=null?` to ${nm(e.rc)}`:''}${via}`]}
    if(e.k==='rush')return[e.rc,`${Y}${e.td?'touchdown ':''}run`];if(e.k==='int')return e.dst!=null&&(e.td||!e.ben.some(b=>b.id===e.qb))?[e.dst,`Interception${e.td?' returned for a touchdown':''}${e.qb!=null?`, thrown by ${nm(e.qb)}`:''}`]:[e.qb,'Threw an interception'];
    if(e.k==='fum')return[e.dst,e.td?'Fumble returned for a touchdown':'Forced and recovered a fumble'];if(e.k==='ret')return[e.dst,'Kick return touchdown'];
    return[e.ben[0]?.id,{fg:`${e.y}-yard field goal`,xp:'Extra point',sack:'Sack',pa:'Gave up points',pa0:'Shutout bonus to start',adj:RM?'Fumbles, 2-point plays and other yards':'Stat correction'}[e.k]]};
  const sg=x=>(x>=0?'+':'−')+f1(Math.abs(x));
  const feed=e=>{if(!e.ben.length||['adj','pa','pa0'].includes(e.k))return;const[id,x]=said(e),me=e.ben[0].side===0,p=e.ben.reduce((a,b)=>a+(b.side===e.ben[0].side?b.pts:0),0),d=document.createElement('p');d.className=(me?'me':'')+(e.big?' bp':'');d.innerHTML=`<span>${esc(nm(id))}<small>${esc(x)}</small></span><b>${sg(p)}</b>`;q('#lfeed').prepend(d);if(!still){const h=d.offsetHeight;d.animate([{height:0,opacity:0,marginBottom:0,paddingTop:0,paddingBottom:0},{height:h+'px',opacity:1}],{duration:260/Math.sqrt(speed),easing:'cubic-bezier(.22,.8,.24,1)'})}while(q('#lfeed').children.length>14)q('#lfeed').lastChild.remove()};
  async function bubble(e){
    cut=false;const o=drawPlay(e);e.route=o.route;const[id,x]=said(e),p=P[id],main=e.ben.find(b=>b.id===id)||e.ben[0],s=main.side,good=e.ben.reduce((a,b)=>a+(b.side===0?b.pts:-b.pts),0)>=0,same=e.ben.filter(b=>b.side===s),stack=same.length>1&&same.every(b=>b.pts>0),cross=e.ben.filter(b=>b.side!==s);
    const lo=o.x1<o.L?Math.min(o.x1-5,o.L-12):o.L-13,hi0=Math.max(o.x1,o.L+8,...o.man[0].p.map(c=>c[0]))+7,a=Math.max(-10.5,lo),hi=Math.min(110.5,Math.max(hi0,a+42)),k=340/(hi-a),X=v=>(v-a)*k,Y=v=>6+v*(138/53.3),W=(c)=>`${X(c[0]).toFixed(1)} ${Y(c[1]).toFixed(1)}`;
    let gr='';for(let v=Math.ceil(a/5)*5;v<=hi;v+=5)if(v>=0&&v<=100)gr+=`<path d="M${X(v)} 0V150" stroke="#fff" stroke-opacity="${v%10?.22:.55}" stroke-width="${v%100?1:2.5}"/>${v%10||v%100===0?'':[137,24].map((y,z)=>`<text x="${X(v)}" y="${y}" text-anchor="middle" fill="#fff" fill-opacity=".62" font-size="14" font-weight="800"${z?` transform="rotate(180 ${X(v)} 19)"`:''}>${50-Math.abs(50-v)}</text>`).join('')}`;
    for(let v=Math.ceil(a);v<=hi;v++)if(v>0&&v<100&&v%5)gr+=`<path d="M${X(v).toFixed(1)} 1v3M${X(v).toFixed(1)} 57v4M${X(v).toFixed(1)} 89v4M${X(v).toFixed(1)} 146v3" stroke="#fff" stroke-opacity=".38" stroke-width=".9"/>`;
    const def=o.def,mc=COL[def&&e.dst!=null?team(P[e.dst]):def?(S.opp[plan.w][e.nfl]||'').slice(3):e.nfl]||'#667',oc=COL[def&&e.k!=='int'&&e.foe?e.foe:e.nfl]||'#667',ez=COL[o.x1<o.L||def?(e.dst!=null?team(P[e.dst]):e.nfl):e.nfl],
      jer=(c,i)=>`<g id="${i}"><g class="jj"><g transform="scale(.52) translate(-22,-22)"><path d="${H.JERSEY}" fill="${c}" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path d="${H.JERSEY}" fill="url(#shade)"/></g></g></g>`;
    // the other players: a line in front, and a defense that chases whoever has the ball
    let z0=e.seed;const Q=(p,s)=>{z0=(z0*16807+11)%2147483647;return p+(s-p)*(z0/2147483647)},foeT=(S.opp[plan.w][e.nfl]||'').slice(3),far=e.k==='ret',C0=26.6,snapX=o.L;
    const line=far?[]:[-2,-1,0,1,2].map(n=>({x:snapX-.9,y:C0+n*3.5,vx:e.k==='rush'?Q(1.5,3.5):Q(-2.4,-1),c:oc}));
    const wide=far?[]:[[-1,-19],[-1,18]].map(([d,n])=>({x:snapX+d,y:Math.max(4,Math.min(49,C0+n+Q(-2,2))),vx:e.k==='rush'?Q(3,7):Q(9,17),c:oc}));
    const DF=(far?[[16,-14],[18,-5],[20,5],[17,14],[30,-8],[32,9],[46,0]]:[[1.3,-6],[1.3,-2],[1.3,2.500],[1.3,6.500],[5,-8],[5.500,0],[5,8],[3,-19],[3,18],[13,-9],[14,8]]).map(([d,n],k)=>({x:snapX+d,y:Math.max(4,Math.min(49,C0+n+Q(-1.500,1.500))),v:(k<4&&!far?3.4:Q(6.4,8.6)),w:Q(120,420)+(k<4&&!far?250:0)}));
    const defend=!def||far,hel=(c,ring,cls)=>`<g class="${cls}"><circle r="4.700" fill="${c}" stroke="${ring}" stroke-width="1.500"/><path d="M-3.600 0h7.200" stroke="${ring}" stroke-width="1.300" stroke-linecap="round"/></g>`,dc=COL[defend?(far?e.foe||foeT:foeT):e.nfl]||'#445';
    let ct=0;const chase=t=>{for(;ct<t;ct+=32){const m=manAt(o,ct),bl=ballAt(o,ct),hold=o.ball[o.ball.length-1].a<=ct,tx=hold?m[0]:bl[0]+(def?0:4),ty=hold?m[1]:mix(C0,m[1],.6);DF.forEach((d,k)=>{if(ct<d.w)return;const dx=tx-d.x,dy=ty-d.y,h=Math.hypot(dx,dy)||1,closing=!e.td&&k%3===1&&ct>o.end-500,min=e.td?3.4:closing?1.3:3+k%4*.9,sp=d.v*(e.td&&h<6?.7:1)*(closing?1.7:1)*.032;if(h>min){const g=Math.min(sp,h-min);d.x+=dx/h*g;d.y+=dy/h*g}
        for(const f of DF)if(f!==d){const x=d.x-f.x,y=d.y-f.y,r=Math.hypot(x,y*.55)||.1;if(r<2){d.x+=x/r*.06;d.y+=y/r*.1}}})}
      const u=ease(Math.min(1,t/1100));[...line,...wide].forEach((p,k)=>B.xs[k].setAttribute('transform',`translate(${X(p.x+p.vx*u).toFixed(1)},${Y(p.y).toFixed(1)})`));DF.forEach((p,k)=>B.xd[k].setAttribute('transform',`translate(${X(p.x).toFixed(1)},${Y(p.y).toFixed(1)})`))};
    const home=S.opp[plan.w][e.nfl]&&S.opp[plan.w][e.nfl][0]==='v'?e.nfl:foeT,cr=[COL[home]||'#556',COL[home]||'#556','#e9eef5','#8fa0b5','#ffd84a',mc],seats=(y0,dir)=>[0,1,2].map(g=>`<g class="cw c${g}">${[...Array(44)].map((_,n)=>(n+g)%3?'':[0,1,2].map(rw=>`<circle cx="${(n*8+(rw%2)*4+Q(-1,1)).toFixed(1)}" cy="${(y0+dir*rw*7).toFixed(1)}" r="3" fill="${cr[Math.floor(Q(0,5.990))]}"/>`).join('')).join('')}</g>`).join(''),
      zone=(x0,x1,t)=>{const w=x1-x0;return w<16?'':`<text x="${(x0+x1)/2}" y="75" text-anchor="middle" dominant-baseline="central" fill="#fff" fill-opacity=".82" font-size="${Math.min(25,w*.62)}" font-weight="800" letter-spacing="1.500" transform="rotate(${x0>60?90:-90} ${(x0+x1)/2} 75)" font-family="Barlow Condensed,sans-serif">${(NFL[t]||'').toUpperCase()}</text>`},ezT=o.x1<o.L||def?(e.dst!=null?team(P[e.dst]):e.nfl):e.nfl;
    const word=e.td?'Touchdown':e.k==='int'?'Picked off':e.k==='fum'?'Fumble':e.y>=30?'Huge play':'';
    const B=q('#lb');B.className='on '+(s===0?'mine':'theirs')+(e.td?' td':word?' wd2':'')+(good?' gd':'');
    B.innerHTML=`<div class="bt">${av(p)}<div><b>${esc(nm(id))}</b><span>${esc(x)}</span></div><strong>${sg(main.pts)}<small>pts</small></strong></div>
    <svg class="fd" viewBox="0 -24 340 198" aria-hidden="true"><defs><radialGradient id="lit" cx=".5" cy=".45" r=".75"><stop offset=".35" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#04120a" stop-opacity=".42"/></radialGradient></defs><rect y="-24" width="340" height="198" fill="#0d1420"/><g id="cam"><rect y="-27" x="-4" width="348" height="204" fill="#141d2b"/>${seats(-9,-1)}${seats(159,1)}<rect y="-4" width="340" height="158" fill="#dfe7ee"/><rect width="340" height="150" fill="#2c7a45"/>${[...Array(Math.ceil((hi-a)/10)+1)].map((_,n)=>{const v=Math.floor(a/10)*10+n*10;return n%2?`<rect x="${X(v)}" width="${10*k}" height="150" fill="#fff" opacity=".075"/>`:''}).join('')}${a<0?`<rect x="0" width="${X(0)}" height="150" fill="${ez}"/>`:''}${hi>100?`<rect id="ez" x="${X(100)}" width="${340-X(100)}" height="150" fill="${ez}"/>`:''}${gr}${a<0?zone(0,X(0),ezT):''}${hi>100?zone(X(100),Math.min(340,X(110)),ezT):''}<rect width="340" height="150" fill="url(#lit)"/><path d="M${X(o.L)} 0V150" stroke="#5db4ff" stroke-width="2.5"/>
      <path id="rtp" fill="none" stroke="${mc}" stroke-width="4" stroke-linejoin="round" opacity=".75"/><path id="trl" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 5" stroke-linejoin="round"/>
      ${[...line,...wide].map(p=>hel(p.c,'#fff','xs')).join('')}${DF.map(()=>defend?hel('#fff',dc,'xd'):hel(dc,'#fff','xd')).join('')}
      ${o.qb?jer(oc,'qbj'):''}${o.other?jer(oc,'oth'):''}${jer(mc,'man')}<g id="bal"><ellipse rx="6" ry="3.6" fill="#8a4a1f" stroke="#fff" stroke-width="1"/><path d="M-2.5 0h5" stroke="#fff" stroke-width="1.2"/></g><g id="cf"></g></g></svg>
    <div class="ban">${word}</div>
    ${stack?`<div class="stk2"><b>Stack hit</b> ${same.map(b=>`${esc(nm(b.id))} ${sg(b.pts)}`).join(' and ')} = <b>${sg(same.reduce((a,b)=>a+b.pts,0))}</b></div>`:''}${cross.length?`<div class="stk2 no">${cross.map(b=>`${b.side===0?'You also get':name(plan.opp)+' also get'} ${sg(b.pts)} from ${esc(nm(b.id))}`).join('. ')}</div>`:''}
    <div class="wd"><span>Win chance</span><b id="wdl">${Math.round(e.w0)}%</b><i><u style="width:${e.w0}%"></u></i><em id="wde"></em></div><p class="wp2">${e.ben.slice(0,2).map(b=>`<span data-j="${b.id}">${esc(nm(b.id))}: projected ${f1(lpj(b.id,e.t))}</span>`).join('<br>')}</p>`;const j0={};e.ben.forEach(b=>j0[b.id]=lpj(b.id,e.t));
    B.xs=[...B.querySelectorAll('.xs')];B.xd=[...B.querySelectorAll('.xd')];const cue=[[0,'snap'],...(e.k==='pass'||e.k==='int'?[[1150,'catch']]:[])];SFX.swell(e.td||e.y>25||def?.42:.24,.5/speed);
    const put=(i,c,z='')=>q(i)?.setAttribute('transform',`translate(${W(c).replace(' ',',')})${z}`),tr=[],rt=[];if(o.qb)put('#qbj',o.qb);
    let lt=0,ang=0,off=0,cx0=null,cy0=0,lean=0;const FX=340/2,FY=75;
    const frame=t=>{while(cue.length&&t>=cue[0][0])SFX.play(cue.shift()[1]);chase(t);const m=manAt(o,t),b=ballAt(o,t);for(;lt<=t;lt+=16){tr.push(W(ballAt(o,lt)));rt.push(W(manAt(o,lt)))}
      const go=t>(o.man[0].a||0)&&t<o.end,mn=manAt(o,Math.min(o.end,t+60)),vy=Y(mn[1])-Y(m[1]);lean+=((go?Math.max(-16,Math.min(16,vy*2.2)):0)-lean)*.16;
      put('#man',m,` translate(0,${go?-Math.abs(Math.sin(t*.0125))*2.2:0}) rotate(${lean.toFixed(1)}) scale(1.12)`);if(o.other)put('#oth',along(o.other,ease(Math.min(1,t/1000))));
      const n=ballAt(o,t+34),dx=X(n[0])-X(b[0]),dy=Y(n[1])-Y(b[1]),car=o.ball[o.ball.length-1].a<=t;if(Math.hypot(dx,dy)>.3){let g=Math.atan2(dy,dx)*57.3-ang;g=((g+540)%360)-180;ang+=g*.22}off+=((car?1:0)-off)*.16;
      q('#bal').setAttribute('transform',`translate(${X(b[0])+off*8},${Y(b[1])-b[2]*13+off*3}) rotate(${ang.toFixed(1)}) scale(${1+b[2]*.75})`);
      // the camera drifts with the ball, then settles on the whole play
      const u=ease(Math.min(1,t/o.end)),z=mix(1.42,1,u),bx=X(b[0]),by=Y(b[1]);if(cx0==null){cx0=bx;cy0=by}cx0+=(bx-cx0)*.075;cy0+=(by-cy0)*.075;const tx=Math.max(340-340*z,Math.min(0,FX-cx0*z)),ty=Math.max(174-174*z,Math.min(-24+24*z,FY-cy0*z));q('#cam').setAttribute('transform',`translate(${tx.toFixed(2)},${ty.toFixed(2)}) scale(${z.toFixed(3)})`);
      if(tr.length>1){q('#trl').setAttribute('d','M'+tr.join('L'));q('#rtp').setAttribute('d','M'+rt.join('L'))}};
    if(still){frame(o.end)}else {await run(140);await run(o.end,frame)}if(skip)return;frame(o.end);
    // result: score, win chance, celebration
    tally(e);B.querySelectorAll('[data-j]').forEach(x=>{const i=x.dataset.j,v=lpj(i,e.t),d=v-j0[i];x.innerHTML=`${esc(nm(i))}: projected ${f1(j0[i])} → <b class="${d>=0?'good':'bad'}">${f1(v)}</b>`});SFX.swell(.13,.9);if(e.td)SFX.play(good?'tdme':'tdthem');else{if(['int','fum','ret'].includes(e.k))SFX.play(good?'turnme':'turnthem');else{SFX.play('hit');SFX.play(good?'good':'bad')}SFX.play('whistle')}if(stack)setTimeout(()=>!skip&&SFX.play('stack'),e.td?900/speed:350/speed);
    show(e.sc,e.w1,e.win);pts.push([e.t,e.w0],[e.t,e.w1]);chart();const d=e.w1-e.w0;q('#wdl').textContent=Math.round(e.w1)+'%';q('.wd u').style.width=e.w1+'%';q('#wde').textContent=Math.abs(d)<.05?'no change':`${d>0?'▲':'▼'} ${f1(Math.abs(d))}%`;q('#wde').className=d>=0?'good':'bad';B.classList.add('end');
    if(e.td){const me=manAt(o,o.end),cx=X(me[0]),cy=Y(me[1]),cs=s===0?[getComputedStyle(el).getPropertyValue('--acc').trim()||'#1fd6c1','#ffd84a','#fff','#62b0ff','#ff6f96']:['#ff7486','#fff',mc],b=[...Array(46)].map((_,n)=>({a:n*2.4,v:40+n*37%120,c:cs[n%cs.length],r:n*53%180}));
      if(still)await run(1200);else await run(1700,t=>{const u=t/1000;q('#man').setAttribute('transform',`translate(${cx},${cy-Math.abs(Math.sin(u*6.5))*12*Math.min(1,u*3)}) rotate(${Math.sin(u*6.5)*14*Math.min(1,u*3)}) scale(${mix(1.12,1.36,ease(Math.min(1,u*2.5)))})`);q('#bal').setAttribute('transform',`translate(${cx+8+10*ease(Math.min(1,u*2))},${cy+3+Math.min(9,u*u*60)-Math.max(0,Math.sin(u*7))*6*Math.max(0,1-u)}) rotate(${ang+520*(1-Math.pow(1-Math.min(1,u/1.3),3))}) scale(1)`);
        q('#cf').innerHTML=b.map(c=>`<rect x="-2.5" y="-1.5" width="5" height="3" fill="${c.c}" opacity="${Math.max(0,1.15-u*.65)}" transform="translate(${cx+Math.cos(c.a)*c.v*u},${cy+Math.sin(c.a)*c.v*u-34*u+62*u*u}) rotate(${c.r+u*400})"/>`).join('')})}
    else await run(1050);
    if(!skip&&!still){B.classList.add('bye');cut=false;await run(210)}B.className='';}
  const step=e=>{tally(e);if(e.ben.length&&!['adj','pa','pa0'].includes(e.k)){if(e.k==='fg')SFX.play('kick',.25);else if(e.k==='sack')SFX.play('hit',.25);else SFX.play(e.ben[0].side?'down':'up',.16)}show(e.sc,e.k==='pa0'?pts[pts.length-1][1]:e.w1,e.win);if(e.k==='pa0')return;const l=pts[pts.length-1];if(e.t>l[0]+.002||Math.abs(e.w1-l[1])>.4)pts.push([e.t,e.w1])};
  function finish(){alive=false;SFX.stop();el.close();el.innerHTML='';if(!skip&&H.full)H.full();done()}
  (async()=>{labels();show([0,0],plan.w0,ev[0]?.win??1);status(ev[0]?.win??1);pjs(0);SFX.play('whistle');chart();await run(500);
    for(;i<ev.length&&!skip;i++){const e=ev[i],pop=e.big&&(only==='all'||e.td||['int','fum','ret'].includes(e.k));if(pop){await bubble(e);if(skip)break;feed(e)}else{step(e);feed(e);chart();cut=false;await run(e.k==='adj'||e.k==='pa'?0:105)}}
    if(skip)for(const e of ev)if(e.t>=pts[pts.length-1][0])pts.push([e.t,e.w1]);
    over=true;settle();const[a,b]=plan.fin,won=a>b;SFX.play(won?'win':'lose');pts.push([1,won?100:a<b?0:50]);show(plan.fin,won?100:a<b?0:50);q('#lwin').textContent='Final';chart();
    const sw=ev.filter(e=>e.big&&e.ben.length).sort((x,y)=>Math.abs(y.w1-y.w0)-Math.abs(x.w1-x.w0)).slice(0,3);
    const B=q('#lb');B.onclick=null;B.className='on fin '+(won?'mine':'theirs');B.innerHTML=`<h2>${won?'You won':a<b?'You lost':'You tied'}</h2><p>${f1(a)} to ${f1(b)}</p>${sw.length?`<h3>Plays that swung it</h3>${sw.map(e=>{const[id,x]=said(e),d=e.w1-e.w0;return`<div class="sw"><span><b>${esc(nm(id))}</b> ${esc(x)}</span><em class="${d>=0?'good':'bad'}">${d>=0?'▲':'▼'} ${f1(Math.abs(d))}%</em></div>`}).join('')}`:''}<button class="go" id="lend">${H.last}</button>`;q('#lend').onclick=finish;q('footer').style.display='none';q('#lend').focus()})();
}
if(typeof module!=='undefined')module.exports={gamePlan,drawPlay};
