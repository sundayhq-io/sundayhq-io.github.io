/* The LED ring: a curved sign that turns slowly across the top with real games and scores.
   NFL results and kickoff times come from the season file, so they always work. When the live feed answers, it takes over and other sports join in. */
const Ring=(()=>{
  const LG=[['NFL','football/nfl'],['NBA','basketball/nba'],['NHL','hockey/nhl'],['College football','football/college-football'],['College hoops','basketball/mens-college-basketball'],['MLB','baseball/mlb']],feed={};let host,cv,items=[],pos=0,last=0,vis=true,drag=null,raf=0,hold=0,W=0,built='',moved=0;
  const FIX={WSH:'WAS',LA:'LAR',JAC:'JAX'},still=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  const when=ms=>{const d=new Date(ms),soon=ms-Date.now()<5184e5,o={hour:'numeric',minute:'2-digit'};return d.toLocaleString('en-US',new Date().toDateString()===d.toDateString()?o:soon?{weekday:'short',...o}:{month:'numeric',day:'numeric',...o})};
  // final scores are already in the season file: what a defense allowed is what the other team scored
  function nfl(){if(typeof REAL==='undefined'||!REAL.kick)return[];const pts={},rec={};for(const r of REAL.rows.split('\n')){const f=r.split('|');if(f[1]!=='DST')continue;pts[f[2]]=f[7].split(';').map(x=>x?+x.split(',')[3]:null)}
    const G=w=>(REAL.sched[w-1]||'').split(' ').filter(Boolean).map(g=>{const[a,h]=g.split('@').map(x=>x.trim());return{a,h,k:(REAL.kick[w]||{})[h]||0,w}}).sort((x,y)=>x.k-y.k),sc=(t,foe,w)=>pts[foe]&&pts[foe][w-1];
    for(let w=1;w<=REAL.last;w++)for(const g of G(w)){const x=sc(g.a,g.h,w),y=sc(g.h,g.a,w);if(x==null||y==null)continue;const R=t=>rec[t]=rec[t]||[0,0,0];R(g.a)[x>y?0:x<y?1:2]++;R(g.h)[y>x?0:y<x?1:2]++}
    const rs=t=>rec[t]?rec[t][0]+'-'+rec[t][1]+(rec[t][2]?'-'+rec[t][2]:''):'',row=(g,fin)=>({lg:'NFL',a:g.a,h:g.h,ca:COL[g.a],ch:COL[g.h],ra:rs(g.a),rh:rs(g.h),sa:fin?sc(g.a,g.h,g.w):null,sh:fin?sc(g.h,g.a,g.w):null,st:fin?'post':'pre',t:fin?'Final':Date.now()<g.k?when(g.k):'Started'}),o=[],nw=REAL.last+1;
    if(nw<=18){o.push({head:`NFL Week ${nw}`});G(nw).forEach(g=>o.push(row(g,0)))}o.push({head:`NFL Week ${REAL.last} finals`});G(REAL.last).forEach(g=>o.push(row(g,1)));return o}
  function read(lg,d){const o=[],hex=c=>/^[0-9a-f]{6}$/i.test(c||'')?'#'+c:'#39465a',ab=t=>{let x=String(t.abbreviation||'').toUpperCase();if(!/^[A-Z0-9&'.-]{1,6}$/.test(x))throw 0;if(lg==='NFL')x=FIX[x]||x;return x},n=x=>{x=parseInt(x);return isFinite(x)?x:0},tx=x=>String(x||'').replace(/[^\w :.,/()-]/g,'').slice(0,28);
    for(const e of(d.events||[]).slice(0,18))try{const c=e.competitions[0],h=c.competitors.find(x=>x.homeAway==='home'),a=c.competitors.find(x=>x.homeAway==='away'),T=(e.status||c.status).type,st=['pre','in','post'].includes(T.state)?T.state:'pre',rc=x=>tx(((x.records||[])[0]||{}).summary),k=Date.parse(e.date);
      if(st==='pre'&&k-Date.now()>7*864e5)continue;const A=ab(a.team),H=ab(h.team);o.push({lg,a:A,h:H,ca:lg==='NFL'&&COL[A]||hex(a.team.color),ch:lg==='NFL'&&COL[H]||hex(h.team.color),ra:rc(a),rh:rc(h),sa:st==='pre'?null:n(a.score),sh:st==='pre'?null:n(h.score),st,t:st==='pre'?(/postponed|canceled/i.test(T.shortDetail||'')?tx(T.shortDetail):when(k)):tx(T.shortDetail)})}catch(x){}
    return{g:o.sort((x,y)=>({in:0,pre:1,post:2}[x.st]-{in:0,pre:1,post:2}[y.st])),wk:lg==='NFL'&&d.week&&n(d.week.number)}}
  function list(){const o=[],F=feed.NFL;if(F&&F.g.length){o.push({head:F.wk?`NFL Week ${F.wk}`:'NFL'});o.push(...F.g);if(!F.g.some(x=>x.st==='post')){const b=nfl(),i=b.findIndex(x=>/finals$/.test(x.head||''));if(i>=0)o.push(...b.slice(i))}}else o.push(...nfl());
    for(const[lg]of LG.slice(1)){const f=feed[lg];if(f&&f.g.length){o.push({head:lg});o.push(...f.g)}}return o}
  async function pull(){if(typeof location==='undefined'||!/\.github\.io$|^localhost$/.test(location.hostname)||document.hidden)return;let got=0;
    for(const[lg,p]of LG){const f=feed[lg]=feed[lg]||{g:[],at:0,bad:0},live=f.g.some(x=>x.st==='in');if(f.bad>2||Date.now()-f.at<(live?55e3:9e5))continue;f.at=Date.now();try{const c=new AbortController(),t=setTimeout(()=>c.abort(),12000),r=await fetch(`https://site.api.espn.com/apis/site/v2/sports/${p}/scoreboard`,{signal:c.signal});clearTimeout(t);if(!r.ok)throw 0;Object.assign(f,read(lg,await r.json()),{bad:0});got=1}catch(e){f.bad++}}
    if(got)build()}
  /* ---- drawing: each game becomes a small picture made of LED dots, and thin slices of those are bent around the ring ---- */
  const H=44,X=2,lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);return .3*c[0]+.59*c[1]+.11*c[2]};
  function tile(it){const c=document.createElement('canvas'),g=c.getContext('2d'),F=s=>`700 ${s}px "Barlow Condensed","Arial Narrow",sans-serif`,P=[];let x=0;const txt=(s,f,col,y)=>{g.font=F(f);P.push([1,s,f,col,x,y]);const w=g.measureText(s).width;return w},gap=n=>x+=n;
    if(it.head){gap(20);const w=txt(it.head.toUpperCase(),25,'#ffd34d',31);P.unshift([2,x-9,w+18]);x+=w+26}
    else{const side=(t,r,s,col,win)=>{g.font=F(27);const w=g.measureText(t).width+16;P.push([3,x,w,col]);P.push([1,t,27,lum(col)>.62?'#0b0f16':'#ffffff',x+8,32]);x+=w+9;if(s!=null)x+=txt(String(s),31,win?'#ffffff':'#c3cedd',33)+4;else if(r)x+=txt(r,19,'#dfe7f1',29)+2};
      gap(16);side(it.a,it.ra,it.sa,it.ca,it.sa>it.sh);gap(12);if(it.sa==null){x+=txt('at',19,'#93a4b8',29);gap(12)}else gap(4);side(it.h,it.rh,it.sh,it.ch,it.sh>it.sa);gap(14);if(it.st==='in'){P.push([4,x+4]);gap(16)}x+=txt(it.t,22,it.st==='in'?'#58f08b':it.st==='pre'?'#52c8ff':'#ffb86b',30);gap(18)}
    const w=Math.ceil(x);c.width=w*X;c.height=H*X;g.scale(X,X);g.fillStyle='#05070c';g.fillRect(0,0,w,H);g.textBaseline='alphabetic';
    for(const p of P){if(p[0]===2){g.fillStyle='#2a2410';g.fillRect(p[1],6,p[2],32)}if(p[0]===3){g.fillStyle=p[3];g.fillRect(p[1],7,p[2],30);if(lum(p[3])<.2){g.strokeStyle='#ffffff55';g.lineWidth=1.5;g.strokeRect(p[1]+.75,7.75,p[2]-1.5,28.5)}}if(p[0]===4){g.fillStyle='#ff3b4e';g.beginPath();g.arc(p[1],22,5,0,7);g.fill()}if(p[0]===1){g.font=F(p[2]);g.fillStyle=p[3];g.shadowColor=p[3];g.shadowBlur=5;g.fillText(p[1],p[4],p[5]);g.shadowBlur=0}}
    if(!it.head){g.fillStyle='#ffffff30';g.fillRect(w-1.5,12,1.5,20)}
    g.fillStyle='#03050999';for(let i=0;i<w;i+=3)g.fillRect(i,0,.8,H);for(let i=0;i<H;i+=3)g.fillRect(0,i,w,.8);return{c,w}}
  function build(){const l=list(),k=JSON.stringify(l);if(k===built||!l.length||!host)return;built=k;const nt=l.map(it=>({it,...tile(it)}));items=nt;W=items.reduce((a,t)=>a+t.w,0);pos=pos%W;host.hidden=false;host.querySelector('.rsr').textContent=l.filter(x=>x.head).map(x=>x.head).join(', ');size();draw();if(window.homeFill)window.homeFill();if(document.querySelector('#rsheet'))document.querySelector('#rsheet').innerHTML=sheet()}
  let cw=0,ch=0,k=0,lift=0,dpr=1;
  function size(){if(!host)return;const w=host.clientWidth;if(!w)return;dpr=Math.min(2,window.devicePixelRatio||1);cw=w;const wide=Math.min(1,Math.max(0,(w-380)/1000));k=.22+.3*wide;lift=24+30*wide;const s=.8+.16*wide;cv.base=s;ch=Math.ceil(lift+H*s+10);cv.width=w*dpr;cv.height=ch*dpr;cv.style.height=ch+'px'}
  // where a point on the sign sits: the far side of the ring hangs low in the middle, the near sides rise and grow
  function draw(){if(!cw||!items.length)return;const g=cv.getContext('2d'),step=2,h=cw/2,q=Math.sqrt(k),span=u=>Math.atan(q*u)/q;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,cw,ch);
    let start=((pos+span(-1)*h/cv.base)%W+W)%W,i=0,off=start;while(off>=items[i].w){off-=items[i].w;i=(i+1)%items.length}const x0=span(-1)*h/cv.base;let done=0;
    for(let x=0;x<cw;x+=step){const u=(x+step/2-h)/h,s=cv.base*(1+k*u*u),top=lift*(1-u*u)*1.0+2,sx=span(u)*h/cv.base-x0;let mv=sx-done;done=sx;off+=mv;while(off>=items[i].w){off-=items[i].w;i=(i+1)%items.length}
      const t=items[i],need=step/s,a=Math.min(need,t.w-off);g.drawImage(t.c,Math.max(0,off)*X,0,Math.max(.5,a)*X,H*X,x,top,step+.6,H*s);
      g.fillStyle=`rgba(3,5,9,${(.34*u*u*u*u).toFixed(3)})`;g.fillRect(x,top,step+.6,H*s);g.fillStyle='#8d97a8';g.fillRect(x,top-1.500,step+.6,1.500);g.fillStyle='#c9b6ff';g.fillRect(x,top+H*s,step+.6,1.600);g.fillStyle='rgba(155,120,255,.16)';g.fillRect(x,top+H*s+1.600,step+.6,5)}}
  const idle=()=>!vis||document.hidden||!host||host.hidden||!host.offsetParent||!!document.querySelector('dialog[open]');
  function tick(t){raf=requestAnimationFrame(tick);const d=Math.min(80,t-last);if(d<30)return;last=t;if(idle())return;if(!drag&&!still&&Date.now()>hold){pos=(pos+d*.019)%W;draw()}}
  const esc2=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
  const row=(x,lg)=>`<div class="rrow"><span><i style="background:${x.ca}"></i><b>${esc2(x.a)}</b>${x.ra?`<span class="dim">${esc2(x.ra)}</span>`:''}<strong>${x.sa??''}</strong></span><span><i style="background:${x.ch}"></i><b>${esc2(x.h)}</b>${x.rh?`<span class="dim">${esc2(x.rh)}</span>`:''}<strong>${x.sh??''}</strong></span><em class="${x.st}">${lg?`<u>${esc2(x.lg)}</u>`:''}${esc2(x.t)}</em></div>`;
  function sheet(){return list().map(x=>x.head?`<h3>${esc2(x.head)}</h3>`:row(x)).join('')||'<p class="dim">No games to show right now.</p>'}
  // the short version for the home page: live games first, then what is next, then finals, with room for every sport
  function top(n){const l=list().filter(x=>!x.head),live=l.filter(x=>x.st==='in'),by={};for(const x of l)if(x.st!=='in')(by[x.lg]=by[x.lg]||[]).push(x);const o=live.slice(0,n-2),q=Object.values(by);for(let i=0;o.length<n&&q.some(a=>a[i]);i++)for(const a of q)if(a[i]&&o.length<n)o.push(a[i]);const W={in:0,pre:1,post:2};return o.sort((a,b)=>W[a.st]-W[b.st]).map(x=>row(x,1)).join('')}
  return{sheet,top,build,pull,feed,
    start(){host=document.querySelector('#ring');if(!host||raf)return;cv=host.querySelector('canvas');build();if(document.fonts&&document.fonts.load)document.fonts.load('700 27px "Barlow Condensed"').then(()=>{built='';build()}).catch(()=>{});
      addEventListener('resize',()=>{size();draw()});if('IntersectionObserver'in window)new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(host);
      cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,p:pos};moved=0;try{cv.setPointerCapture(e.pointerId)}catch(x){}});cv.addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-drag.x;moved=Math.max(moved,Math.abs(d));pos=((drag.p-d)%W+W)%W;draw()});
      const up=()=>{if(drag){drag=null;hold=Date.now()+900}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('click',e=>{if(moved>6)e.stopPropagation()},true);
      raf=requestAnimationFrame(tick);setTimeout(pull,900);setInterval(()=>{pull();if(!feed.NFL||!feed.NFL.g.length)build()},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pull()})},
    fresh(){built='';build()}}})();
