import asyncio,subprocess,json,wave,numpy as np,edge_tts
R=48000;D=60.0;S=json.load(open("story.json"))["scenes"]
J=[(i,j,x) for i,s in enumerate(S) for j,x in enumerate(s["lines"])]
def say(x): return x[1] if isinstance(x,list) else x
def cap(x): return x[0] if isinstance(x,list) else x
async def go(): await asyncio.gather(*[edge_tts.Communicate(say(x),"ko-KR-SunHiNeural",rate="+4%",pitch="+4Hz").save(f"{i}_{j}.mp3") for i,j,x in J])
asyncio.run(go());A={}
for i,j,x in J:
    y=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"{i}_{j}.mp3","-ac","1","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
    n=np.where(abs(y)>.01)[0];A[i,j]=y[max(0,n[0]-1200):n[-1]+2400]
sp=sum(len(a) for a in A.values())/R;gap=(D-.3-1.4-sp)/(len(J)-1+1.2*(len(S)-1))
print("speech",round(sp,1),"gap",round(gap,2),"OK" if .15<=gap<=.6 else "ADJUST SCRIPT LENGTH (gap must be .15~.6)")
t=.3;P=[];T=[]
for i,s in enumerate(S):
    a=0 if i==0 else t-.25;L=[]
    for j,x in enumerate(s["lines"]):
        y=A[i,j];L.append(dict(text=cap(x),s=t,e=t+len(y)/R));P.append((t,y));t+=len(y)/R+gap
    t+=1.2*gap;T.append(dict(s=a,lines=L))
N=int(D*R);v=np.zeros(N);m=np.zeros(N)
def add(b,s,x):
    i=int(s*R)
    if i<N:b[i:i+len(x)]+=x[:N-i]
for s,y in P:add(v,s,y)
v*=.8/abs(v).max()
def pl(f,d,a):
    q=np.arange(int(d*R))/R;return a*np.exp(-q*6)*(np.sin(2*np.pi*f*q)+.3*np.sin(4*np.pi*f*q))*np.minimum(1,q*200)
C=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]];b=30/104
for j in range(int(D/b)+1):
    c=C[j//8%4];add(m,j*b,pl(c[[0,2,1,3,2,1,3,2][j%8]],.7,.1))
    if j%8==0:add(m,j*b,pl(c[0]/2,1.4,.2))
    if j%2==0 and j//32%4!=3:
        q=np.arange(int(.18*R))/R;add(m,j*b,.2*np.exp(-q*22)*np.sin(2*np.pi*(50*q+6*(1-np.exp(-q*30)))))
m*=1-.6*np.minimum(1,np.convolve(abs(v),np.ones(9600)/9600,"same")*12);f=int(1.2*R);m[-f:]*=np.linspace(1,0,f)
for s in T:add(m,s["s"]+.1,pl(880,.35,.1));add(m,s["s"]+.17,pl(1318,.35,.08))
w=wave.open("mix.wav","wb");w.setparams((1,2,R,0,"NONE",""));w.writeframes((np.clip(v+m,-.98,.98)*32767).astype("<i2").tobytes());w.close()
h=R//30;e=np.sqrt((v[:N//h*h].reshape(-1,h)**2).mean(1));e=np.minimum(1,e/np.percentile(e[e>.02],85))
json.dump(dict(dur=D,scenes=T,env=[round(float(x),2) for x in e]),open("time.json","w"),ensure_ascii=False)
