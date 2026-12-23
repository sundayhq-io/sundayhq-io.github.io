/* Season Wrapped: a tap-through show built from the league's real results. Every slide is a build-up, then a reveal. */
function seasonFacts(){
  const me=S.me,g=[],sum=(l,f)=>l.reduce((a,x)=>a+f(x),0),pt=(i,w)=>(S.pts[i]||[])[w]||0;
  for(let w=1;w<18;w++){const r=(S.results[w]||[]).find(x=>x.a===me||x.b===me);if(!r)continue;const f=r.a===me;
    g.push({w,o:f?r.b:r.a,s:f?r.sa:r.sb,os:f?r.sb:r.sa,l:((f?r.la:r.lb)||[]).filter(i=>i!=null),b:(((f?r.ba:r.bb)||[[]])[0]||[]).filter(i=>i!=null)})}
  const R=regWeeks(),reg=g.filter(x=>x.w<=R),tot=sum(g,x=>x.s),avg=tot/g.length,by=[...g].sort((a,b)=>b.s-a.s),won=g.filter(x=>x.s>x.os),st=standings(),row=st.find(r=>r.t===me);
  const hits=g.flatMap(x=>x.l.map(i=>({i,w:x.w,v:pt(i,x.w),x}))).sort((a,b)=>b.v-a.v);
  const mv={};for(const h of hits){const m=mv[h.i]=mv[h.i]||{i:h.i,v:0,n:0};m.v+=h.v;m.n++}const mvp=Object.values(mv).sort((a,b)=>b.v-a.v);
  const low=by[by.length-1],goat=[...low.l].sort((a,b)=>(pt(a,low.w)-est(P[a]))-(pt(b,low.w)-est(P[b])))[0];
  // what the best possible lineup would have scored each week
  const bench=g.map(x=>{const ids=x.l.concat(x.b),bl=best(ids,p=>pt(p.id,x.w)).filter(i=>i!=null),top=[...x.b].sort((a,b)=>pt(b,x.w)-pt(a,x.w))[0];return{x,lost:Math.max(0,sum(bl,i=>pt(i,x.w))-sum(x.l,i=>pt(i,x.w))),top}});
  const worstBench=[...bench].filter(b=>b.top!=null).sort((a,b)=>b.lost-a.lost)[0];
  // record if you had played every team every week
  let exp=0;for(const x of reg){const all=S.results[x.w].flatMap(r=>[r.sa,r.sb]);exp+=all.filter(v=>v<x.s).length/(all.length-1)}
  const rk={},fin={};for(const pos of['QB','RB','WR','TE']){fin[pos]=P.filter(p=>p.pos===pos&&S.tot[p.id]).sort((a,b)=>S.tot[b.id].fp-S.tot[a.id].fp);fin[pos].forEach((p,i)=>rk[p.id]=i+1)}
  const seen={},dr=[];S.picks.forEach((id,k)=>{const p=P[id],pos=p.pos;if(!fin[pos])return;seen[pos]=(seen[pos]||0)+1;if(teamAt(k)!==me)return;const e=fin[pos][Math.min(seen[pos],fin[pos].length)-1];
    dr.push({p,k,rd:Math.floor(k/S.n)+1,as:seen[pos],end:rk[id]||fin[pos].length+1,v:(S.tot[id]?S.tot[id].fp:0)-(e?S.tot[e.id].fp:0)})});
  const steal=dr.filter(d=>d.rd>2&&d.end<d.as).sort((a,b)=>b.v-a.v)[0],bust=dr.filter(d=>d.rd<=6&&d.end>d.as+3&&d!==steal).sort((a,b)=>a.v-b.v)[0];
  const sd=Math.sqrt(sum(g,x=>(x.s-avg)**2)/g.length),mine=S.log.filter(l=>l.m),share=pos=>sum(hits.filter(h=>pos.includes(P[h.i].pos)),h=>h.v)/Math.max(1,tot);
  const f={me,g,reg,tot,avg,by,won,st,row,rank:st.indexOf(row)+1,pfRank:[...st].sort((a,b)=>b.pf-a.pf).indexOf(row)+1,hit:hits[0],mvp,low,goat,worstBench,lost:sum(bench,b=>b.lost),exp,luck:row.w+(row.d||0)/2-exp,steal,bust,sd,
    close:[...g].sort((a,b)=>Math.abs(a.s-a.os)-Math.abs(b.s-b.os))[0],nail:g.filter(x=>Math.abs(x.s-x.os)<10).length,shoot:[...g].sort((a,b)=>b.s+b.os-a.s-a.os)[0],
    rout:[...won].sort((a,b)=>b.s-b.os-a.s+a.os)[0],trades:mine.filter(l=>l.x.startsWith('Trade')).length,adds:mine.filter(l=>l.x.includes(' added ')).length,rb:share(['RB']),air:share(['WR','TE']),qb:share(['QB'])};
  const last=g[g.length-1];f.end=S.champ===me?'champ':last&&last.w===LW()&&last.s<last.os&&(S.seeds||[]).includes(me)?'final':S.seeds&&S.seeds.includes(me)?'out':'missed';f.last=last;
  f.type=identity(f);return f}

const TYPES=['The Juggernaut','The Heart Attack','The Roller Coaster','The Metronome','The Wheeler Dealer','The Waiver Wizard','The Unlucky Genius','The Lucky Charm','The Ground Pounder','The Air Raider','The One-Man Show','The Next Year Guy'];
function identity(f){const n=f.g.length,wp=f.won.length/n,m=f.mvp[0],sh=m?m.v/f.tot:0,x=[
  [0,(wp-.62)*7,`${f.won.length} wins in ${n} games. Teams saw you on the schedule and sighed.`],
  [1,(f.nail/n-.24)*8,`${f.nail} of your games were decided by less than 10 points.`],
  [2,(f.sd-23)/6,`Your scores ran from ${f.low.s.toFixed(1)} all the way up to ${f.by[0].s.toFixed(1)}.`],
  [3,(17-f.sd)/4,`Nobody could shake you. You lived right around ${f.avg.toFixed(0)} points every week.`],
  [4,(f.trades-1.5)*.8,`${f.trades} trades. Your phone was never quiet.`],
  [5,(f.adds-6)*.25,`${f.adds} pickups. You treated the waiver wire like a second draft.`],
  [6,(-f.luck-.9)*.9,`You played well enough for about ${f.exp.toFixed(1)} wins and got ${f.row.w}.`],
  [7,(f.luck-.9)*.9,`You played like a ${f.exp.toFixed(1)}-win team and walked away with ${f.row.w}.`],
  [8,(f.rb-.36)*9,`${Math.round(f.rb*100)}% of your points came from running backs.`],
  [9,(f.air-.46)*9,`${Math.round(f.air*100)}% of your points came from receivers and tight ends.`],
  [10,(sh-.165)*22,m?`${P[m.i].n} scored ${Math.round(sh*100)}% of everything you put up.`:''],
  [11,(.38-wp)*7,'The record says rough year. The plan says just wait.']].sort((a,b)=>b[1]-a[1])[0];
  return{k:x[0],n:TYPES[x[0]],why:x[2]}}

function wrappedSlides(H){
  const F=seasonFacts(),{esc,f1,tav,jersey,sline,wkName,ord}=H,T=t=>esc(S.teams[t].name),N=i=>esc(P[i].n),L=[],pn={QB:'quarterback',RB:'running back',WR:'wide receiver',TE:'tight end',K:'kicker',DST:'defense'},s_=(n,x)=>n+' '+x+(n===1?'':'s'),wk=w=>wkName(w).replace(/^Week/,'week');
  // a = when it appears, o = when it leaves, i = how it moves (ms)
  const el=(a,i,h,c='',o)=>`<div class="wx ${c}" data-at="${a}" data-in="${i}"${o?` data-off="${o}"`:''}>${h}</div>`;
  const tease=(ls,st=350,gap=1750)=>{const e=st+ls.length*gap;return[`<div class="wt">${ls.map((x,k)=>el(st+k*gap,k%2?'left':'up',x,'wq',st+(k+1)*gap-180)).join('')}</div>`,e]};
  const cnt=(from,to,a,b,d=1,c='')=>`<span class="wn ${c}" data-n="${from},${to},${a},${b},${d}">${from.toFixed(d)}</span>`;
  const add=(o)=>L.push({after:3600,...o});
  const jer=(i,c='')=>`<div class="wj ${c}">${jersey(P[i])}</div>`;

  {const g=F.g,st=1700,per=Math.min(150,2600/g.length),end=st+g.length*per+500;
  add({bg:'#0b1119',ac:'#1fd6c1',rev:end,html:`<div class="wt">${el(300,'up','You drafted them.','wq',1500)}</div><div class="wr">${el(1500,'up',`${s_(g.length,'game')}. One team.`,'wk')}<div class="wwl">${g.map((x,k)=>el(st+k*per,'pop',x.s>x.os?'W':x.s<x.os?'L':'T',x.s>x.os?'w':'l')).join('')}</div>${el(end,'slam',T(F.me),'wb')}${el(end+500,'up','Season Wrapped','wh')}${el(end+1100,'up','Tap to move ahead. Hold to pause.','ws')}</div>`})}

  {const[t,e]=tease(['Every catch. Every carry. Every garbage-time touchdown.','It all counted.']);const r=e+2600,p=F.pfRank;
  add({bg:'#1fd6c1',ink:'#04201d',ac:'#04201d',rev:r,html:t+`<div class="wr">${el(e,'up','Your starters scored','wk')}${el(e,'up',cnt(0,F.tot,e+100,r,0),'wb xl')}${el(e,'up','points','wh')}${el(r+350,'up',`That is ${f1(F.avg)} a game.`,'ws')}${el(r+1000,'up',p===1?`Nobody in the ${S.n}-team league scored more in the regular season.`:p<=S.n/3?`${ord(p)} most of ${S.n} teams in the regular season. Real firepower.`:p<=S.n*.67?`${ord(p)} most of ${S.n} teams in the regular season.`:`${ord(p)} of ${S.n} teams in the regular season. We will call it character building.`,'ws')}</div>`})}

  if(F.by.length>2){const[t,e]=tease(['Most weeks were good.','Three of them were loud.']),b=F.by.slice(0,3),mx=b[0].s,at=[e+3500,e+1500,e],r=at[0];
  const bar=(k)=>`<div class="wbar">${el(at[k]+500,'up',f1(b[k].s),'v')}<i data-w="${at[k]},${at[k]+(k?600:750)},${Math.round(b[k].s/mx*(k===0?100:k===1?80:62))}"></i>${el(at[k]+250,'up',`<b>${k+1}</b><span>${wkName(b[k].w)}</span><span>${b[k].s>b[k].os?'beat':'lost to'} ${T(b[k].o)}</span>`,'c')}</div>`;
  add({bg:'#ffd84a',ink:'#241a02',ac:'#241a02',rev:r,drum:e+2300,after:4200,html:t+`<div class="wr">${el(e-100,'up','Your top three scores','wh')}<div class="wpod">${bar(1)}${bar(0)}${bar(2)}</div>${el(r+1100,'up',b[0].s<b[0].os?`You scored ${f1(b[0].s)} and still lost. Cruel game.`:`${wkName(b[0].w)} was the peak.`,'ws')}</div>`})}

  {const h=F.hit,p=P[h.i],[t,e]=tease(['One of your players had a day.','Not a good day. A career day.'],350,1700),r=e+5600;
  add({bg:COL[team(p)],ac:'#ffd84a',rev:r,drum:r-1100,after:4800,html:t+`<div class="wr">${el(e,'pop',jer(h.i,'mystery'),'wjm')}<div class="wclue">${el(e+500,'left',`He plays <b>${pn[p.pos]}</b>`,'cl',r)}${el(e+1500,'left',`It was <b>${wk(h.w)}</b>`,'cl',r)}${el(e+2500,'left',`${esc(sline(p,h.w).toLowerCase().replace(/\btd\b/g,'TD').replace(/\bint\b/g,'INT').replace(/\bfg\b/g,'FG').replace(/\bxp\b/g,'XP').replace(/\bto\b/g,'takeaways').replace(/\bpa\b/g,'allowed'))}`,'cl',r)}${el(e+3600,'left','Got a guess?','cl',r)}
  <div class="wans">${el(r,'slam',N(h.i),'wb')}${el(r+450,'up',cnt(0,h.v,r+450,r+1500)+' points','wh gold')}${el(r+1500,'up',`${wkName(h.w)}. The most any of your starters scored in one game.`,'ws')}</div></div></div>`})}

  {const x=F.low,[t,e]=tease(['Okay. Deep breath.','We have to talk about one week.','You know which one.'],350,1650),r=e+3000,gp=(S.pts[F.goat]||[])[x.w]||0;
  add({bg:'#17121c',ac:'#ff7486',rev:r,drum:r-1000,cls:'wlow',html:t+`<div class="wr">${el(e,'up',`You usually scored about ${Math.round(F.avg)}`,'wk',r)}${el(e,'up',cnt(F.avg,x.s,e+700,r,1),'wb xl')}${el(r,'slam',wkName(x.w),'wh red')}${el(r+800,'up',`Your lowest score of the season.${F.goat!=null?` ${N(F.goat)} gave you ${f1(gp)}.`:''}`,'ws')}${el(r+1900,'up',x.s>x.os?`The best part? You still won, ${f1(x.s)} to ${f1(x.os)}.`:`${T(x.o)} said thank you.`,'ws')}</div>`})}

  {const x=F.close,d=Math.abs(x.s-x.os),y=Math.max(1,Math.ceil(d*10)),[t,e]=tease(['Some wins are easy.','This game was not.'],350,1600),r=e+5400,k=x.s>x.os;
  add({bg:'#123a66',ac:'#ffd84a',rev:r,drum:r-1300,after:4600,race:{a:e+500,b:r-1300,s:x.s,o:x.os},html:t+`<div class="wr">${el(e,'up',`${wkName(x.w)} against ${T(x.o)}`,'wk')}${el(e+200,'up',`<div class="wrace"><span>You</span><i><b class="ra"></b></i><strong class="rs">0.0</strong><span>Them</span><i><b class="rb"></b></i><strong class="ro">0.0</strong></div>`)}${el(r-1300,'up','Final whistle...','wk',r)}${el(r,'slam',d<.05?'Dead even':f1(d),'wb xl')}${d<.05?'':el(r+300,'up',d.toFixed(1)==='1.0'?'point':'points','wh')}${el(r+900,'up',d<.05?'Your closest matchup could not be split.':`${k?'You survived':'You lost'} by ${y<=30?`about ${s_(y,'rushing yard')}`:d<6?'less than a touchdown':d<12?'less than two touchdowns':f1(d)+' points'}.${d<6?k?' Breathe.':' That one still stings.':''}`,'ws')}</div>`})}

  {const x=F.shoot,[t,e]=tease(['Defense was optional.','Nobody told either lineup to stop.'],350,1600),r=e+3400;
  add({bg:'#ff7a3d',ink:'#2a0f02',ac:'#2a0f02',rev:r,drum:r-900,html:t+`<div class="wr">${el(e,'up','Your highest-scoring matchup','wk')}${el(e+200,'up',cnt(0,x.s+x.os,e+300,r),'wb xl')}${el(e+200,'up','combined points','wh')}${el(r+300,'pop',`<span class="wvs">${tav(x.w?F.me:0)}<b>${f1(x.s)}</b><em>to</em><b>${f1(x.os)}</b>${tav(x.o)}</span>`)}${el(r+1000,'up',`${wkName(x.w)}. ${x.s>x.os?`You outgunned ${T(x.o)}.`:x.s<x.os?`${T(x.o)} got the last word.`:'And it ended in a tie.'}`,'ws')}</div>`})}

  if(F.rout&&F.rout.s-F.rout.os>=15){const x=F.rout,[t,e]=tease(['Now for something less polite.',`Somewhere, ${T(x.o)} is still upset.`],350,1800),r=e+1500;
  add({bg:'#2c1a66',ac:'#1fd6c1',rev:r,drum:e,html:t+`<div class="wr">${el(r,'slam','+'+f1(x.s-x.os),'wb xl')}${el(r+300,'up','Your biggest beatdown','wh')}${el(r+1000,'up',`${wkName(x.w)}: ${f1(x.s)} to ${f1(x.os)}. It was over early.`,'ws')}</div>`})}

  if(F.mvp.length>2){const m=F.mvp.slice(0,3),p=P[m[0].i],[t,e]=tease(['Lineups changed. Players got hurt.','One guy carried you.'],350,1700),r=e+4400;
  add({bg:'#0d5f57',ac:'#ffd84a',rev:r,drum:r-1100,after:4600,html:t+`<div class="wr">${[2,1].map((k,j)=>el(e+j*1500,'left',`<span class="rk">${k+1}</span>${jer(m[k].i)}<span><b>${N(m[k].i)}</b><span>${f1(m[k].v)} points</span></span>`,'wrow')).join('')}${el(e+3000,'up','And your season MVP is...','wk',r)}${el(r,'pop',jer(m[0].i,'big'))}${el(r+150,'slam',N(m[0].i),'wb')}${el(r+700,'up',cnt(0,m[0].v,r+700,r+1700)+' points','wh gold')}${el(r+1700,'up',`${Math.round(m[0].v/F.tot*100)}% of your scoring across ${s_(m[0].n,'start')}.`,'ws')}</div>`})}

  if(F.steal){const d=F.steal,b=F.bust,[t,e]=tease([`Think back to round ${d.rd} of the draft.`,`${S.n>1?s_(d.k,'player'):''} already gone.`,'And you took...'],350,1600),r=e+500;
  add({bg:'#14643f',ac:'#ffd84a',rev:r,drum:e-900,after:5200,html:t+`<div class="wr">${el(r,'pop',jer(d.p.id,'big'))}${el(r+150,'slam',esc(d.p.n),'wb')}${el(r+700,'up','Your steal of the draft','wh gold')}${el(r+1300,'up',`<span class="wfrom"><span>Drafted as<b>${d.p.pos}${d.as}</b></span><svg viewBox="0 0 40 20" aria-hidden="true"><path d="M2 10h32M26 3l9 7-9 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Finished<b>${d.p.pos}${d.end}</b></span></span>`)}${b?el(r+3000,'up',`We will not mention ${esc(b.p.n)} in round ${b.rd}.`,'ws'):''}</div>`})}

  if(F.worstBench&&F.worstBench.lost>=5){const b=F.worstBench,x=b.x,v=(S.pts[b.top]||[])[x.w]||0,flip=x.s<x.os&&x.s+b.lost>x.os,[t,e]=tease(['This next one might hurt.',`${wkName(x.w)}. Lineups locked.`,'And on your bench...'],350,1650),r=e+500;
  add({bg:'#cdd9e6',ink:'#121a26',ac:'#121a26',rev:r,drum:e-900,after:4800,html:t+`<div class="wr">${el(r,'pop',jer(b.top,'big'))}${el(r+150,'slam',N(b.top),'wb')}${el(r+600,'up',f1(v)+' points, sitting down','wh')}${el(r+1500,'up',`Your best lineup that week was worth ${f1(b.lost)} more.${flip?' It would have flipped the loss.':x.s>x.os?' You won anyway.':''}`,'ws')}${el(r+2700,'up',`All season, ${Math.round(F.lost)} points stayed on the bench.`,'ws')}</div>`})}

  {const l=F.luck,[t,e]=tease(['Were you good, or were you lucky?','We replayed every week against every team.'],350,1900),r=e+3200,a=Math.max(-78,Math.min(78,l*26)),v=l>.75?'Lucky':l<-.75?'Robbed':'You earned it';
  add({bg:'#4a34d6',ac:'#ffd84a',rev:r,drum:r-900,gauge:{a:e,b:r,to:a},html:t+`<div class="wr">${el(e,'pop',`<svg class="wg" viewBox="0 0 200 116" aria-hidden="true"><path d="M20 104A80 80 0 01180 104" fill="none" stroke="#ffffff33" stroke-width="16" stroke-linecap="round"/><path d="M76 28A80 80 0 01124 28" fill="none" stroke="#1fd6c1" stroke-width="16"/><g class="nd"><path d="M100 104V40" stroke="#ffd84a" stroke-width="6" stroke-linecap="round"/></g><circle cx="100" cy="104" r="9" fill="#ffd84a"/></svg><div class="wgl"><span>Unlucky</span><span>Lucky</span></div>`)}${el(r,'slam',v,'wb')}${el(r+600,'up',`Your scores were worth about ${F.exp.toFixed(1)} regular season wins. You got ${F.row.w}.`,'ws')}${el(r+1700,'up',l>.75?'The schedule sends its regards.':l<-.75?'File a complaint with the schedule.':'No asterisk needed.','ws')}</div>`})}

  if(H.aw&&H.aw.length){const l=[...H.aw].sort((a,b)=>'bxsgp'.indexOf(a.t)-'bxsgp'.indexOf(b.t)),k=l.slice(-6),best=k[k.length-1],[t,e]=tease(['You brought home some hardware, too.'],350,1900),r=e+k.length*520+500;
  add({bg:'#16243a',ac:'#ffd84a',rev:r,drum:e+200,after:4600,html:t+`<div class="wr"><div class="waw">${k.map((a,j)=>el(e+j*520,'pop',H.medal(a))).join('')}</div>${el(r,'slam',`${l.length} award${l.length===1?'':'s'}`,'wb')}${el(r+500,'up','unlocked this season','wh')}${el(r+1200,'up',`The big one: ${esc(best.n)}`,'wk gold')}${el(r+1700,'up',esc(best.d)+'.','ws')}</div>`})}

  {const ty=F.type,[t,e]=tease(['We watched how you ran this team.','There is only one name for it.'],350,1700),r=e+3600;
  add({bg:'#ff6f96',ink:'#2b0512',ac:'#2b0512',rev:r,after:4600,slot:{a:e,b:r,to:ty.n},html:t+`<div class="wr">${el(e,'up','Your manager type','wk')}${el(e,'up',`<span class="sl">${TYPES[0]}</span>`,'wb slot')}${el(r+500,'up',ty.why,'ws')}</div>`})}

  {const c=F.end,x=F.last,[t,e]=tease(c==='champ'?['One team finishes on top.','Out of '+S.n+'.']:['So how does it end?'],350,1700),r=e+900,m=F.mvp[0],hd={champ:'Champions',final:'So close',out:'Playoff team',missed:S.nopo?`${ord(F.rank)} place`:'Next year'}[c],sub={champ:'Every other team in the league finished behind you.',final:`You reached the championship and fell to ${T(x.o)}, ${f1(x.s)} to ${f1(x.os)}.`,out:`You made the playoffs. ${T(S.champ)} took the title.`,missed:S.nopo?`${T(S.champ)} finished on top.`:`${T(S.champ)} took the title. The draft board is waiting.`}[c];
  add({bg:c==='champ'?'#3a2806':'#0b1119',ac:c==='champ'?'#ffd84a':'#1fd6c1',rev:r,drum:e-200,last:1,conf:c==='champ',html:t+`<div class="wr wend">${c==='champ'?el(r,'pop',H.TROPHY,'wtr'):''}${el(r,'slam',hd,'wb')}${el(r+500,'up',sub,'ws')}${el(r+1000,'up',`<div class="wcard"><header>${tav(F.me)}<b>${T(F.me)}</b><span>${F.row.w}-${F.row.l}${F.row.d?'-'+F.row.d:''}, ${ord(F.rank)} of ${S.n}</span></header><dl>${[['Points',Math.round(F.tot).toLocaleString('en-US')],['Best week',f1(F.by[0].s)],['Biggest game',`${N(F.hit.i)}, ${f1(F.hit.v)}`],['MVP',m?N(m.i):''],['Closest game',`${f1(Math.abs(F.close.s-F.close.os))} apart`],['You are',F.type.n]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>`)}${el(r+1600,'up','<button data-w="again">Watch again</button><button class="go" data-w="x">Done</button>','wbtn')}</div>`})}
  return L}

function runWrapped(H){
  const D=document.getElementById('wr'),L=H.slides||wrappedSlides(H),still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),n=L.length;let i=-1,t=0,paused=still,held=false,last=0,raf=0,cur,els,ns,ws,hit;
  D.innerHTML=`<div class="wtop"><div class="wfield"><i></i><svg viewBox="0 0 24 14" aria-hidden="true"><ellipse cx="12" cy="7" rx="11" ry="6.200" fill="#8a4a1f" stroke="#fff" stroke-width="1.2"/><path d="M8 7h8M10 5.400v3.200M12 5.400v3.200M14 5.400v3.200" stroke="#fff" stroke-width="1"/></svg></div><button data-w="p" aria-label="Pause"></button><button data-w="x" aria-label="Close"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><div class="wst"></div><button class="wz l" data-w="b" aria-label="Previous slide"></button><button class="wz r" data-w="n" aria-label="Next"></button>`;
  const q=s=>D.querySelector(s),stage=q('.wst'),ball=q('.wfield svg'),fill=q('.wfield i'),pb=q('[data-w=p]'),icon=()=>{pb.innerHTML=paused?'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>':'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';pb.setAttribute('aria-label',paused?'Play':'Pause')};
  const show=k=>{const old=stage.lastElementChild;i=k;cur=L[k];t=0;hit=false;const e=document.createElement('section');e.className='wsl '+(cur.cls||'');e.style.cssText=`--bg:${cur.bg};--ink:${cur.ink||'#fff'};--ac:${cur.ac}`;
    const yd=Math.round((k+1)/n*100),num=yd>50?100-yd:yd;e.innerHTML=`<div class="wlines" aria-hidden="true"><b>${num<5?'TD':Math.max(10,Math.round(num/10)*10)}</b></div>${cur.conf?`<div class="wconf" aria-hidden="true">${[...Array(36)].map((_,j)=>`<s style="left:${j*37%100}%;background:${['#ffd84a','#1fd6c1','#fff','#ff6f96','#62b0ff'][j%5]};animation-delay:-${(j*.37%5).toFixed(2)}s;animation-duration:${(3.4+j%5*.6).toFixed(1)}s"></s>`).join('')}</div>`:''}<div class="wring" aria-hidden="true"></div><div class="wc" aria-live="off">${cur.html}</div><div class="wfl" aria-hidden="true"></div>`;
    stage.append(e);while(stage.children.length>2)stage.firstElementChild.remove();if(old&&!still)setTimeout(()=>old.isConnected&&old!==stage.lastElementChild&&old.remove(),620);else if(old)old.remove();
    els=[...e.querySelectorAll('[data-at]')].map(x=>[x,+x.dataset.at,+x.dataset.off||1e9]);ns=[...e.querySelectorAll('[data-n]')].map(x=>[x,...x.dataset.n.split(',').map(Number)]);ws=[...e.querySelectorAll('i[data-w]')].map(x=>[x,...x.dataset.w.split(',').map(Number)]);
    cur.end=Math.max(cur.rev+(cur.after||0),...els.map(x=>x[1]+1700));D.style.setProperty('--ink2',cur.ink||'#fff');if(still)t=cur.end;draw()};
  const draw=()=>{const e=stage.lastElementChild,g=s=>e.querySelector(s);
    for(const[x,a,o]of els){x.classList.toggle('on',t>=a);x.classList.toggle('gone',t>=o)}
    for(const[x,f,to,a,b,d]of ns){const u=cl((t-a)/(b-a),0,1),v=f+(to-f)*(1-Math.pow(1-u,2.6));x.textContent=u>=1?to.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})}
    for(const[x,a,b,to]of ws){const u=cl((t-a)/(b-a),0,1);x.style.height=to*(1-Math.pow(1-u,3))+'%'}
    if(cur.race){const r=cur.race,u=cl((t-r.a)/(r.b-r.a),0,1),p=u*(2-u)*.3+u*.7,wob=Math.sin(u*19)*9*Math.pow(1-u,.7)*Math.min(1,u*5),a=Math.max(0,r.s*p+wob),b=Math.max(0,r.o*p-wob),m=Math.max(r.s,r.o);g('.ra').style.width=a/m*100+'%';g('.rb').style.width=b/m*100+'%';g('.rs').textContent=a.toFixed(1);g('.ro').textContent=b.toFixed(1)}
    if(cur.gauge){const r=cur.gauge,u=cl((t-r.a)/(r.b-r.a),0,1),w=Math.sin(u*22)*72*Math.pow(1-u,1.2);g('.nd').style.transform=`rotate(${r.to*u+w}deg)`}
    if(cur.slot){const r=cur.slot,u=cl((t-r.a)/(r.b-r.a),0,1),k=Math.floor(26*(1-Math.pow(1-u,2.2))),x=g('.sl');const s=u>=1?r.to:TYPES[(k*5+1)%TYPES.length];if(x.textContent!==s){x.textContent=s;if(!still)x.animate([{transform:'translateY(-40%)',opacity:.2},{transform:'none',opacity:1}],{duration:u>=1?420:90,easing:'ease-out'})}}
    e.classList.toggle('drum',!!cur.drum&&t>=cur.drum&&t<cur.rev);
    if(t>=cur.rev&&!hit){hit=true;if(cur.last&&H.seen&&!H.sn){H.sn=1;H.seen()}e.classList.add('rev');if(!still)try{navigator.vibrate&&navigator.vibrate(25)}catch(_){}}
    const pr=(i+cl(t/cur.end,0,1))/n;fill.style.width=pr*100+'%';ball.style.left=pr*100+'%'};
  const tick=now=>{if(!D.open)return;const d=Math.min(60,now-(last||now));last=now;if(!paused&&!held&&t<cur.end){t+=d;draw();if(t>=cur.end&&!cur.last)show(i+1)}raf=requestAnimationFrame(tick)};
  const next=()=>{if(t<cur.rev){t=cur.rev;draw()}else if(i<n-1)show(i+1);else{t=cur.end;draw()}},prev=()=>show(t>cur.rev+800||i===0?i:i-1),stop=()=>{cancelAnimationFrame(raf);D.close()};
  let hd=0,was=false;D.onpointerdown=e=>{was=false;if(e.target.closest('.wz'))hd=setTimeout(()=>{held=was=true},260)};D.onpointerup=D.onpointercancel=()=>{clearTimeout(hd);held=false};D.oncontextmenu=e=>e.preventDefault();
  D.onclick=e=>{const b=e.target.closest('button[data-w]');if(!b)return;const w=b.dataset.w;if((w==='n'||w==='b')&&was){was=false;return}if(w==='n')next();if(w==='b')prev();if(w==='p'){paused=!paused;icon()}if(w==='x')stop();if(w==='again'){show(0)}};
  D.onkeydown=e=>{if(e.key==='ArrowRight'){next();e.preventDefault()}if(e.key==='ArrowLeft'){prev();e.preventDefault()}};
  D.onclose=()=>{cancelAnimationFrame(raf);D.innerHTML='';H.done&&H.done()};
  icon();if(!D.open)D.showModal();show(0);raf=requestAnimationFrame(tick);D.dbg={L,go:(k,ms)=>{paused=true;if(k!==i)show(k);t=ms==null?cur.end:ms;draw()}}}
if(typeof module!=='undefined')module.exports={seasonFacts,wrappedSlides,TYPES};
