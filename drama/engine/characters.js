// 숏드라마 등장인물. 에피소드의 drama.js에서 다시 만들거나 고치지 않는다.
// 냥대리는 고정 캐릭터: makeNyang()으로만 만든다. 기준은 drama/CHARACTER.md와 drama/nyang.png.
const NYANG=Object.freeze({kind:'cat',fur:'#FFF4E3',body:'#FFFFFF',tie:'#3355FF',badge:1});
const makeNyang=()=>chr(NYANG);
function chr(o){const g=grp(),h=grp(),K=mat('#17172A',.15),wh=mat('#fff',.3);h.position.y=1.38;g.add(h);
h.add(ball(.78,o.fur,0,0,0,1.12,.95,1));
if(o.kind=='cat'){for(const s of[-1,1]){const e=mesh(new V.ConeGeometry(.3,.56,32),'#FF8B3D',s*.52,.74,0);e.rotation.z=-s*.42;const n=mesh(new V.ConeGeometry(.18,.36,32),'#FFB3A7',s*.51,.71,.14);n.rotation.z=-s*.42;h.add(e,n)}const p=ball(.3,'#FF8B3D',.3,.45,.44,1.1,.75,.55);p.rotation.set(-.6,.3,-.4);h.add(p)}
if(o.kind=='dog'){for(const s of[-1,1]){const e=ball(.3,o.ear,s*.86,.1,-.02,.55,1.5,.8);e.rotation.z=s*.22;h.add(e)}h.add(ball(.4,o.muz,0,-.24,.5,1.15,.8,.85));for(const s of[-1,1]){const m=ball(.2,'#fff',s*.19,-.2,.83,1.25,.6,.6);m.rotation.z=-s*.35;h.add(m)}}
if(o.kind=='rab'){for(const s of[-1,1]){const e=ball(.2,o.fur,s*.32,1.15,-.02,.85,2.9,.6),n=ball(.13,'#FFB9C6',s*.32,1.15,.09,.8,3.1,.45);e.rotation.z=n.rotation.z=-s*.13;h.add(e,n)}h.add(box(.13,.17,.06,'#fff',0,-.4,.7,.03))}
for(const s of[-1,1])h.add(ball(.13,o.kind=='dog'?'#D98E6A':'#FF9E94',s*.55,-.17,.57,1,.7,.35));
const dz=o.kind=='dog'?.13:0;h.add(ball(o.kind=='dog'?.11:.06,o.kind=='dog'?'#2A1C1A':'#FF7A6B',0,o.kind=='dog'?-.06:-.09,.79+dz,1.3,.85,.7));
const eyes=[-1,1].map(s=>{const e=grp(),pu=grp(ball(.115,K,0,0,0,1,1.25,.6),ball(.036,new V.MeshBasicMaterial({color:'#fff'}),.035,.06,.065)),sc=ball(.22,wh,0,.02,-.05,1,1.15,.55),ar=tor(.11,.032,K,0,-.04,.04,Math.PI);pu.position.z=0;e.add(pu,sc,ar);e.position.set(s*.3,.05,.72);h.add(e);return{e,pu,sc,ar}});
const brows=[-1,1].map(s=>{const b=cap(o.kind=='dog'?.06:.032,.19,o.brow||'#17172A',s*.31,.36,.71);h.add(b);return b});
if(o.kind=='dog')for(const s of[-1,1])h.add(tor(.24,.026,'#E2B23C',s*.3,.05,.82));
const my=o.kind=='dog'?-.4:-.27,mo=ball(.13,mat('#8E2336',.6),0,my,.7+dz*.9,1,1,.5),to=ball(.075,'#FF7A6B',0,my-.06,.745+dz*.9,1.1,.6,.4);h.add(mo,to);
const bm=mat(o.body),body=ball(.5,bm,0,.52,0,1,1.05,.9);g.add(body);const tie=grp(box(.13,.11,.09,o.tie,0,.83,.42,.03),box(.17,.4,.07,o.tie,0,.57,.48,.04));tie.rotation.x=-.03;g.add(tie);
if(o.badge){const b=grp(box(.26,.32,.05,'#fff',0,0,0,.03),box(.12,.12,.06,'#FF8B3D',0,.04,.01,.03));b.position.set(.27,.5,.44);b.rotation.y=.45;g.add(b)}
let hat;if(o.kind=='dog'){hat=grp(ball(.72,'#6E6A5A',0,.42,-.04,1.1,.55,1.02),ball(.42,'#5C584A',0,.46,.58,1.1,.16,.75));h.add(hat)}
for(const s of[-1,1])g.add(ball(.19,o.fur,s*.24,.12,.18,1,.7,1.35));
const arms=[-1,1].map(s=>{const p=grp(cap(.125,.3,bm,0,-.24,0),ball(.135,o.fur,0,-.44,0));p.position.set(s*.42,.78,.08);g.add(p);return p});
let tail;if(o.kind=='cat'){tail=mesh(new V.TubeGeometry(new V.CatmullRomCurve3([[0,0,0],[.35,.05,-.3],[.7,.4,-.35],[.68,.85,-.3]].map(p=>new V.Vector3(...p))),30,.1,14),'#FF8B3D',.1,.3,-.3);g.add(tail)}
const drops=[0,1].map(i=>{const d=ball(.075,mat('#6CC8FF',.15),0,0,0,.8,1.3,.8);h.add(d);return d});
// p: x,y,z,s,ry,look,nod,tilt,lean,al/ar(팔 벌림),af/bf(팔 앞으로),shock,happy,brow(+걱정 -화남),sweat,talk
g.pose=(t,p={})=>{const{x=0,y=0,z=0,s=1,ry=0,look=0,nod=0,tilt=0,lean=0,al=0,ar=0,af=0,bf=0,shock=0,happy=0,brow=0,sweat=0,talk=0}=p;g.visible=true;const b=Math.sin(t*4+(o.ph||0))*.014,sh=shock*Math.sin(t*45)*.012;g.position.set(x+sh,y,z);g.scale.set(s*(1+b*.5),s*(1-b),s*(1+b*.5));g.rotation.set(0,ry,lean);h.rotation.set(nod+talk*.06*Math.sin(t*9),look,tilt+Math.sin(t*1.9+(o.ph||0))*.025);
const bl=(t+(o.ph||0))%3.3<.12&&!shock?.1:1;eyes.forEach(q=>{q.sc.visible=shock>.3;q.sc.scale.set(mix(.5,1.15,shock),mix(.5,1.3,shock),.55);q.pu.visible=!happy;q.ar.visible=!!happy;const k=mix(1,.42,shock);q.pu.scale.set(k,k*bl,1);q.pu.position.z=shock*.08});
brows.forEach((r,i)=>{const s=i?1:-1;r.rotation.z=Math.PI/2+s*(-brow*.5);r.position.y=.36+shock*.12+Math.abs(brow)*.02});
const T=Math.max(talk,shock*.75);mo.scale.set(mix(.75,1.05,T),mix(.16,1.1,T),.5);to.visible=T>.35;
arms[0].rotation.set(-af-.15,0,-.3-al);arms[1].rotation.set(-bf-.15,0,.3+ar);if(tail)tail.rotation.y=Math.sin(t*2.6)*.35;
drops.forEach((d,i)=>{const c=(t*.8+i*.5)%1;d.visible=sweat>0;d.position.set(i?.72:-.72,.45-c*.7,.42);d.scale.set(.8*(1-c*.5),1.3*(1-c*.5),.8)})};
g.dress=boss=>{if(hat)hat.visible=!boss;if(o.kind=='dog'){bm.color.set(boss?'#1E2550':'#5E8A63');tie.visible=boss}};return g}
