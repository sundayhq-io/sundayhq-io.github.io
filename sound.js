/* Every sound is made on the spot from noise and tones, so there are no audio files to load. */
function soundKit(ac,out){
  const N=ac.sampleRate*3,nb=ac.createBuffer(1,N,ac.sampleRate),nd=nb.getChannelData(0);{let a=0,b=0,c=0;for(let i=0;i<N;i++){const w=Math.random()*2-1;a=.997*a+w*.06;b=.96*b+w*.25;c=.6*c+w*.4;nd[i]=(a+b+c)*.32}}
  const env=(g,t,v,att,hold,rel)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.setValueAtTime(v,t+att+hold);g.gain.exponentialRampToValueAtTime(.0001,t+att+hold+rel)};
  const tone=(t,f,d,v,{type='triangle',to,att=.008,lp,vib}={})=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);env(g,t,v,att,d*.35,d*.65);let n=o;if(lp){const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=lp;o.connect(l);n=l}if(vib){const m=ac.createOscillator(),k=ac.createGain();m.frequency.value=vib[0];k.gain.value=vib[1];m.connect(k).connect(o.frequency);m.start(t);m.stop(t+d+.1)}n.connect(g).connect(out);o.start(t);o.stop(t+d+.1)};
  const hiss=(t,d,v,f,{q=.7,to,att=.01,hold=.2,type='bandpass',dst=out}={})=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);b.Q.value=q;env(g,t,v,att,d*hold,d*(1-hold));s.connect(b).connect(g).connect(dst);s.start(t,Math.random()*2);s.stop(t+d+att+.1)};
  // a crowd is wide noise plus a handful of voices, each sliding on its own
  const roar=(t,d,v)=>{hiss(t,d,v*1.5,750,{q:.5,to:1100,att:.18,hold:.35});hiss(t+.05,d*.9,v*.9,2100,{q:.8,att:.25,hold:.3});for(let i=0;i<9;i++){const s=t+Math.random()*.5,f=330+Math.random()*330;tone(s,f,.5+Math.random()*.7,v*.05,{type:'sawtooth',to:f*(1.15+Math.random()*.35),att:.12,lp:1500,vib:[5+Math.random()*3,9]})}};
  const groan=(t,v)=>{hiss(t,1.5,v*1.2,620,{q:.7,to:260,att:.15,hold:.25});for(let i=0;i<8;i++){const f=230+Math.random()*130;tone(t+Math.random()*.16,f,1+Math.random()*.4,v*.075,{type:'sawtooth',to:f*.62,att:.15,lp:800})}};
  const thud=(t,v)=>{tone(t,150,.16,v,{type:'sine',to:45,att:.003});hiss(t,.09,v*.8,1400,{att:.002,hold:.05})};
  const whistle=(t,d,v)=>{for(const f of[2720,2930])tone(t,f,d,v,{type:'sine',att:.012,vib:[34,95]});hiss(t,d,v*.4,3200,{q:3})};
  const brass=(t,f,d,v)=>{for(const[m,a]of[[1,1],[1.004,.8],[2,.35]])tone(t,f*m,d,v*a*.5,{type:'sawtooth',att:.025,lp:2300})};
  const bell=(t,f,d,v)=>{tone(t,f,d,v,{type:'sine',att:.003});tone(t,f*2.01,d*.6,v*.35,{type:'sine',att:.003})};
  const K={
    snap:t=>{hiss(t,.05,.35,2600,{att:.002,hold:.05});thud(t+.05,.28)},
    catch:t=>{hiss(t,.07,1.3,1700,{att:.002,hold:.05});tone(t,420,.07,.4,{type:'square',to:180,lp:1200})},
    hit:t=>{thud(t,.6);hiss(t+.01,.14,.35,800)},
    kick:t=>{thud(t,.65);bell(t+.42,880,.3,.09)},
    up:t=>bell(t,784,.16,.12),down:t=>tone(t,233,.14,.16,{to:196}),
    good:t=>{roar(t,1.5,.42);bell(t+.02,659,.3,.12);bell(t+.1,880,.4,.12)},
    bad:t=>{groan(t,.42)},
    whistle:t=>whistle(t,.32,.09),
    tdme:t=>{thud(t,.6);roar(t,3.4,.7);[[0,392,.14],[.15,392,.1],[.27,523,.16],[.45,659,.16],[.63,784,.62]].forEach(([d,f,l])=>{brass(t+d,f,l,.17);brass(t+d,f*.5,l,.11)});bell(t+.63,1568,.9,.08);whistle(t+1.55,.2,.03)},
    tdthem:t=>{thud(t,.5);groan(t,.62);[[.05,311,.2],[.3,277,.2],[.55,233,.7]].forEach(([d,f,l])=>brass(t+d,f,l,.13))},
    turnme:t=>{thud(t,.5);roar(t,2.3,.6);[523,659,784,1047].forEach((f,i)=>brass(t+i*.085,f,i===3?.4:.09,.13))},
    turnthem:t=>{thud(t,.5);groan(t,.55);brass(t+.05,294,.16,.13);brass(t+.25,208,.55,.14)},
    stack:t=>[1047,1319,1568].forEach((f,i)=>bell(t+i*.07,f,.35,.1)),
    win:t=>{roar(t,4.6,.75);[[0,523,.16],[.18,523,.1],[.3,523,.1],[.42,698,.32],[.78,659,.14],[.94,698,.14],[1.1,880,.95]].forEach(([d,f,l])=>{brass(t+d,f,l,.17);brass(t+d,f*.5,l,.12);brass(t+d,f*.75,l,.07)})},
    lose:t=>{groan(t,.6);[[.1,330,.3],[.46,311,.3],[.82,294,.3],[1.18,220,1]].forEach(([d,f,l])=>brass(t+d,f,l,.13))},
    quack:t=>{for(const d of[0,.17]){tone(t+d,430,.13,.2,{type:'sawtooth',to:250,lp:1500,att:.01});hiss(t+d,.1,.1,1200,{q:3})}},
    peg:t=>tone(t,900+Math.random()*700,.05,.07,{type:'square',lp:2600,att:.002}),tick:t=>tone(t,1250,.035,.09,{type:'square',lp:2400,att:.002}),
    pop:t=>{tone(t,300,.1,.3,{type:'sine',to:900,att:.004});bell(t+.06,1047,.35,.1)},
    boom:t=>{tone(t,120,.5,.8,{type:'sine',to:30,att:.003});hiss(t,.7,.9,500,{to:120,att:.003,hold:.08})},
    aw_b:t=>{thud(t,.25);[392,523,659].forEach((f,i)=>bell(t+.12+i*.09,f*1.5,.5,.15))},
    aw_s:t=>{thud(t,.3);[440,587,740,880].forEach((f,i)=>bell(t+.12+i*.09,f*1.5,.6,.15));hiss(t+.35,.8,.12,6000,{att:.2})},
    aw_g:t=>{thud(t,.6);roar(t+.1,2.8,.5);[392,523,659,784].forEach((f,i)=>brass(t+.05+i*.12,f,i===3?.8:.14,.16));[1568,2093].forEach((f,i)=>bell(t+.5+i*.12,f,.9,.09))},
    aw_x:t=>{[330,311,466,622].forEach((f,i)=>bell(t+.05+i*.16,f,.5,.16));hiss(t+1.05,.6,.2,900,{to:4200,att:.3});bell(t+1.6,932,.9,.16)},
    aw_p:t=>{hiss(t,1.1,.3,400,{to:5000,att:.8,hold:.1});thud(t+1,.7);roar(t+1,4.5,.6);[392,494,587,784,988,1175].forEach((f,i)=>{brass(t+1+i*.13,f,i===5?1.4:.18,.13);bell(t+1+i*.13,f*2,.9,.08)})}
  };
  return{K,nb}}
const SFX=(()=>{
  let on=true,ac=null,kit,main,bed=null,want=0,last={};try{on=localStorage.getItem('draft27-snd')!=='0'}catch(e){}
  const boot=()=>{if(ac){if(ac.state==='suspended')ac.resume().catch(()=>{});return true}const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;try{ac=new A();const c=ac.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=5;main=ac.createGain();main.gain.value=.8;main.connect(c).connect(ac.destination);kit=soundKit(ac,main);if(ac.state==='suspended')ac.resume().catch(()=>{})}catch(e){ac=null;return false}return true};
  const glide=(v,s=.25)=>{if(bed)bed.g.gain.setTargetAtTime(Math.max(.0001,v),ac.currentTime,s)};
  const S={get on(){return on},
    play(n,gap=0){if(!on||typeof document!=='undefined'&&document.hidden||!boot())return;const t=ac.currentTime;if(gap&&t-(last[n]||-9)<gap)return;last[n]=t;try{kit.K[n]&&kit.K[n](t+.01)}catch(e){}},
    // the stadium murmur under a live matchup; swell() lifts it while a big play develops
    crowd(v){want=v;if(!on||!boot())return;if(!bed){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=kit.nb;s.loop=true;b.type='bandpass';b.frequency.value=560;b.Q.value=.6;g.gain.value=.0001;s.connect(b).connect(g).connect(main);s.start();bed={s,b,g}}glide(v)},
    swell(v,s){if(on&&bed)glide(v,s)},
    stop(){want=0;if(bed){glide(.0001,.2);const b=bed;bed=null;setTimeout(()=>{try{b.s.stop()}catch(e){}},1200)}},
    set(x){on=!!x;try{localStorage.setItem('draft27-snd',on?'1':'0')}catch(e){}if(on){if(want)S.crowd(want)}else{const w=want;S.stop();want=w;if(ac)main.gain.setTargetAtTime(0,ac.currentTime,.03)}if(on&&ac)main.gain.setTargetAtTime(.8,ac.currentTime,.03)}};
  if(typeof document!=='undefined'){document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend().catch(()=>{}):ac.resume().catch(()=>{})});document.addEventListener('pointerdown',()=>{if(ac&&ac.state==='suspended'&&!document.hidden)ac.resume().catch(()=>{})},true)}
  return S})();
const SPK=on=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/>${on?'<path d="M15.500 9a4 4 0 010 6M18 6.500a7.700 7.700 0 010 11"/>':'<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`;
