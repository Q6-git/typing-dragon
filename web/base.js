/* 우리 기지: 건물 열한 개와 장식을 단계(0 빈터 ~ 5)마다 큰 블록으로 만든다. 앞은 +z */
window.BASE=K=>{const {T,mat,lit,box,cone,part,grp,glow,OCT,PI}=K,Z2=[-1,1];
const WD=mat('#7a5230'),WD2=mat('#5c3a22'),WL=mat('#a8784a'),ST=mat('#8b8f9c'),ST2=mat('#6b6f7d'),ST3=mat('#a9adba'),OL=mat('#5f7a3c'),OL2=mat('#46602c'),OL3=mat('#7f9a52'),GD=mat('#ffc62e',{m:.5,e:'#6a3c00',i:.5}),RF=mat('#a03a2c'),RF2=mat('#7c2a22'),BL=mat('#2f5f9e'),SA=mat('#b89a62'),SA2=mat('#a08450'),WH=mat('#f0ece0'),BK=mat('#24222c'),YE=mat('#f2c230'),RD=mat('#c8302a'),WIN=lit('#ffd27a',1.2),FI=lit('#ff8a2a',1.8),CY=lit('#3ad8ff',1.4),GR=lit('#7dff5a',1.2);
const flag=(g,x,y,z,h,m=RD)=>{box(g,WD2,[.1,h,.1],[x,y+h/2,z]);const f=grp(g,[x+.05,y+h-.3,z]);for(let i=0;i<3;i++)box(f,i==1?GD:m,[.32,.5,.05],[.16+i*.3,0,0]);(g.userData.fl??=[]).push(f)};
const torch=(g,x,z,y=0)=>{box(g,WD2,[.14,.9,.14],[x,y+.45,z]);part(g,OCT,FI,[.3,.42,.3],[x,y+1.08,z]);glow(g,'#ff9a3a',1.5,[x,y+1.1,z],.55)};
const roof=(g,w,d,y,h,m,m2)=>{const n=4;for(let i=0;i<n;i++)box(g,i%2?m2:m,[w+.5,h/n+.02,(d+.5)*(1-i/n)],[0,y+h/n*(i+.5),0])};
const house=(g,w,d,h,W,R1,R2,o={})=>{box(g,ST2,[w+.25,.25,d+.25],[0,.12,0]);box(g,W,[w,h,d],[0,h/2+.2,0]);for(const x of Z2)for(const z of Z2)box(g,o.t||WD2,[.2,h+.05,.2],[x*w/2,h/2+.2,z*d/2]);roof(g,w,d,h+.2,o.r||1.1,R1,R2);box(g,o.t||WD2,[.9,1.2,.12],[0,.8,d/2+.02]);box(g,BK,[.66,1.02,.14],[0,.72,d/2+.04]);for(let f=0;f<(o.f||1);f++)for(const x of Z2){box(g,o.t||WD2,[.72,.62,.1],[x*w*.32,1.15+f*1.3,d/2+.02]);box(g,WIN,[.5,.4,.12],[x*w*.32,1.15+f*1.3,d/2+.04])}};
const pad=(g,w,d,m,m2)=>{const n=Math.round(w),k=Math.round(d);for(let i=0;i<n;i++)for(let j=0;j<k;j++)box(g,(i+j)%2?m:m2,[.98,.12,.98],[i-(n-1)/2,.05,j-(k-1)/2])};
const crate=(g,x,z,s=.6)=>{box(g,WL,[s,s,s],[x,s/2,z]);box(g,WD2,[s+.05,.09,s+.05],[x,s*.85,z]);box(g,WD2,[s+.05,.09,s+.05],[x,s*.15,z])};
const tent=(g,w,d,h,a,b)=>{for(const x of Z2)for(let i=0;i<5;i++){const k=i/5;box(g,i%2?a:b,[.24,h/5+.1,d],[x*w/2*(1-k)-x*.1,h/5*(i+.5),0],[0,0,x*Math.atan2(w/2,h)])}box(g,WD2,[.12,.12,d+.3],[0,h+.02,0]);box(g,BK,[w*.42,h*.62,.1],[0,h*.31,d/2-.1])};
const B={
house_(g,l){ // 막사
  if(l==1){tent(g,2.6,2.4,1.7,OL,OL2)}
  if(l==2){tent(g,3.4,3,2.1,OL,OL2);crate(g,2.2,1);crate(g,2.2,.3,.45);flag(g,-2.1,0,1.2,2.4)}
  if(l==3){house(g,3.8,2.8,1.8,WL,OL,OL2);crate(g,2.4,1.2);flag(g,-2.3,0,1.2,2.8)}
  if(l==4){house(g,4.2,3,2.2,ST3,RF,RF2);torch(g,-1,1.9);torch(g,1,1.9);flag(g,-2.4,0,1.4,3.2)}
  if(l==5){house(g,4.4,3.1,3.3,ST3,RF,RF2,{f:2,t:GD,r:1.4});torch(g,-1,2);torch(g,1,2);for(const x of Z2)flag(g,x*2,3.4,1.2,2.2)}},
yard(g,l){ // 연병장
  pad(g,[3,4,5,5,5][l-1],[3,3,4,4,4][l-1],SA,SA2);
  if(l>1)for(let i=0;i<3;i++)box(g,WH,[2.6,.02,.08],[0,.13,-.8+i*.8]);
  if(l>2)flag(g,-2.2,.1,-1.7,3.4);
  if(l>3){box(g,WD,[1.5,.5,.9],[1.6,.3,-1.6]);box(g,RD,[1.55,.1,.95],[1.6,.58,-1.6]);box(g,WD2,[.6,.6,.2],[1.6,.92,-1.25])}
  if(l>4){for(const x of Z2)for(const z of Z2)torch(g,x*2.4,z*1.9,.1);flag(g,2.3,.1,-1.7,3.4,BL);part(g,OCT,GD,[.5,.5,.5],[-2.2,3.75,-1.7])}},
nest(g,l){ // 용 둥지
  const r=1.7+l*.12,n=14;for(let k=0;k<(l>2?2:1);k++)for(let i=0;i<n;i++){const a=(i+k*.5)/n*PI*2;box(g,l<2?WD:l<4?(i%2?ST:ST2):(i%2?ST3:GD),[.75,.42,.5],[Math.cos(a)*r,.2+k*.36,Math.sin(a)*r*.86],[0,-a+PI/2,(i%3-1)*.12])}
  part(g,new T.CylinderGeometry(1,1,1,10),SA,[r*.96,.16,r*.82],[0,.08,0]);
  if(l==1)for(let i=0;i<5;i++)box(g,WD2,[.9,.1,.1],[Math.cos(i*1.3)*r,.5,Math.sin(i*1.3)*r*.86],[.3,i,.4]);
  if(l>1)for(const x of Z2)torch(g,x*(r+.3),1.2);
  if(l>2)for(const x of Z2){part(g,OCT,lit('#ff5a3a',.9),[.55,1.5,.55],[x*(r+.1),.9,-1.2],[0,0,-x*.25]);part(g,OCT,lit('#ff8a4a',.9),[.4,1,.4],[x*(r-.4),.7,-1.7],[0,0,-x*.4])}
  if(l>3){for(const x of Z2){box(g,ST3,[.55,3.6,.55],[x*2.2,1.8,-1.6]);box(g,GD,[.75,.25,.75],[x*2.2,3.6,-1.6])}box(g,ST3,[5.2,.5,.6],[0,3.95,-1.6]);box(g,GD,[5.4,.14,.7],[0,4.25,-1.6])}
  if(l>4){for(const x of Z2){cone(g,GD,[.4,1.3,.4],[x*2.3,4.9,-1.6],[0,0,-x*.35])}part(g,OCT,lit('#ffb02e',1.6),[.9,1.1,.9],[0,4.95,-1.6]);glow(g,'#ffb02e',5,[0,4.95,-1.5],.6)}},
cook(g,l){ // 취사장
  const pot=(x,z,s=1)=>{for(let i=0;i<4;i++)box(g,WD2,[.7*s,.14,.14],[x,.1,z],[0,i*.8,0]);part(g,OCT,FI,[.5*s,.5*s,.5*s],[x,.32*s,z]);glow(g,'#ff8a2a',2*s,[x,.5,z],.5);box(g,BK,[.8*s,.5*s,.8*s],[x,.85*s,z]);box(g,lit('#d8803a',.4),[.64*s,.04,.64*s],[x,1.11*s,z]);for(const k of Z2)box(g,WD2,[.09,1.2*s,.09],[x+k*.55*s,.6*s,z])};
  if(l<4)pot(l>2?-1:0,.9,1.1);
  if(l>1&&l<4){for(const x of Z2)for(const z of Z2)box(g,WD2,[.14,2,.14],[x*1.7,1,z*1.3]);for(let i=0;i<6;i++)box(g,i%2?WH:RD,[.62,.12,3],[-1.55+i*.62,2.05,0])}
  if(l==3){box(g,ST,[1.4,1.2,1.1],[1,.6,-.6]);box(g,FI,[.6,.5,.1],[1,.55,-.02]);box(g,ST2,[.5,2.4,.5],[1.1,1.4,-.9])}
  if(l>3){house(g,3.6,2.5,1.9,WH,RF,RF2,{t:l>4?GD:WD2});box(g,ST2,[.6,3.8,.6],[1.2,1.9,-.7]);pot(-2.3,1.5,.8);for(const x of l>4?[0,1.8]:[1.4]){box(g,WL,[1.3,.12,.6],[x,.55,2.1]);box(g,WD2,[.9,.5,.1],[x,.28,2.1]);box(g,mat('#e8a24a'),[.3,.16,.22],[x-.3,.7,2.1]);box(g,mat('#e04a3a'),[.2,.2,.2],[x+.25,.71,2.1])}}
  if(l>4){torch(g,-1,1.6);box(g,GD,[1.3,.5,.12],[0,2.4,1.36])}},
train(g,l){ // 훈련소
  const tg=(x,z,s=1)=>{[[.62,RD],[.44,WH],[.24,RD]].forEach(([r,m],i)=>{box(g,m,[r*2*s,r*1.2*s,.1],[x,1.25*s,z+i*.05]);box(g,m,[r*1.2*s,r*2*s,.1],[x,1.25*s,z+i*.05])});for(const k of Z2)box(g,WD2,[.12,1,.12],[x+k*.3*s,.45,z-.1])};
  pad(g,l>2?5:3,3,SA2,SA);tg(l>1?-1.7:0,-1,1);
  if(l>1){tg(-.2,-1.2,.8);for(let i=0;i<2;i++){for(const k of Z2)box(g,WD2,[.12,.8,.12],[k*.7+1.4,.4,.2+i*.9]);box(g,i?YE:RD,[1.5,.14,.14],[1.4,.7,.2+i*.9])}}
  if(l>2){box(g,WL,[1.8,2.4,.3],[1.4,1.2,-1.2]);for(let i=0;i<5;i++)box(g,i%2?YE:RD,[.24,.16,.16],[.8+(i*.53)%1.2,.4+i*.42,-1]);}
  if(l>3){for(const x of Z2)for(const z of Z2)box(g,WD,[.18,3.4,.18],[-1.9+x*.55,1.7,.8+z*.5]);box(g,WD,[1.5,.16,1.4],[-1.9,3.3,.8]);for(let i=0;i<5;i++)box(g,SA,[1,.07,.07],[-1.9,.6+i*.55,1.34])}
  if(l>4){for(const x of Z2)box(g,ST3,[.4,2.8,.4],[x*2.5,1.4,1.7]);box(g,GD,[5.6,.5,.45],[0,2.9,1.7]);for(const x of Z2)part(g,OCT,FI,[.4,.6,.4],[x*2.5,3.5,1.7]);part(g,OCT,GD,[.5,.6,.3],[0,3.4,1.7])}},
gas(g,l){ // 화생방 훈련장
  const haz=(w,y,z)=>{for(let i=0;i<8;i++)box(g,i%2?BK:YE,[w/8,.22,.08],[-w/2+w/8*(i+.5),y,z])},w=[2.4,2.8,3.4,3.8,4.2][l-1],h=[1.5,1.7,1.9,2.2,2.5][l-1];
  if(l==1){tent(g,2.6,2.4,1.7,mat('#6f7a3a'),mat('#565f2c'));haz(1.6,1.25,1.22)}
  else{box(g,ST2,[w+.3,.25,2.9],[0,.12,0]);box(g,ST,[w,h,2.6],[0,h/2+.2,0]);box(g,ST2,[w+.25,.3,2.85],[0,h+.3,0]);box(g,BK,[1,1.3,.12],[-.5,.85,1.31]);haz(w,h-.05,1.34);box(g,GR,[.6,.35,.1],[w*.3,1.2,1.32])}
  if(l>2){box(g,ST3,[.5,1.3,.5],[w*.32,h+1,-.6]);box(g,YE,[.58,.16,.58],[w*.32,h+1.4,-.6])}
  if(l>3)for(let i=0;i<2;i++){box(g,YE,[.6,1.3,.6],[w/2+.5,.65,-.6+i*.9]);box(g,BK,[.64,.2,.64],[w/2+.5,.8,-.6+i*.9])}
  if(l>1){const m=grp(g,[-w*.02+.5,h+.95,1]);m.scale.setScalar(.6+l*.08);box(m,BK,[.9,.9,.3],[0,0,0]);for(const x of Z2)box(m,l>4?GR:CY,[.3,.3,.1],[x*.23,.12,.17]);box(m,mat('#55596a'),[.36,.34,.3],[0,-.3,.22]);if(l>4)box(m,GD,[1,.12,.34],[0,.5,0])}
  if(l>4){for(const x of Z2)torch(g,x*1.4-.2,1.9);for(let i=0;i<3;i++)box(g,i%2?GD:ST3,[w*(.8-i*.2),.3,2.2-i*.5],[-.4,h+.6+i*.28,-.4])}},
tower(g,l){ // 망루
  const h=1.2+l*.85,S=l>2;if(S){box(g,ST2,[2.2,.4,2.2],[0,.2,0]);box(g,ST,[1.6,h,1.6],[0,h/2,0]);for(let i=0;i<Math.floor(h);i++)box(g,ST3,[1.7,.16,1.7],[0,.8+i,0]);box(g,WIN,[.4,.6,.1],[0,h*.6,.82])}else{for(const x of Z2)for(const z of Z2)box(g,WD,[.2,h,.2],[x*.7,h/2,z*.7]);for(let i=0;i<l+1;i++)box(g,WD2,[1.6,.1,.1],[0,.6+i*.8,.72],[0,0,i%2?.45:-.45])}
  box(g,S?ST3:WL,[2.2,.25,2.2],[0,h+.1,0]);for(const x of Z2)for(const z of Z2)box(g,S?ST:WD2,[.3,.6,.3],[x*.95,h+.5,z*.95]);for(const x of Z2)box(g,S?ST2:WD,[.12,.35,1.7],[x*.98,h+.4,0]);box(g,S?ST2:WD,[1.7,.35,.12],[0,h+.4,.98]);
  if(l>1){for(const x of Z2)for(const z of Z2)box(g,WD2,[.12,1.3,.12],[x*.8,h+.85,z*.8]);for(let i=0;i<3;i++)box(g,l>4?(i%2?GD:BL):i%2?RF2:RF,[2.5-i*.75,.3,2.5-i*.75],[0,h+1.6+i*.3,0])}
  const y=h+.7;part(g,OCT,l>3?CY:FI,[.5,.6,.5],[0,y,0]);glow(g,l>3?'#3ad8ff':'#ffb040',l>3?4:2.4,[0,y,0],.6);
  if(l>3){const c=grp(g,[.2,h+.5,1.1],[0,-.3,0]);box(c,BK,[.45,.45,1.2],[0,.1,.3],[-.2,0,0]);box(c,GD,[.52,.52,.14],[0,.22,.85],[-.2,0,0])}if(l>4)flag(g,0,h+2.4,0,1.6)},
hq(g,l){ // 사령부
  const w=3+l*.25,h=1.6+l*.32;box(g,ST2,[w+.6,.35,3.2],[0,.17,0]);box(g,ST,[w,h,2.5],[0,h/2+.3,0]);const n=Math.round(w/.7);for(let i=0;i<n;i++)box(g,ST3,[.38,.35,.4],[-w/2+.25+i*(w-.5)/(n-1),h+.45,1.1]);box(g,l>3?GD:WD2,[1.3,1.6,.14],[0,1.05,1.26]);box(g,BK,[.95,1.35,.16],[0,.95,1.28]);
  for(const x of Z2){box(g,WD2,[.55,.75,.1],[x*w*.31,h*.62,1.26]);box(g,WIN,[.36,.55,.12],[x*w*.31,h*.62,1.28])}
  if(l>1)for(const x of Z2){const H=h+1+l*.2;box(g,ST3,[1.1,H,1.1],[x*(w/2+.1),H/2,.7]);for(let i=0;i<3;i++)box(g,l>4?(i%2?GD:BL):i%2?RF2:RF,[1.5-i*.45,.34,1.5-i*.45],[x*(w/2+.1),H+.15+i*.34,.7])}
  if(l>2){box(g,ST,[1.8,1.7,1.6],[0,h+1.1,-.4]);box(g,WIN,[.5,.7,.1],[0,h+1.2,.42]);for(let i=0;i<3;i++)box(g,l>4?(i%2?GD:BL):i%2?RF2:RF,[2.2-i*.65,.36,2-i*.6],[0,h+2.1+i*.36,-.4])}
  flag(g,0,l>2?h+3.1:h+.4,-.4,1.8);if(l>3)for(const x of Z2)torch(g,x*1.1,2);if(l>4){part(g,OCT,CY,[.7,.9,.7],[0,h+5.3,-.4]);glow(g,'#3ad8ff',5,[0,h+5.3,-.3],.6);for(const x of Z2)box(g,RD,[.5,1.4,.08],[x*(w/2+.1),h*.62,1.28])}}};
/* ---------- 앞바다 ---------- */
const BL2=mat('#234a7c'),HU=mat('#4a5568',{m:.3}),HU2=mat('#323a4a',{m:.3});
Object.assign(B,{
port(g,l){ // 항구: 부두, 크레인, 배
  const w=4+l*.3;box(g,ST2,[w,.5,2.6],[0,.1,-1]);box(g,ST,[w-.1,.12,2.5],[0,.38,-1]);for(let i=0;i<5+l;i++)box(g,i%2?WD:WL,[1.3,.14,.5],[-1.2,.3,.5+i*.52]);for(let i=0;i<2;i++)for(const x of Z2)box(g,WD2,[.18,1.5,.18],[-1.2+x*.6,-.2,1+i*(1.2+l*.2)]);
  crate(g,1.2,-.7,.7);crate(g,1.9,-.9,.55);
  if(l>1){const h=grp(g,[-.6,.4,-1.3]);h.scale.setScalar(.62+l*.05);house(h,3.2,1.9,1.6,l>3?WH:WL,l>4?BL:RF,l>4?GD:RF2,{t:l>4?GD:WD2})}
  if(l>2){const c=grp(g,[w/2-.4,.4,-.3]);for(const x of Z2)box(c,YE,[.2,3.2+l*.2,.2],[x*.35,1.6,0]);box(c,YE,[.35,.35,3.6],[0,3.3+l*.2,1]);box(c,BK,[.5,.5,.5],[0,3.3+l*.2,-.9]);box(c,BK,[.05,1.5,.05],[0,2.5+l*.2,2.4]);box(c,RD,[.7,.5,.7],[0,1.6+l*.2,2.4])}
  if(l>3)for(const[x,z]of[[1.5,-1.7],[2.1,-1.7]]){box(g,x>2?BL:RD,[.55,.55,1.1],[x,.7,z]);box(g,YE,[.55,.55,1.1],[x,1.26,z])}
  if(l>4){torch(g,-1.9,2.6,.3);flag(g,-2.2,.4,-.4,3)}
  // 배: 나룻배에서 금빛 함선까지
  const s=g.userData.ship=grp(g,[1.3,-.35,2.3]),k=[.55,.7,.85,1,1.12][l-1];s.scale.setScalar(k);const A=l<3?WL:HU,A2=l<3?WD2:HU2;box(s,A,[3.2,.7,1.3],[0,.2,0]);box(s,A,[.8,.6,.9],[1.9,.28,0]);box(s,A2,[3.5,.14,1.42],[.1,.6,0]);cone(s,A2,[.5,.9,.7],[2.4,.35,0],[0,0,-PI/2]);
  if(l<3){box(s,WD2,[.14,2.6,.14],[.1,1.8,0]);box(s,WH,[.08,1.5,1.5],[.25,2,0]);box(s,RD,[.1,.3,1.5],[.26,1.9,0])}
  else{box(s,l>4?GD:ST3,[1.3,.8,.95],[-.3,1.05,0]);box(s,WIN,[.1,.3,.7],[.37,1.15,0]);box(s,ST3,[.8,.5,.7],[-.4,1.65,0]);box(s,HU2,[.12,1.3,.12],[-.4,2.4,0]);box(s,HU2,[.5,.35,.5],[1.1,.85,0]);for(const z of Z2)box(s,HU2,[1,.12,.12],[1.7,.95,z*.13]);if(l>3){box(s,RD,[.45,.9,.45],[-1.1,1.1,0]);box(s,BK,[.47,.2,.47],[-1.1,1.5,0])}if(l>4){for(const z of Z2)box(s,GD,[3.5,.1,.05],[.1,.42,z*.69]);part(s,OCT,CY,[.3,.4,.3],[-.4,3.15,0])}}},
light(g,l){ // 등대
  const h=2+l*.95;for(let i=0;i<9;i++)box(g,i%2?ST:ST2,[1.1,.7,1.1],[Math.cos(i*.7)*1.5,.15,Math.sin(i*.7)*1.3],[0,i,.1]);box(g,ST2,[2.6,.6,2.4],[0,.3,0]);const n=3+l;for(let i=0;i<n;i++){const w=1.7-i/n*.6;box(g,i%2?RD:WH,[w,h/n+.02,w],[0,.6+h/n*(i+.5),0]);box(g,i%2?RD:WH,[w*.74,h/n,w*1.14],[0,.6+h/n*(i+.5),0])}
  box(g,WD2,[.6,1,.2],[0,1.1,.95]);const y=h+.6;box(g,BK,[1.7,.16,1.7],[0,y+.08,0]);for(const x of Z2)for(const z of Z2)box(g,BK,[.1,1,.1],[x*.5,y+.6,z*.5]);box(g,lit('#ffe89a',1.6),[.7,.75,.7],[0,y+.55,0]);for(let i=0;i<3;i++)box(g,l>4?(i%2?GD:BL):i%2?RF2:RF,[1.5-i*.45,.24,1.5-i*.45],[0,y+1.2+i*.24,0]);glow(g,'#ffe08a',2.5+l*.5,[0,y+.55,0],.6);
  const b=g.userData.beam=grp(g,[0,y+.55,0]);for(const s of Z2)for(let i=0;i<3;i++){const e=box(b,mat('#fff0b0',{e:'#ffe08a',i:.9,o:.16}),[3.4,.3+i*.5,.3+i*.5],[s*(2+i*3.4),0,0]);e.castShadow=e.receiveShadow=false}b.visible=false;
  if(l>2){const q=grp(g,[1.7,.4,.6]);q.scale.setScalar(.5);house(q,2.2,1.8,1.4,WH,BL,BL2)}if(l>4){for(const x of Z2)part(g,OCT,GD,[.4,.5,.4],[x*.75,y+.4,.75]);flag(g,0,y+1.8,0,1.4,BL)}},
sub(g,l){ // 잠수함 기지
  const w=4.6;for(const z of l>1?Z2:[-1])box(g,ST2,[w,.8,.8],[0,0,z*1.9]);box(g,ST,[.8,.8,4.6],[-w/2-.2,0,0]);for(let i=0;i<4;i++)box(g,i%2?BK:YE,[w/4,.1,.2],[-w/2+w/4*(i+.5),.42,-1.6]);
  if(l>2){for(const x of[-1.9,0,1.9]){for(const z of Z2)box(g,HU,[.3,2.6,.3],[x,1.4,z*1.95]);box(g,HU,[.35,.35,4.3],[x,2.8,0])}for(let i=0;i<(l>3?3:1);i++)box(g,l>4?(i==1?GD:BL):OL2,[4.6,.2,1.4],[0,3.05+(i==1?.15:0),l>3?(i-1)*1.45:-1.4])}
  if(l>3){box(g,ST3,[1.1,2.2,1.5],[-w/2-.3,1.4,-1.4]);box(g,WIN,[.12,.4,1],[-w/2+.28,1.9,-1.4]);for(const z of Z2)box(g,RD,[.3,.3,.3],[w/2,.6,z*1.9])}if(l>4)for(const z of Z2)torch(g,w/2-.2,z*1.95,.4);
  const s=g.userData.sub=grp(g,[.3,-.25,0]),k=[.6,.72,.84,.95,1.05][l-1],A=l<3?YE:HU,A2=l<3?mat('#c08a14'):HU2;s.scale.setScalar(k);box(s,A,[3.6,1,1],[0,0,0]);box(s,A,[3.5,.7,1.3],[0,0,0]);box(s,A,[3.4,1.3,.7],[0,0,0]);box(s,A2,[.6,.8,.8],[2,0,0]);box(s,A2,[.7,.6,.6],[-2,0,0]);box(s,A2,[1,.9,.5],[.2,1,0]);box(s,BK,[.1,.9,.1],[.35,1.8,0]);box(s,CY,[.24,.2,.16],[.42,2.2,0]);for(const z of Z2){box(s,A2,[.5,.1,.7],[-1.9,0,z*.6]);for(let i=0;i<3;i++)box(s,CY,[.3,.3,.06],[1-i*.8,.1,z*.66])}box(s,A2,[.5,.8,.1],[-2.1,.5,0]);if(l>4){box(s,GD,[3.62,.12,1.32],[0,.28,0]);part(s,OCT,RD,[.3,.5,.5],[2.35,0,0])}}});
/* ---------- 마당에 놓는 장식 ---------- */
const DEC={
tree(g){box(g,WD2,[.35,1.3,.35],[0,.65,0]);[[1.7,.8,1.5],[1.25,.7,2.15],[.7,.55,2.7]].forEach(([w,h,y],i)=>box(g,mat(['#2f7a3a','#3a8f45','#4aa653'][i]),[w,h,w],[0,y,0]));for(const[x,y,z]of[[.7,1.5,.86],[-.5,2.1,.64],[.3,2.5,.36]])box(g,RD,[.2,.2,.2],[x,y,z])},
flower(g){box(g,WD2,[1.5,.24,1.5],[0,.12,0]);box(g,mat('#5a3a22'),[1.3,.1,1.3],[0,.24,0]);for(let i=0;i<9;i++){const x=(i%3-1)*.42,z=((i/3|0)-1)*.42;box(g,mat('#3a8f45'),[.07,.4,.07],[x,.45,z]);box(g,mat(['#ff6a9a','#ffd23a','#ffffff','#a06aff'][(i*5)%4]),[.3,.14,.3],[x,.7,z]);box(g,YE,[.12,.18,.12],[x,.71,z])}},
lamp(g){box(g,BK,[.6,.2,.6],[0,.1,0]);box(g,BK,[.16,2.4,.16],[0,1.3,0]);box(g,BK,[1.2,.12,.12],[0,2.4,0]);for(const x of Z2){box(g,WIN,[.34,.42,.34],[x*.5,2.1,0]);box(g,BK,[.44,.1,.44],[x*.5,2.36,0]);glow(g,'#ffd27a',1.8,[x*.5,2.1,0],.6)}},
pole(g){box(g,ST,[.9,.25,.9],[0,.12,0]);box(g,ST3,[.6,.2,.6],[0,.33,0]);flag(g,0,.4,0,3.1);part(g,OCT,GD,[.3,.35,.3],[0,3.6,0])},
cannon(g){for(const z of Z2){for(const r of[0,PI/4])box(g,WD,[.95,.95,.16],[-.1,.5,z*.48],[0,0,r]);box(g,GD,[.25,.25,.22],[-.1,.5,z*.48])}box(g,WD2,[1.5,.22,.7],[-.35,.4,0],[0,0,.15]);const c=grp(g,[0,.75,0],[0,0,.35]);box(c,BK,[1.9,.5,.5],[.35,0,0]);box(c,BK,[.5,.66,.66],[-.5,0,0]);box(c,GD,[.16,.62,.62],[1.25,0,0]);for(let i=0;i<3;i++)part(g,ICOB,BK,[.34,.34,.34],[-1,.18+(i==2?.28:0),i==2?0:(i-.5)*.36])},
fount(g){for(let i=0;i<12;i++){const a=i/12*PI*2;box(g,i%2?ST3:ST,[.85,.55,.4],[Math.cos(a)*1.45,.27,Math.sin(a)*1.45],[0,-a+PI/2,0])}box(g,lit('#2f9ae0',.5),[2.3,.12,2.3],[0,.36,0]);box(g,ST,[.5,1.4,.5],[0,.8,0]);box(g,ST3,[1.3,.22,1.3],[0,1.4,0]);box(g,lit('#5ac0ff',.6),[1.05,.06,1.05],[0,1.52,0]);box(g,ST,[.28,.6,.28],[0,1.75,0]);part(g,OCT,CY,[.45,.55,.45],[0,2.2,0])},
tank(g){for(const z of Z2){box(g,BK,[3,.62,.55],[0,.4,z*.85]);for(let i=0;i<4;i++)box(g,ST2,[.42,.42,.6],[-1.05+i*.7,.38,z*.86]);box(g,OL2,[3.1,.12,.66],[0,.76,z*.85])}box(g,OL,[2.9,.5,1.3],[0,.75,0]);box(g,OL3,[.5,.4,1.3],[1.4,.6,0],[0,0,-.5]);const t=grp(g,[-.15,1.1,0]);g.userData.tur=t;box(t,OL,[1.5,.6,1.2],[0,.25,0]);box(t,OL2,[.5,.2,.5],[-.3,.62,.2]);box(t,OL2,[1.8,.22,.22],[1.5,.3,0]);box(t,BK,[.3,.32,.32],[2.35,.3,0]);for(const z of Z2){box(t,GD,[.34,.1,.04],[.1,.3,z*.62]);box(t,GD,[.1,.34,.04],[.1,.3,z*.62])}},
statue(g){box(g,ST2,[2.2,.35,2],[0,.17,0]);box(g,ST3,[1.8,.7,1.6],[0,.65,0]);box(g,GD,[1.2,.3,.06],[0,.65,.82]);const s=grp(g,[0,1,0]);box(s,GD,[1.1,.65,.6],[-.1,.5,0]);for(const x of[-.5,.3])for(const z of Z2)box(s,GD,[.24,.4,.22],[x,.18,z*.24]);box(s,GD,[.35,.9,.35],[.5,1,0],[0,0,-.3]);box(s,GD,[.75,.42,.46],[.9,1.5,0]);for(const z of Z2){cone(s,GD,[.16,.5,.16],[.6,1.9,z*.16],[0,0,.5]);box(s,RD,[.1,.1,.06],[.95,1.58,z*.24]);for(let i=0;i<3;i++)box(s,GD,[.5,1.3-i*.3,.1],[-.15-i*.36,1.35-i*.1,z*(.5+i*.16)],[z*.5,0,.35])}for(let i=0;i<4;i++)box(s,GD,[.4,.34-i*.06,.34-i*.06],[-.8-i*.32,.45+i*.1,0],[0,0,-.3]);glow(g,'#ffd23a',3.4,[0,2,.2],.35)}};
const ICOB=new T.IcosahedronGeometry(.5,1);
const FN={port:'port',light:'light',sub:'sub',barrack:'house_',yard:'yard',nest:'nest',cook:'cook',train:'train',gas:'gas',tower:'tower',hq:'hq'};
const POS={tower:[-10,-4.6],hq:[-3.5,-5],barrack:[3.4,-4.8],train:[9.8,-4.4],cook:[-9.8,3],nest:[-3.3,3.4],yard:[3.3,3.6],gas:[9.8,3],port:[22.6,-2.4],light:[35.5,-4.6],sub:[32,3.2]};
return{POS,deco(t){const g=new T.Group();DEC[t](g);return g},make(id,l,lock){const g=new T.Group();if(l)B[FN[id]](g,l);else{for(const x of Z2)for(const z of Z2){box(g,WD2,[.16,.8,.16],[x*1.7,.4,z*1.4]);box(g,lock?ST2:YE,[.22,.12,.22],[x*1.7,.84,z*1.4])}for(const z of Z2)box(g,lock?ST2:WL,[3.4,.07,.07],[0,.6,z*1.4]);for(const x of Z2)box(g,lock?ST2:WL,[.07,.07,2.8],[x*1.7,.6,0]);box(g,WD2,[.12,1.1,.12],[0,.5,.2]);box(g,lock?ST2:WL,[1.3,.7,.1],[0,1.25,.26]);if(lock){box(g,BK,[.4,.32,.12],[0,1.17,.3]);box(g,BK,[.28,.3,.06],[0,1.4,.3])}else{crate(g,-.9,-.6,.5);crate(g,.9,-.5,.6)}}return g}}};
