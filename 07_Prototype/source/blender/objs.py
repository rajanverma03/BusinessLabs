from lib import *
def software():
    g=empty('software')
    for i,(m,z,x,y) in enumerate((('sky',-.5,-.34,.3),('blue',-.05,0,0),('white',.4,.34,-.3))):
        w=empty();w.parent=g;w.location=(x,y,z);rbox(1.9,1.35,.12,.17,m,p=w)
        if i==2:
            rbox(1.62,.05,.04,.02,'pale',(0,.4,.08),p=w)
            for j in range(3):ball(.045,'flat' if j==0 else 'pale',(-.74+j*.13,.53,.08),w)
            for j,(l,c) in enumerate(((.95,'ink'),(1.25,'pale'),(1.1,'pale'))):rbox(l,.08,.05,.04,c,(-.78+l/2,.2-j*.18,.09),p=w)
            rbox(.6,.22,.09,.09,'flat',(-.48,-.44,.1),p=w)
    return g
def ai():
    g=empty('ai');ball(.42,'blue',(0,0,0),g);ball(.72,'glass',(0,0,0),g)
    for a,b in((68,20),(75,-55)):ring(1.12,.018,'white',g,rot=(a,b,0))
    for i in range(7):
        a=2*math.pi*i/7+.3;R=1.16+.08*(i%2);z=.45*math.sin(a*2+1);q=(R*math.cos(a),R*math.sin(a)*.92,z);ball(.17 if i%3 else .24,('white','flat','ink','white','sky','flat','white')[i],q,g);d=Vector(q).normalized();tube([tuple(d*.7),tuple(Vector(q)*.9)],.017,'white',g)
    return g
CUR=[(-.62,.95),(.72,.02),(.12,-.06),(-.28,-.62)]
def design():
    g=empty('design');W,H=1.0,.72
    tube([(-W,-H,0),(W,-H,0),(W,H,0),(-W,H,0)],.026,'white',g,closed=True) if 0 else [tube([a,b],.026,'white',g) for a,b in(((-W,-H,0),(W,-H,0)),((W,-H,0),(W,H,0)),((W,H,0),(-W,H,0)),((-W,H,0),(-W,-H,0)))]
    for x in(-W,W):
        for y in(-H,H):rbox(.2,.2,.2,.05,'white',(x,y,0),p=g)
    rbox(1.75,1.2,.06,.1,'glass',(0,0,-.05),p=g)
    c=empty();c.parent=g;c.location=(.35,-.25,.42);c.scale=(1.05,)*3;plate([rnd(CUR,.09)],.26,'blue',c,bev=.05);tube([(.02,-.2,.13),(.42,-.78,.13)],.105,'blue',c);ball(.105,'blue',(.42,-.78,.13),c)
    return g
def commerce():
    g=empty('commerce');v=[];f=[];
    o=rbox(1.55,1.6,.72,.2,'blue',(0,-.22,0),p=g,e=.09)
    for q in o.data.vertices:q.co.x*=1-.07*(q.co.y/.8);
    h=[(-.36+.72*i/24,.5+.62*math.sin(math.pi*i/24)**.75,0) for i in range(25)]
    tube(h,.055,'white',g,loc=(0,-.02,.3));tube(h,.055,'white',g,loc=(0,-.02,-.3))
    rbox(.5,.5,.03,.12,'sky',(0,-.25,.37),p=g)
    rbox(.62,.4,.05,.08,'white',(.82,-.62,.46),(0,-12,14),g);rbox(.4,.05,.03,.02,'pale',(.8,-.57,.5),(0,-12,14),g);rbox(.24,.05,.03,.02,'flat',(.75,-.69,.5),(0,-12,14),g)
    ball(.2,'glass',(-.98,.62,.3),g);ball(.12,'sky',(1.0,.5,.1),g);return g
def consulting():
    g=empty('consulting');cyl(1.1,.3,'blue',(0,0,-.1),(90,0,0),g,e=.12);cyl(.9,.1,'white',(0,0,.08),(90,0,0),g)
    for i in range(12):a=math.pi*i/6;rbox(.035,.13 if i%3 else .2,.03,.015,'ink' if i%3==0 else 'pale',(.74*math.sin(a),.74*math.cos(a),.14),(0,0,-math.degrees(a)),g)
    n=empty();n.parent=g;n.location=(0,0,.24);n.rotation_euler=(0,0,math.radians(-38));plate([[(0,.6),(.15,0),(-.15,0)]],.07,'flat',n,bev=.015);plate([[(0,-.6),(-.15,0),(.15,0)]],.07,'sky',n,bev=.015);cyl(.075,.16,'white',(0,0,.06),(90,0,0),n)
    ring(1.0,.06,'white',g,(0,0,.14));return g
def bottle(m,h,r,x,g,cap='white',z=0):
    turn([(r*.86,0),(r,.05),(r,h*.72),(r*.9,h*.82),(r*.45,h*.9),(r*.42,h*.96)],m,(x,-.75,z),p=g);cyl(r*.52,h*.2,cap,(x,-.75+h*1.05,z),p=g);rbox(r*1.2,h*.3,.02,.03,'white' if m!='white' else 'flat',(x,-.75+h*.38,z+r*1.0),p=g)
def beauty():
    g=empty('beauty');cyl(1.0,.16,'white',(0,-.83,0),p=g);cyl(.6,.34,'sky',(1.05,-.74,-.2),p=g);cyl(.55,.5,'blue',(-1.1,-.66,-.3),p=g);bottle('blue',1.35,.27,-.2,g);bottle('white',.95,.24,.42,g,'flat',.2);turn([(.24,0),(.26,.03),(.26,.28),(.24,.31)],'glass',(1.05,-.57,-.2),p=g);cyl(.27,.14,'white',(1.05,-.18,-.2),p=g);ball(.24,'white',(-1.1,-.17,-.3),g);ball(.13,'glass',(-.65,-.62,.62),g);return g
def leads():
    g=empty('leads')
    for i in range(5):
        for j in range(4):
            h=.1+(.42 if (i,j)==(2,1) else .2 if (i+j)%3==0 else 0);rbox(.5,.5,h,.07,'blue' if (i,j)==(2,1) else 'white' if (i*3+j)%4 else 'sky',((i-2)*.55,(j-1.5)*.55,h/2),p=g)
    return g
def jobs():
    g=empty('jobs');rbox(1.25,1.65,.06,.12,'sky',(.28,.08,-.2),(0,0,-10),g);rbox(1.25,1.65,.07,.12,'white',(0,0,0),(0,0,3),g)
    for j,(l,c) in enumerate(((.55,'ink'),(.9,'pale'),(.8,'pale'),(.88,'pale'))):rbox(l,.08,.04,.035,c,(-.46+l/2,.42-j*.2,.06),(0,0,3),g)
    cyl(.17,.05,'flat',(.36,.5,.07),(90,0,0),g);c=[(-.09,.35,0),(-.09,-.2,0),(-.05,-.3,0),(.03,-.3,0),(.07,-.2,0),(.07,.42,0),(.02,.54,0),(-.1,.56,0),(-.17,.46,0),(-.17,-.05,0)];tube(c,.032,'blue',g,loc=(-.38,.8,.1));rbox(.7,.26,.12,.11,'flat',(.1,-.52,.12),(0,0,3),g);return g
def pin(m,g,loc,s=1):
    p=empty();p.parent=g;p.location=loc;p.scale=(s,)*3;turn([(.004,-.66)]+[(.37*math.sin(a),.3-.37*math.cos(a)) if a>1.15 else (.338*(a/1.15)**.9+.004*(1-a/1.15),-.66+(.149+.66)*(a/1.15)) for a in [math.pi*i/40 for i in range(1,40)]]+[(.004,.67)],m,p=p);cyl(.17,.1,'white',(0,.3,.33),(90,0,0),p)
def mapp():
    g=empty('map')
    for i in range(3):rbox(.78,1.5,.05,.05,'white' if i%2 else 'pale',((i-1)*.74,0,.08*(i%2)),(0,(-12,12,-12)[i],0),g)
    tube([(-1,-.5,.12),(-.6,-.3,.12),(-.3,.1,.16),(.1,.05,.17),(.5,.35,.13),(.95,.5,.13)],.025,'flat',g);pin('blue',g,(-.2,.5,.5),.85);pin('sky',g,(.72,.85,.3),.5);turn([(.2,0),(.22,.04),(.22,.6),(.1,.82),(.085,1.12),(.1,1.16)],'ink',(.95,-.98,.6),p=g);cyl(.09,.2,'white',(.95,.2,.6),p=g);rbox(.3,.26,.02,.03,'white',(.95,-.62,.825),p=g);return g
def coupon():
    g=empty('coupon');P=[]
    for (a,b) in(((-1,.5),(1,.5)),):pass
    poly=[(-1.05,.5),(.35,.5)]+[(.5+.15*math.cos(math.pi+math.pi*i/10),.5+.15*math.sin(math.pi+math.pi*i/10)) for i in range(11)]+[(1.05,.5),(1.05,-.5),(.65,-.5)]+[(.5+.15*math.cos(math.pi*i/10),-.5+.15*math.sin(math.pi*i/10)) for i in range(11)]+[(-1.05,-.5)]
    plate([poly],.1,'white',g,(0,-.35,.35),(0,0,-8));
    for i in range(5):rbox(.03,.08,.03,.01,'pale',(.49-.01*i*2,-.17-i*.12,.47),(0,0,-8),g)
    rbox(.75,.1,.04,.04,'ink',(-.42,-.07,.47),(0,0,-8),g);rbox(.95,.07,.04,.03,'pale',(-.34,-.27,.47),(0,0,-8),g);rbox(.5,.22,.07,.1,'flat',(-.6,-.52,.48),(0,0,-8),g)
    cyl(.72,.12,'white',(0,.08,-.5),p=g);turn([(.62,0)]+[(.62*math.cos(math.pi/2*i/24),.05+.52*math.sin(math.pi/2*i/24)) for i in range(24)]+[(.01,.57)],'blue',(0,.16,-.5),p=g);cyl(.05,.12,'white',(0,.75,-.5),p=g);cyl(.13,.08,'white',(0,.82,-.5),p=g);return g
def tasks():
    g=empty('tasks');rbox(2.5,1.7,.1,.16,'pale',(0,0,-.12),p=g)
    for i,ls in enumerate(((.42,.3,.42),(.62,.4),(.32,.42,.3))):
        y=.62
        for j,h in enumerate(ls):
            hi=(i,j)==(1,0);z=.28 if hi else .0;rbox(.68,h,.1,.07,'blue' if hi else 'white',((i-1)*.78,y-h/2,z),(0,0,-4 if hi else 0),g);rbox(.34,.05,.03,.02,'white' if hi else 'ink',((i-1)*.78-.12,y-.12,z+.06),p=g);
            if h>.35:rbox(.44,.04,.03,.02,'sky' if hi else 'pale',((i-1)*.78-.07,y-.23,z+.06),p=g)
            y-=h+.09
    ball(.16,'glass',(1.3,.8,.3),g);return g
def house():
    g=empty('sso');rbox(1.15,.95,.9,.1,'white',(-.25,-.3,0),p=g);plate([rnd([(-.78,0),(.78,0),(0,.62)],.09)],1.0,'blue',g,(-.25,.16,-.5),bev=.04);rbox(.3,.5,.06,.06,'flat',(-.25,-.5,.46),p=g);ball(.03,'white',(-.17,-.5,.5),g)
    k=empty();k.parent=g;k.location=(.95,-.1,.55);k.rotation_euler=(0,0,math.radians(-28));ring(.25,.07,'white',k);tube([(0,-.25,0),(0,-1.0,0)],.065,'white',k);tube([(0,-.95,0),(.2,-.95,0)],.055,'white',k);tube([(0,-.72,0),(.16,-.72,0)],.055,'white',k);return g
def qa():
    g=empty('qa')
    def b(w,h,m,loc,s,tail):
        o=empty();o.parent=g;o.location=loc;rbox(w,h,.24,h*.42,m,p=o,e=.09);plate([rnd([(0,0),(.32*s,0),(0,-.34)],.05)],.14,m,o,(tail,-h/2+.05,-.07),bev=.04);return o
    a=b(1.7,.92,'white',(-.3,.42,0),1,-.6);[rbox(l,.08,.05,.035,c,(-.6+l/2,.12-j*.2,.13),p=a) for j,(l,c) in enumerate(((.7,'ink'),(1.2,'pale')))]
    c=b(1.5,.8,'blue',(.42,-.5,.4),-1,.55);[ball(.085,'white',((i-1)*.32,0,.14),c) for i in range(3)];return g
def quotes():
    g=empty('quotes')
    for i in range(3):
        o=empty();o.parent=g;o.location=((i-1)*.98,(.0,.16,-.06)[i],(0,.3,0)[i]);rbox(.84,1.5,.1,.1,'white',p=o);rbox(.84,.28,.12,.1,('sky','blue','sky')[i],(0,.61,.0),p=o)
        for j in range(4):rbox((.36,.42,.3,.38)[j],.06,.03,.025,'pale',(-.12,.24-j*.24,.06),p=o);cyl(.065,.05,'flat' if i==1 or (i+j)%3 else 'pale',(.28,.24-j*.24,.07),(90,0,0),o)
    return g
OBJ=dict(software=software,ai=ai,design=design,commerce=commerce,consulting=consulting,beauty=beauty,leads=leads,jobs=jobs,map=mapp,coupon=coupon,tasks=tasks,sso=house,qa=qa,quotes=quotes)
ROT=dict(software=(-18,28,4),ai=(-10,10,0),design=(-14,24,-4),commerce=(10,-26,4),consulting=(-24,20,-6),beauty=(12,-8,0),leads=(-48,0,32),jobs=(-16,22,-4),map=(-30,14,-4),coupon=(8,-14,0),tasks=(-28,20,-6),sso=(12,-26,0),qa=(-8,18,-3),quotes=(-6,24,0))
