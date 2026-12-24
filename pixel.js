/* Little pixel football players, drawn from rectangles on a 24 by 24 grid. Our own art: big helmets, dark visors, real team colors. */
const Px=(()=>{
  const F={idle:0,idle2:1,run:2,ball:6,wind:10,toss:11,catch:12,dive:13,down:14,cheer:15,cheer2:16,set:17,back:18,kick:19,trip:20},N=21,Z=24;
  const FONT={'0':[7,5,5,5,7],'1':[2,6,2,2,7],'2':[7,1,7,4,7],'3':[7,1,3,1,7],'4':[5,5,7,1,1],'5':[7,4,7,1,7],'6':[7,4,7,5,7],'7':[7,1,2,2,2],'8':[7,5,7,5,7],'9':[7,5,7,1,7]};
  const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  // u: b jersey, t trim, i number, h helmet, p pants
  function frame(g,k,u,num,fl){
    const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},V='#18202e',M='#cfd7e1',B='#8d4a20',S='#1a1f2b',GL=u.t;
    const head=(x,y)=>{R(x+2,y,6,1,u.h);R(x+1,y+1,8,1,u.h);R(x,y+2,9,5,u.h);R(x+1,y+7,7,1,u.h);R(x+3,y,3,2,u.s);R(x+5,y+3,5,2,V);R(x+8,y+3,1,1,'#8fdcff');R(x+6,y+6,4,1,M);R(x+9,y+4,1,3,M);R(x+2,y+4,2,2,u.s)};
    const nums=(x,y)=>{const n=String(num??'');if(!/^\d{1,2}$/.test(n))return;[...n].forEach((d,j)=>FONT[d].forEach((r,q)=>{for(let b=0;b<3;b++)if(r&(4>>b))R(x+(n.length===1?2+(fl?2-b:b):fl?6-j*4-b:j*4+b),y+q,1,1,u.i)}))};
    const body=(x,y)=>{R(x,y,10,2,u.b);R(x+1,y+2,8,5,u.b);R(x,y,2,1,u.t);R(x+8,y,2,1,u.t);nums(x+1,y+1)};
    const ball=(x,y)=>{R(x+1,y,3,1,B);R(x,y+1,5,1,B);R(x+1,y+2,3,1,B);R(x+2,y+1,1,1,'#fff')};
    const arm=(x,y,w,h)=>{R(x,y,w,h,u.b)},hand=(x,y)=>R(x,y,2,2,GL);
    const leg=(x,y,w,h)=>R(x,y,w,h,u.p),shoe=(x,y)=>R(x,y,4,1,S);
    const stand=()=>{leg(8,17,8,1);leg(8,18,3,3);leg(13,18,3,3);R(8,19,3,1,u.t);R(13,19,3,1,u.t);shoe(8,21);shoe(13,21)};
    if(k<2){const d=k;stand();arm(5,11+d,2,3);hand(5,14+d);body(7,10+d);arm(17,11+d,2,3);hand(17,14+d);head(7,2+d);return}
    if(k<10){const f=(k-2)%4,c=k>=6,d=f%2?-1:0;
      if(f===0){leg(8,16,8,2);leg(14,17,4,2);R(17,18,2,2,u.p);shoe(17,20);leg(5,17,4,2);R(3,18,2,1,u.p);R(2,17,1,3,S)}
      if(f===1){leg(8,16,8,2);leg(10,18,3,3);shoe(10,21);leg(13,17,3,2);R(12,19,2,1,S)}
      if(f===2){leg(8,16,8,2);leg(13,17,4,3);shoe(15,20);leg(6,18,3,2);R(4,19,2,1,u.p);R(3,18,1,3,S)}
      if(f===3){leg(8,16,8,2);leg(11,18,3,3);shoe(11,21);leg(7,17,3,2);R(6,18,1,2,S)}
      if(f<2){arm(4,12+d,3,2);hand(3,13+d)}else{arm(5,11+d,2,3);hand(5,14+d)}
      body(7,10+d);if(c){arm(15,12+d,3,2);ball(15,13+d);R(16,15+d,2,1,GL)}else if(f<2){arm(17,12+d,2,2);hand(18,11+d)}else{arm(16,12+d,2,3);hand(15,15+d)}head(8,2+d);return}
    if(k===F.wind){stand();body(7,10);arm(4,8,3,3);arm(4,6,2,3);hand(4,4);ball(2,2);arm(16,11,4,2);hand(20,11);head(7,2);return}
    if(k===F.toss){leg(8,16,8,2);leg(14,17,3,4);shoe(14,21);leg(6,18,3,3);shoe(5,21);body(7,10);arm(16,9,4,2);hand(20,8);arm(5,12,2,3);hand(5,14);head(8,2);return}
    if(k===F.catch){leg(8,16,8,2);leg(8,18,3,2);leg(13,18,3,3);shoe(7,20);shoe(13,21);arm(4,6,2,6);hand(4,4);body(7,10);arm(18,6,2,6);hand(18,4);ball(9,0);head(7,3);return}
    if(k===F.dive){leg(1,14,6,2);leg(2,16,5,2);R(0,13,1,3,S);R(1,17,1,2,S);R(6,12,8,6,u.b);R(6,12,1,6,u.t);arm(13,17,7,2);hand(20,17);arm(14,12,7,2);hand(21,12);head(12,10);return}
    if(k===F.down){R(0,21,24,0,S);leg(15,17,5,2);leg(15,19,6,2);R(20,16,1,3,S);R(21,19,1,2,S);R(8,16,8,5,u.b);R(14,16,1,5,u.t);arm(9,14,2,3);hand(9,13);head(0,13);return}
    if(k===F.cheer||k===F.cheer2){const j=k===F.cheer2?-1:0;if(j){leg(8,16,8,2);leg(6,17,4,2);leg(14,17,4,2);shoe(4,19);shoe(15,19)}else stand();arm(4+j,5,2,6);hand(4+j,3);body(7,10+j);arm(18-j,5,2,6);hand(18-j,3);head(7,2+j);return}
    if(k===F.set){leg(5,15,6,3);leg(5,18,3,3);shoe(4,21);leg(10,18,3,2);shoe(10,20);R(7,12,8,5,u.b);R(7,12,1,5,u.t);arm(15,15,2,4);hand(15,19);head(11,7);return}
    if(k===F.back){leg(8,16,8,2);leg(12,18,3,3);shoe(12,21);leg(4,17,5,2);R(2,16,2,3,S);arm(17,11,4,2);hand(20,10);body(8,10);arm(5,11,2,3);hand(4,13);head(9,2);return}
    if(k===F.kick){leg(8,16,8,2);leg(8,18,3,3);shoe(8,21);leg(15,15,5,2);R(20,12,1,4,S);arm(3,10,4,2);hand(2,9);body(7,10);arm(17,12,2,3);hand(17,14);head(6,2);return}
    if(k===F.trip){leg(3,15,5,2);leg(5,18,4,2);R(2,14,1,3,S);R(4,19,1,2,S);R(7,12,9,5,u.b);R(7,12,1,5,u.t);arm(16,16,3,2);hand(19,17);arm(16,11,4,2);hand(20,10);head(12,6);return}}
  const line=(g,w,h,col)=>{const d=g.getImageData(0,0,w,h),a=d.data,o=new Uint8Array(w*h);for(let i=0;i<w*h;i++)o[i]=a[i*4+3]>0?1:0;const c=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16));
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(o[i])continue;const cell=x%Z;if((cell>0&&o[i-1])||(cell<Z-1&&o[i+1])||(y>0&&o[i-w])||(y<h-1&&o[i+w])){a[i*4]=c[0];a[i*4+1]=c[1];a[i*4+2]=c[2];a[i*4+3]=255}}g.putImageData(d,0,0)};
  const memo=new Map(),big=new Map(),hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#445566';
  const put=(m,k,v)=>{if(m.size>400)m.delete(m.keys().next().value);m.set(k,v);return v};
  const norm=u=>{const b=hex(u.b),t=hex(u.t),h=hex(u.h||u.b),p=hex(u.p||'#e9eef4');return{b,t,i:hex(u.i),h,p,s:t===h?'#ffffff':t}};
  // every pose at true pixel size: facing right on top, facing left below, with the numbers readable both ways
  function sheet(u,num){const v=norm(u),k=[v.b,v.t,v.i,v.h,v.p,num].join();if(memo.has(k))return memo.get(k);const c=mk(Z*N,Z*2),g=c.getContext('2d',{willReadFrequently:true});for(let fl=0;fl<2;fl++)for(let i=0;i<N;i++){const o=mk(Z,Z),q=o.getContext('2d',{willReadFrequently:true});q.translate(fl?Z:0,0);q.scale(fl?-1:1,1);frame(q,i,v,num,fl);q.setTransform(1,0,0,1,0,0);line(q,Z,Z,'#0d131d');g.drawImage(o,i*Z,fl*Z)};return put(memo,k,c)}
  // the same strip blown up, as a picture address for the page
  function url(u,num){const v=norm(u),k=[v.b,v.t,v.i,v.h,v.p,num].join();if(big.has(k))return big.get(k);const s=sheet(u,num),c=mk(s.width*3,s.height*3),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,c.width,c.height);return put(big,k,c.toDataURL())}
  const kit=(t,away)=>{const k=(typeof KIT!=='undefined'&&KIT[t])||['#44566a','#ffffff','#ffffff'];return away?{b:'#f4f6f8',t:k[0],i:k[0],h:k[0],p:k[1]==='#ffffff'?k[0]:k[1]}:{b:k[0],t:k[1],i:k[2],h:k[0],p:'#e9eef4'}};
  // inside an svg: a window onto the strip
  const svg=(u,num,size,fr=0)=>`<g class="pxg" data-f="${fr}"><ellipse class="pxs" rx="${size*.27}" ry="${size*.08}" cy="${size*.4}" fill="#04120a" opacity=".38"/><g class="pxf"><svg x="${-size/2}" y="${-size*.52}" width="${size}" height="${size}" viewBox="${fr*Z} 0 ${Z} ${Z}"><image href="${url(u,num)}" width="${Z*N}" height="${Z*2}" preserveAspectRatio="none" style="image-rendering:pixelated"/></svg></g></g>`;
  // change pose and direction only when they change
  const pose=(el,f,flip)=>{const g=el&&(el._p||(el._p=el.classList.contains('pxg')?el:el.querySelector('.pxg')));if(!g)return;if(flip==null)flip=g._x||false;if(g._f!==f||g._x!==flip){g._f=f;g._x=flip;(g._s||(g._s=g.querySelector('svg'))).setAttribute('viewBox',`${f*Z} ${flip?Z:0} ${Z} ${Z}`)}};
  // on the page: a small animated player
  const html=(u,num,size,mode='idle')=>`<span class="pxh ${mode}" style="width:${size}px;height:${size}px;background-image:url(${url(u,num)});background-size:${size*N}px ${size*2}px;--z:${size}px" aria-hidden="true"></span>`;
  const draw=(g,s,f,x,y,k,flip)=>{const w=Z*k;g.imageSmoothingEnabled=false;g.drawImage(s,f*Z,flip?Z:0,Z,Z,Math.round(x-w/2),Math.round(y-22*k),w,w)};
  // ducks: two paddling poses, one asleep, one flat out
  const dm=new Map();
  function duck(c,t){const k=c+t;if(dm.has(k))return dm.get(k);const s=mk(Z*4,Z),g=s.getContext('2d',{willReadFrequently:true}),R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(x,y,w,h)};
    for(let f=0;f<4;f++){g.save();g.translate(f*Z,0);const O='#ff9d1c',d=f===1?1:0;
      if(f===3){R(3,13,13,5,c);R(1,12,3,3,c);R(5,18,10,1,c);R(6,14,6,2,t);R(14,9,7,6,c);R(15,8,5,1,c);R(21,11,3,2,O);R(18,10,2,2,'#fff');R(19,10,1,2,'#111')}
      else{R(4,12+d,13,5,c);R(2,10+d,3,4,c);R(5,17+d,11,1,c);R(6,13+d,6,2,t);R(7,15+d,4,1,t);const hy=f===2?6:3+d;R(12,hy,7,7,c);if(f<2)R(12,9,5,5,c);R(13,hy-1,5,1,c);R(19,hy+3,4,2,O);if(f===2)R(15,hy+3,3,1,'#111');else{R(15,hy+1,2,3,'#fff');R(16,hy+2,1,2,'#111')}}
      g.restore()}line(g,Z*4,Z,'#0d131d');dm.set(k,s);return s}
  const drawDuck=(g,s,f,x,y,k)=>{const w=Z*k;g.imageSmoothingEnabled=false;g.drawImage(s,f*Z,0,Z,Z,Math.round(x-w/2),Math.round(y-18*k),w,w)};
  return{F,N,Z,sheet,url,kit,svg,pose,html,draw,duck,drawDuck}})();
