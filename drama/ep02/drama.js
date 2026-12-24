let R,sc,cam,T,I={},cat,boss,rab,RM,BK,KT,FR,chair,letter,chef,cap1,fish,hatFish;
function init(d){T=d;d.items.forEach(x=>I[x.id]=x);R=new V.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=V.PCFSoftShadowMap;R.toneMapping=V.NeutralToneMapping;document.body.prepend(R.domElement);
sc=new V.Scene();sc.environment=new V.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.5;cam=new V.PerspectiveCamera(32,9/16,.1,90);sc.add(new V.HemisphereLight('#fff','#c9b8a8',.9));
const l=new V.DirectionalLight('#fff1dc',2.2);l.position.set(-3.5,9,8);l.castShadow=true;l.shadow.mapSize.set(1536,1536);Object.assign(l.shadow.camera,{left:-6,right:6,top:7,bottom:-6,far:32});l.shadow.radius=5;l.shadow.bias=-.0006;l.shadow.normalBias=.02;sc.add(l);
cat=makeNyang();boss=chr({kind:'dog',fur:'#BF9064',ear:'#84583A',muz:'#F5E6CF',brow:'#FFFFFF',body:'#5E8A63',tie:'#D42A2A',ph:1.7});rab=chr({kind:'rab',fur:'#E6EAF4',body:'#7B5CF0',tie:'#FFC533',ph:.9});sc.add(cat,boss,rab);
const ns=o=>{o.traverse(q=>q.castShadow=false);return o};
// 회의실: 회장석 쪽
const sky=(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5DB4F5');q.addColorStop(1,'#FFE3BF');x.fillStyle=q;x.fillRect(0,0,w,h);for(let k=0;k<2;k++)for(let i=0;i<14;i++){const bh=h*(.25+((i*37+k*53)%40)/100)*(k?.75:1);x.fillStyle=k?'#4E6A9A':'#86A5CC';x.fillRect(i*w/13-30,h-bh,w/15,bh);x.fillStyle=k?'#FFE08A':'#B9CFE8';for(let a=0;a<8;a++)if((a*7+i*3)%3)x.fillRect(i*w/13-18+(a%2)*28,h-bh+22+Math.floor(a/2)*44,14,20)}};
RM=grp();const win=pic(6,4,sky,.05);win.position.set(0,3.6,-6);RM.add(ns(box(14,9,.2,'#5A4638',0,4.3,-6.15,.02)),win,ns(box(14,.2,16,'#8C6B52',0,-.1,0,.02)));for(const x of[-3.05,-1,1,3.05])RM.add(box(.12,4.1,.12,'#3C2E25',x,3.6,-5.95,.03));for(const y of[1.55,5.65])RM.add(box(6.2,.14,.14,'#3C2E25',0,y,-5.95,.03));
RM.add(box(3.6,.18,6.4,mat('#A8683C',.25),0,1.02,.9,.08),box(2.4,.95,5,'#7A4828',0,.48,.9,.05));for(const s of[-1,1])for(let i=0;i<2;i++)RM.add(box(.55,.03,.75,'#fff',s*1.25,1.13,.2+i*1.7,.01),cyl(.12,.1,.26,'#7FB8FF',s*.8,1.24,.1+i*1.7));
const np=sign('회장',1.05,.42,'#E2B23C','#2A1C1A',80);np.position.set(0,1.34,-1.75);np.rotation.x=-.12;np.scale.setScalar(.72);np.position.y=1.27;RM.add(np);
chair=grp(box(2.1,3,.36,'#7A1F2B',0,2.1,-.75,.3),box(1.9,.3,1.4,'#7A1F2B',0,.72,-.1,.12),box(.24,.7,1.2,'#5E1621',-1,1.15,-.15,.1),box(.24,.7,1.2,'#5E1621',1,1.15,-.15,.1),cyl(.12,.12,.6,'#333',0,.3,-.1));for(let i=0;i<6;i++)chair.add(ball(.05,'#E2B23C',-.6+i%3*.6,2.3+Math.floor(i/3)*.7,-.95));chair.position.set(0,0,-3.3);RM.add(chair);
sc.add(RM);
// 회의실: 직원 쪽
BK=grp(ns(box(14,9,.2,'#D9C7AE',0,4.3,-2.2,.02)),ns(box(14,1.7,.24,'#A98663',0,.85,-2.15,.02)),ns(box(14,.2,12,'#8C6B52',0,-.1,3,.02)),box(2.1,4.3,.16,'#7A5236',2.3,2.15,-2.05,.05),ball(.1,'#E2B23C',1.5,2,-1.9));
const po=sign('소통하는\n회사',1.9,1.5,'#3E7C6A','#fff',120);po.scale.setScalar(.85);po.position.set(-1.1,3.95,-2);BK.add(po);sc.add(BK);
// 발령장
letter=grp(box(1.75,2.05,.05,'#FFF8E6',0,0,0,.02));const lp=pic(1.65,1.95,(x,w,h)=>{x.fillStyle='#FFF8E6';x.fillRect(0,0,w,h);x.strokeStyle='#C9A24A';x.lineWidth=8;x.strokeRect(18,18,w-36,h-36);word(x,'발령장',82,w/2,95,'#2A1C1A');word(x,'냥대리',60,w/2,212,'#5A4638');word(x,'회장 직속\n불만 접수\n담당',78,w/2,400,'#D42A2A')},.02);lp.position.z=.03;letter.add(lp);sc.add(letter);
// 펭귄 셰프: 몸은 공용 chr, 얼굴 무늬·부리·모자는 이 화에서 덧붙임
chef=chr({kind:'pen',fur:'#33415F',body:'#FFFFFF',tie:'#FF7A2F',ph:2.3});const ch=chef.children[0];for(const s of[-1,1])ch.add(ball(.46,'#F7F9FF',s*.26,.03,.37,1,1,.85));ch.add(ball(.5,'#F7F9FF',0,-.25,.33,1.15,.85,.84));
const beak=ball(.15,'#FFA62B',0,-.09,.83,1.35,.6,1.1);ch.add(beak);const toque=grp(cyl(.5,.46,.42,'#FFFFFF',0,.88,0),ball(.36,'#FFFFFF',-.3,1.22,0),ball(.36,'#FFFFFF',.3,1.22,0),ball(.38,'#FFFFFF',0,1.3,.16),ball(.36,'#FFFFFF',0,1.26,-.24));ch.add(toque);sc.add(chef);
const mkFish=()=>{const f=grp(ball(.3,mat('#6FA8DC',.25,.15),0,0,0,.62,1.5,.5),ball(.24,'#DCEBFA',0,-.04,.05,.6,1.5,.5));const tl=ext([[0,0],[-.24,-.32],[0,-.22],[.24,-.32]],.05,'#4C86C0');tl.position.y=-.36;f.add(tl);for(const s of[-1,1]){f.add(ball(.075,'#fff',s*.1,.22,.13),ball(.038,'#17172A',s*.1,.22,.195))}f.add(ball(.04,'#D9606A',0,.07,.17,1.4,.7,.6));return f};
hatFish=mkFish();ch.add(hatFish);
// 1화의 할아버지 모자
{const dm=mesh(new V.SphereGeometry(.72,40,20,0,Math.PI*2,0,Math.PI/2),'#6E6A5A');dm.scale.set(1.05,.72,1.05);cap1=grp(dm,cyl(.745,.745,.1,'#4A4638',0,0,0),ball(.5,'#5C584A',0,-.02,.72,1.05,.12,.9),ball(.06,'#4A4638',0,.53,0))};cap1.scale.setScalar(.62);sc.add(cap1);
// 구내식당
KT=grp(ns(box(16,9,.2,'#BFE3D6',0,4.3,-2.4,.02)),ns(box(16,.2,14,'#D9B48A',0,-.1,4,.02)),ns(box(16,.14,.3,'#fff',0,1.95,-2.25,.03)));for(let i=0;i<16;i++)for(let j=0;j<3;j++)KT.add(ns(box(.92,.56,.05,(i+j)%2?'#F4FBF8':'#DDF1EA',-7.5+i,.3+j*.62,-2.28,.03)));
const mb=grp(box(2.7,2.3,.14,'#7A5236',0,0,0,.08)),mp=pic(2.5,2.1,(x,w,h)=>{x.fillStyle='#2D4A40';x.fillRect(0,0,w,h);word(x,'오늘의 메뉴',88,w/2,85,'#FFE14D');word(x,'두부조림\n두부국\n두부전',92,w/2,300,'#fff');word(x,'후식: 연두부',70,w/2,540,'#FFB6A8')},.05);mp.position.z=.08;mb.add(mp);mb.position.set(-.35,4.15,-2.1);KT.add(mb);
KT.add(box(2.5,.95,1.05,'#FF9D5C',1.35,.47,.75,.06),box(2.7,.12,1.25,mat('#F6F1E6',.25),1.35,1.0,.75,.05));for(let i=0;i<3;i++){KT.add(cyl(.3,.24,.07,'#7FB8FF',.55+i*.72,1.1,.95),box(.28,.2,.28,mat('#FFFDF4',.3),.55+i*.72,1.23,.95,.05))}
KT.add(box(2.1,4.4,.16,'#7A5236',-4.4,2.2,-2.2,.05),ball(.1,'#E2B23C',-3.62,1.5,-2));sc.add(KT);
// 텅 빈 냉장고
FR=grp(ns(box(16,9,.2,'#4B5D78',0,4.3,-2.4,.02)),ns(box(16,.2,14,'#6C6474',0,-.1,4,.02)),box(2.5,4.1,.16,'#E9EEF6',.75,2.1,-1.7,.08),box(.16,4.1,1.3,'#E9EEF6',-.5,2.1,-1.1,.06),box(.16,4.1,1.3,'#E9EEF6',2.0,2.1,-1.1,.06),box(2.6,.16,1.3,'#E9EEF6',.75,4.15,-1.1,.06),box(2.6,.2,1.3,'#E9EEF6',.75,.1,-1.1,.06));
FR.add(new V.Mesh(new V.PlaneGeometry(2.3,3.9),new V.MeshBasicMaterial({color:'#D8F0FF'})));FR.children[FR.children.length-1].position.set(.75,2.1,-1.6);for(let j=0;j<3;j++)FR.add(box(2.3,.07,1.1,'#A9C4DA',.75,1.05+j*1.02,-1.1,.02));
const bone=(x,y)=>{const b=grp(cap(.03,.62,'#fff',0,0,0));for(let i=0;i<4;i++){const r=cap(.022,.26-.03*i,'#fff',0,.18-i*.13,0);r.rotation.z=Math.PI/2;b.add(r)}b.add(ball(.13,'#fff',0,.42,0,1,.9,.5),ball(.035,'#17172A',.04,.44,.07));const t=ext([[0,0],[-.13,-.16],[.13,-.16]],.03,'#fff');t.position.y=-.3;b.add(t);b.rotation.z=1.35;b.position.set(x,y,-.75);return b};
FR.add(bone(.35,1.32),bone(1.25,2.33),bone(.45,3.35));const dr=grp(box(.18,4.1,2.3,'#F6F8FC',0,2.1,1.15,.08),box(.12,1.2,.12,'#8FA0B8',.13,2.2,2,.05));dr.position.set(2.12,0,-.5);dr.rotation.y=.5;FR.add(dr);sc.add(FR);
sc.traverse(o=>o.frustumCulled=false)}
const NM={cat:['냥대리','#FF7A2F'],in:['냥대리 속마음','#7A6BD8'],boss:['회장님','#1E2550'],rab:['토 팀장','#7B5CF0'],chef:['펭 셰프','#0E8C8C']};
const vig=`<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,transparent 40%,rgba(20,10,50,.62))"></div>`;
function draw(t){let k=T.items.length-1;while(k&&t<T.items[k].s)k--;const q=T.items[k],id=q.id,u=t-q.s,p=cl(u/(q.n-q.s)),e=T.env[Math.min(T.env.length-1,Math.round(t*30))]||0,tk=w=>q.who==w?e:0;
let set,C,L,O='',shake=0,up=190;cat.visible=boss.visible=rab.visible=chef.visible=letter.visible=cap1.visible=false;
const at=n=>t>=I[n].s;
if(['g1','g2'].includes(id)){set=RM;boss.dress(true);chair.rotation.y=0;const b={y:.72,z:-3.3,s:1.02,talk:tk('boss'),af:.5,bf:.5};C=[id=='g1'?.35:-.4,2.6,4.0-p*.5];L=[0,2.25,-3.3];up=270;
 if(id=='g1'){b.happy=u>q.e-q.s?1:0;b.brow=-.3;b.nod=.05}else{b.brow=-.6;b.bf=1.6;b.nod=Math.sin(u*6)*.04}boss.pose(t,b)}
else if(['hook','c1','r1'].includes(id)){set=BK;const c={x:-.75,z:.5,s:.95,ry:.1,talk:tk('cat')},r={x:1.0,z:0,s:.95,ry:-.2,talk:tk('rab')};let two=false;C=[-.75,1.95,6.5-p*.6];L=[-.75,1.62,.5];up=270;
 if(id=='hook'){const d=io((u-1.25)/.45);letter.visible=true;letter.position.set(-.75,mix(1.66,.86,d),mix(2.2,1.45,d));letter.scale.setScalar(mix(.62,.46,d));letter.rotation.set(mix(0,-.35,d),Math.sin(t*2)*.05*(1-d),Math.sin(t*30)*.012);c.shock=d;c.brow=.8;c.sweat=d>.9?1:0;c.af=c.bf=1.25;C[2]=mix(7.6,6.7,p)}
 if(id=='c1'){c.brow=.9;c.sweat=1;c.tilt=.12;c.al=c.ar=.7+Math.sin(u*9)*.2}
 if(id=='r1'){two=true;up=190;C=[.1,2.5,10.4-p*.4];L=[.1,2,0];r.ar=2.35+Math.sin(u*10)*.25;r.brow=.8;r.look=-.35;c.look=.4;c.brow=1;c.sweat=1}
 cat.pose(t,c);if(two)rab.pose(t,r)}
else if(id=='p6'){set=FR;up=190;const c={x:-.72,z:1.0,s:.78,ry:.55,look:.35,brow:.9,shock:out((u-.5)/.3)*.8,bf:1.2};C=[.5,2.5,12.2-p*.7];L=[.5,2.15,0];cat.pose(t,c)}
else{set=KT;const c={x:-.92,z:.75,s:.82,ry:.35,look:.15,talk:tk('cat')},h={x:.92,y:.42,z:-.35,s:.86,ry:-.3,look:-.1,talk:tk('chef')};C=[.02,2.6,11.4-p*.35];L=[.02,2.15,0];let cv=true,hv=true;
 const onC=()=>{C=[-.45,2.0,7.0-p*.4];L=[-.86,1.5,.7];up=270},onH=()=>{C=[.6,2.5,7.3-p*.4];L=[.88,2.2,-.3];up=230;cv=false};
 // 모자 속 생선: 숨김 → 꼬리 → 얼굴
 const tail=at('p3')?out((t-I.p3.s-.35)/.3):0,face=at('c5')?back((t-I.c5.s-.05)/.35):0;hatFish.visible=tail>0&&!at('p7');if(face<=.001){hatFish.position.set(.2,mix(1.05,1.38,tail),.05);hatFish.rotation.set(0,0,Math.PI-.25+Math.sin(t*8)*.12*tail)}else{hatFish.position.set(.1,mix(1.3,1.85,face),.1);hatFish.rotation.set(0,Math.sin(t*3)*.35-.3,Math.sin(t*7)*.1)}hatFish.scale.setScalar(1.15);
 if(id=='card'){C=[.05,2.7,mix(13.2,11,io(u/1.4))];h.ar=2.3;h.happy=1}
 if(id=='p1'){h.happy=1;h.al=h.ar=1.3+Math.sin(u*8)*.35;c.look=.3}
 if(id=='c2x'){const a=io((u-.0)/.5);C=[-.1,mix(2.6,3.0,a),11.4];L=[-.1,mix(2.15,2.5,a),0];up=mix(190,215,a);c.look=.1;c.nod=-.25;c.brow=.7;h.nod=-.1}
 if(id=='p2'){onH();h.happy=1;h.bf=1.4;h.tilt=.12}
 if(id=='c3'){onC();c.brow=-.5;c.bf=1.3}
 if(id=='p3'){onH();C[2]+=.5;h.look=.35*Math.sin(u*3);h.brow=.7;h.sweat=u>.6?1:0}
 if(id=='c4'){c.bf=2.0;c.look=.35;c.nod=-.12;h.sweat=1;h.brow=.7;C[2]=11-p*.3}
 if(id=='p4'){onH();C[2]+=.5;h.sweat=1;h.shock=0;h.brow=.2;h.look=u>.5?.45:-.1}
 if(id=='c5'){c.shock=.9;c.al=c.ar=1.7;c.y=Math.abs(Math.sin(u*9))*.08;h.shock=.8;h.sweat=1;C[2]=11;shake=u<.3?.05:0}
 if(id=='p5'){onH();C[2]+=1.5;L[1]+=.25;C[1]+=.2;h.brow=-.5;h.af=1.9;h.nod=.06}
 if(id=='c7x'){onC();c.brow=-.8;c.lean=-.05;c.bf=1.1;C[2]-=.4}
 if(id=='p7'){const a=back((u-1.0)/.4);h.brow=-.3;h.af=1.5*cl(u);cap1.visible=u>1.0;onH();C[0]=.4;L[0]=.62;C[2]+=.6;cap1.position.set(-.1,1.5+Math.sin(t*3)*.03,1.0);cap1.rotation.set(.12,.5+Math.sin(t*1.5)*.25,0);cap1.scale.setScalar(Math.max(.001,.62*a));h.look=u>1?-.3:0;cv=false}
 if(id=='c8'){up=330;C=[-.75,2.1,7.3-p*.5];L=[-.92,1.6,.7];hv=false;c.ry=.1;c.look=Math.sin(u*1.5)*.1;c.tilt=.12;c.brow=.7;c.af=c.bf=1.45;cap1.visible=true;cap1.scale.setScalar(.48);cap1.position.set(-.9,.6,1.62);cap1.rotation.set(.2,.45+Math.sin(t*1.4)*.15,0);O=vig}
 if(id=='g3'){cv=hv=false;boss.dress(true);C=[-4.4,2.2,mix(8.4,6.9,p)];L=[-4.4,1.75,-.6];up=260;boss.pose(t,{x:-4.4,z:-.6,s:1,ry:.12,talk:tk('boss'),happy:u>q.e-q.s?1:0,brow:-.2,nod:.04,bf:u>1.2?2.2:.1})}
 if(id=='shock'||id=='end'){c.shock=1;c.sweat=1;c.brow=.9;c.ry=.1;c.look=0;h.shock=1;h.sweat=1;h.ry=-.1;h.brow=.8;C[2]=id=='end'?10.8:mix(11.4,10.8,out(u/.35));shake=id=='shock'&&u<.4?.07:0;cap1.visible=true;cap1.scale.setScalar(.72);cap1.position.set(-.92,1.6,.75);cap1.rotation.set(-.06,.1,.07);if(id=='shock')cap1.position.y=mix(3.3,1.6,Math.pow(cl((u-.35)/.3),2))}
 if(cv)cat.pose(t,c);if(hv)chef.pose(t,h);
 if(id=='card')O=`<div class=t style="top:${1390-out(u/.4)*15}px;opacity:${out(u/.3)*(1-io((u-1.15)/.25))}"><span style="font-size:120px;-webkit-text-stroke:18px #14142B;paint-order:stroke fill">구내식당</span></div>`}
for(const s of[RM,BK,KT,FR])s.visible=s==set;sc.background=new V.Color(set==RM?'#5A4638':set==BK?'#D9C7AE':set==KT?'#BFE3D6':'#4B5D78');
cam.position.set(C[0]+Math.sin(t*70)*shake,C[1]+Math.cos(t*83)*shake,C[2]);cam.lookAt(...L);if(id=='end')up=60;cam.setViewOffset(1080,1920,0,up,1080,1920);R.render(sc,cam);
if(id=='hook')O=vig+`<div class=t style="top:190px;font-size:58px;color:#FFD43B;-webkit-text-stroke:14px #14142B;paint-order:stroke fill">신입사원 냥대리 · 2화</div>`;
if(id=='end'){const a=out(u/.4);O=`<div style="position:absolute;inset:0;background:rgba(20,20,43,${.72*a})"></div><div class=t style="top:${520+(1-a)*60}px;opacity:${a}"><div style="font-size:150px;color:#FFD43B">3화에 계속</div><div style="font-size:64px;margin-top:44px;opacity:${out((u-.5)/.4)}">생선 도둑은 정말 회장님?</div><div style="font-size:52px;margin-top:26px;color:#C9D2FF;opacity:${out((u-1)/.4)}">댓글로 추리해 주세요</div></div>`}
document.getElementById('o').innerHTML=O;const n=NM[q.who];document.getElementById('c').innerHTML=q.who&&t<q.e+.22?`<div class=n style="background:${n[1]}">${n[0]}</div><div class=l>${q.text}</div>`:''}
