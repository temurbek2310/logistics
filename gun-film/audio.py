"""Soundtrack in code, no samples. 140 BPM, 30 beats. Every cue sits on the beat number used in the picture."""
import numpy as np, wave, sys
SR=48000; B=60/140; N=int(30*B*SR)+1; rs=np.random.default_rng(4); L=np.zeros((N,2)); wet=np.zeros((N,2)); mus=np.zeros((N,2))
t_=lambda d: np.arange(int(d*SR))/SR
def put(bus,x,b,g=1,pan=0):
    i=int(b*B*SR); x=x[:max(0,N-i)]; bus[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.41; bus[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.41
def filt(x,lo=None,hi=None):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); H=np.ones_like(f)
    if lo: H*=1/(1+(np.maximum(f,1e-3)/lo)**4)
    if hi: H*=1-1/(1+(f/hi)**4)
    return np.fft.irfft(X*H,len(x))
nz=lambda d: rs.uniform(-1,1,int(d*SR))
def sweep(f0,f1,d,k): t=t_(d); return np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*k))/SR)
def kick(g=1): t=t_(.35); return np.tanh(2.2*sweep(190,46,.35,34)*np.exp(-t*9))*g
def click(f=2600,d=.05): t=t_(d); return (np.sin(2*np.pi*f*t)*.5+np.sin(2*np.pi*f*1.73*t)*.4)*np.exp(-t*130)+filt(nz(d),hi=2500)*np.exp(-t*220)*.8
def clack(): a=np.zeros(int(.12*SR)); c=click(1500,.07); a[:len(c)]+=c; d=click(900,.07)*1.2; k=int(.03*SR); a[k:k+len(d)]+=d; return a
def shot(d=1.6): t=t_(d); return np.tanh(3*(filt(nz(d),lo=5200)*np.exp(-t*20)*1.5+sweep(230,38,d,20)*np.exp(-t*5)*1.1+filt(nz(d),lo=700)*np.exp(-t*4.5)*1.3))
def whoosh(d,peak=.7,lo=300,hi=3500):
    x=nz(d); n=len(x); u=np.arange(n)/n; env=np.where(u<peak,(u/peak)**2.5,((1-u)/(1-peak))**1.6); a=filt(x,lo=lo,hi=80)*3; b=filt(x,lo=hi,hi=400); return (a*(1-env)+b*env)*env
def saw(f,d,det=.004): t=t_(d); return sum(2*((f*k*t+p)%1)-1 for k,p in((1-det,.1),(1,.4),(1+det,.8)))/3
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.5,cut=2600): t=t_(d); return filt(saw(hz(m),d),lo=cut)*np.exp(-t*8)
def bass(m,d=.2): t=t_(d); return np.tanh(2*filt(saw(hz(m),d,.002)+np.sin(2*np.pi*hz(m-12)*t)*1.4,lo=600))*np.minimum(1,t*300)*np.minimum(1,(d-t)*80)
def twang(m,d=1.6): # spaghetti-western guitar: plucked string with tremolo
    p=int(SR/hz(m)); buf=filt(rs.uniform(-1,1,p),lo=3500); out=np.empty(int(d*SR))
    for i in range(0,len(out),p):
        k=min(p,len(out)-i); out[i:i+k]=buf[:k]; buf=.994*(.5*buf+.5*np.roll(buf,1))
    t=t_(d); return out*(1+.35*np.sin(2*np.pi*7*t))*np.exp(-t*1.3)*2.2
# --- opening: tension and clicks
t=t_(4*B); put(mus,filt(saw(hz(38),4*B),lo=350)*np.minimum(1,t/1.2)*.3,0)
for b in (.8,1.3): put(L,clack(),b-.05,.8)
for i in range(22): u=i/21; put(L,click(1700+900*u),1.55+1.4*(u*.5+.5*(1-(1-u)**1.0)*1),.12+.3*np.sin(u*np.pi),np.sin(i)*.4)
put(L,clack(),3,1.2); put(L,shot(.7),3.05,.42); put(wet,shot(.5),3.05,.25)
put(L,whoosh(2.2*B,.62),3.1,1.1)
# --- western groove
for b in (5,6,7,8): put(mus,kick(),b,.75)
for b in (6,8): put(mus,filt(nz(.16),hi=1200)*np.exp(-t_(.16)*28),b,.4)
for i in range(16): put(mus,filt(nz(.04),hi=7000)*np.exp(-t_(.04)*110),5+i*.25,.12+.1*(i%2),.3)
for b,m in ((5,38),(5.75,38),(6.5,41),(7,38),(7.75,36),(8.5,33)): put(mus,bass(m,.26),b,.42)
for b,m in ((5.5,62),(5.75,65),(6,69),(6.5,74),(7.5,72),(7.75,69),(8.25,65),(8.5,62)): x=twang(m); put(mus,x,b,.3,-.25); put(wet,x,b,.22,.3)
for i in range(5): put(L,whoosh(.17,.5,lo=900,hi=2600),4.7+i*.33,.5*(1-i*.15),(-1)**i*.5)   # twirl
for i in range(6): put(L,click(2100+130*i),6.1+i*.1,.28,.3)                                 # rounds appear
put(L,clack(),7.05,.6); put(L,clack(),8.05,1.1); put(L,whoosh(.4,.6),8.95,.6)               # index, cock, aim
# silence before the shot
mus[int(9.25*B*SR):int(10*B*SR)]*=.0; put(mus,sweep(60,52,.7*B,2)*.25*np.linspace(0,1,int(.7*B*SR)),9.25)
put(L,shot(),10,1.15); put(wet,shot(),10,.7)
d=2*B; t=t_(d); f=300+1500*(t/d)**2; put(L,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*np.minimum(1,t/d*1.02))**2*.12*(1+.5*np.sin(2*np.pi*23*t)),10,1); put(L,whoosh(d,.97),10,.9)
for b in (10.75,11.25,11.5,11.75): put(mus,kick(),b,.5)
# --- impact, glass, splinters, dive
put(L,shot(1.0),12,.8); put(wet,shot(.7),12,.5)
for i in range(46): b=12+rs.exponential(.35); put(L,click(rs.uniform(1500,7500),.05+rs.random()*.05),b,.16*np.exp(-(b-12)*1.2),rs.uniform(-.9,.9))
for b in (12.25,12.45,12.6): put(L,filt(nz(.05),hi=300)*np.sin(2*np.pi*120*t_(.05)),b,.7,.4)  # the O winks
put(L,whoosh(2.2*B,.7),12.3,1.1)
# --- arcade drop
for i in range(16):
    b=14+i*.25; m=(62,69,74,77,62,69,74,81,60,67,72,76,60,69,72,84)[i]; put(mus,pluck(m,.35,4200),b,.26,(-1)**i*.5); put(wet,pluck(m,.3,4200),b,.14)
for b in (14,15,16,17): put(mus,kick(),b,.85)
for b in (15,17): put(mus,filt(nz(.2),hi=900)*np.exp(-t_(.2)*20),b,.45)
for i in range(8): put(mus,bass((38,38,38,41,36,36,33,36)[i],.17),14.25+i*.5,.42); put(mus,filt(nz(.07),hi=7500)*np.exp(-t_(.07)*50),14.5+i*.5,.22)
for i,m in enumerate((74,77,81,86)): put(L,pluck(m,.3,7000),14.4+i*.12,.22)
# --- loading, invaders, two blasts
for b in (16,16.5): put(L,whoosh(.3,.9),b-.65,.5,-.4 if b==16 else .4); put(L,clack(),b-.03,1.6); put(L,kick(),b,.5)
for i in range(4):                                                                         # invader march, four notes down
    b=17+i*.5; x=np.sign(np.sin(2*np.pi*hz((45,43,41,40)[i])*t_(.13)))*np.exp(-t_(.13)*9); put(L,filt(x,lo=1400),b+.25,.55)
put(L,whoosh(.35,.6),17.2,.6)
for i in range(6): put(L,filt(np.sign(np.sin(2*np.pi*hz(74+i*2)*t_(.05))),lo=5000)*np.exp(-t_(.05)*30),18.25+i*.1,.1)
def boom(b,g):
    put(L,shot(1.7),b,1.15*g); put(L,sweep(120,30,.9,7)*np.exp(-t_(.9)*3.5),b,.8*g); put(wet,shot(),b,.7)
    for i in range(60): q=b+.1+rs.exponential(.45); m=74+int(rs.choice([0,3,5,7,10,12,15,17,19])); d=.07; put(L,filt(np.sign(np.sin(2*np.pi*hz(m)*t_(d))),lo=6500)*np.exp(-t_(d)*45),q,.13*np.exp(-(q-b)*.9),rs.uniform(-.9,.9))
boom(19,1); put(L,clack(),19.85,1.5); put(L,clack(),20.25,1.8)
for i in range(9): put(L,filt(np.sin(2*np.pi*(hz(81)+25*np.sin(2*np.pi*31*t_(.08)))*t_(.08)),lo=4000)*np.hanning(int(.08*SR)),20.05+i*.1,.16)  # trembling survivor
for i,m in enumerate((81,79,76)): put(L,pluck(m,.2,6000),20.45+i*.12,.25)                     # white flag
boom(21,1.05)
for b in (21.75,22,22.5,23): put(mus,kick(),b,.75)
for i in range(6): put(mus,bass((38,38,41,36,33,36)[i],.17),21.75+i*.25,.36)
for i in range(8): b=21.75+i*.2; put(mus,pluck((74,77,81,86,84,81,77,74)[i],.3,5000),b,.2,(-1)**i*.5)
put(L,whoosh(.5,.6),22.2,.45)
put(L,clack(),23.3,1.3); put(L,clack(),23.48,1.8); put(L,filt(nz(.6),hi=3000)*np.exp(-t_(.6)*6),23.5,.3); put(L,whoosh(.45,.55,lo=500,hi=2800),23.52,.8)
for i in range(4): put(L,np.sin(2*np.pi*(3100+i*240)*t_(.12))*np.exp(-t_(.12)*35),24.2+i*.22,.14*(1-i*.2),.5)   # shell tinkles away
put(L,whoosh(2.4*B,.66),23.95,1.15)
# --- alley: rain and a slow, heavy half-time beat
d=5.2*B; t=t_(d); r_=np.stack([filt(nz(d),hi=1800),filt(nz(d),hi=1800)],1)*np.minimum(1,t/(1.1*B))[:,None]**2; i0=int(24.6*B*SR); r_=r_[:N-i0]; L[i0:i0+len(r_)]+=r_*.075
for i in range(70): b=25.3+rs.random()*4.6; put(L,np.sin(2*np.pi*rs.uniform(900,2600)*t_(.03))*np.exp(-t_(.03)*160),b,.05,rs.uniform(-.9,.9))
for b in (26,26.75,28,28.75): put(mus,kick(),b,.95)
for b in (27,29): x=filt(nz(.35),hi=700)*np.exp(-t_(.35)*13); put(mus,x,b,.55); put(wet,x,b,.3)
for i in range(16): put(mus,filt(nz(.05),hi=7000)*np.exp(-t_(.05)*80),26+i*.25,.1+.08*(i%4==2),.3)
for b,m,q in ((26,31,.6),(26.75,31,.25),(27.5,34,.3),(28,29,.6),(28.75,29,.25),(29.5,30,.2)): put(mus,bass(m,q),b,.6)
for b,m in ((26,67),(26.5,70),(27.25,74),(28,65),(28.5,70),(29.25,72)): x=pluck(m,.9,1500); put(mus,x,b,.3,-.3); put(wet,x,b,.3,.4)
for b in (27.03,27.53): put(L,click(1900,.06),b,.7)
put(L,clack(),27.88,1.2); put(L,clack(),28.25,1.4)
put(L,clack(),15.02,1.5); put(L,whoosh(.12,.5),15.05,.5); put(L,clack(),15.62,1.8)               # chk-chk
# room
n=int(1.6*SR); ir=rs.normal(size=(n,2))*np.exp(-np.arange(n)/SR*4.2)[:,None]; m=N+n; F=lambda x:np.fft.rfft(x,m,axis=0)
rev=np.fft.irfft(F(wet)*F(ir),m,axis=0)[:N]; rev/=np.abs(rev).max()+1e-9
y=L*.8+mus*.8+rev*.3; y=np.tanh(y*1.05); y/=np.abs(y).max()/.92; k=int(.12*SR); y[-k:]*=np.linspace(1,0,k)[:,None]
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes())
