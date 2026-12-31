/* 큰 블록 등장인물: 덩어리는 크게, 디테일은 겹친 판과 뿔 같은 부품으로 */
(()=>{if(!window.THREE)return;const T=THREE,R=Math.random,PI=Math.PI;
/* ---------- 재질과 블록 ---------- */
const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');for(let i=0;i<64;i++){const v=226+R()*29|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(i%8,i>>3,1,1)}const t=new T.CanvasTexture(c);t.magFilter=T.NearestFilter;return t})();
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffff90');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const BOX=new T.BoxGeometry(1,1,1),CONE=new T.ConeGeometry(.5,1,4),OCT=new T.OctahedronGeometry(.6),ICO=new T.IcosahedronGeometry(.5,1),MC={};
const ENV=(()=>{const f=(a,b,h)=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,32);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,32,32);if(h){x.fillStyle=h;x.fillRect(6,3,20,9)}return c};const t=new T.CubeTexture([f('#d8c4c8','#54404a','#fff'),f('#c09a90','#4a3038','#ffc8a0'),f('#fff6ea','#e8d8d0'),f('#4a3036','#3a2428'),f('#e0d4dc','#5a4650','#fff'),f('#a890a8','#3c2c3a')]);t.needsUpdate=true;return t})();
const mat=(c,o={})=>{const k=c+JSON.stringify(o);return MC[k]??=new T.MeshStandardMaterial({envMap:o.m?ENV:null,color:c,map:tex,roughness:o.m?.32:.8,metalness:o.m||0,envMapIntensity:o.m?1.25:.12,emissive:o.e||'#000',emissiveIntensity:o.i??1,transparent:!!o.o,opacity:o.o||1,flatShading:true,side:o.d?T.DoubleSide:T.FrontSide})};
const lit=(c,i=1)=>mat(c,{e:c,i});
const part=(g,geo,m,s,p,r)=>{const e=new T.Mesh(geo,m);e.scale.set(...s);e.position.set(...p);if(r)e.rotation.set(...r);e.castShadow=!m.transparent;e.receiveShadow=true;g.add(e);return e};
const box=(g,m,s,p,r)=>part(g,BOX,m,s,p,r),cone=(g,m,s,p,r)=>part(g,CONE,m,s,p,r);
const grp=(g,p=[0,0,0],r)=>{const e=new T.Group();e.position.set(...p);if(r)e.rotation.set(...r);g.add(e);return e};
const tone=(c,h,s,l)=>'#'+new T.Color(c).offsetHSL(h,s,l).getHexString();
const glow=(g,c,s,p,o=.8)=>{const e=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:c,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:o}));e.scale.set(s,s,1);e.position.set(...p);g.add(e);return e};


const Z2=[-1,1],IV='#ead9b6';
/* ---------- 색: 바탕, 짙은 판, 밝은 판, 배, 빛 ---------- */
const SKIN={storm:['#1c2a66','#0b1130','#ffc21f','#ffdf8a','#38d4ff'],magma:['#2a2024','#100c0f','#ffb81e','#ff8a2a','#ff4a10'],sky:['#eef1fa','#c9921c','#ffd24a','#ffe9ae','#ffcf4a'],red:['#9c1f1a','#3a0f13','#c2382a','#dc9a4e','#ff5a1a'],green:['#17734a','#07301f','#2a9a62','#cfd27c','#3affa8'],violet:['#55289c','#1e0d40','#7a44cc','#d9a8f4','#c45cff'],gold:['#c98a16','#4e2c06','#eab63a','#fff0bc','#ffd84a']};
let GW=false,RW='';const GO=()=>mat('#ffc428',{m:.6,e:'#7a4600',i:.55}),GD=()=>mat('#c07a10',{m:.6,e:'#4a2600',i:.5}),RB=()=>mat('#d4001c',{e:'#c00018',i:.55});
function wing(g,p,z,k,c){const [A,B,L,,F]=GW?['#ffc428','#c07a10','#ffe08a',,'#ffb81e']:RW?['#ffc428','#c07a10','#ffe08a',,{storm:'#1f7fe8',magma:'#ff5a12',sky:'#fff0c4'}[RW]]:c,w=grp(g,p),P=[[0,0],[-.35,1.9],[-1.3,3.25],[-3.9,3.35],[-3.25,2.05],[-3.75,1],[-2.7,.75],[-2.35,-.35],[-1.25,.1]].map(q=>[q[0]*k,q[1]*k]);
  // 막은 뼈마디 사이마다 색이 조금씩 다르다
  const tri=(idx,col,i)=>{const v=[];for(let n=1;n<idx.length-1;n++)for(const q of[idx[0],idx[n],idx[n+1]])v.push(...P[q],0);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(v.filter((_,n)=>n%3<2).map(x=>x*.35),2));geo.computeVertexNormals();const m=new T.Mesh(geo,mat(col,{e:col,i,d:1}));m.castShadow=true;w.add(m)};
  tri([2,3,4,5],F,.42);tri([2,5,6,7],tone(F,0,0,-.07),.36);tri([2,7,8,0,1],tone(F,0,0,-.15),.3);
  const bone=(a,b,t,m)=>{const dx=b[0]-a[0],dy=b[1]-a[1];box(w,m,[Math.hypot(dx,dy)+t*.4,t,t*1.15],[(a[0]+b[0])/2,(a[1]+b[1])/2,0],[0,0,Math.atan2(dy,dx)])},D=GW||RW?GD():mat(B),M=GW||RW?GO():mat(A);if(GW||RW){const RB=()=>RW?lit({storm:'#38d4ff',magma:'#ff4a10',sky:'#38ffc0'}[RW],1.5):mat('#d4001c',{e:'#c00018',i:.55});part(w,OCT,RB(),[.5*k,.62*k,.5*k],[P[1][0],P[1][1],z*.16*k]);part(w,OCT,RB(),[.42*k,.55*k,.42*k],[P[2][0],P[2][1],z*.16*k])}const IV=GW?'#fff0b0':'#ead9b6';
  bone(P[0],P[1],.36*k,M);bone(P[1],P[2],.3*k,M);bone(P[2],P[3],.17*k,D);bone(P[2],P[5],.14*k,D);bone(P[2],P[7],.14*k,D);
  for(const[q,s]of[[1,.46],[2,.42]])box(w,D,[s*k,s*k,s*k],[P[q][0],P[q][1],0],[0,0,.5]);cone(w,mat(IV),[.26*k,.85*k,.26*k],[P[2][0]+.12*k,P[2][1]+.5*k,0],[0,0,-.25]);for(const q of[3,5,7])cone(w,mat(IV),[.13*k,.36*k,.13*k],[P[q][0]-.06*k,P[q][1]+(q==3?.02:-.1)*k,0],[0,0,q==3?1.5:2.3]);return w}
const claw=(g,x,y,z,s)=>cone(g,mat(IV),[s,s*2,s],[x,y,z],[0,0,-PI/2-.25]);

/* ================= 어른 용 ================= */
function adult(skin,lv=4){
  const yg=lv==3,an=lv==5;
  const root=new T.Group(),u=root.userData,c=SKIN[skin].slice();if(an){c[0]=tone(c[0],0,0,-.05);c[2]=tone(c[2],0,0,-.05)}if(yg){c[0]=tone(c[0],0,0,.03)}const [a,b,l,d,f]=c,A=mat(a),B=mat(b),L=mat(l),C=mat(d),C2=mat(tone(d,0,0,-.1)),W=mat(IV),K=mat('#120607');u.t=0;u.kind='adult';
  const body=grp(root,[0,2.35,0]);u.body=body;u.by=2.35;
  box(body,A,[1.5,1.4,1.3],[-.85,-.05,0]);box(body,A,[1.2,1.45,1.35],[.1,0,0]);box(body,A,[1.4,1.9,1.65],[1,.1,0]);box(body,B,[3,.34,.8],[-.1,.86,0]);box(body,B,[1.1,.3,1.1],[.95,1.12,0]);
  // 겹쳐진 배판, 가슴판
  for(let i=0;i<5;i++)box(body,i%2?C:C2,[.72,.24,1.14-i*.07],[1.1-i*.55,-.86+(i?.06:0)+i*.03,0],[0,0,.1]);for(let i=0;i<3;i++)box(body,i%2?C2:C,[.26,.62,1.28-i*.16],[1.72-i*.05,.62-i*.5,0],[0,0,-.12]);
  // 어깨와 허벅지의 비늘판: 위에서 아래로 겹친다
  for(const z of Z2){for(let i=0;i<3;i++){box(body,i%2?B:L,[1.12-i*.2,.46,.16],[1.02-i*.05,.66-i*.36,z*(.9+.04*i)],[z*-.16,0,-.1]);box(body,i%2?B:L,[1-i*.18,.42,.15],[-.92-i*.03,.42-i*.32,z*(.72+.05*i)],[z*-.16,0,.1])}for(let i=0;i<3;i++)box(body,B,[.42,.5,.1],[.32-i*.42,.32-(i%2)*.2,z*.71],[0,0,PI/4])}
  for(let i=0;i<6;i++){if(yg&&i>3)break;box(body,B,[.46,.2,.42],[1.15-i*.52,1.16-(i>0?.12:0)-i*.02,0]);cone(body,an&&i%2?lit(f,.9):W,[.36*(an?1.25:1),(1.05-Math.abs(i-1.5)*.13)*(yg?.62:an?1.4:1),.24],[1.08-i*.52,1.62-(i>0?.12:0)-i*.05,0],[0,0,.42])}
  u.legs=[];for(const z of Z2)for(const q of[1,0]){const g=grp(body,q?[.95,-.3,z*.8]:[-.95,-.2,z*.74]);if(q){box(g,A,[.72,1.05,.62],[-.05,-.28,0],[0,0,-.18]);box(g,B,[.5,.95,.5],[.02,-1.12,0],[0,0,.1]);cone(g,W,[.24,.6,.22],[-.38,-.72,0],[0,0,1.9])}else{box(g,A,[1.1,1.25,.7],[.08,-.28,0],[0,0,.3]);box(g,B,[.5,.9,.52],[-.12,-1.1,0],[0,0,-.38]);cone(g,W,[.24,.6,.22],[-.48,-1.15,0],[0,0,1.7])}
    const X=q?.16:.12;box(g,A,[.92,.34,.78],[X+.05,-1.85+(q?-.02:-.12),0]);box(g,L,[.5,.16,.6],[X-.02,-1.64+(q?-.02:-.12),0]);for(const k of[-.26,0,.26]){box(g,B,[.34,.26,.21],[X+.6,-1.9+(q?-.02:-.12),k]);claw(g,X+.92,-1.92+(q?-.02:-.12),k,.19)}u.legs.push(g)}
  // 목: 갈수록 가늘어지는 네 마디
  let n=body;u.neck=[];for(let i=0;i<4;i++){const s=1.14-i*.13,g=grp(n,i?[.36,.5,0]:[1.25,.72,0]);box(g,A,[s,.74,s],[.14,.22,0],[0,0,-.32]);box(g,i%2?C2:C,[.2,.62,s*.76],[.14+s*.5,.08,0],[0,0,-.32]);box(g,B,[.24,.6,s*.62],[.12-s*.5,.36,0],[0,0,-.32]);for(const z of Z2)box(g,i%2?B:L,[.5*s,.4,.1],[.14,.24,z*s*.51],[0,0,-.32]);cone(g,W,[.28,.72-i*.06,.2],[-.02-s*.62,.6,0],[0,0,.95]);u.neck.push(g);n=g}
  const h=grp(n,[.5,.62,0]);u.head=h;h.scale.setScalar(yg?1.22:an?1.06:1);
  box(h,A,[1.15,.86,1.08],[.05,.08,0]);box(h,B,[1.0,.2,.72],[-.05,.56,0]);
  box(h,A,[1.05,.44,.76],[1.02,.02,0],[0,0,-.04]);box(h,B,[1.02,.18,.36],[1,.28,0],[0,0,-.08]);box(h,L,[.34,.38,.7],[1.5,.06,0]);cone(h,W,[.2,.28,.18],[1.42,.34,0],[0,0,.35]);
  for(const z of Z2){box(h,B,[.6,.62,.14],[-.12,-.06,z*.58]);box(h,L,[.42,.36,.12],[-.1,-.2,z*.66]);
    box(h,K,[.5,.3,.08],[.44,.17,z*.52]);box(h,lit('#ffc21f',1.7),[.34,.17,.1],[.46,.15,z*.535],[0,0,-.2]);box(h,K,[.07,.2,.11],[.49,.15,z*.545]);box(h,lit('#ffc21f',1.5),[.07,.15,.16],[.635,.14,z*.45]);box(h,B,[.86,.2,.32],[.36,.4,z*.46],[0,z*-.12,-.3]);
    box(h,lit(f,1),[.1,.12,.13],[1.66,.13,z*.2]);for(let i=0;i<4;i++)cone(h,W,[.13,i==3?.46:.26,.13],[.72+i*.24,i==3?-.34:-.26,z*.33],[PI,0,0]);
    const k=grp(h,[-.34,.58,z*.36],[z*-.32,0,1.02]);box(k,B,[.44,.26,.44],[0,.05,0]);box(k,W,[.32,.62,.32],[0,.42,0]);k.scale.setScalar(yg?.62:an?1.25:1);const k2=grp(k,[0,.68,0],[0,0,-.42]);cone(k2,W,[.33,1.5,.33],[0,.62,0],[0,0,0]);if(an){cone(k2,lit(f,1.2),[.2,.7,.2],[0,1.15,0]);const e2=grp(h,[-.1,.62,z*.2],[z*-.15,0,.6]);box(e2,B,[.26,.2,.26],[0,.05,0]);cone(e2,W,[.24,1.1,.24],[0,.6,0])}
    for(let i=0;i<(yg?2:3);i++)cone(h,i%2?B:W,[.24,.86-i*.16,.18],[-.6,.18-i*.3,z*(.58-.03*i)],[z*.5,0,1.35+i*.22])}
  const j=grp(h,[.3,-.28,0]);u.jaw=j;box(j,B,[1.36,.22,.68],[.6,-.1,0]);box(j,C2,[1.1,.1,.5],[.6,-.24,0]);box(j,lit('#e0402a',.35),[.95,.08,.36],[.6,.05,0]);cone(j,W,[.2,.5,.2],[1.05,-.42,0],[PI,0,.35]);for(const z of Z2)for(let i=0;i<3;i++)cone(j,W,[.12,i==2?.38:.24,.12],[.62+i*.27,.12,z*.28]);
  u.mouth=grp(h,[1.9,-.15,0]);
  let t=body;u.tail=[];for(let i=0;i<8;i++){const s=1-i*.1,g=grp(t,i?[-.6,0,0]:[-1.4,.02,0]);box(g,A,[.72,.92*s,.92*s],[-.3,0,0]);box(g,B,[.5,.18,.5*s],[-.3,.5*s,0]);for(const z of Z2)box(g,i%2?B:L,[.46,.42*s,.09],[-.3,.04,z*.48*s],[0,0,.12]);if(i<7)cone(g,W,[.26*s+.05,.7*s,.2*s],[-.34,.84*s,0],[0,0,.5]);u.tail.push(g);t=g}
  cone(t,W,[.42,1.3,.2],[-1.05,.04,0],[0,0,PI/2]);for(const s of[1,-1])cone(t,B,[.36,.95,.16],[-.72,s*.34,0],[0,0,PI/2-s*.7]);
  u.wings=Z2.map(z=>wing(body,[.35,1,z*.6],z,yg?.9:an?1.36:1.08,c));u.seat=grp(body,[-.12,1.02,0]);
  // 안장
  u.sad=grp(body,[-.12,1.02,0]);const H=mat('#5a2f1a'),G=mat('#e0a530',{m:.6});box(u.sad,H,[1.05,.2,1.02],[0,.1,0]);box(u.sad,mat('#7a1420'),[1.2,.1,1.42],[0,-.02,0]);box(u.sad,G,[.16,.36,.6],[.5,.28,0]);box(u.sad,H,[.16,.44,.86],[-.5,.32,0]);u.sad.visible=false;
  if(an){for(const z of Z2){for(let i=0;i<3;i++)box(body,lit(f,1.2),[.5-i*.08,.05,.04],[1-i*.05,.44-i*.34,z*(1+.04*i)],[z*-.16,0,-.1]);cone(body,W,[.4,1.1,.36],[.95,1.15,z*.85],[z*.75,0,.2]);cone(body,W,[.3,.8,.28],[-.95,.75,z*.72],[z*.85,0,.3]);part(body,OCT,lit(f,1.4),[.3,.4,.2],[1.86,.5,0]);for(let i=0;i<2;i++)box(body,lit(f,1.1),[.05,.34,.04],[.28-i*.46,.02,z*.77],[0,0,.5-i])}glow(body,f,8,[.2,.6,-1.5],.2)}
  u.lv=lv;return root}

/* ================= 새끼 용 ================= */
function pup(skin,lv=1){
  const g2=lv==2;
  const root=new T.Group(),u=root.userData,c=skin=='storm'?['#2a4096','#141f52','#3f63cc','#ffe3a0','#38d4ff']:SKIN[skin],[a0,b0,l0,d,f]=c,a=tone(a0,.005,.02,.07),l=tone(l0,.005,0,.06),b=tone(b0,0,0,.05),A=mat(a),B=mat(b),L=mat(l),C=mat(tone(d,0,0,.09)),W=mat('#fff3d6'),K=mat('#1c0d0c');u.t=0;u.kind='pup';u.by=g2?.98:.64;
  const body=grp(root,[0,u.by,0]);u.body=body;if(g2){box(body,A,[.5,.8,.74],[-.58,.02,0]);box(body,A,[.5,.9,.94],[.36,.04,0]);box(body,C,[.1,.7,.6],[.62,-.02,0]);for(const z of Z2)for(let i=0;i<2;i++)box(body,i?L:B,[.5-i*.1,.3,.1],[.34,.3-i*.24,z*(.5+.03*i)],[z*-.15,0,-.1])}
  box(body,A,[1.02,.72,.8],[0,0,0]);box(body,C,[.94,.16,.62],[.02,-.34,0]);box(body,C,[.12,.5,.54],[.5,-.08,0]);box(body,B,[.84,.12,.36],[-.04,.38,0]);for(let i=0;i<3;i++)cone(body,W,[.17,.28-i*.04,.13],[.2-i*.28,.54,0],[0,0,.35]);for(const z of Z2)box(body,L,[.42,.3,.08],[-.24,.06,z*.41],[0,0,.1]);
  u.legs=[];for(const z of Z2)for(const x of g2?[.42,-.58]:[.32,-.32]){const g=grp(body,[x,-.24,z*(g2?.33:.27)]),dn=g2?-.34:0;box(g,A,[.32,.36,.3],[0,-.12,0]);if(g2){box(g,A,[.4,.4,.32],[0,-.1,0]);box(g,B,[.27,.4,.26],[.01,-.38,0])}box(g,L,[.42,.18,.36],[.05,-.31+dn,0]);for(const k of[-.1,.1])box(g,W,[.08,.09,.09],[.27,-.35+dn,k]);u.legs.push(g)}
  const n=grp(body,g2?[.5,.36,0]:[.42,.26,0]);u.neck=[n];if(g2){box(n,A,[.5,.66,.54],[.1,.2,0],[0,0,-.28]);box(n,C,[.12,.56,.42],[.37,.1,0],[0,0,-.28]);cone(n,W,[.18,.36,.14],[-.24,.36,0],[0,0,.9])}const h=grp(n,g2?[.34,.72,0]:[.14,.42,0]);u.head=h;h.scale.setScalar(g2?.92:1);if(g2){box(h,L,[.3,.24,.56],[.84,-.12,0]);box(h,C,[.28,.12,.52],[.84,-.27,0]);for(const z of Z2){box(h,K,[.03,.06,.08],[1,-.05,z*.14]);box(h,B,[.34,.1,.3],[.4,.38,z*.42],[0,0,-.2]);cone(h,W,[.22,.55,.22],[-.22,.74,z*.3],[z*.2,0,.6]);cone(h,W,[.08,.17,.08],[.92,-.36,z*.18],[PI,0,0])}}
  box(h,A,[.98,.88,1.06],[0,.06,0]);box(h,B,[.6,.1,.5],[-.12,.53,0]);box(h,C,[.9,.14,.9],[.03,-.36,0]);
  box(h,L,[.34,.22,.62],[.6,-.1,0]);box(h,C,[.32,.14,.58],[.6,-.27,0]);for(const z of Z2)box(h,K,[.03,.06,.08],[.775,-.04,z*.15]);
  for(const z of Z2){ // 모서리를 감싸는 큰 눈: 앞에서도 옆에서도 보인다
    box(h,mat('#fffdf6'),[.24,.4,.32],[.39,.12,z*.385]);box(h,K,[.2,.32,.22],[.44,.1,z*.465]);box(h,mat('#7a3f1c'),[.2,.09,.17],[.46,.0,z*.51]);box(h,lit('#ffffff',1),[.11,.12,.11],[.51,.19,z*.545]);box(h,B,[.27,.07,.36],[.4,.35,z*.4],[0,0,.08]);
    box(h,mat('#ff8f7a'),[.04,.1,.17],[.485,-.18,z*.4]);cone(h,W,[.09,.15,.09],[.66,-.34,z*.21],[PI,0,0]);cone(h,W,[.2,.36,.2],[-.12,.68,z*.27],[z*.18,0,.3])}
  u.ears=Z2.map(z=>{const g=grp(h,[-.26,.28,z*.5]);box(g,B,[.13,.13,.62],[.02,.05,z*.3],[z*-.25,0,0]);box(g,mat(f,{e:f,i:.25}),[.4,.05,.5],[-.2,.02,z*.28],[z*-.25,0,0]);box(g,B,[.36,.1,.1],[-.2,.12,z*.55],[z*-.25,0,0]);return g});
  const j=grp(h,[.3,-.36,0]);u.jaw=j;box(j,C,[.46,.1,.52],[.26,-.05,0]);box(j,mat('#ff7a86'),[.44,.06,.26],[.32,.03,0]);u.mouth=grp(h,[.95,-.25,0]);
  let t=body;u.tail=[];for(let i=0;i<(g2?6:4);i++){const s=1-i*(g2?.12:.17),g=grp(t,i?[-.27,.02,0]:[g2?-.8:-.48,.02,0]);box(g,i%2?L:A,[.34,.4*s,.4*s],[-.14,0,0]);if(i<(g2?5:3))cone(g,W,[.12,.2*s,.1],[-.14,.28*s,0],[0,0,.4]);u.tail.push(g);t=g}
  u.fl=grp(t,[-.36,.06,0]);cone(u.fl,lit('#ff7a1a',1.2),[.38,.6,.38],[0,.18,0]);cone(u.fl,lit('#ffd84a',1.6),[.22,.38,.22],[0,.12,0]);glow(u.fl,'#ff8a2a',1.3,[0,.15,0],.6);
  u.wings=Z2.map(z=>wing(body,[g2?.15:.05,.34,z*.36],z,g2?.5:.27,c));u.lv=lv;root.scale.setScalar(g2?.66:.6);return root}
function pose(o,t,atk=0,fly=0){const u=o.userData,p=u.kind=='pup',s=fly?(p?14:5.5):2.2,w=Math.sin(t*s),hop=p&&!fly?Math.max(0,Math.sin(t*.8)-.72)*3.5:0;
  u.body.position.y=u.by+(fly?-w*.2*(p?.4:1):Math.sin(t*2.2)*.025+Math.abs(Math.sin(t*9))*.16*hop);u.body.rotation.z=fly?.12:0;u.legs.forEach((g,i)=>g.rotation.z=fly?-.75:hop*Math.sin(t*9+i*2)*.2);
  if(p){u.neck[0].rotation.z=atk*-.1;u.head.rotation.set(Math.sin(t*.7)*.2*(1-atk),Math.sin(t*.5)*.2*(1-atk),Math.sin(t*1.7)*.05+atk*.18);u.jaw.rotation.z=-.12-Math.abs(Math.sin(t*7))*.06-atk*.5;u.tail.forEach((g,i)=>{g.rotation.y=Math.sin(t*(9+hop*3)-i*.4)*.24;g.rotation.z=-.24});u.ears.forEach((g,i)=>{const z=i?1:-1;g.rotation.x=z*(.42+Math.sin(t*3)*.08);g.rotation.y=z*Math.sin(t*2.3+i)*.1});u.fl.scale.set(1+Math.sin(t*13)*.1,1+Math.sin(t*17)*.18,1);u.wings.forEach((g,i)=>{const z=i?1:-1;g.rotation.set(z*(fly?.8+w*.8:.7+hop*Math.sin(t*22)*.4+Math.sin(t*2)*.06),z*-.3,.12)});return}
  u.wings.forEach((g,i)=>{const z=i?1:-1;g.rotation.set(z*(fly?.75+w*.7:.44+Math.sin(t*1.6)*.05),z*-.28,fly?.05:-.04)});
  u.neck.forEach((g,i)=>{g.rotation.z=[.12,.02,-.12,-.2][i]+Math.sin(t*1.3+i*.7)*.03-atk*.1-(fly?.1:0);g.rotation.y=Math.sin(t*.6+i*.4)*.05*(1-atk)});u.head.rotation.set(0,Math.sin(t*.6+1.6)*.12*(1-atk),-.04+Math.sin(t*1.3+3)*.04+atk*.22+(fly?.25:0));u.jaw.rotation.z=-.1-atk*.5-Math.max(0,Math.sin(t*.5)-.8);
  u.tail.forEach((g,i)=>{g.rotation.y=Math.sin(t*1.5-i*.55)*.15;g.rotation.z=(i<3?.13:-.12)+Math.sin(t*1.1-i*.5)*.04});u.sad.visible=!!u.ride}

/* ================= 알 ================= */
function egg(skin){const root=new T.Group(),u=root.userData,[a,b,l,d,f]=SKIN[skin],g=grp(root,[0,.12,0]);u.egg=g;u.kind='egg';
  const R0=[.5,.72,.84,.86,.8,.68,.52,.32],hh=.24;R0.forEach((w,i)=>{const y=.12+i*hh;box(g,mat(i%3==1?tone(a,0,0,.03):a),[w*1.5,hh,w*1.02],[0,y,0]);box(g,mat(i%3==1?tone(a,0,0,.03):a),[w*1.02,hh,w*1.5],[0,y,0]);box(g,mat(a),[w*1.3,hh,w*1.3],[0,y,0])});
  [[.5,.62,.52,.3],[-.35,.95,.6,.26],[.2,1.35,.55,.24],[.62,1.1,.2,.22],[-.62,.5,.2,.26],[.1,.4,.66,.2]].forEach(([x,y,z,s],i)=>box(g,i%2?mat(l):mat(b),[s,s,s],[x,y,z*.92]));[[.42,.95,.44],[.0,.78,.63],[-.2,1.45,.42]].forEach(([x,y,z],i)=>box(g,lit(f,1.2),[.1,.3,.1],[x,y,z],[0,0,.5-i*.5]));
  const N=mat('#7a5230'),N2=mat('#a87a48');for(let i=0;i<12;i++){const q=i*PI/6;box(root,i%2?N:N2,[.62,.2,.24],[Math.cos(q)*.86,.1+(i%3)*.05,Math.sin(q)*.86],[0,-q+PI/2,(i%2?.12:-.12)])}glow(g,f,3.4,[0,1,-.3],.32);root.scale.setScalar(.72);return root}

/* ================= 용 꾸미기: 몸에 붙는 부품 ================= */
function deco(o,on){const u=o.userData,p=u.kind=='pup',g2=u.lv==2,h=u.head,b=u.body,S=mat('#c4cfde',{m:.5}),S2=mat('#8696ac',{m:.5}),G=mat('#ffcb3a',{m:.4}),CY=lit('#3ad8ff',1.3),has=x=>on.includes(x),e=p?{x:.42,y:.12,z:.44,s:.36}:{x:.46,y:.16,z:.56,s:.4};
  if(has('glass')){box(h,mat('#2a1c18'),p?[1.02,.12,1.1]:[1.2,.14,1.12],[p?0:.04,e.y,0]);for(const z of Z2){box(h,G,[e.s+.1,e.s+.06,e.s*.7],[e.x,e.y,z*e.z]);box(h,CY,[e.s-.04,e.s-.08,e.s*.7+.04],[e.x+.01,e.y,z*e.z]);box(h,lit('#fff',1),[.1,.07,e.s*.7+.05],[e.x+.07,e.y+.08,z*e.z])}}
  if(has('scarf')){const q=p?b:u.neck[1],X=mat('#1f86e0'),X2=mat('#1560ac'),y=p?(g2?.5:.36):.16,x=p?(g2?.52:.34):.12,w=p?(g2?.72:.74):1.2;box(q,X,[w*(p?.8:1),p?.17:.36,w*1.08],[x,y,0],[0,0,-.28]);box(q,X2,[w*(p?.84:1.04),p?.06:.12,w*1.12],[x,y,0],[0,0,-.28]);const k=p?1:1.7;box(q,G,[.1*k,.2*k,.2*k],[x+w*.44,y-.1*k,0]);u.cloth=[grp(q,[x-w*.38,y+.04*k,w*.42])];let c=u.cloth[0];for(let i=0;i<4;i++){const g=i?grp(c,[-.2*k,0,0]):c;box(g,i%2?X2:X,[.22*k,.2*k,.05*k],[-.1*k,-.02*k,0]);if(i)u.cloth.push(g);c=g}}
  if(has('hat')){const w=p?1.08:1.26,d=p?1.16:1.16,y=p?.5:.6;box(h,S,[w,.2,d],[p?0:.02,y,0]);box(h,S,[w*.78,.16,d*.76],[p?-.03:0,y+.17,0]);box(h,G,[w*1.03,.07,d*1.03],[p?0:.02,y-.09,0]);box(h,G,[.09,p?.3:.34,.14],[w*.5+(p?0:.02),y-.1,0]);for(const z of Z2)box(h,S2,[.42,.34,.08],[-.18,y-.24,z*d*.5]);for(let i=0;i<5;i++)box(h,mat(i%2?'#a01826':'#d8303a'),[.17,.34-Math.abs(i-1.5)*.05,.15],[.28-i*.17,y+.38-Math.max(0,i-1)*.05,0],[0,0,.12*i])}
  if(has('crown')){const w=p?.8:.92,y=p?.6:.74,H=p?.2:.24;for(const z of Z2){box(h,G,[w,H,.1],[-.04,y,z*w*.5]);box(h,G,[.1,H,w],[-.04+z*w*.5,y,0]);for(const x of[-1,0,1]){cone(h,G,[.17,x?.3:.44,.15],[-.04+x*w*.42,y+H*.5+(x?.12:.18),z*w*.5]);part(h,OCT,lit(x?'#ff3a5a':'#3ad8ff',1.3),[.09,.12,.06],[-.04+x*w*.3,y,z*w*.57])}}cone(h,G,[.2,.55,.22],[-.04+w*.5,y+H*.5+.24,0]);part(h,OCT,lit('#ff3a5a',1.5),[.08,.2,.18],[w*.5+.03,y+.02,0]);u.cf=grp(h,[-.04,y+H*.5,0]);for(let i=0;i<4;i++)cone(u.cf,lit(i%2?'#ffd84a':'#ff7a1a',1.2),[.2,.42,.2],[Math.cos(i*1.57)*w*.22,.16,Math.sin(i*1.57)*w*.22]);glow(h,'#ff9a2a',p?1.3:2,[0,y+.35,0],.45)}
  if(has('bow')){const k=p?(g2?.96:.82):1.66,x=p?(g2?.36:.2):1,y=p?.02:.12,L_=p?.52:1.46,H=p?(g2?.94:.76):1.94;box(b,S,[L_,H*.5,k+.08],[x,y+H*.28,0]);box(b,G,[L_+.04,H*.06,k+.12],[x,y+H*.05,0]);box(b,G,[L_*.14,H*.54,k+.12],[x-L_*.5,y+H*.27,0]);box(b,S2,[.12,H*.5,k*.7],[x+L_*.5+.02,y+H*.2,0]);part(b,OCT,CY,[p?.16:.36,p?.22:.5,p?.2:.42],[x+L_*.5+(p?.08:.16),y+H*.2,0]);const c=p?.4:1;for(const z of Z2){box(b,S,[.9*c,.3*c,.5*c],[x,y+H*.5,z*(k*.5+.02)],[z*.35,0,0]);box(b,G,[.94*c,.08*c,.52*c],[x,y+H*.5-.17*c,z*(k*.5+.06*c)],[z*.35,0,0]);for(const q of[-1,0,1])part(b,OCT,CY,[.18*c,(q?.42:.62)*c,.18*c],[x+q*.28*c,y+H*.5+.32*c,z*(k*.5+.04)],[z*.4,0,0])}if(!p)u.legs.forEach((g,i)=>{const f=!(i%2);box(g,S,[.6,.5,.6],[f?.02:-.12,-1.2,0],[0,0,f?.1:-.38]);box(g,G,[.64,.08,.64],[f?0:-.05,-.96,0],[0,0,f?.1:-.38])})}}
/* ================= 황금 세트: 발톱, 꼬리, 갑옷, 왕관 (날개는 wing에서, 비늘은 SKIN에서) ================= */
function gold(o,on){const u=o.userData,p=u.kind=='pup',g2=u.lv==2,an=u.lv==5,h=u.head,b=u.body,G=GO(),D=GD(),RD=mat('#8f1226'),X=RB(),has=x=>on.includes(x);
  if(has('gclaw'))u.legs.forEach((g,i)=>{if(p){const y=g2?-.65:-.31;box(g,G,[.5,.13,.42],[.05,y+.1,0]);box(g,D,[.54,.05,.46],[.05,y+.17,0]);for(const k of[-.13,0,.13])cone(g,G,[.12,.27,.12],[.35,y-.02,k],[0,0,-PI/2-.2]);return}
    const f=!(i%2),x=f?.16:.12,y=f?-1.87:-1.97;for(const k of[-.26,0,.26]){box(g,G,[.36,.29,.23],[x+.62,y-.02,k]);cone(g,G,[.27,.66,.27],[x+.98,y-.03,k],[0,0,-PI/2-.25])}box(g,G,[.66,.2,.68],[f?.0:-.1,-1.42,0],[0,0,f?.1:-.3]);box(g,D,[.7,.07,.72],[f?.0:-.1,-1.3,0],[0,0,f?.1:-.3]);part(g,OCT,X,[.2,.24,.2],[f?.35:.25,-1.42,0])});
  if(has('gtail')){const n=u.tail.length;u.tail.forEach((g,i)=>{const s=1-i*(p?(g2?.12:.17):.1),w=(p?.4:.92)*s;if(i%2){const L=p?.16:.3,x=p?-.14:-.3;box(g,G,[L,w*1.14,w*1.14],[x,0,0]);box(g,D,[L*.35,w*1.2,w*1.2],[x,0,0])}if(!p||i<n-1)cone(g,G,p?[.16,.3*s+.06,.13]:[.32*s+.06,.95*s,.26*s],[p?-.14:-.34,(p?.32:.9)*s,0],[0,0,.45])});
    const t=u.tail[n-1],k=p?.36:1,x=p?-.3:-.85;if(!p){box(t,D,[.3,.46,.46],[x+.12,.02,0]);for(const a of[0,1,2,3])cone(t,G,[.42,1.25,.2],[x-.35+(a==0?-.55:0),(a==1?.55:a==2?-.55:.04),a==3?0:0],[0,0,a==0?PI/2:a==1?PI/2-.95:a==2?PI/2+.95:PI/2]);part(t,OCT,X,[.4,.4,.62],[x-.12,.03,0])}else{box(t,G,[.12,.27,.27],[x+.06,.04,0]);for(const a of[1,-1])cone(t,G,[.15,.42,.1],[x-.05,.04+a*.2,0],[0,0,PI/2-a*.9]);part(t,OCT,X,[.13,.16,.34],[x+.06,.04,0])}}
  if(has('garmor')){const k=p?(g2?.96:.82):1.66,x=p?(g2?.36:.2):1,y=p?.02:.12,L=p?.52:1.46,H=p?(g2?.94:.76):1.94,c=p?.4:1;box(b,G,[L,H*.52,k+.1],[x,y+H*.26,0]);box(b,RD,[L+.04,H*.07,k+.14],[x,y+H*.06,0]);box(b,D,[L*.14,H*.56,k+.14],[x-L*.5,y+H*.25,0]);for(let i=0;i<2;i++)box(b,i?G:D,[.12,H*(.5-i*.14),k*(.82-i*.24)],[x+L*.5+.02+i*.05*c,y+H*.18,0]);
    if(p)for(const z of Z2){const X0=g2?.02:-.04,Y0=g2?-.02:-.05,ZZ=g2?.5:.45;box(b,G,[g2?.8:.7,g2?.5:.42,.1],[X0,Y0,z*ZZ]);box(b,D,[g2?.86:.76,.08,.12],[X0,Y0-(g2?.24:.2),z*ZZ]);box(b,RD,[.1,g2?.5:.42,.12],[X0+.22,Y0,z*(ZZ+.005)]);part(b,OCT,X,[.2,.24,.12],[X0-.08,Y0,z*(ZZ+.07)])}
    part(b,OCT,X,[p?.2:.5,p?.28:.72,p?.25:.6],[x+L*.5+(p?.1:.2),y+H*.2,0]);for(const z of Z2){for(let i=0;i<3;i++)box(b,i%2?D:G,[(1.02-i*.14)*c,.26*c,.56*c],[x,y+H*.52-i*.2*c,z*(k*.5+.05*c+i*.1*c)],[z*.42,0,0]);part(b,OCT,X,[.26*c,.34*c,.26*c],[x+.38*c,y+H*.5,z*(k*.5+.34*c)]);cone(b,G,[.34*c,.95*c,.3*c],[x-.16*c,y+H*.52+.42*c,z*(k*.5+.12*c)],[z*.55,0,.25])}}
  if(has('gcrown')){const w=p?.84:.98,y=p?.62:.78,H=p?.2:.26,cx=-.04;for(const z of Z2){box(h,G,[w,H,.12],[cx,y,z*w*.5]);box(h,G,[.12,H,w],[cx+z*w*.5,y,0]);box(h,D,[w*1.06,H*.3,.15],[cx,y-H*.42,z*w*.5]);box(h,D,[.15,H*.3,w*1.06],[cx+z*w*.5,y-H*.42,0]);for(const q of[-1,0,1]){const t=q?.36:.56;cone(h,G,[.22,t*(p?.85:1.15),.2],[cx+q*w*.44,y+H*.5+t*(p?.4:.55),z*w*.5],[z*.1,0,0]);part(h,OCT,q?lit('#3ad8ff',1.3):X,[.13,.16,.09],[cx+q*w*.3,y,z*w*.58])}}
    cone(h,G,[.28,p?.62:.95,.28],[cx+w*.5,y+H*.5+(p?.27:.42),0],[0,0,-.08]);part(h,OCT,X,[.14,.32,.3],[cx+w*.5+.09,y+.03,0]);box(h,RD,[w*.86,H*.8,w*.86],[cx,y+H*.2,0]);glow(h,'#ffd23a',p?1.5:2.4,[cx,y+.4,0],.38)}}
/* 황금 알 보물: 용의 목걸이, 깃발, 맴도는 별 */
function treasure(o,on){const u=o.userData,p=u.kind=='pup',g2=u.lv==2,h=u.head,b=u.body,G=GO(),D=GD(),X=RB(),has=x=>on.includes(x);
  if(has('gneck')){const n=p?b:u.neck[1],y=p?(g2?.5:.36):.16,x=p?(g2?.52:.34):.12,w=p?(g2?.74:.78):1.24,k=p?1:1.9;box(n,G,[w*(p?.8:1),p?.13:.24,w*1.08],[x,y,0],[0,0,-.28]);box(n,D,[w*(p?.84:1.04),p?.05:.09,w*1.12],[x,y,0],[0,0,-.28]);const m=grp(n,[x+w*(p?.46:.54),y-.2*k,0],[0,0,-.1]);box(m,G,[.08*k,.3*k,.3*k],[0,0,0]);box(m,G,[.075*k,.3*k,.3*k],[0,0,0],[PI/4,0,0]);part(m,OCT,X,[.14*k,.24*k,.2*k],[.05*k,0,0]);for(const z of Z2)part(m,OCT,lit('#3ad8ff',1.2),[.1*k,.12*k,.1*k],[-.02*k,.16*k,z*.3*k])}
  if(has('gflag')){const k=p?(g2?1.02:.56):2.3,g=grp(b,p?[g2?-.62:-.38,.34,0]:[-1.45,.8,0],[0,0,.22]);g.scale.setScalar(k);box(g,D,[.09,2.3,.09],[0,1.1,0]);part(g,STAR,G,[.22,.22,.16],[0,2.4,0]);u.flag=[];let q=grp(g,[-.04,1.8,0]);for(let i=0;i<4;i++){const e=i?grp(q,[-.3,0,0]):q;box(e,i%2?D:G,[.31,.8-i*.06,.05],[-.15,0,0]);box(e,mat('#8f1226'),[.31,.12,.055],[-.15,-.34+i*.03,0]);if(i==1)part(e,STAR,mat('#8f1226'),[.17,.17,.12],[-.1,.06,0]);u.flag.push(e);q=e}}
  if(has('gorb')){const s=p?(g2?.3:.24):.56,o=u.orb=grp(b,p?[g2?1.18:.92,g2?-.12:-.1,0]:[2.75,-.15,0]);u.oy=o.position.y;part(o,new T.IcosahedronGeometry(1,1),mat('#ffd84a',{m:.35,e:'#ff9a00',i:.75}),[s,s,s],[0,0,0]);part(o,OCT,lit('#fff6c8',1.6),[s*1.05,s*1.05,s*1.05],[0,0,0]);
    for(let k=0;k<2;k++){const r=grp(o,[0,0,0],[k?.5:-.5,0,k?-.35:.35]);for(let i=0;i<12;i++){const a=i/12*PI*2;box(r,i%3?G:D,[s*.62,s*.17,s*.17],[Math.cos(a)*s*1.55,0,Math.sin(a)*s*1.55],[0,-a+PI/2,0])}}glow(o,'#ffc02e',s*7,[0,0,0],.6)}}
/* 주인공 장비: 황금 검, 방패, 망토 */
function gear(o,on,r){const u=o.userData,G=GO(),D=GD(),X=RB(),RD=mat('#8f1226'),W=mat('#fff4c8',{m:.3,e:'#8a6a20',i:.5});
  if(on.includes('xcape')){if(u.cape)u.cape[0].visible=false;let q=grp(u.body,[r==0?-.27:r<4?-.55:-.33,.88,0]);box(q,D,[.12,.12,.98],[0,0,0]);for(const z of Z2)part(q,OCT,X,[.2,.22,.2],[.04,.02,z*.44]);u.cape=[];for(let i=0;i<5;i++){const g=i?grp(q,[0,-.33,0]):q,w=.92+i*.11;box(g,i%2?D:G,[.07,.35,w],[0,-.17,0]);box(g,i%2?G:D,[.04,.35,w-.1],[.05,-.17,0]);for(const z of Z2)box(g,RD,[.1,.35,.07],[.005,-.17,z*w*.46]);if(i==4)box(g,W,[.1,.09,w+.05],[0,-.33,0]);if(i==2)part(g,STAR,W,[.24,.24,.12],[-.05,-.16,0],[0,PI/2,0]);u.cape.push(g);q=g}}
  if(on.includes('xshield')){const g=grp(u.f[0],[.04,-.16,-.27]);u.shd=g;box(g,D,[.78,.86,.07],[0,.04,0]);box(g,G,[.66,.74,.1],[0,.05,-.01]);box(g,D,[.46,.24,.07],[0,-.48,0]);box(g,G,[.34,.2,.1],[0,-.46,-.01]);box(g,RD,[.1,.92,.115],[0,-.03,-.01]);box(g,RD,[.6,.1,.115],[0,.12,-.01]);part(g,OCT,X,[.3,.34,.2],[0,.12,-.07]);for(const x of Z2)for(const y of[-.22,.32])box(g,W,[.09,.09,.13],[x*.26,y,-.01])}
  if(on.includes('xsword')){if(u.sw)u.sw.visible=false;const s=grp(u.f[1],[0,-.38,0]);u.sw=s;u.kind='marshal';box(s,RD,[.09,.42,.09],[0,.1,0]);part(s,OCT,X,[.18,.2,.18],[0,.4,0]);box(s,G,[.16,.13,.7],[0,-.16,0]);for(const z of Z2)cone(s,G,[.17,.32,.15],[0,-.12,z*.42],[z*1.25,0,0]);part(s,OCT,X,[.22,.2,.2],[0,-.16,0]);box(s,G,[.09,1.05,.3],[0,-.74,0]);box(s,W,[.105,.96,.1],[0,-.7,0]);cone(s,G,[.13,.36,.44],[0,-1.42,0],[PI,PI/4,0])}}
/* ===== 환생 용: 2생 번개용 (용암용과 천룡은 다음 생에서 쓴다) ===== */
const REB=['storm','magma','sky'];let NT=false;
const ZIG=(g,pts,t,m)=>{for(let i=1;i<pts.length;i++){const a=new T.Vector3(...pts[i-1]),c=new T.Vector3(...pts[i]),d=c.clone().sub(a),e=part(g,BOX,m,[d.length()+t*.6,t,t],a.clone().add(c).multiplyScalar(.5).toArray());e.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),d.normalize());e.castShadow=false}};
// 황금 번개 뿔 한 쌍. n: 마디 수
function boltHorn(h,p,s,n){const G=GO(),D=GD(),F=lit(SKIN.storm[4],1.7);for(const z of Z2){const k=grp(h,[p[0],p[1],z*p[2]],[z*-.35,0,.75]);k.scale.setScalar(s);let a=k;[[.42,.9,0],[.34,.8,-.8],[.26,.8,.9],[.2,.9,-.9]].slice(0,n).forEach(([w,l,r],i)=>{const g=grp(a,[0,i?.72:0,0],[0,0,r]);box(g,i%2?D:G,[w,l,w*.8],[0,l*.45,0]);a=g});cone(a,F,[.24,.9,.2],[0,1.15,0])}}
// 번개용의 알부터 어른 용까지: 자랄수록 황금 뿔과 번개가 늘어난다
function stormUp(o,e){const u=o.userData,G=GO(),F=lit(SKIN.storm[4],1.6),f=SKIN.storm[4],b=u.body,h=u.head;
  if(!e){const g=u.egg;for(const r of[0,PI/2,PI,-PI/2]){const s=grp(g,[0,0,0],[0,r,0]);ZIG(s,[[-.3,1.75,.5],[.06,1.4,.62],[-.16,1.2,.67],[.24,.75,.68],[.02,.55,.67],[.2,.25,.6]],.085,r%PI?F:G)}part(g,OCT,G,[.3,.34,.3],[0,2.12,0]);glow(g,f,3.2,[0,1.1,.3],.35);return}
  if(e<3){const g2=e==2;boltHorn(h,[-.14,.58,.26],g2?.36:.27,g2?3:2);for(const z of Z2)ZIG(b,[[.3,.22,z*(g2?.6:.43)],[.08,.02,z*(g2?.6:.43)],[-.06,.16,z*(g2?.52:.43)],[-.36,-.1,z*(g2?.52:.43)]],.05,F);
    part(b,OCT,F,[.12,.22,.2],[g2?.7:.58,0,0]);if(!NT){while(u.fl.children.length)u.fl.remove(u.fl.children[0]);ZIG(u.fl,[[.08,-.04,0],[-.12,.2,0],[-.2,.02,0],[-.42,.3,0],[-.48,.1,0],[-.72,.36,0]].slice(0,g2?6:5),.11,G);glow(u.fl,f,1.3,[-.2,.15,0],.55)}return}
  const y=e==3,k=(y?.9:1.08)/1.36;const hs=new T.Color(tone(SKIN.storm[2],0,0,0)).getHexString();o.traverse(m=>{if(m.isMesh&&m.material.color?.getHexString()==hs)m.material=G});
  boltHorn(h,[-.3,.62,.34],y?.5:.78,y?3:4);part(b,OCT,F,y?[.36,.5,.44]:[.48,.66,.58],[1.92,.24,0]);glow(b,f,2.2,[2.1,.24,0],.45);
  for(const z of Z2){ZIG(b,[[1.05,.2,z*1.02],[.75,.55,z*.86],[.1,-.1,z*.8],[-.2,.35,z*.78],...(y?[]:[[-.95,-.15,z*.92],[-1.4,.4,z*.72]])],.07,F);ZIG(u.wings[z>0?1:0],[[0,.2,.24],[-.5,1.5,.3],[-.2,2.2,.34],[-1.2,3.2,.34],[-1,3.9,.34],[-2.6,4.2,.3]].map(p=>[p[0]*k,p[1]*k,p[2]*z*k]),.08*k,F)}
  if(!y)for(const z of Z2)cone(b,G,[.45,1.3,.4],[.95,1.3,z*.96],[z*.8,0,.3]);
  if(!NT){const t=u.tail[7],g=grp(t,[-.5,.05,0]);g.scale.setScalar(y?.5:.75);ZIG(g,[[0,0,0],[-.5,.65,0],[-.75,.15,0],[-1.5,.95,0],[-1.7,.35,0],[-2.6,1.1,0]],.24,G);ZIG(g,[[0,0,.16],[-.5,.65,.16],[-.75,.15,.16],[-1.5,.95,.16],[-1.7,.35,.16],[-2.6,1.1,.16]],.08,F);glow(g,f,3,[-1.3,.5,0],.55)}}
function rebirth(o,sk){const u=o.userData,b=u.body,h=u.head,G=GO(),D=GD(),f=SKIN[sk][4],F=lit(f,1.7),W=lit('#ffffff',1.4);
  // 밝은 판을 진짜 금속 금으로
  const hs=new T.Color(tone(SKIN[sk][2],0,0,-.05)).getHexString();o.traverse(m=>{if(m.isMesh&&m.material.color?.getHexString()==hs)m.material=G});
  const zig=(g,pts,t,m)=>{for(let i=1;i<pts.length;i++){const a=new T.Vector3(...pts[i-1]),c=new T.Vector3(...pts[i]),d=c.clone().sub(a),e=part(g,BOX,m,[d.length()+t*.6,t,t],a.clone().add(c).multiplyScalar(.5).toArray());e.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),d.normalize());e.castShadow=false}};
  // 금 가슴 갑옷과 보석 심장
  box(b,G,[.2,1.15,1.2],[1.86,.2,0],[0,0,-.12]);box(b,D,[.24,.16,1.3],[1.86,.74,0],[0,0,-.12]);part(b,OCT,F,[.6,.8,.7],[2.02,.24,0]);glow(b,f,2.6,[2.15,.24,0],sk=='sky'?.28:.6);
  for(const z of Z2){cone(b,G,[.55,1.7,.5],[.95,1.4,z*1.0],[z*.8,0,.3]);cone(b,D,[.4,1.2,.38],[.5,1.3,z*.98],[z*.9,0,.55])}
  u.legs.forEach((g,i)=>{const q=!(i%2);box(g,G,[.7,.3,.7],[q?0:-.1,-1.4,0],[0,0,q?.1:-.35]);part(g,OCT,F,[.22,.28,.22],[q?.38:.26,-1.4,0]);for(const k of[-.26,0,.26])cone(g,G,[.27,.62,.27],[(q?.16:.12)+.98,q?-1.9:-2,k],[0,0,-PI/2-.25])});
  if(sk=='storm'){ // 번개: 갈라진 황금 뿔, 등을 타고 흐르는 전기, 번개 꼬리
    for(const z of Z2){const k=grp(h,[-.3,.62,z*.34],[z*-.35,0,.75]);let a=k;[[.42,.9,0],[.34,.8,-.8],[.26,.8,.9],[.2,.9,-.9]].forEach(([w,l,r],i)=>{const g=grp(a,[0,i?.72:0,0],[0,0,r]);box(g,i%2?D:G,[w,l,w*.8],[0,l*.45,0]);a=g});cone(a,F,[.24,.9,.2],[0,1.15,0]);
      zig(b,[[1.6,.7,z*.95],[1.05,.2,z*1.02],[.75,.55,z*.86],[.1,-.1,z*.8],[-.2,.35,z*.78],[-.95,-.15,z*.92],[-1.4,.4,z*.72]],.075,F);
      zig(u.wings[z>0?1:0],[[0,.2,z*.24],[-.5,1.5,z*.3],[-.2,2.2,z*.34],[-1.2,3.2,z*.34],[-1,3.9,z*.34],[-2.6,4.2,z*.3],[-3,4.9,z*.26]],.09,F);zig(u.wings[z>0?1:0],[[-1.7,4.3,z*.24],[-2.4,3.1,z*.24],[-2,2.4,z*.24],[-3,1.3,z*.24]],.07,F)}
    for(let i=0;i<5;i++)part(b,OCT,F,[.34,1.5-i*.16,.3],[1.05-i*.56,1.72-i*.08,0],[0,0,.4]);if(!NT){const t=u.tail[7];zig(t,[[-.6,.1,0],[-1.1,.75,0],[-1.35,.25,0],[-2.1,1.05,0],[-2.3,.45,0],[-3.2,1.2,0]],.24,G);zig(t,[[-.6,.1,.16],[-1.1,.75,.16],[-1.35,.25,.16],[-2.1,1.05,.16],[-2.3,.45,.16],[-3.2,1.2,.16]],.08,F);glow(t,f,3.4,[-1.8,.6,0],.6)}glow(b,f,11,[-.4,2,-1.2],.28)}
  if(sk=='magma'){ // 용암: 갈라진 틈의 불, 등의 화산, 불타는 갈기, 철퇴 꼬리
    for(const z of Z2){for(const p of[[[1.7,.5,.94],[1.2,.1,1.04],[1.4,-.4,.88]],[[.6,.5,.76],[.2,.1,.74],[.35,-.4,.72],[-.1,-.6,.68]],[[-.5,.5,.76],[-.9,.15,.9],[-.7,-.3,.8],[-1.3,-.5,.7]]])zig(b,p.map(q=>[q[0],q[1],q[2]*z]),.1,F);
      const k=grp(h,[-.34,.6,z*.36],[z*-.3,0,.95]);box(k,D,[.56,.4,.56],[0,.1,0]);let a=k;for(let i=0;i<4;i++){const g=grp(a,[0,i?.5:.25,0],[0,0,-.38]);box(g,i%2?D:G,[.46-i*.08,.56,.46-i*.08],[0,.25,0]);a=g}cone(a,F,[.24,.8,.24],[0,.85,0]);for(let i=0;i<3;i++)cone(h,i%2?G:F,[.26,1-i*.2,.2],[-.62,.25-i*.3,z*(.6-.04*i)],[z*.6,0,1.4+i*.2])}
    for(let i=0;i<4;i++){const x=1-i*.66,s=1-i*.12;for(let j=0;j<3;j++)box(b,mat(j%2?'#100c0f':'#3a2c30'),[(.8-j*.2)*s,.26,(.86-j*.2)*s],[x,1.08+j*.24,0]);cone(b,F,[.42*s,1*s,.42*s],[x,2.05,0]);cone(b,lit('#ffe07a',2),[.22*s,.6*s,.22*s],[x,1.95,0]);glow(b,'#ff5a14',2.6*s,[x,2.1,0],.55)}
    u.neck.forEach((g,i)=>{cone(g,F,[.34,1.1-i*.1,.3],[-.62,.72,0],[0,0,.9]);for(const z of Z2)box(g,F,[.36,.07,.06],[.1,.1,z*(.6-i*.06)],[0,0,.5])});
    const t=u.tail[7];part(t,new T.IcosahedronGeometry(1,0),mat('#241a1d'),[.72,.72,.72],[-1.3,.05,0]);for(let i=0;i<9;i++){const a=i*2.4,y=1-i/4;const r=Math.sqrt(Math.max(0,1-y*y)),v=new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r),e=cone(t,i%2?G:F,[.34,.8,.34],[-1.3+v.x*.86,.05+v.y*.86,v.z*.86]);e.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v)}glow(t,'#ff5a14',3.6,[-1.3,.05,0],.7);glow(b,'#ff4a10',11,[-.3,1.6,-1.2],.26)}
  if(sk=='sky'){ // 천룡: 날개 두 쌍, 태양 후광, 긴 수염, 비취 등줄기
    u.w2=Z2.map(z=>{const g=wing(b,[-.75,.7,z*.62],z,.92,['#ffc428','#c07a10','#ffe08a',,'#fff3cf']);g.rotation.set(z*1.15,z*-.1,-.35);return g});
    const s=grp(h,[-.75,.35,0]);for(let i=0;i<20;i++){const a=i/20*PI*2;box(s,G,[.12,.5,.16],[0,Math.cos(a)*1.55,Math.sin(a)*1.55],[a,0,0]);if(i%2==0)cone(s,i%4?D:G,[.26,i%4?.75:1.25,.3],[0,Math.cos(a)*(i%4?2.05:2.3),Math.sin(a)*(i%4?2.05:2.3)],[a,0,0]);else part(s,OCT,lit(['#38d4ff','#ff5a8a','#5affa8'][i%3],1.5),[.2,.24,.2],[.05,Math.cos(a)*1.85,Math.sin(a)*1.85])}glow(s,'#ffd86a',5.5,[-.5,0,0],.35);
    for(const z of Z2){const k=grp(h,[-.2,.6,z*.3],[z*-.3,0,.35]);let a=k;for(let i=0;i<4;i++){const g=grp(a,[0,i?.55:0,0],[0,0,i?.3:0]);box(g,G,[.36-i*.06,.6,.36-i*.06],[0,.3,0]);if(i==1||i==2)cone(g,G,[.2,.7,.2],[.2,.45,0],[0,0,-1]);a=g}cone(a,G,[.2,.7,.2],[0,.85,0]);
      let q=grp(h,[1.55,.02,z*.36]);for(let i=0;i<7;i++){const g=grp(q,i?[.3,0,0]:[0,0,0],[0,z*(i?.12:-.9),i<3?-.18:.22]);box(g,i%2?D:G,[.34,.1-i*.008,.1-i*.008],[.15,0,0]);q=g}}
    for(let i=0;i<6;i++)part(b,OCT,lit(['#38ffc0','#38d4ff','#8a7aff'][i%3],1.1),[.3,1.35-i*.12,.28],[1.1-i*.52,1.68-i*.06,0],[0,0,.4]);u.neck.forEach((g,i)=>part(g,OCT,lit(['#38d4ff','#38ffc0'][i%2],1.1),[.24,.8,.22],[-.58,.7,0],[0,0,.9]));
    const t=u.tail[7];for(let i=0;i<7;i++){const a=(i-3)*.36;cone(t,i%2?D:G,[.34,1.7-Math.abs(i-3)*.22,.12],[-.8-Math.cos(a)*.8,Math.sin(a)*.95,0],[0,0,PI/2-a])}part(t,OCT,lit('#38d4ff',1.5),[.5,.5,.4],[-.85,0,0]);glow(b,'#ffe9a0',10,[-.4,1.6,-1.9],.16)}}
const SC=[.72,.6,.66,.5,.74,.86];
function dragon(e,on=[]){e=Math.max(0,Math.min(5,e));const sk=on.find(x=>SKIN[x])||'red',o=(GW=on.includes('gwing'),RW=!GW&&e>2&&REB.includes(sk)?sk:'',e==0)?egg(sk):e<3?pup(sk,e):adult(sk,e);o.scale.setScalar(SC[e]);o.userData.e=e;o.userData.t=Math.random()*9;if(REB.includes(sk)){NT=on.includes('gtail');e==5?rebirth(o,sk):sk=='storm'&&stormUp(o,e)}if(e){deco(o,on);gold(o,on);treasure(o,on)}return o}
const pose0=pose;
function posed(o,t,atk=0,fly=0){const u=o.userData;t+=u.t||0;if(u.egg){const k=Math.max(0,Math.sin(t*.9)-.55)*2.2;u.egg.rotation.z=Math.sin(t*17)*.07*k;u.egg.position.y=.12+Math.abs(Math.sin(t*8.5))*.05*k;return}pose0(o,t,atk,fly);if(u.w2)u.w2.forEach((g,i)=>{const z=i?1:-1,w=Math.sin(t*(fly?5.5:2.2)-1);g.rotation.x=z*(fly?.95+w*.55:1.0+w*.06)});if(u.cloth)u.cloth.forEach((g,i)=>g.rotation.set(0,Math.sin(t*5-i*.7)*.25,fly?.05:.32-i*.1));if(u.orb){u.orb.rotation.y=t*.8;u.orb.position.y=u.oy+Math.sin(t*2)*.06}if(u.flag)u.flag.forEach((g,i)=>g.rotation.y=(i?.0:.25)+Math.sin(t*4-i*.8)*.24);if(u.cf)u.cf.children.forEach((g,i)=>g.scale.y=.42*(1+Math.sin(t*12+i*2)*.25))}

/* ================= 주인공: 이병부터 원수까지 ================= */
const STAR=(()=>{const s=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.42:1,a=i*PI/5;s[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}const g=new T.ExtrudeGeometry(s,{depth:.35,bevelEnabled:false});g.translate(0,0,-.17);return g})();
function man(o){ // 몸 뼈대: 오른쪽(+x)을 본다
  const root=new T.Group(),u=root.userData,S=mat('#e9b183'),S2=mat('#cf9268'),H=mat('#2a1a14');u.t=0;
  const b=grp(root,[0,1,0]);u.body=b;u.h=grp(b,[0,.92,0]);u.a=Z2.map(z=>grp(b,[0,.74,z*.55]));u.l=Z2.map(z=>grp(b,[0,0,z*.2]));u.f=u.a.map(g=>grp(g,[0,-.36,0]));
  const h=u.h;box(h,S,[.6,.58,.58],[0,.32,0]);box(h,S2,[.3,.12,.32],[0,.02,0]);for(const z of Z2){box(h,mat('#ffffff'),[.03,.13,.14],[.295,.34,z*.145]);box(h,mat(o.eye),[.036,.13,.08],[.297,.34,z*.125]);box(h,mat('#0d0a10'),[.04,.08,.04],[.298,.335,z*.125]);box(h,H,[.05,.05,.18],[.3,.45,z*.15],[z*(o.brow||0),0,0]);box(h,S2,[.12,.15,.05],[-.02,.3,z*.31])}box(h,S2,[.05,.08,.08],[.31,.24,0]);box(h,mat('#9a4a3a'),[.03,.03,.17],[.295,.13,0]);
  return{root,u,b,h,S,S2,H}}

/* 병(이병~병장): 군복 */
function soldier(r){const {root,u,b,h,S,H}=man({eye:'#5a3a20',brow:.08}),A=mat(['#66803f','#5f7a3c','#567238','#4e6a34'][r]),D=mat('#42562a'),L=mat('#7f9a52'),E=mat('#3a2417'),E2=mat('#5c3a22'),G=mat('#f0c040',{m:.4}),Y=lit('#ffd23a',.8),VV=mat('#3c4a2c');u.kind='recruit';
  box(b,A,[.42,.84,.78],[0,.44,0]);box(b,D,[.03,.8,.07],[.22,.44,0]);for(let i=0;i<4;i++)box(b,G,[.03,.045,.045],[.24,.74-i*.18,0]);
  for(const z of Z2){box(b,L,[.06,.24,.24],[.22,.56,z*.21]);box(b,D,[.075,.09,.27],[.225,.66,z*.21]);box(b,D,[.2,.16,.2],[.1,.85,z*.17]);box(b,E2,[.12,.2,.17],[.24,.07,z*.26]);box(b,E,[.13,.07,.18],[.245,.15,z*.26]);if(r>0)box(b,E,[.06,.8,.07],[.2,.5,z*.32])}
  box(b,E,[.46,.11,.82],[0,.04,0]);box(b,G,[.05,.13,.16],[.23,.04,0]);
  if(r>1){box(b,VV,[.5,.52,.7],[0,.5,0]);for(const z of[-.22,0,.22]){box(b,E2,[.12,.24,.18],[.28,.38,z]);box(b,VV,[.14,.09,.2],[.285,.47,z])}for(const z of Z2)box(b,VV,[.48,.1,.14],[0,.82,z*.25])}
  for(let i=0;i<=r;i++)box(b,Y,[.03,.035,.18],[r>1?.27:.26,.72-i*.055,-.2]);
  if(r>0){box(b,mat('#77592f'),[.28,.6,.62],[-.34,.46,0]);box(b,E2,[.3,.16,.64],[-.35,.72,0]);box(b,D,[.24,.2,.78],[-.34,.88,0]);for(const z of Z2)box(b,E,[.27,.22,.05],[-.34,.88,z*.22])}
  if(r==3){box(b,mat('#c8342a'),[.46,.16,.6],[0,.87,0]);box(b,mat('#c8342a'),[.08,.3,.16],[.27,.72,.06],[0,0,.1]);box(b,D,[.12,.34,.2],[-.52,.5,.2]);box(b,mat('#1c1c1c'),[.03,.9,.03],[-.52,1.05,.26])}
  u.a.forEach((g,i)=>{const z=i?1:-1;box(g,A,[.3,.42,.28],[0,-.12,0]);box(g,L,[.33,.12,.3],[0,.06,0]);box(g,D,[.2,.05+.06*(r+1),.03],[0,-.1,z*.15]);for(let k=0;k<=r;k++)box(g,Y,[.13,.03,.035],[0,-.1+(k-r/2)*.055,z*.155]);const f=u.f[i];box(f,A,[.27,.32,.26],[0,-.1,0]);box(f,D,[.3,.09,.29],[0,-.25,0]);box(f,r>1?E2:S,[.23,.19,.2],[0,-.38,0])});
  u.l.forEach(g=>{box(g,D,[.36,.54,.34],[0,-.24,0]);if(r>0)box(g,A,[.1,.2,.26],[.17,-.44,0]);box(g,D,[.33,.3,.31],[0,-.58,0]);box(g,E,[.38,.32,.36],[0,-.78,0]);box(g,E,[.52,.15,.38],[.07,-.92,0]);box(g,E2,[.03,.2,.14],[.2,-.75,0])});
  box(h,H,[.5,.12,.62],[-.07,.6,0]);box(h,H,[.12,.36,.62],[-.27,.42,0]);for(const z of Z2)box(h,H,[.3,.16,.04],[-.06,.5,z*.3]);
  if(r==0){box(h,H,[.66,.14,.66],[-.02,.68,0]);box(h,H,[.5,.1,.5],[-.05,.78,0]);for(const z of[-.2,0,.2])box(h,H,[.08,.13+.05*(z==0),.17],[.31,.58,z])}
  else if(r<3){box(h,A,[.68,.16,.68],[-.02,.68,0]);box(h,L,[.6,.08,.6],[-.03,.79,0]);box(h,D,[.7,.06,.7],[-.02,.6,0]);box(h,D,[.28,.05,.6],[.42,.585,0],[0,0,-.14]);for(let i=0;i<=r;i++)box(h,Y,[.03,.03,.18],[.33,.74-i*.05,0])}
  else{const C=mat('#55703a'),C2=mat('#3d5328');box(h,C,[.74,.2,.76],[-.02,.66,0]);box(h,C,[.62,.16,.64],[-.03,.82,0]);box(h,C2,[.86,.07,.86],[0,.57,0]);box(h,C2,[.22,.12,.3],[.24,.76,.16]);box(h,C2,[.3,.13,.2],[-.2,.72,.31]);box(h,E,[.76,.05,.78],[-.02,.62,0]);for(let i=0;i<4;i++)box(h,Y,[.03,.025,.18],[.36,.76-i*.045,0]);for(const z of Z2)box(h,E,[.05,.4,.04],[.12,.36,z*.31])}
  if(r==2){const s=grp(u.f[1],[0,-.38,0]);u.sw=s;box(s,E2,[.06,1.9,.06],[0,.25,0]);box(s,G,[.1,.12,.1],[0,1.24,0]);box(s,A,[.03,.42,.6],[0,.95,.32]);box(s,L,[.035,.14,.6],[0,.95,.32])}
  root.scale.setScalar(.7+r*.008);return root}
/* 계급장: 화면의 계급장 그림(badge)과 모양, 개수, 색이 같다. +x 를 본다. p 위치, s 크기, plate 바탕판 */
function insig(g,r,p,s=1,plate=0){const q=grp(g,p),G=lit('#ffb81e',.4),V=lit('#e6eefc',.45);q.scale.setScalar(s);
  if(plate){box(q,mat('#ffcb3a',{m:.4}),[.04,.42,.5],[-.03,0,0]);box(q,mat(r<8?'#1d3f45':r<15?'#1c2f78':'#7a1422'),[.05,.36,.44],[-.025,0,0])}
  if(r<8){const n=Math.min(3,r-3),o=r==7?-.05:0;for(let k=0;k<n;k++)for(const z of Z2)box(q,G,[.045,.05,.21],[.015,o-(k-(n-1)/2)*.1,z*.085],[z*-.5,0,0]);if(r==7)part(q,STAR,G,[.075,.075,.1],[.02,.145,0],[0,PI/2,0])}
  else if(r<12){const n=r==8?1:r-8;for(let k=0;k<n;k++)part(q,OCT,r==8?G:V,[.07,.25,.125*(n<3?1.15:1)],[.01,0,(k-(n-1)/2)*.148])}
  else if(r<15){const n=r-11,t=[1.25,.95,.72][n-1];for(let k=0;k<n;k++){const f=grp(q,[.01,0,(k-(n-1)/2)*[0,.21,.152][n-1]]);f.scale.setScalar(t);for(let i=0;i<8;i++){const a=i*PI/4;part(f,OCT,V,[.05,.085,.055],[0,Math.cos(a)*.066,Math.sin(a)*.066],[a,0,0])}box(f,lit('#e8452f',.8),[.06,.025,.05],[.012,.0125,0]);box(f,lit('#2a62c9',.8),[.06,.025,.05],[.012,-.0125,0])}}
  else{const n=r-14,t=[.13,.1,.075,.058,.062][n-1];for(let k=0;k<n;k++){const a=k*PI*.4;part(q,STAR,n==5?G:V,[t,t,.12],n==5?[.02,Math.cos(a)*.105,-Math.sin(a)*.105]:[.02,0,(k-(n-1)/2)*[0,.2,.147,.11][n-1]],[0,PI/2,0])}}
  return q}
/* 하사 이상: 갑옷 */
function knight(c){const {root,u,b,h,S,H}=man({eye:c.eye||'#5a3a20',brow:c.brow??-.06}),A=mat(c.p,{m:c.pm??.5}),L=mat(c.p2,{m:c.pm??.5}),D=mat(c.c),D2=mat(c.cd||c.c),G=mat(c.t||'#ffcb3a',{m:.4}),G2=mat(c.t2||'#b87a18',{m:.4}),X=mat(c.x||'#8c1220'),X2=mat(c.x2||'#5a0a16'),F=lit(c.f||'#ffd23a',1.4),W=mat('#efe8de'),SV=mat('#e4ecf4',{m:.2}),E=mat('#4a2c1a');u.kind=['great','sword','sabre'].includes(c.w)?'marshal':'knight';
  box(b,D,[.46,.86,.8],[0,.44,0]);
  if(c.a>0){for(const z of Z2){box(b,A,[.16,.42,.42],[.25,.62,z*.2],[0,z*-.22,0]);box(b,G,[.17,.06,.43],[.26,.84,z*.2],[0,z*-.22,0]);box(b,G,[.17,.05,.4],[.255,.41,z*.19],[0,z*-.22,0])}box(b,A,[.12,.56,.74],[-.22,.58,0]);if(c.a>1)for(let i=0;i<2;i++)box(b,i?A:L,[.12,.13,.5-i*.06],[.23,.32-i*.13,0]);}
  else{box(b,G,[.03,.8,.06],[.24,.44,0]);for(const z of Z2)for(let i=0;i<3;i++)box(b,G,[.03,.06,.06],[.24,.7-i*.2,z*.16])}
  {const g=insig(b,c.r,[c.a>2?.4:c.a?.38:.27,.64,c.a>2?-.17:-.21],c.a>2?1.12:.95,1);g.rotation.y=c.a?.2:0}
  box(b,c.a>1?G:E,[.52,.13,.86],[0,.05,0]);box(b,G2,[.1,.24,.26],[.26,.04,0]);if(c.a>2)part(b,OCT,F,[.14,.16,.1],[.33,.05,0]);
  if(c.a>1)for(const z of Z2){box(b,X,[.08,.42,.24],[.25,-.2,z*.26],[0,0,.12]);box(b,G,[.09,.06,.26],[.28,-.4,z*.26],[0,0,.12]);box(b,A,[.4,.36,.08],[0,-.14,z*.43],[z*-.2,0,0]);box(b,G,[.42,.06,.09],[0,-.32,z*.47],[z*-.2,0,0])}
  u.a.forEach((g,i)=>{const z=i?1:-1;for(let k=0;k<c.pn;k++){box(g,k%2?L:A,[.62-k*.09,.17,.5-k*.03],[0,.2-k*.16,z*(.08+k*.05)],[z*.34,0,0]);box(g,G,[.64-k*.09,.05,.08],[0,.1-k*.16,z*(.33+k*.05)],[z*.34,0,0])}if(!c.pn){box(g,G,[.34,.08,.32],[0,.12,0])}if(c.pk)cone(g,G,[.2,.55*c.pk,.2],[0,.3+.16*c.pk,z*.2],[z*.5,0,0]);box(g,D,[.3,.44,.28],[0,-.14,0]);const f=u.f[i];if(c.a>0){box(f,A,[.34,.34,.32],[0,-.1,0]);box(f,G,[.36,.07,.34],[0,.04,0]);box(f,G,[.36,.05,.34],[0,-.25,0])}else{box(f,D,[.28,.32,.27],[0,-.1,0]);box(f,G,[.31,.07,.3],[0,-.24,0])}box(f,c.a>0?D2:mat('#f0ece4'),[.25,.2,.23],[0,-.37,0]);if(c.a>2)cone(f,G2,[.16,.34,.14],[-.2,-.02,0],[0,0,1.1])});
  if(c.fur){for(let i=-2;i<3;i++)box(b,W,[.34,.2,.25],[-.14+(i%2?.04:0),.9-Math.abs(i)*.03,i*.23],[0,i*.2,0]);for(const z of Z2)box(b,W,[.2,.18,.2],[.12,.88,z*.38])}else if(c.a)box(b,G,[.44,.1,.5],[0,.88,0]);
  u.l.forEach(g=>{box(g,D2,[.36,.5,.34],[0,-.24,0]);if(c.a>1)box(g,A,[.14,.36,.36],[.15,-.22,0]);if(c.a>0){box(g,A,[.4,.42,.38],[0,-.68,0]);box(g,G,[.42,.06,.4],[0,-.48,0]);if(c.a>1)cone(g,G,[.26,.3,.26],[.2,-.42,0],[0,0,-1.2]);box(g,G2,[.06,.36,.08],[.21,-.68,0]);box(g,A,[.56,.17,.4],[.08,-.91,0]);if(c.a>2)cone(g,G,[.3,.26,.36],[.42,-.92,0],[0,0,-PI/2])}else{box(g,mat('#1c1418'),[.4,.46,.37],[0,-.68,0]);box(g,G,[.42,.05,.39],[0,-.46,0]);box(g,mat('#1c1418'),[.54,.16,.39],[.07,-.92,0])}});
  if(c.k){let q=grp(b,[-.29,.86,0]);u.cape=[];for(let i=0;i<c.k;i++){const g=i?grp(q,[0,-.36,0]):q,w=.9+i*.12;box(g,X,[.07,.38,w],[0,-.18,0]);box(g,X2,[.04,.38,w-.1],[.05,-.18,0]);if(c.a>1)for(const z of Z2)box(g,G,[.09,.38,.06],[0,-.18,z*w/2]);if(i==c.k-1)box(g,G,[.1,.1,w+.06],[0,-.35,0]);if(i==2)part(g,STAR,G,[.2,.2,.12],[-.05,-.16,0],[0,PI/2,0]);u.cape.push(g);q=g}}
  // 머리에 쓴 것
  box(h,H,[.14,.34,.56],[-.25,.24,0]);const cr=(n,y=0)=>{for(let i=0;i<n;i++)box(h,mat(i%2?c.r2:c.r1),[.17,.34-Math.abs(i-1.5)*.04,.13],[.2-i*.15,.98+y-Math.max(0,i-1)*.05,0],[0,0,.12*i])};
  if(c.h=='kettle'){box(h,H,[.5,.12,.62],[-.07,.56,0]);box(h,A,[.7,.18,.7],[-.02,.68,0]);box(h,A,[.52,.12,.52],[-.03,.82,0]);box(h,L,[.94,.07,.94],[0,.6,0]);box(h,G,[.72,.06,.72],[-.02,.64,0]);insig(h,c.r,[.34,.74,0],.62);if(c.v){box(h,G,[.1,.16,.12],[-.02,.94,0]);for(const z of Z2)box(h,A,[.3,.34,.06],[-.04,.36,z*.32])}}
  if(c.h=='beret'){const Q=mat(c.r1);box(h,H,[.62,.12,.62],[-.02,.58,0]);for(const z of[-.18,.06,.24])box(h,H,[.07,.14,.16],[.3,.54,z]);box(h,mat('#17121a'),[.68,.08,.68],[-.02,.64,0]);box(h,Q,[.74,.13,.8],[-.04,.74,.06],[.1,0,0]);box(h,Q,[.5,.08,.56],[-.05,.84,.04],[.1,0,0]);insig(h,c.r,[.36,c.gg?.76:.74,0],c.gg?.62:.8);if(c.gg){box(h,E,[.72,.08,.72],[-.02,.62,0]);for(const z of Z2){box(h,G,[.12,.2,.24],[.34,.62,z*.15]);box(h,lit('#3ad8ff',1.2),[.13,.13,.17],[.35,.62,z*.15])}}}
  if(['crest','wing','horn'].includes(c.h)){box(h,A,[.7,.22,.68],[-.02,.68,0]);box(h,L,[.5,.12,.5],[-.05,.82,0]);box(h,A,[.26,.56,.68],[-.24,.42,0]);for(const z of Z2){box(h,A,[.34,.4,.07],[.02,.32,z*.335]);box(h,G,[.06,.44,.09],[.2,.3,z*.335]);box(h,G,[.1,.1,.32],[.33,.6,z*.17],[z*-.3,0,0]);
    if(c.h=='wing')for(let i=0;i<4;i++)box(h,i%2?W:mat('#d8e4f2'),[.34-i*.04,.13,.06],[-.12-i*.08,.56+i*.12,z*(.4+i*.03)],[0,z*.15,-.5]);
    if(c.h=='horn'){const s=c.hs||1,k=grp(h,[-.02,.72,z*.34],[z*.62,0,.1]);k.scale.setScalar(s);box(k,G2,[.24,.18,.24],[0,.02,0]);box(k,W,[.17,.36,.17],[0,.24,0]);const q=grp(k,[0,.38,0],[z*-.72,0,0]);cone(q,c.hf?F:W,[.2,.78,.2],[0,.34,0])}}insig(h,c.r,[.345,.72,0],.8);if(c.r1)cr(5)}
  if(c.st){u.st=grp(b,[-.42,1.45,0]);for(let i=0;i<c.st;i++){const a=(i-(c.st-1)/2)*.5;part(u.st,STAR,lit('#ffd24a',1.1),[.13,.13,.12],[0,Math.cos(a)*.82,Math.sin(a)*.95],[0,PI/2,0])}}
  if(c.ws)u.vw=Z2.map(z=>{const g=grp(b,[-.34,.72,z*.16]);for(let i=0;i<4;i++)box(g,i%2?lit(c.f,1):lit(tone(c.f,0,0,.14),1),[.05,.15,(1.0-i*.2)*c.ws],[-.02*i,.34-i*.19,z*(.5-i*.1)*c.ws],[z*-(.5-i*.12),0,0]);return g});
  // 무기
  if(c.w){const s=grp(u.f[1],[0,-.38,0]);u.sw=s;
    if(c.w=='spear'||c.w=='axe'||c.w=='banner'){box(s,E,[.065,2.1,.065],[0,.32,0]);box(s,G,[.1,.1,.1],[0,1.28,0]);cone(s,SV,[.16,.42,.16],[0,1.54,0]);if(c.w=='axe'){box(s,A,[.05,.42,.34],[0,1.08,.2]);box(s,SV,[.055,.52,.07],[0,1.08,.4]);cone(s,A,[.1,.32,.18],[0,1.08,-.18],[-PI/2,0,0])}if(c.w=='banner'){box(s,X,[.03,.62,.62],[0,.92,.35]);box(s,G,[.035,.06,.64],[0,.62,.35]);part(s,STAR,G,[.15,.15,.1],[.03,.94,.35],[0,PI/2,0])}}
    else{const g=c.w=='great'?1:c.w=='sword'?.86:.62,w=c.w=='sabre'?.12:.28*g+.02;box(s,E,[.09,.44*Math.max(.7,g),.09],[0,.1,0]);part(s,OCT,F,[.16*g,.18,.16*g],[0,.36*g+.04,0]);box(s,G,[.15,.12,.72*g],[0,-.16,0]);if(g>.7)for(const z of Z2)cone(s,G,[.16,.3,.14],[0,-.12,z*.44*g],[z*1.25,0,0]);box(s,SV,[.08*g+.01,1.02,w],[0,-.72,0]);if(c.w=='sabre')s.scale.set(1,.86,1);if(c.w!='sabre')box(s,F,[.1,.92,.08],[0,-.68,0]);cone(s,SV,[.12*g,.34,w*1.5],[0,-1.38,0],[PI,PI/4,0])}}
  root.scale.setScalar(c.s||.8);return root}
const NC={p:'#75889f',p2:'#93a6bc',c:'#2c5273',cd:'#1f3c58',x:'#285a9a',x2:'#1a3c6c',f:'#ffd23a'},OF={p:'#b4c0d0',p2:'#d2dcea',c:'#26367c',cd:'#182352',x:'#b02632',x2:'#6e141e',f:'#f4f8ff',eye:'#3a5a9a'},FO={p:'#e2e8f2',p2:'#ffffff',pm:.25,c:'#2a4488',cd:'#1c2e60',x:'#1f58c8',x2:'#123a8a',f:'#4ae0ff',eye:'#2a6ad8',h:'wing',a:3},GN={p:'#8a2030',p2:'#a83444',c:'#241420',cd:'#180d16',x:'#3a1a2a',x2:'#200e18',f:'#ff8a2a',eye:'#2a6ad8',brow:-.12,h:'horn',a:3,fur:1};
const KN=[
{...NC,a:1,pn:0,h:'kettle',w:'spear',b:1,s:.735},{...NC,a:1,pn:1,h:'kettle',v:1,w:'axe',b:2,s:.74},{...NC,a:2,pn:1,h:'crest',r1:'#2a7ae0',r2:'#1a52a4',w:'axe',b:3,s:.745},{...NC,a:2,pn:2,h:'crest',r1:'#e03a2e',r2:'#a0201c',k:3,w:'banner',b:4,s:.75},
{...NC,p:'#7a6ab0',p2:'#9a8ad0',c:'#46307c',cd:'#2c1e54',x:'#5a3a9a',x2:'#3a2468',a:0,pn:0,h:'beret',r1:'#5a34a0',gg:1,k:3,w:'sabre',b:1,s:.755},
{...OF,a:0,pn:0,h:'beret',r1:'#b02632',k:3,w:'sabre',b:1,s:.76},{...OF,a:1,pn:1,h:'crest',r1:'#f0f4fa',r2:'#c4ceda',k:4,w:'sabre',b:2,s:.765},{...OF,a:2,pn:2,h:'wing',k:4,w:'sword',b:3,s:.77},
{...FO,pn:2,k:4,w:'sword',s:.775},{...FO,pn:3,k:5,w:'sword',r1:'#2a7ae0',r2:'#1a52a4',s:.78},{...FO,pn:3,pk:.8,k:5,w:'great',r1:'#4ae0ff',r2:'#2a9ae0',ws:1,s:.785},
{...GN,pn:2,k:4,w:'sword',hs:.7,st:1,s:.785},{...GN,p:'#7a1c2c',p2:'#982c3e',pn:3,k:5,w:'sword',hs:.8,st:2,s:.79},{...GN,p:'#4e2438',p2:'#6c3450',x:'#8c1220',x2:'#5a0a16',pn:3,pk:.8,k:5,w:'great',hs:.9,st:3,r1:'#ff8a2a',r2:'#c0501a',s:.795},{...GN,p:'#3e2c40',p2:'#5c4460',x:'#8c1220',x2:'#5a0a16',pn:3,pk:1,k:5,w:'great',hs:.95,hf:1,st:4,r1:'#e0301f',r2:'#8c1220',f:'#ff6a1a',s:.8},
{p:'#3a3648',p2:'#5a566e',pm:.55,c:'#1a1722',cd:'#1a1722',x:'#8c1220',x2:'#5a0a16',f:'#ff6a1a',eye:'#2a6ad8',brow:-.14,a:3,pn:3,pk:1,h:'horn',r1:'#8c1220',r2:'#5a0a16',fur:1,k:5,w:'great',st:5,ws:1.15,s:.82}];
const hero=(r,on=[])=>{const o=r<4?soldier(r):knight({...KN[r-4],r});{const u=o.userData,m=mat(r<4?'#e9b183':'#f4f0e8'),m2=mat(r<4?'#cf9268':'#d8d2c4');u.pm=u.f.map(f=>{const g=grp(f,[0,-.5,0]);box(g,m,[.08,.3,.2],[0,0,0]);box(g,m2,[.085,.12,.02],[0,-.08,.02]);box(g,m,[.075,.13,.07],[.03,.03,.12],[.5,0,0]);g.visible=false;return g})}if(on.length)gear(o,on,r);o.userData.r=r;o.userData.t=Math.random()*5;return o};
function poseMan(o,t,m=0){const u=o.userData,k=u.kind=='marshal',b=Math.sin(t*2);u.body.position.y=1+b*.01;u.h.rotation.set(0,Math.sin(t*.6)*.16,b*.015);const s=k?.12:.04;u.l.forEach((g,i)=>g.rotation.set((i?1:-1)*-s,0,0));
  u.a.forEach((g,i)=>g.rotation.set((i?1:-1)*(k?-.2:-.06),0,b*.03));u.f.forEach(g=>g.rotation.set(0,0,k?.2:.08));if(u.sw)u.sw.rotation.set(0,0,0);
  if(k&&m!=3){u.a[1].rotation.set(-.12,0,.98);u.f[1].rotation.z=.45;u.sw.rotation.set(.12,0,-1.43)}
  if(m==1){if(k){u.a[0].rotation.set(.2,0,.55);u.f[0].rotation.set(-.3,0,1.6)}else{u.a[1].rotation.set(-.72,0,2.0);u.f[1].rotation.set(1.3,0,1.05)}}
  if(m==3){u.l.forEach((g,i)=>g.rotation.set((i?1:-1)*-.55,0,1.15));u.a.forEach((g,i)=>g.rotation.set(0,0,.75));if(u.sw){u.a[1].rotation.z=2.3;u.f[1].rotation.z=.3;u.sw.rotation.z=3.4-2.6}}
  if(u.cape)u.cape.forEach((g,i)=>g.rotation.z=(i?-.03:-.16)-Math.sin(t*2.2-i*.7)*.06-(m==3?.12:0));if(u.st)u.st.children.forEach((g,i)=>g.position.x=Math.sin(t*2+i)*.03)}

// 경례: 어깨와 이마 옆을 두 마디로 이어, 팔꿈치는 옆으로 들고 손날을 챙 끝에 붙인다
const Q1=new T.Quaternion(),Q2=new T.Quaternion(),DN=new T.Vector3(0,-1,0);
function salute(u,i){const z=i?1:-1,a=u.a[i],f=u.f[i],s=1.2,A=.36*s,B=.63*s,S=new T.Vector3(0,.74,z*.55),P=new T.Vector3(.34,1.5,z*.37),D=P.clone().sub(S),d=Math.min(D.length(),(A+B)*.995),n=D.normalize(),k=(A*A-B*B+d*d)/(2*d),h=Math.sqrt(Math.max(0,A*A-k*k)),H=new T.Vector3(.35,-.25,z);H.addScaledVector(n,-H.dot(n)).normalize();
  const E=n.clone().multiplyScalar(k).addScaledVector(H,h),F=n.clone().multiplyScalar(d).sub(E);a.scale.setScalar(s);a.quaternion.copy(Q1.setFromUnitVectors(DN,E.normalize()));f.quaternion.copy(Q1.clone().invert().multiply(Q2.setFromUnitVectors(DN,F.normalize())));u.pm[i].visible=true;u.h.rotation.set(0,0,.03);u.body.rotation.z=.02;
  if(!u.sw){u.a[1-i].rotation.set(.04,0,0);u.f[1-i].rotation.set(0,0,.02)}u.l.forEach((g,k)=>g.rotation.set((k?1:-1)*-.01,0,0))}
// m: 0 서기, 1 경례, 2 공격 신호(k), 3 올라타기
function poseHero(o,t,m=0,k=0){const u=o.userData;t+=u.t||0;poseMan(o,t,m==2?0:m);const pole=u.sw&&u.kind!='marshal';
  if(pole&&m!=3){u.a[1].rotation.set(-.42,0,.42);u.f[1].rotation.z=.5;u.sw.rotation.set(.42,0,-.92)}
  for(let i=0;i<2;i++){u.a[i].scale.setScalar(1);u.pm[i].visible=false}if(u.shd)u.shd.visible=m!=1;
  if(u.sw){const h=u.f[m==1?0:1];if(u.sw.parent!=h)h.add(u.sw)}
  if(m==1){if(u.sw){if(pole){u.a[0].rotation.set(.42,0,.42);u.f[0].rotation.set(0,0,.5);u.sw.rotation.set(-.42,0,-.92)}else{u.a[0].rotation.set(.12,0,.98);u.f[0].rotation.set(0,0,.45);u.sw.rotation.set(-.12,0,-1.43)}}salute(u,1)}
  if(m==2){const q=u.sw?0:1;u.a[q].rotation.z=1.55*k+.03;u.f[q].rotation.z=.1*(1-k)+.05;u.body.rotation.z=-.07*k}else u.body.rotation.z=0;
  if(m==3&&pole){u.a[1].rotation.z=.9;u.f[1].rotation.z=.4;u.sw.rotation.z=-1.1}
  if(u.vw)u.vw.forEach((g,i)=>g.rotation.y=(i?1:-1)*(.45+Math.sin(t*2.4)*.12))}
window.CAST={dragon,pose:posed,hero,poseHero,glow,tex};
})();
