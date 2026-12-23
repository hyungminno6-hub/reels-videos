const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,p)=>a+(b-a)*p,out=p=>1-Math.pow(1-cl(p),4),back=p=>{p=cl(p);return Math.max(.001,1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2))},io=p=>{p=cl(p);return p*p*(3-2*p)};
const V=THREE,mat=(c,r=.45,m=0)=>new V.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const mesh=(g,c,x=0,y=0,z=0)=>{const o=new V.Mesh(g,typeof c=='string'?mat(c):c);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
const box=(w,h,d,c,x,y,z,r=.12)=>mesh(new RoundedBoxGeometry(w,h,d,5,Math.min(r,w/2.01,h/2.01,d/2.01)),c,x,y,z);
const ball=(r,c,x,y,z,sx=1,sy=1,sz=1)=>{const o=mesh(new V.SphereGeometry(r,40,28),c,x,y,z);o.scale.set(sx,sy,sz);return o};
const cyl=(r1,r2,h,c,x,y,z)=>mesh(new V.CylinderGeometry(r1,r2,h,48),c,x,y,z);
const cap=(r,h,c,x,y,z)=>mesh(new V.CapsuleGeometry(r,h,8,20),c,x,y,z);
const tor=(r,t,c,x,y,z,a=Math.PI*2)=>mesh(new V.TorusGeometry(r,t,18,56,a),c,x,y,z);
const ext=(pts,d,c)=>{const s=new V.Shape(pts.map(p=>new V.Vector2(...p)));const o=mesh(new V.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4}),c);o.geometry.translate(0,0,-d/2);return o};
const star=(r,d,c)=>ext([...Array(10)].map((_,i)=>{const a=i*Math.PI/5+Math.PI/2,q=i%2?r*.5:r;return[Math.cos(a)*q,Math.sin(a)*q]}),d,c);
const check=(s,c)=>{const g=new V.Group(),a=box(.16*s,.42*s,.16*s,c,-.2*s,-.08*s,0,.08*s),b=box(.16*s,.85*s,.16*s,c,.12*s,.1*s,0,.08*s);a.rotation.z=.75;b.rotation.z=-.65;g.add(a,b);return g};
const grp=(...a)=>{const g=new V.Group();a.length&&g.add(...a);return g};
// 그림 패널: draw(ctx,w,h), 가로 w 세로 h(3D 단위), 1단위=300px
const pic=(w,h,draw,r=.12)=>{const k=300,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const x=c.getContext('2d');x.beginPath();x.roundRect(0,0,c.width,c.height,r*k);x.clip();draw(x,c.width,c.height);const t=new V.CanvasTexture(c);t.colorSpace=V.SRGBColorSpace;t.anisotropy=8;return new V.Mesh(new V.PlaneGeometry(w,h),new V.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}))};
const word=(x,s,px,cx,cy,col)=>{x.font=`900 ${px}px P`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;s.split('\n').forEach((l,i,a)=>x.fillText(l,cx,cy+(i-(a.length-1)/2)*px*1.2))};
const sign=(s,w,h,bg,col,px=90)=>{const g=grp(box(w,h,.2,bg,0,0,0,.18)),p=pic(w-.1,h-.1,(x,W,H)=>word(x,s,px,W/2,H/2+4,col));p.position.z=.105;g.add(p);return g};
const phone=(w,h,draw,c='#1B1B3A')=>{const g=grp(box(w,h,.24,c,0,0,0,.2)),p=pic(w-.2,h-.2,draw,.14);p.position.z=.125;g.add(p);return g};
function makeCat(){const g=grp(),head=grp(),W='#FFF4E3',O='#FF8B3D',K=mat('#1B1B2E',.15);head.position.y=1.38;
head.add(ball(.78,W,0,0,0,1.12,.95,1));for(const s of[-1,1]){const e=mesh(new V.ConeGeometry(.3,.56,32),O,s*.52,.74,0);e.rotation.z=-s*.42;const n=mesh(new V.ConeGeometry(.18,.36,32),'#FFB3A7',s*.51,.71,.14);n.rotation.z=-s*.42;head.add(e,n,ball(.13,'#FF9E94',s*.53,-.17,.58,1,.7,.35))}
const patch=ball(.3,O,.3,.45,.44,1.1,.75,.55);patch.rotation.set(-.6,.3,-.4);head.add(patch);
const eyes=[-1,1].map(s=>{const e=grp(ball(.115,K,0,0,0,1,1.25,.6),ball(.036,new V.MeshBasicMaterial({color:'#fff'}),.035,.06,.065));e.position.set(s*.3,.05,.72);head.add(e);return e});
head.add(ball(.06,'#FF7A6B',0,-.09,.79,1.3,.8,.7));const mouth=ball(.13,mat('#8E2336',.6),0,-.27,.7,1,1,.5),ton=ball(.075,'#FF7A6B',0,-.33,.745,1.1,.6,.4);head.add(mouth,ton);
const band=tor(.9,.055,'#3355FF',0,0,0,Math.PI);head.add(band);for(const s of[-1,1]){const c=cyl(.24,.24,.16,'#3355FF',s*.92,-.02,0);c.rotation.z=Math.PI/2;head.add(c)}
const mic=cap(.028,.42,'#3355FF',-.74,-.33,.4);mic.rotation.set(1.1,0,-.5);head.add(mic,ball(.075,'#1B1B2E',-.5,-.42,.68));
g.add(head,ball(.5,W,0,.52,0,1,1.05,.9),tor(.33,.09,'#3355FF',0,.86,.02));g.children[2].rotation.x=Math.PI/2;for(const s of[-1,1])g.add(ball(.19,W,s*.24,.12,.18,1,.7,1.35));
const arms=[-1,1].map(s=>{const p=grp(cap(.125,.3,W,0,-.24,0));p.position.set(s*.42,.78,.08);g.add(p);return p});
const tail=mesh(new V.TubeGeometry(new V.CatmullRomCurve3([[0,0,0],[.35,.05,-.3],[.7,.4,-.35],[.68,.85,-.3]].map(p=>new V.Vector3(...p))),30,.1,14),O,.1,.3,-.3);tail.add(ball(.1,O,.68,.85,-.3));g.add(tail);
// o: x,z,s(크기),ry(몸 방향),look(고개 좌우),tilt,wave(오른팔 흔들기 0~1),up(양팔 들기 0~1),point(오른팔 옆으로 0~1),hop(높이)
g.pose=(t,env,o={})=>{const{x=0,z=.8,s=1,ry=0,look=0,tilt=0,wave=0,up=0,point=0,hop=0}=o,b=Math.sin(t*5)*.02;g.position.set(x,hop+.12,z);g.scale.set(s*(1+b*.5),s*(1-b*.5),s*(1+b*.5));g.rotation.y=ry;head.rotation.set(-.04+env*.06,look,tilt+Math.sin(t*2.1)*.04);
const bl=t%3.1<.13?.1:1;eyes.forEach(e=>e.scale.y=bl);mouth.scale.set(mix(.75,1.05,env),mix(.16,1.05,env),.5);ton.visible=env>.35;
arms[0].rotation.set(-.2-.3*env,0,-.35-2.2*up);arms[1].rotation.set(-.2-.3*env,0,.35+2.2*Math.max(up,wave)+1.25*point+Math.sin(t*11)*.35*wave);tail.rotation.y=Math.sin(t*2.6)*.35};return g}
const scenes=[];let R,sc,cam,cat,G,T;
function init(t){T=t;R=new V.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=V.PCFSoftShadowMap;R.toneMapping=V.NeutralToneMapping;document.body.prepend(R.domElement);
sc=new V.Scene();sc.environment=new V.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.55;cam=new V.PerspectiveCamera(32,9/16,.1,80);sc.add(new V.HemisphereLight('#fff','#ccbbdd',1));
const l=new V.DirectionalLight('#fff4e0',2.3);l.position.set(-4,9,7);l.castShadow=true;l.shadow.mapSize.set(1536,1536);Object.assign(l.shadow.camera,{left:-6,right:6,top:7,bottom:-4,far:30});l.shadow.radius=5;l.shadow.bias=-.0006;l.shadow.normalBias=.02;sc.add(l);
const f=new V.Mesh(new V.PlaneGeometry(60,60),new V.ShadowMaterial({opacity:.16}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;sc.add(f);cat=makeCat();sc.add(cat);
G=scenes.map(s=>{const g=grp();const pod=cyl(2.55,2.65,.12,s.pod,0,.06,0);g.add(pod);g.balls=[...Array(6)].map((_,i)=>{const b=ball([.28,.16,.22,.13,.2,.3][i],s.pod,[-2.6,2.5,-2.3,2.2,-1.7,2.9][i],[3.4,3.1,1.6,3.7,1,1.3][i],-3);g.add(b);return b});g.up=s.build(g);sc.add(g);return g});for(const g of G)g.traverse(o=>{o.frustumCulled=false})}
function draw(t){let i=T.scenes.length-1;while(i&&t<T.scenes[i].s)i--;const q=T.scenes[i],s=scenes[i],u=t-q.s,e=T.env[Math.min(T.env.length-1,Math.round(t*30))]||0,L=q.lines.map(l=>l.s-q.s),d=(T.scenes[i+1]?.s??T.dur)-q.s;
G.forEach((g,k)=>g.visible=k==i);sc.background=new V.Color(s.bg);G[i].balls.forEach((b,k)=>b.position.y=[3.4,3.1,1.6,3.7,1,1.3][k]+Math.sin(t*1.3+k)*.09);
const p=i?out(u/.7):1;cam.position.set(Math.sin(t*.35)*.7+(1-p)*3,3.1+Math.sin(t*.27)*.15,15.2-io(u/d)*.9+(1-p)*2);cam.lookAt(0,2.05,0);
cat.pose(t,e,G[i].up(u,L,d,t)||{});R.render(sc,cam);
const H=document.getElementById('h');H.innerHTML=s.title.map((x,k)=>{const z=Math.min(k==0&&s.small?64:138,930/([...x].length*.86)),a=i?out((u-.05-k*.12)/.45):1;return `<div style="font-size:${z}px;opacity:${a};transform:translateY(${(1-a)*60}px);color:${k==s.title.length-1?s.accent:'#1B1B3A'}">${x}</div>`}).join('');
const l=q.lines.find(l=>t>=l.s-.08&&t<=l.e+.2);document.getElementById('c').innerHTML=l?`<span>${l.text}</span>`:''}
