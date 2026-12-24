/* Accounts: sign in with Google and your leagues follow you to any device.
   Google handles the password; this site never sees it. The site only needs the project's web key, kept in key.txt,
   which is public by design. What protects the saves are the database rules: each person can only open their own. */
const Acct=(()=>{
  const base=FRIENDS_DB.trim().replace(/\/+$/,''),can=Net.on,local=/^http:\/\/(localhost|127\.0\.0\.1)/.test(base),proj=local?'test':((base.match(/^https:\/\/([a-z0-9-]+?)(?:-default-rtdb)?\./)||[])[1]||'');
  // what travels with an account. Sound, speed and the open tab stay with the device
  const K={sim:'draft27-v1',real:'sundayhq-real-v1',fr:'sundayhq-friends-v1',lg:'sundayhq-leagues',me:'sundayhq-me',ids:'sundayhq-ids',car:'draft27-career',th:'draft27-theme'},META='sundayhq-sync',FLAG='sundayhq-acct';
  const G=k=>{try{return localStorage.getItem(k)}catch(e){return null}},J=(s,d)=>{try{return JSON.parse(s)??d}catch(e){return d}},hash=s=>{if(s==null)return'';let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(36)+'.'+s.length};
  const X={can,user:null,state:can?'':'off',msg:'',hold:false,at:0};let kept={},timer=0,busy=null,again=false,lib=null;
  const say=(st,msg='')=>{X.state=st;X.msg=msg;X.draw&&X.draw()};
  const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(Error('net'))};document.head.append(s)});
  // the key can be pasted into key.txt any old way; only the key itself is used
  const key=async()=>{const r=await fetch('key.txt?t='+Math.floor(Date.now()/6e4),{cache:'no-store'});const m=r.ok&&(await r.text()).match(/AIza[\w-]{30,45}/);return m?m[0]:''};
  X.load=()=>lib=lib||(async()=>{if(!can)throw Error('off');const k=await key();if(!k)throw Error('nokey');if(!window.firebase||!window.firebase.auth)await script('firebase-auth.js');
    const a=firebase.initializeApp({apiKey:k,authDomain:proj+'.firebaseapp.com',projectId:proj});await new Promise(ok=>{let f=1;a.auth().onAuthStateChanged(u=>{const was=X.user;X.user=u||null;if(f){f=0;ok()}else if(was&&!u&&!X.hold)say('out')})});return a.auth()})().catch(e=>{lib=null;throw e});
  /* ---- the online copy ---- */
  const url=async p=>`${base}/users/${X.user.uid}${p}.json?auth=${await X.user.getIdToken()}`;
  const req=async(p,o)=>{const a=new AbortController(),t=setTimeout(()=>a.abort(),25000);try{return await fetch(await url(p),{cache:'no-store',...o,signal:a.signal})}finally{clearTimeout(t)}};
  const get=async p=>{const r=await req(p);if(r.status===401||r.status===403)throw Error('rules');if(!r.ok)throw Error('net');return r.json()};
  const b64=async b=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(String(f.result).split(',')[1]||'');f.onerror=no;f.readAsDataURL(b)});
  const enc=async s=>typeof CompressionStream==='undefined'?'p:'+s:'z:'+await b64(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).blob());
  const dec=async s=>{if(typeof s!=='string')return null;if(s.startsWith('p:'))return s.slice(2);if(!s.startsWith('z:'))return null;if(typeof DecompressionStream==='undefined')throw Error('old');const b=Uint8Array.from(atob(s.slice(2)),c=>c.charCodeAt(0));return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text()};
  /* ---- two copies of the same thing ---- */
  const lgOf=s=>{const o=J(s,null);return o&&o.S&&Array.isArray(o.S.teams)&&o.S.teams[o.S.me]?o.S:null};
  const tell=s=>{const o=lgOf(s);if(!o)return'No league';const n=o.teams[o.me].name;if(o.phase==='draft')return`${n}, drafting (pick ${o.picks.length+1})`;let w=0,l=0;for(const g of(o.results||[]).flat())if(g&&(g.a===o.me||g.b===o.me)){const x=g.a===o.me?g.sa:g.sb,y=g.a===o.me?g.sb:g.sa;x>y?w++:y>x?l++:0}return`${n}, ${w}-${l}, ${o.phase==='done'?'season over':'week '+o.week}`};
  const both={
    lg:(a,b)=>{const l=J(b,[]),h=new Set(l.map(x=>x&&x.c));return JSON.stringify(l.concat(J(a,[]).filter(x=>x&&!h.has(x.c))))},
    ids:(a,b)=>JSON.stringify([...new Set([...J(a,[]),...J(b,[])])].slice(-20)),
    car:(a,b)=>JSON.stringify(X.mergeCareer(J(a,null),J(b,null))),
    fr:(a,b)=>b,th:(a,b,first)=>first?b:a,me:(a,b)=>b};
  async function pick(k,a,b,first){
    if(k!=='sim'&&k!=='real')return both[k](a,b,first);const x=lgOf(a),y=lgOf(b);if(!x)return b;if(!y)return a;
    const ans=kept[k]||(kept[k]=await X.choose(k==='sim'?'Sim League':'Gameday',tell(a),tell(b)));return ans==='here'?a:b}
  /* ---- keeping both sides the same ---- */
  async function round(first,force){
    let meta=J(G(META),{});if(meta.u!==X.user.uid)meta={u:X.user.uid,v:{},h:{}};meta.v=meta.v||{};meta.h=meta.h||{};first=first||!Object.keys(meta.v).length;
    const M=await get('/m')||{},up={},done={},set={},base0={};let myId0=G(K.me);
    for(const k in K){const a=G(K[k]),ha=hash(a),mine=a!=null&&ha!==(meta.h[k]||''),rv=+M[k]||0,theirs=rv>(meta.v[k]||0);if(!mine&&!theirs)continue;let v=a,b=null;
      if(theirs){b=await dec(await get('/d/'+k));if(b!=null)v=mine&&b!==a?await pick(k,a,b,first):b}
      if(v==null)continue;if(v!==a){set[k]=v;base0[k]=ha}
      if(theirs&&v===b){done[k]=[rv,v]}else{done[k]=[rv+1,v];up['m/'+k]=rv+1;up['d/'+k]=await enc(v)}}
    // leagues joined under this device's old id still belong to the same person
    if(set.me&&myId0&&set.me!==myId0){const l=[...new Set([...J(set.ids||G(K.ids),[]),myId0])].filter(x=>x!==set.me).slice(-20),v=JSON.stringify(l),rv=+M.ids||0;set.ids=v;base0.ids=hash(G(K.ids));done.ids=[rv+1,v];up['m/ids']=rv+1;up['d/ids']=await enc(v)}
    if(!Object.keys(done).length){localStorage.setItem(META,JSON.stringify(meta));return[]}
    // never pull the page out from under someone in the middle of a play or a menu
    if(!first&&!force&&Object.keys(set).length&&!X.calm())throw Error('later');
    // something was played while this was loading: start over with the newer copy
    for(const k in set)if(hash(G(K[k]))!==base0[k])return null;
    if(Object.keys(up).length){const r=await req('',{method:'PATCH',body:JSON.stringify(up)});if(r.status===401||r.status===403)return null;if(!r.ok)throw Error('net')}
    for(const k in set)if(hash(G(K[k]))!==base0[k])return null;
    for(const k in set)localStorage.setItem(K[k],set[k]);for(const k in done){meta.v[k]=done[k][0];meta.h[k]=hash(done[k][1])}localStorage.setItem(META,JSON.stringify(meta));return Object.keys(set)}
  X.sync=(first,force)=>{if(!X.user||X.hold)return Promise.resolve(false);if(busy){again=true;return busy}clearTimeout(timer);timer=0;
    return busy=(async()=>{say('saving');kept={};try{let ch=null;for(let n=0;n<4&&ch===null;n++)ch=await round(first,force);if(ch===null)throw Error('busy');X.at=Date.now();
        // the page is still showing the old copy of whatever just arrived
        const live=ch.filter(k=>['car','th','me','ids'].includes(k)||K[k]===X.keyNow()||k==='fr'&&X.keyNow()===K.fr);if(live.length){X.hold=true;say('saved');location.reload();return true}say('saved');return true}
      catch(e){if(e.message==='later'){say('saved');timer=setTimeout(()=>{timer=0;X.sync()},8000);return true}say('bad',e.message==='rules'?'The online database needs its new rules before saves can work.':e.message==='old'?'This browser is too old to open your saves.':'Could not save online. It will try again.');if(e.message!=='rules')timer=setTimeout(()=>{timer=0;X.sync()},30000);return false}
      finally{busy=null;if(again){again=false;X.touch()}}})()};
  // called after every save on this device
  X.touch=()=>{if(X.user&&!X.hold&&!timer)timer=setTimeout(()=>{timer=0;X.sync()},4000)};
  const WHY={'auth/popup-closed-by-user':'','auth/cancelled-popup-request':'','auth/user-cancelled':'','auth/popup-blocked':'Your browser blocked the Google window. Allow pop-ups for this site and try again.','auth/unauthorized-domain':'This website is not on the Firebase list of allowed addresses yet.','auth/operation-not-allowed':'Google sign-in is not turned on in Firebase yet.','auth/configuration-not-found':'Google sign-in is not turned on in Firebase yet.','auth/network-request-failed':'Can not reach Google. Check your connection and try again.','auth/api-key-not-valid.-please-pass-a-valid-api-key.':'The key in key.txt is not right.','auth/invalid-api-key':'The key in key.txt is not right.','auth/admin-restricted-operation':'That account is not allowed to sign in here.'};
  X.signIn=async auth=>{try{const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});const r=await auth.signInWithPopup(p);X.user=r.user;localStorage.setItem(FLAG,'1');say('saving');await X.sync(true)}catch(e){const m=WHY[e.code]??'Sign-in did not work. Try again in a minute.';say(X.user?'bad':'out',m)}};
  const wipe=()=>{X.hold=true;try{for(const k in K)localStorage.removeItem(K[k]);localStorage.removeItem(META);localStorage.removeItem(FLAG)}catch(e){}};
  X.signOut=async()=>{if(busy)await busy;if(!await X.sync(false,true))return false;if(X.hold)return false;X.hold=true;try{await firebase.auth().signOut()}catch(e){}wipe();location.reload();return true};
  X.erase=async()=>{if(busy)await busy;X.hold=true;try{const r=await req('',{method:'DELETE'});if(!r.ok)throw Error('net')}catch(e){X.hold=false;return false}try{await X.user.delete()}catch(e){try{await firebase.auth().signOut()}catch(x){}}try{localStorage.removeItem(META);localStorage.removeItem(FLAG)}catch(e){}X.user=null;X.hold=false;say('out');return true};
  // someone who signed in here before stays signed in
  X.start=()=>{if(!can||G(FLAG)!=='1')return;say('saving');X.load().then(()=>{if(X.user)X.sync();else say('out','You were signed out. Sign in again to keep saving online.')},()=>say('bad','Could not reach your account. Your leagues are still saved on this device.'))};
  document.addEventListener('visibilitychange',()=>{if(!X.user)return;if(document.hidden)X.sync();else if(Date.now()-X.at>20000&&X.calm())X.sync()});addEventListener('online',()=>X.sync());
  X.calm=()=>true;X.keyNow=()=>'';X.choose=async()=>'here';X.mergeCareer=(a,b)=>b||a;return X})();
