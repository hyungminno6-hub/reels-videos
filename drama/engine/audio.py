import asyncio,subprocess,json,wave,numpy as np,edge_tts
R=48000;S=json.load(open("story.json"))
VO={"cat":("ko-KR-SunHiNeural","+12%","+28Hz"),"in":("ko-KR-SunHiNeural","-4%","+18Hz"),"boss":("ko-KR-InJoonNeural","-14%","-22Hz"),"rab":("ko-KR-HyunsuMultilingualNeural","+10%","+14Hz"),"chef":("ko-KR-HyunsuMultilingualNeural","+4%","-20Hz")}
async def go():
    await asyncio.gather(*[edge_tts.Communicate(s.get("say",s["text"]),VO[s["who"]][0],rate=VO[s["who"]][1],pitch=VO[s["who"]][2]).save(s["id"]+".mp3") for s in S if "who" in s])
asyncio.run(go());t=.15;P=[];T=[]
for s in S:
    a=t
    if "who" in s:
        y=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",s["id"]+".mp3","-ac","1","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
        n=np.where(abs(y)>.01)[0];y=y[max(0,n[0]-1000):n[-1]+2400];y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
        w=480;q=np.array([abs(y[i:i+w]).max() for i in range(0,len(y),w)])<.012;K=[];c=0
        for i,z in enumerate(q):
            c=c+1 if z else 0
            if c<=22:K.append(y[i*w:(i+1)*w])
        y=np.concatenate(K);P.append((t,y));e=t+len(y)/R;t=e+s["gap"]
    else:e=t=t+s["dur"]
    T.append(dict(id=s["id"],who=s.get("who"),text=s.get("text"),s=a,e=e,n=t,m=s["m"]))
T[0]["s"]=0;D=t;N=int(D*R);v=np.zeros(N);m=np.zeros(N);fx=np.zeros(N);rng=np.random.default_rng(1)
def add(b,s,x):
    i=int(s*R)
    if 0<=i<N:b[i:i+len(x)]+=x[:N-i]
q_=lambda d:np.arange(int(d*R))/R
for s,y in P:add(v,s,y)
def pz(f,d,a):
    q=q_(d);return a*np.exp(-q*11)*(np.sin(2*np.pi*f*q)+.45*np.sin(4*np.pi*f*q)+.2*np.sin(6*np.pi*f*q))*np.minimum(1,q*400)
b=60/112/2;ml=[523,0,659,587,0,523,392,0,440,0,523,494,0,440,392,0];bs=[131,196,131,196,110,165,98,147]
for x in T:
    k=int(np.ceil(x["s"]/b))
    while k*b<x["n"]:
        if x["m"]=="fun":
            if k%2==0:add(m,k*b,pz(bs[k//2%8],.4,.16))
            else:add(m,k*b,pz(330,.12,.04)+pz(392,.12,.04))
            if ml[k%16]:add(m,k*b,pz(ml[k%16],.35,.075))
        elif x["m"]=="sus" and k%2==0:
            q=q_(.5);add(m,k*b,.2*np.exp(-q*7)*np.sin(2*np.pi*(65 if k//2%4<3 else 69)*q)*np.minimum(1,q*200));add(m,k*b,pz(311 if k%4 else 294,.3,.03))
        k+=1
def sfx(n,s):
    if n=="ding":add(fx,s,sum(.16*np.exp(-q_(1.4)*3.5)*np.sin(2*np.pi*f*q_(1.4)) for f in(1047,1568)))
    if n=="whoosh":q=q_(.6);z=np.convolve(rng.normal(size=len(q)),np.ones(24)/24,"same");add(fx,s,.6*z*np.sin(np.pi*q/.6)**2)
    if n=="boom":q=q_(1.5);add(fx,s,.5*np.exp(-q*3)*np.sin(2*np.pi*(38*q+9*(1-np.exp(-q*12))))+.12*np.exp(-q*20)*rng.normal(size=len(q)))
    if n=="boing":q=q_(.5);add(fx,s,.16*np.exp(-q*6)*np.sin(2*np.pi*(300*q+260*q*q)+3*np.sin(2*np.pi*14*q)))
    if n=="creak":q=q_(1.5);add(fx,s,.05*np.sign(np.sin(2*np.pi*(70+40*np.sin(q*3))*q))*np.sin(np.pi*q/1.5)*(.5+.5*np.sin(2*np.pi*9*q)))
for s,x in zip(S,T):
    if "sfx" in s:
        at={"c2":x["e"]+.05,"c6":x["e"]+.05,"env":x["s"]+.7}.get(s["id"],x["s"]) if "at" not in s else (x["e"]+.05 if s["at"]=="end" else x["s"]+s["at"]);sfx(s["sfx"],at)
m*=1-.5*np.minimum(1,np.convolve(abs(v),np.ones(9600)/9600,"same")*14);k=int(.8*R);m[-k:]*=np.linspace(1,0,k)
z=np.clip((v*1.5+m+fx),-.98,.98);w=wave.open("mix.wav","wb");w.setparams((1,2,R,0,"NONE",""));w.writeframes((z*32767).astype("<i2").tobytes());w.close()
h=R//30;e=np.sqrt((v[:N//h*h].reshape(-1,h)**2).mean(1));e=np.minimum(1,e/np.percentile(e[e>.01],85))
json.dump(dict(dur=D,items=T,env=[round(float(x),2) for x in e]),open("time.json","w"),ensure_ascii=False);print("dur",round(D,1));print([(x["id"],round(x["s"],1)) for x in T])
