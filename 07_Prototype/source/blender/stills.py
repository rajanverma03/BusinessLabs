from objs import *;import lib,random,sys,time
OUT='/root/w/bl/st/'
import os;os.makedirs(OUT,exist_ok=True);only=sys.argv[1:]
def go(n,w,h,sm,fn,z=9,fov=24):
    if only and n not in only:return
    if not only and os.path.exists(OUT+n+'.png'):return
    t=time.time();reset();lib._M.clear();studio();cam(z,fov);fn();render(OUT+n+'.png',w,h,sm);print('DONE',n,round(time.time()-t),flush=True)
R=lambda g,a:setattr(g,'rotation_euler',[math.radians(q) for q in a])
K=(-24,20,-14)
def mini(p,loc,rot,m,s=.27):
    o=rbox(s*2,s*2,s*1.25,s*.55,m,loc,rot,p,e=s*.3);return o
def field(order,n=64,big=1):
    rnd_=random.Random(7);root=empty();R(root,[a*(.4+.6*order)+(0 if order<1 else 0) for a in(-34,16,-10)]);k=key();k.parent=root;R(k,(0,0,0) if order==1 else tuple((1-order)*a for a in(12,6,-8)));k.scale=(.82,)*3;k.location=(0,0,-.25)
    cells=[(c,r) for r in range(-3,4) for c in range(-6,7) if not(abs(c)<=1 and abs(r)<=1)];rnd_.shuffle(cells);cells=cells[:n];u=.64
    for i,(c,r) in enumerate(cells):
        g=(c*u,r*u,-.3);a=rnd_.uniform(0,6.28);d=rnd_.uniform(1.5,4.0);ch=(d*math.cos(a)*1.15,d*math.sin(a)*.72,rnd_.uniform(-2.5,1.2));q=[g[j]*order+ch[j]*(1-order) for j in range(3)];ro=[(1-order)*rnd_.uniform(-170,170) for _ in range(3)];mini(root,q,ro,('white','white','white','sky','white','blue','white','pale','white','flat')[i%10])
HERO=lambda:(go('hero',960,960,40,lambda:R(key(),K),8.4),go('cta',1100,900,32,lambda:R(key(),(-30,0,0)),7.6),go('dead',760,760,28,lambda:R(key(eye=.12),(-24,30,152)),8.6))

P=('housing','cap','symbol','glass')
def ex(st):
    def f():
        pt=[(),('housing',),('housing','cap'),('housing','cap','symbol'),P,P][st];g0={5:(0,0,0,0)}.get(st,(-.5,.15,.55,1.05));g=key(parts=pt if pt else ('housing',),gap=g0,press=.0)
        if st==0:
            for o in list(g.children):bpy.data.objects.remove(o)
            m=lib.M('flat');[loft_line(q,z,m,g) for q,z in((.99,-.62),(.99,.4),(.7,.4),(.7,.99))]
        R(g,(-52,0,-32) if st<5 else (-40,8,-24));g.scale=(.86,)*3
    return f
def loft_line(h,z,m,g):tube([tuple(q) for q in sq(h,z)],.012,'flat',g,closed=True,k=8)

def aiscene():
    r=random.Random(3);root=empty();R(root,(-22,24,0));k=key(press=.5);k.parent=root;R(k,(0,0,0));k.scale=(.62,)*3
    for i in range(9):
        x=-1.3-i*.36;o=rbox(.62,.8,.05,.07,'white' if i%3 else 'sky',(x,r.uniform(-.9,1.0),r.uniform(-.6,.9)),(r.uniform(-50,50),r.uniform(-50,50),r.uniform(-60,60)),root)
    for i in range(7):o=empty();o.parent=root;o.location=(1.45+i*.36,0,.1);R(o,(0,-62,0));rbox(.86,1.1,.05,.08,'blue' if i==0 else 'white',p=o);rbox(.4,.06,.03,.02,'ink',(-.12,.32,.04),p=o);rbox(.56,.05,.03,.02,'pale',(-.04,.16,.04),p=o)



for k in OBJ:go(k,1100,825,32,(lambda k:lambda:R(OBJ[k](),ROT[k]))(k),9,22 if k not in('jobs',) else 25)
def pair(k):
    def f():
        q=key();q.scale=(.55,)*3;q.location=(0,-1.0,0);R(q,(-62,0,0));o=OBJ[k]();o.scale=(.72,)*3;o.location=(0,.62,.6);R(o,ROT[k])
    return f
HERO()
