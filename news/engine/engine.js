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
const scenes=[];let R,sc,cam,G,T;
function init(t){T=t;R=new V.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=V.PCFSoftShadowMap;R.toneMapping=V.NeutralToneMapping;document.body.prepend(R.domElement);
sc=new V.Scene();sc.environment=new V.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.55;cam=new V.PerspectiveCamera(32,9/16,.1,80);sc.add(new V.HemisphereLight('#fff','#ccbbdd',1));
const l=new V.DirectionalLight('#fff4e0',2.3);l.position.set(-4,9,7);l.castShadow=true;l.shadow.mapSize.set(1536,1536);Object.assign(l.shadow.camera,{left:-6,right:6,top:7,bottom:-4,far:30});l.shadow.radius=5;l.shadow.bias=-.0006;l.shadow.normalBias=.02;sc.add(l);
const f=new V.Mesh(new V.PlaneGeometry(60,60),new V.ShadowMaterial({opacity:.16}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;sc.add(f);
G=scenes.map(s=>{const g=grp();const pod=cyl(2.55,2.65,.12,s.pod,0,.06,0);g.add(pod);g.balls=[...Array(6)].map((_,i)=>{const b=ball([.28,.16,.22,.13,.2,.3][i],s.pod,[-2.6,2.5,-2.3,2.2,-1.7,2.9][i],[3.4,3.1,1.6,3.7,1,1.3][i],-3);g.add(b);return b});const h=grp();h.position.x=s.x||0;h.scale.setScalar(s.s||1);g.add(h);g.up=s.build(h);sc.add(g);return g});for(const g of G)g.traverse(o=>{o.frustumCulled=false})}
function draw(t){let i=T.scenes.length-1;while(i&&t<T.scenes[i].s)i--;const q=T.scenes[i],s=scenes[i],u=t-q.s,L=q.lines.map(l=>l.s-q.s),d=(T.scenes[i+1]?.s??T.dur)-q.s;
G.forEach((g,k)=>g.visible=k==i);sc.background=new V.Color(s.bg);G[i].balls.forEach((b,k)=>b.position.y=[3.4,3.1,1.6,3.7,1,1.3][k]+Math.sin(t*1.3+k)*.09);
const p=i?out(u/.7):1;cam.position.set(Math.sin(t*.35)*.7+(1-p)*3,3.1+Math.sin(t*.27)*.15,15.2-io(u/d)*.9+(1-p)*2);cam.lookAt(0,2.05,0);
G[i].up(u,L,d,t);R.render(sc,cam);
const H=document.getElementById('h');H.innerHTML=s.title.map((x,k)=>{const z=Math.min(k==0&&s.small?64:138,930/([...x].length*.86)),a=i?out((u-.05-k*.12)/.45):1;return `<div style="font-size:${z}px;opacity:${a};transform:translateY(${(1-a)*60}px);color:${k==s.title.length-1?s.accent:'#1B1B3A'}">${x}</div>`}).join('');
const l=q.lines.find(l=>t>=l.s-.08&&t<=l.e+.2);document.getElementById('c').innerHTML=l?`<span>${l.text}</span>`:''}
