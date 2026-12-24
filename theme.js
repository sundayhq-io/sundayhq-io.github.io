/* Themes and team logos. A theme is a few chosen colors; everything else is worked out from them so text always stays readable. */
const THEMES=[
 {id:'sleeper',n:'Midnight',c:null,sw:['#0e141d','#18212e','#1fd6c1','#ff7486']},
 {id:'yahoo',n:'Grape',c:{main:'#6001d2',second:'#0f69ff',card:'#ffffff',bg:'#f3f0fa',opp:'#e0245e'}},
 {id:'espnf',n:'Blackout',c:{main:'#2f8cff',second:'#7cc0ff',card:'#1e2022',bg:'#111213',opp:'#ff7f7f'}},
 {id:'espn',n:'Game Day Red',c:{main:'#da020e',second:'#0066cc',card:'#ffffff',bg:'#eceded',opp:'#48494a'}}
];
const PICKS=[['main','Main color','Buttons, your bars'],['second','Second color','Tabs, your highlights'],['card','Third color','Cards and panels'],['bg','Background','Behind everything'],['opp','Opponent color','Their side of a matchup']];
const Thm=(()=>{
  const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),to=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join(''),mix=(a,b,k)=>to(hx(a).map((v,i)=>v+(hx(b)[i]-v)*k));
  const lum=h=>{const[r,g,b]=hx(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b},con=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
  // nudge a color toward black or white until it reads on every surface it sits on
  const read=(c,on,min=4.5)=>{const end=on.reduce((a,b)=>a+lum(b),0)/on.length>.28?'#000000':'#ffffff';let x=c;for(let k=0;k<=20;k++){x=mix(c,end,k/20);if(on.every(b=>con(x,b)>=min))return x}return x};
  const ok=h=>/^#[0-9a-f]{6}$/i.test(h||'');let st={id:'sleeper',c:{main:'#1fd6c1',second:'#1fd6c1',card:'#18212e',bg:'#0e141d',opp:'#ff7486'}};
  const vars=c=>{const lite=lum(c.card)>.28,ink=con('#ffffff',c.card)>con('#0c1118',c.card)?'#f4f7fb':'#0f141b',up=mix(c.card,ink,lite?.07:.075),sf=[c.card,up,c.bg],P0={QB:'#ff6f96',RB:'#4fd99a',WR:'#62b0ff',TE:'#ffb35c',K:'#bb97ff',DST:'#d1a184'},v={bg:c.bg,card:c.card,up,ink,bgink:read(ink,[c.bg],7),dim:read(mix(ink,c.card,.36),sf),line:mix(c.card,ink,.15),acc:c.main,on:con('#ffffff',c.main)>=con('#0b1119',c.main)?'#ffffff':'#0b1119',act:read(c.main,sf),a2:read(c.second,sf),opp:c.opp,oppt:read(c.opp,sf),good:read('#22c38a',sf),bad:read('#ff5468',sf),w1:read('#f5c542',sf),w2:read('#ff9f43',sf),tint:mix(c.card,c.second,lite?.13:.24),soft:mix(ink,c.card,.14),z:lite?'#0000000a':'#ffffff08',bar:mix(c.bg,c.card,.6),actd:read(c.main,['#1e2022']),lite};
    for(const k in P0)v['t'+k]=read(P0[k],[c.card,up,v.tint]);return v};
  const paint=()=>{const r=document.documentElement,t=THEMES.find(x=>x.id===st.id),c=st.id==='custom'?st.c:t&&t.c;for(const k of[...r.style])if(k.startsWith('--')&&k!=='--bh')r.style.removeProperty(k);r.style.colorScheme='';if(!c)return;const v=vars(c);r.style.colorScheme=v.lite?'light':'dark';for(const k in v)if(k!=='lite')r.style.setProperty('--'+k,v[k])};
  // the phone's status bar follows the theme
  const apply=()=>{paint();const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()||'#0e141d'};
  const save=()=>{try{localStorage.setItem('draft27-theme',JSON.stringify(st))}catch(e){}};
  try{const s=JSON.parse(localStorage.getItem('draft27-theme'));if(s){if(s.id==='custom'||THEMES.some(t=>t.id===s.id))st.id=s.id;for(const[k]of PICKS)if(s.c&&ok(s.c[k]))st.c[k]=s.c[k]}}catch(e){}
  if(typeof document!=='undefined')apply();
  return{get id(){return st.id},get c(){return st.c},use(id){if(id==='custom'&&st.id!=='custom'){const t=THEMES.find(x=>x.id===st.id);if(!st.own)st.c={...(t&&t.c||{main:'#1fd6c1',second:'#1fd6c1',card:'#18212e',bg:'#0e141d',opp:'#ff7486'})}}st.id=id;apply();save()},pick(k,v){if(!ok(v))return;st.c[k]=v;st.own=1;st.id='custom';apply();save()},vars,con,read}})();
const _e=(x,y,a,b=a)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0z`;
// f = filled shape, s = line shape with its width, x = detail cut in the tile color
const LOGOS=[
 ['Bolt',{f:'M28 3L9 27h12l-3 18 21-26H26z'}],
 ['Flame',{f:'M25 3c3 8 13 13 13 26a14 14 0 01-28 0c0-6 3-10 6-13 0 4 2 6 4 6 4-5 1-12 5-19zM24 27c-4 4-6 6-6 9.500a6 6 0 0012 0c0-3.500-4-5.500-6-9.500z'}],
 ['Crown',{f:'M4 13l11 9 9-15 9 15 11-9-4.500 23h-31zM8.500 39h31v4.500h-31z'}],
 ['Skull',{f:'M24 4C12 4 5 12 5 22c0 7 3 11 7 13v8h5.500v-4.500h3.500V43h6v-4.500h3.500V43H36v-8c4-2 7-6 7-13C43 12 36 4 24 4z'+_e(16,23,5)+_e(32,23,5)+'M24 28l3 5.500h-6z'}],
 ['Star',{f:'M24 3l6.300 13.700L45 18.500 34.200 28.800 37 43.500 24 36.300 11 43.500l2.800-14.700L3 18.500l14.700-1.800z'}],
 ['Paw',{f:'M24 23c7 0 13 8 13 14 0 4-3 6-6 6-3 0-4-1.500-7-1.500S20 43 17 43c-3 0-6-2-6-6 0-6 6-14 13-14z'+_e(8.5,21,4.2,5.8)+_e(18,11.5,4.4,6.4)+_e(30,11.5,4.4,6.4)+_e(39.5,21,4.2,5.8)}],
 ['Anchor',{s:['M24 14v29M15 21h18M7 28c1 9 8 15 17 15s16-6 17-15M24 4.500a4.700 4.700 0 110 9.500 4.700 4.700 0 010-9.500z',4.5]}],
 ['Rocket',{f:'M24 2c8 6 11 14 11 22l7 9v8l-9-4H15l-9 4v-8l7-9C13 16 16 8 24 2z'+_e(24,17,4.2)+'M19.500 39.500h9L24 47z'}],
 ['Trident',{s:['M24 45V6M9 9v7c0 8 6 11 15 11s15-3 15-11V9M19 10l5-6 5 6M4.500 12.500L9 7l4.500 5.500M34.500 12.500L39 7l4.500 5.500M17 36h14',4]}],
 ['Mountain',{f:'M2 41L18 10l9 16 5-7 14 22zM18 10l-6 11.500 4-1.500 2.500 4 5.500-3.500z'}],
 ['Diamond',{f:'M13 6h22l10 13-21 25L3 19z',x:['M3 19h42M16.500 19L24 43l7.500-24M16.500 19L21 6M31.500 19L27 6',2.2]}],
 ['Swords',{s:['M7 5l28 30M41 5L13 35M29.500 39l9-8.500M9.500 30.500l9 8.500M36 36l6 6.500M12 36l-6 6.500',4.2]}],
 ['Ghost',{f:'M24 4C14 4 8 11 8 21v23l5.500-4 5 4 5.500-4 5.500 4 5-4 5.500 4V21C40 11 34 4 24 4z'+_e(18,20,3,4.2)+_e(30,20,3,4.2)}],
 ['Shark',{f:'M7 33C15 29 21 19 22 5c12 5 19 16 20 28zM2 36.500c4 0 4 3 7.300 3s4-3 7.300-3 4 3 7.400 3 4-3 7.300-3 4 3 7.300 3 4-3 7.400-3V42c-3.400 0-4 3-7.400 3s-4-3-7.300-3-4 3-7.300 3-4-3-7.400-3-4 3-7.300 3S6 42 2 42z'}],
 ['Cactus',{s:['M24 43V9M24 30h-7c-4 0-6-2-6-6v-5M24 25h7c4 0 6-2 6-6v-5',8]}],
 ['Target',{f:_e(24,24,20)+_e(24,24,14)+_e(24,24,8.5)+_e(24,24,3)}],
 ['Tornado',{s:['M6 8h36M11 16h28M14 24h21M20 32h13M22 40h6',5]}],
 ['Horseshoe',{s:['M12 41h-.5C8 35 6 28 6 22 6 11.500 13.500 6 24 6s18 5.500 18 16c0 6-2 13-5.500 19H36',7],x:['M8 25h.1M12 13h.1M24 6h.1M36 13h.1M40 25h.1',3.2]}],
 ['Football',{f:'M7 41C3 22 22 3 41 7c4 19-15 38-34 34z',x:['M17 31l14-14M18.500 23.500l6 6M23.500 18.500l6 6',2.8]}],
 ['Wolf',{f:'M5 3l11 9h16l11-9-1 21-7 8-4.500 11L24 46l-6.500-3L13 32l-7-8z',x:['M14 22l6.500 3.500M34 22l-6.500 3.500M21 37h6l-3 4z',2.8]}]
];
const LCOL=['#00b8a9','#1f6feb','#6b3fe0','#c0267e','#d92d20','#e8730c','#e5b413','#2f9e44','#20262e','#e9edf2'];
const logoSvg=(i,bg)=>{const L=LOGOS[i];if(!L)return'';const d=L[1],k=Thm.con('#ffffff',bg)>=2.6?'#ffffff':'#0b1119';return`<svg viewBox="0 0 48 48" class="lg" aria-hidden="true">${d.f?`<path d="${d.f}" fill="${k}" fill-rule="evenodd"/>`:''}${d.s?`<path d="${d.s[0]}" fill="none" stroke="${k}" stroke-width="${d.s[1]}" stroke-linecap="round" stroke-linejoin="round"/>`:''}${d.x?`<path d="${d.x[0]}" fill="none" stroke="${bg}" stroke-width="${d.x[1]}" stroke-linecap="round" stroke-linejoin="round"/>`:''}</svg>`};
