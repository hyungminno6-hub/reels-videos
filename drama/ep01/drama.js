let R,sc,cam,T,I={},cat,boss,rab,EL,RM,BK,floors,doors,chair,env;
function init(d){T=d;d.items.forEach(x=>I[x.id]=x);R=new V.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=V.PCFSoftShadowMap;R.toneMapping=V.NeutralToneMapping;document.body.prepend(R.domElement);
sc=new V.Scene();sc.environment=new V.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.5;cam=new V.PerspectiveCamera(32,9/16,.1,90);sc.add(new V.HemisphereLight('#fff','#c9b8a8',.9));
const l=new V.DirectionalLight('#fff1dc',2.2);l.position.set(-3.5,9,8);l.castShadow=true;l.shadow.mapSize.set(1536,1536);Object.assign(l.shadow.camera,{left:-6,right:6,top:7,bottom:-6,far:32});l.shadow.radius=5;l.shadow.bias=-.0006;l.shadow.normalBias=.02;sc.add(l);
cat=makeNyang();boss=chr({kind:'dog',fur:'#BF9064',ear:'#84583A',muz:'#F5E6CF',brow:'#FFFFFF',body:'#5E8A63',tie:'#D42A2A',ph:1.7});rab=chr({kind:'rab',fur:'#E6EAF4',body:'#7B5CF0',tie:'#FFC533',ph:.9});sc.add(cat,boss,rab);
const ns=o=>{o.traverse(q=>q.castShadow=false);return o};
// 엘리베이터
EL=grp();EL.add(ns(box(4.6,.2,5,'#7C6A5E',0,-.1,.2,.02)),ns(box(4.6,6,.2,'#C9CFDB',0,3,-1.7,.02)),ns(box(.2,6,4,'#B4BCCB',-2.3,3,.2,.02)),ns(box(.2,6,4,'#B4BCCB',2.3,3,.2,.02)),ns(box(4.6,.2,4,'#E8ECF3',0,5.5,.2,.02)));
for(let i=0;i<3;i++)EL.add(ns(box(1.32,3.1,.08,mat('#DDE2EC',.25,.35),-1.45+i*1.45,2.95,-1.57,.06)));const rail=cap(.06,3.7,mat('#E2B23C',.25,.6),0,1.15,-1.42);rail.rotation.z=Math.PI/2;EL.add(rail);const lp=mesh(new V.BoxGeometry(2.6,.05,1.6),new V.MeshBasicMaterial({color:'#FFFDF2'}),0,5.38,.2);ns(lp);EL.add(lp);
EL.add(ns(box(1.5,.72,.14,'#17172A',0,4.05,-1.5,.1)));floors=[3,5,7,9,11,13,15,17].map(n=>{const p=pic(1.4,.62,(x,w,h)=>word(x,'▲ '+n+'층',118,w/2,h/2+6,'#FFB52E'));p.position.set(0,4.05,-1.42);EL.add(p);return p});
doors=[-1,1].map(s=>{const p=ns(grp(box(2.4,6.6,.12,mat('#AEB7C8',.3,.4),0,3,0,.03),box(1.7,5.2,.05,mat('#C3CBD9',.3,.4),0,3,.06,.03)));p.position.z=2.3;EL.add(p);return p});EL.add(ns(box(12,.2,14,'#8D93A3',0,-.12,9.8,.02)));sc.add(EL);
// 회의실: 회장석 쪽
const sky=(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5DB4F5');q.addColorStop(1,'#FFE3BF');x.fillStyle=q;x.fillRect(0,0,w,h);for(let k=0;k<2;k++)for(let i=0;i<14;i++){const bh=h*(.25+((i*37+k*53)%40)/100)*(k?.75:1);x.fillStyle=k?'#4E6A9A':'#86A5CC';x.fillRect(i*w/13-30,h-bh,w/15,bh);x.fillStyle=k?'#FFE08A':'#B9CFE8';for(let a=0;a<8;a++)if((a*7+i*3)%3)x.fillRect(i*w/13-18+(a%2)*28,h-bh+22+Math.floor(a/2)*44,14,20)}};
RM=grp();const win=pic(6,4,sky,.05);win.position.set(0,3.6,-6);RM.add(ns(box(14,9,.2,'#5A4638',0,4.3,-6.15,.02)),win,ns(box(14,.2,16,'#8C6B52',0,-.1,0,.02)));for(const x of[-3.05,-1,1,3.05])RM.add(box(.12,4.1,.12,'#3C2E25',x,3.6,-5.95,.03));for(const y of[1.55,5.65])RM.add(box(6.2,.14,.14,'#3C2E25',0,y,-5.95,.03));
RM.add(box(3.6,.18,6.4,mat('#A8683C',.25),0,1.02,.9,.08),box(2.4,.95,5,'#7A4828',0,.48,.9,.05));for(const s of[-1,1])for(let i=0;i<2;i++)RM.add(box(.55,.03,.75,'#fff',s*1.25,1.13,.2+i*1.7,.01),cyl(.12,.1,.26,'#7FB8FF',s*.8,1.24,.1+i*1.7));
const np=sign('회장',1.05,.42,'#E2B23C','#2A1C1A',80);np.position.set(0,1.34,-1.75);np.rotation.x=-.12;np.scale.setScalar(.72);np.position.y=1.27;RM.add(np);
chair=grp(box(2.1,3,.36,'#7A1F2B',0,2.1,-.75,.3),box(1.9,.3,1.4,'#7A1F2B',0,.72,-.1,.12),box(.24,.7,1.2,'#5E1621',-1,1.15,-.15,.1),box(.24,.7,1.2,'#5E1621',1,1.15,-.15,.1),cyl(.12,.12,.6,'#333',0,.3,-.1));for(let i=0;i<6;i++)chair.add(ball(.05,'#E2B23C',-.6+i%3*.6,2.3+Math.floor(i/3)*.7,-.95));chair.position.set(0,0,-3.3);RM.add(chair);
env=grp(box(1.5,.95,.06,'#FFF3D6',0,0,0,.03),ball(.13,'#D42A2A',0,-.02,.05,1,1,.4));const fl=ext([[-.72,.45],[.72,.45],[0,-.02]],.02,'#F2DDB0');fl.position.z=.03;env.add(fl);RM.add(env);sc.add(RM);
// 회의실: 직원 쪽
BK=grp(ns(box(14,9,.2,'#D9C7AE',0,4.3,-2.2,.02)),ns(box(14,1.7,.24,'#A98663',0,.85,-2.15,.02)),ns(box(14,.2,12,'#8C6B52',0,-.1,3,.02)),box(2.1,4.3,.16,'#7A5236',2.3,2.15,-2.05,.05),ball(.1,'#E2B23C',1.5,2,-1.9));
const po=sign('소통하는\n회사',1.9,1.5,'#3E7C6A','#fff',120);po.scale.setScalar(.85);po.position.set(-1.1,3.95,-2);BK.add(po);sc.add(BK);
sc.traverse(o=>o.frustumCulled=false)}
const CU=['hook','c1','g2','g3','c3','c4','g4','g5','c7','c8','g6','g7'];
const NM={cat:['냥대리','#FF7A2F'],in:['냥대리 속마음','#7A6BD8'],boss:['할아버지','#4C8A55'],rab:['토 팀장','#7B5CF0']};
function draw(t){let k=T.items.length-1;while(k&&t<T.items[k].s)k--;const q=T.items[k],id=q.id,u=t-q.s,p=cl(u/(q.n-q.s)),e=T.env[Math.min(T.env.length-1,Math.round(t*30))]||0,tk=w=>q.who==w?e:0;
let set,C,L,f=32,O='',shake=0;cat.visible=boss.visible=rab.visible=false;
const el=['card','open','g1','c1','g2','c2','g3','c3','c4','g4','c5','c6','g5','close'].includes(id);
if(el){set=EL;boss.dress(false);const ci=T.items.indexOf(I.open),n=Math.floor((t-I.open.s)/(I.close.s-I.open.s)*7.99);floors.forEach((x,i)=>x.visible=i==cl(n,0,7));
 const op=id=='card'?0:id=='open'?io(u/.8):id=='close'?1-io((u-.15)/.6):1;doors.forEach((d,i)=>d.position.x=(i?1:-1)*(1.2+op*2.6));
 let c={x:-.87,z:.1,s:.9,ry:.35,talk:tk('cat')},b={x:.88,z:0,s:.98,ry:-.35,talk:tk('boss')};C=[0,2.5,10.9-p*.3];L=[0,2.05,0];
 const onC=()=>{C=[.55,2.05,6.9-p*.35];L=[-.62,1.62,0]},onB=()=>{C=[-.5,2.05,7.2-p*.35];L=[.72,1.75,0]};
 if(id=='g1'){b.look=-.35;c.look=.3}
 if(id=='c1'){onC();c.ar=2.3;c.happy=1;c.y=Math.abs(Math.sin(u*7))*.12}
 if(id=='g2'){onB();b.tilt=.16;b.brow=.6}
 if(id=='c2'){const a=u>q.e-q.s;c.happy=!a;c.look=a?-.1:.2;b.look=-.2;b.brow=a?.8:0;c.bf=a?0:.8}
 if(id=='g3'){onB();b.happy=1;b.nod=.06}
 if(id=='c3'){onC();c.look=u<.8?-.6:.35;c.brow=.6;c.bf=u>.8?1.3:0;c.lean=-.05}
 if(id=='c4'){onC();C[2]-=.5;c.brow=-.9;c.al=c.ar=.9+Math.sin(u*12)*.35}
 if(id=='g4'){onB();C[2]-=.9;b.nod=.14;b.brow=-.3;b.af=1.5}
 if(id=='c5'){c.x=-.62;c.lean=-.1;c.look=.4;c.bf=1.9;b.look=-.35;b.lean=.05;C[2]=10.4-p*.4;L=[0,1.95,0]}
 if(id=='c6'){const a=u>q.e-q.s+.1;C=[0,2.2,9.6-out(a?1:0)*.4];L=[0,1.85,0];c.happy=1;c.al=c.ar=1.9;c.y=Math.abs(Math.sin(u*8))*.1*(a?0:1);b.shock=a?0:.0;b.brow=a?-1:-.4;b.look=a?0:-.3}
 if(id=='g5'){onB();b.happy=1;b.nod=Math.sin(u*9)*.05}
 if(id=='close'){c.ar=2.2+Math.sin(u*12)*.3;c.happy=1;b.look=-.2}
 cat.pose(t,c);boss.pose(t,b);
 if(id=='card')O=`<div style="position:absolute;inset:0;background:#14142B;opacity:${1-io((u-1.25)/.25)}"></div><div class=t style="top:${800-out(u/.4)*20}px;font-size:170px;opacity:${out(u/.3)*(1-io((u-1.25)/.2))}">30분 전</div>`;
}else if(['spin','g6','g7','g8','env'].includes(id)){set=RM;boss.dress(true);const sp=id=='spin'?io((u-.35)/1.25):1,a=Math.PI*(1-sp);chair.rotation.y=a;const b={x:-Math.sin(0),y:.72,z:-3.3+0,s:1.02,ry:a,talk:tk('boss'),af:.5,bf:.5};C=[0,2.9,6.2-p*1.0];L=[0,2.35,-3.3];env.visible=false;
 if(id=='g6'){b.brow=-.5;b.happy=u>q.e-q.s?1:0;C=[.3,2.6,3.9-p*.5];L=[0,2.25,-3.3]}
 if(id=='g7'){b.brow=-.8;b.nod=.1;C=[-.5,2.5,3.5-p*.6];L=[0,2.3,-3.3];b.af=b.bf=1.3}
 if(id=='g8'||id=='env'){env.visible=true;const s=id=='env'?1:io((u-.5)/1.1);env.rotation.set(-Math.PI/2+.55*(id=='env'?io(u/.5):0),0,mix(.5,0,s));env.position.set(0,1.18+(id=='env'?io(u/.5)*.32:0),mix(-1.2,2.0,s));b.bf=1.5;b.brow=-.3;C=[0,3.5,8.6];L=[0,1.75,-1];
  if(id=='env'){C=[0,3.1,mix(7.6,6.3,io(u/1.2))];L=[0,1.62,1.6];b.happy=1;shake=u>.7&&u<1?.05:0}}
 boss.pose(t,b)}
else{set=BK;const c={x:-.75,z:.5,s:.95,ry:.1,talk:tk('cat')},r={x:1.0,z:0,s:.95,ry:-.15,talk:tk('rab')};C=[0,2.6,11-p*.5];L=[.1,2,0];let two=true;
 const cu=(z=6.2)=>{C=[-.75,1.95,z-p*.7];L=[-.75,1.62,.5];two=false};
 if(id=='hook'){cu(6.6);c.shock=1;c.sweat=1;c.brow=.9;shake=u<.35?.06:0}
 if(id=='r1'){r.ar=2.4;r.nod=-.08;c.look=.35;c.happy=u<1.3?1:0}
 if(id=='c7'){cu(6.8);const s=out((u-.15)/.25);c.shock=s;c.brow=.8;c.sweat=u>.8?1:0;shake=u<.3?.07:0;c.bf=1.5}
 if(id=='r2'){r.look=-.5;r.brow=.9;r.shock=.45;r.tilt=.1;r.bf=1;c.shock=1;c.sweat=1;c.look=0;C=[.2,2.4,9.6-p*.4]}
 if(id=='c8'){cu(6);c.shock=.85;c.sweat=1;c.brow=1;c.tilt=.14;c.look=Math.sin(u*2)*.12}
 if(id=='end'){c.shock=1;c.sweat=1;c.brow=.8;r.shock=.5;r.look=-.4;C=[0,2.5,10.6]}
 cat.pose(t,c);if(two)rab.pose(t,r)}
for(const s of[EL,RM,BK])s.visible=s==set;sc.background=new V.Color(set==EL?'#59627A':set==RM?'#5A4638':'#D9C7AE');
cam.position.set(C[0]+Math.sin(t*70)*shake,C[1]+Math.cos(t*83)*shake,C[2]);cam.lookAt(...L);{const up=({env:0,end:60,spin:60,card:0,close:90,open:90})[id]??(f=32,CU.includes(id)?270:190);cam.setViewOffset(1080,1920,0,up,1080,1920)};R.render(sc,cam);
if(id=='hook')O=`<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,transparent 40%,rgba(20,10,50,.62))"></div><div class=t style="top:215px;font-size:58px;color:#FFD43B;-webkit-text-stroke:14px #14142B;paint-order:stroke fill">신입사원 냥대리 · 1화</div>`;
if(id=='c8')O=`<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,transparent 40%,rgba(20,10,50,.62))"></div>`;
if(id=='end'){const a=out(u/.4);O=`<div style="position:absolute;inset:0;background:rgba(20,20,43,${.72*a})"></div><div class=t style="top:${520+(1-a)*60}px;opacity:${a}"><div style="font-size:150px;color:#FFD43B">2화에 계속</div><div style="font-size:64px;margin-top:44px;opacity:${out((u-.5)/.4)}">봉투 안에는 뭐가 있을까요?</div><div style="font-size:52px;margin-top:26px;color:#C9D2FF;opacity:${out((u-1)/.4)}">댓글로 맞혀 보세요</div></div>`}
document.getElementById('o').innerHTML=O;const n=NM[q.who],bn=q.who=='boss'&&['g6','g7','g8'].includes(id);document.getElementById('c').innerHTML=q.who&&t<q.e+.22?`<div class=n style="background:${bn?'#1E2550':n[1]}">${bn?'회장님':n[0]}</div><div class=l>${q.text}</div>`:''}
