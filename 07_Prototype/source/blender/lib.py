import bpy,math,json,sys,bmesh
from mathutils import Vector
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.use_denoising=True;s.cycles.denoiser='OPENIMAGEDENOISE';s.cycles.max_bounces=10;s.cycles.transmission_bounces=8;s.cycles.transparent_max_bounces=12;s.cycles.caustics_reflective=False;s.cycles.caustics_refractive=False;s.render.threads_mode='AUTO';s.view_settings.view_transform='Standard';return s
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)+(1,)
def mat(name,col='FFFFFF',rough=.45,trans=0,ior=1.45,coat=0,sss=0,grad=None,metal=0,emit=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF'];b.inputs['Base Color'].default_value=lin(col);b.inputs['Roughness'].default_value=rough;b.inputs['Transmission Weight'].default_value=trans;b.inputs['IOR'].default_value=ior;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.08;b.inputs['Metallic'].default_value=metal
    if sss:b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.3,.4,.6)
    if emit:b.inputs['Emission Color'].default_value=lin(col);b.inputs['Emission Strength'].default_value=emit
    if grad: # list of (pos,hex), axis, lo, hi  in object space
        stops,ax,lo,hi=grad;tc=n.new('ShaderNodeTexCoord');sx=n.new('ShaderNodeSeparateXYZ');mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=lo;mr.inputs[2].default_value=hi;cr=n.new('ShaderNodeValToRGB');cr.color_ramp.interpolation='EASE'
        while len(cr.color_ramp.elements)<len(stops):cr.color_ramp.elements.new(.5)
        for e,(p,h) in zip(cr.color_ramp.elements,stops):e.position=p;e.color=lin(h)
        l.new(tc.outputs['Object'],sx.inputs[0])
        if ax==3:
            sb=n.new('ShaderNodeMath');sb.operation='SUBTRACT';l.new(sx.outputs[1],sb.inputs[0]);l.new(sx.outputs[0],sb.inputs[1]);l.new(sb.outputs[0],mr.inputs[0])
        else:l.new(sx.outputs[ax],mr.inputs[0]);l.new(mr.outputs[0],cr.inputs[0]);l.new(cr.outputs[0],b.inputs['Base Color'])
    if trans: # let light through the glass
        lp=n.new('ShaderNodeLightPath');tr=n.new('ShaderNodeBsdfTransparent');mx=n.new('ShaderNodeMixShader');l.new(lp.outputs['Is Shadow Ray'],mx.inputs[0]);l.new(b.outputs[0],mx.inputs[1]);l.new(tr.outputs[0],mx.inputs[2]);lw=n.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;pw=n.new('ShaderNodeMath');pw.operation='POWER';pw.inputs[1].default_value=5;ml=n.new('ShaderNodeMath');ml.operation='MULTIPLY';ml.inputs[1].default_value=.8;em=n.new('ShaderNodeEmission');em.inputs[0].default_value=lin('1E7BFF');em.inputs[1].default_value=.9;m2=n.new('ShaderNodeMixShader');l.new(lw.outputs['Facing'],pw.inputs[0]);l.new(pw.outputs[0],ml.inputs[0]);l.new(ml.outputs[0],m2.inputs[0]);l.new(b.outputs[0],m2.inputs[1]);l.new(em.outputs[0],m2.inputs[2]);l.new(m2.outputs[0],mx.inputs[1]);l.new(mx.outputs[0],n['Material Output'].inputs[0])
    return m
def mesh(name,v,f,m,smooth=True,parent=None):
    me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    if m:me.materials.append(m)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    if parent:o.parent=parent
    return o
N=128
def sq(h,z,n=4.6):
    r=[]
    for i in range(N):
        a=2*math.pi*i/N;c,s=math.cos(a),math.sin(a);r.append((h*math.copysign(abs(c)**(2/n),c),h*math.copysign(abs(s)**(2/n),s),z))
    return r
def loft(name,rings,m,close=(True,True),parent=None,torus=False):
    v=[p for r in rings for p in r];f=[];k=len(rings)
    for j in range(k-1 if not torus else k):
        for i in range(N):a=j*N+i;b=j*N+(i+1)%N;c=((j+1)%k)*N+i;d=((j+1)%k)*N+(i+1)%N;f.append((a,b,d,c))
    if not torus:
        if close[0]:f.append(tuple(range(N))[::-1])
        if close[1]:f.append(tuple((k-1)*N+i for i in range(N)))
    return mesh(name,v,f,m,parent=parent)
def arc(h,z,r,a0,a1,k=8,n=4.6,sgn=1): # quarter round: from angle a0 to a1, centre (h-r, z)
    return [sq(h-r+r*math.cos(math.radians(a0+(a1-a0)*i/k)),z+r*math.sin(math.radians(a0+(a1-a0)*i/k)),n) for i in range(k+1)]
def empty(n='G'):
    o=bpy.data.objects.new(n,None);bpy.context.collection.objects.link(o);return o
def curve(name,polys,m,depth,bevel=.012,parent=None,z=0):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=depth/2;cu.bevel_depth=bevel;cu.bevel_resolution=4
    for pts in polys:
        s=cu.splines.new('POLY');s.points.add(len(pts)-1);s.use_cyclic_u=True
        for p,q in zip(s.points,pts):p.co=(q[0],q[1],0,1)
    o=bpy.data.objects.new(name,cu);bpy.context.collection.objects.link(o);cu.materials.append(m);o.location.z=z+depth/2
    if parent:o.parent=parent
    return o
def svgpath(d,k=40):
    import re
    t=re.findall(r'[MLHVACZ]|-?[\d.]+',d);i=0;p=(0,0);out=[];cmd=None
    def n():
        nonlocal i;i+=1;return float(t[i-1])
    while i<len(t):
        if t[i].isalpha():cmd=t[i];i+=1
        if cmd=='Z':break
        if cmd in'ML':p=(n(),n());out.append(p)
        elif cmd=='H':p=(n(),p[1]);out.append(p)
        elif cmd=='V':p=(p[0],n());out.append(p)
        elif cmd=='C':
            a,b,q=(n(),n()),(n(),n()),(n(),n())
            for j in range(1,k+1):u=j/k;w=1-u;out.append(tuple(w**3*p[z]+3*w*w*u*a[z]+3*w*u*u*b[z]+u**3*q[z] for z in(0,1)))
            p=q
        elif cmd=='A':
            r=n();n();n();n();sw=n();q=(n(),n());mx,my=(p[0]+q[0])/2,(p[1]+q[1])/2;dx,dy=q[0]-p[0],q[1]-p[1];L=math.hypot(dx,dy);h=math.sqrt(max(0,r*r-L*L/4));cx,cy=mx-dy/L*h,my+dx/L*h;a0=math.atan2(p[1]-cy,p[0]-cx);a1=math.atan2(q[1]-cy,q[0]-cx)
            if a1<a0:a1+=2*math.pi
            for j in range(1,k+1):a=a0+(a1-a0)*j/k;out.append((cx+r*math.cos(a),cy+r*math.sin(a)))
            p=q
    return out
L=json.load(open('logo.json'))
BEV=.009
def inset(pts,d): # pull the outline in, so the rounded edge does not eat the gap
    from shapely.geometry import Polygon
    q=Polygon(pts).buffer(0).buffer(-d,join_style=2);return list(q.exterior.coords)[:-1]
def symbol(parent,z,size,m,mw,depth=.06,eye=1):
    k=size/512;P=[inset([((x-256)*k,-(y-255.6)*k) for x,y in svgpath(d)],BEV+.0085) for d in L['m']];objs=[curve('Symbol%d'%i,[p],m,depth,BEV,parent,z) for i,p in enumerate(P)]
    e=L['e'];w,h,r=e['w']/2*k,e['h']/2*k*eye,min(e['r']*k,e['h']/2*k*eye);cx,cy=(e['x']+e['w']/2-256)*k,-(e['y']+e['h']/2-255.6)*k;pt=[]
    for qx,qy,a in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for j in range(9):b=math.radians(a+90*j/8);pt.append((cx+qx*(w-r)+r*math.cos(b),cy+qy*(h-r)+r*math.sin(b)))
    objs.append(curve('Eye',[pt],mw,.02,.004,parent,z+depth+.004));return objs
def dens(R,k=5):
    o=[]
    for a,b in zip(R,R[1:]):
        for i in range(k):o.append([tuple(p[z]+(q[z]-p[z])*i/k for z in(0,1,2)) for p,q in zip(a,b)])
    return o+[R[-1]]
def key(eye=1,press=0,parts=('housing','cap','glass','symbol'),gap=(0,0,0,0)):
    g=empty('Key')
    hm=mat('Housing','0A84FF',.42,coat=.15,sss=0,grad=([(0,'0050D2'),(.5,'0088F5'),(1,'14B4FF')],3,-1.3,1.3));hm.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.25
    cm=mat('Cap','FFFFFF',.38,coat=.2,grad=([(0,'0A5CF0'),(.3,'3E9BFF'),(.62,'E6F2FF'),(1,'FFFFFF')],2,.3,1.12));b=cm.node_tree.nodes['Principled BSDF'];b.inputs['Emission Color'].default_value=(1,1,1,1);b.inputs['Emission Strength'].default_value=.22
    gm=mat('Glass','EAF5FF',.02,trans=1,ior=1.32);ink=mat('Ink','05070D',.32,coat=.3);wh=mat('White','FFFFFF',.4,emit=.25)
    if 'housing' in parts:
        R=arc(.93,-.62,.30,-90,0)+[sq(.965,-.3),sq(.99,.0),sq(.985,.2)]+arc(.975,.3,.16,0,90)+arc(.795,.36,-.10,-90,0,6)[0:0]+[sq(.80,.455),sq(.775,.43),sq(.765,.36),sq(.76,-.1)]
        loft('Housing',dens(R,4),hm,parent=g).location.z=gap[0]
    d=-.20*press
    if 'cap' in parts:
        R=[sq(.70,.0),sq(.70,.2),sq(.69,.55),sq(.655,1.0)]+arc(.65,1.04,.09,0,90)[1:]+[sq(.35,1.13),sq(.1,1.13)]
        o=loft('Cap',dens(R),cm,parent=g);o.location.z=d+gap[1]
    if 'symbol' in parts:
        for o in symbol(g,1.13,1.16,ink,wh,eye=eye,depth=.034):o.location.z+=d+gap[2]
    if 'glass' in parts:
        out=[sq(.755,.15),sq(.755,.5),sq(.745,.9),sq(.728,1.3)]+arc(.725,1.33,.12,0,90)[1:]+[sq(.5,1.452)]
        inn=[sq(.5,1.40)]+list(reversed(arc(.672,1.30,.10,0,90)))[:-1]+[sq(.68,1.25),sq(.70,.9),sq(.71,.5),sq(.71,.15)]
        o=loft('Glass',dens(inn)+dens(out),gm,parent=g);o.location.z=d+gap[3]
        rm=mat('Rim','0A5FEA',.05,trans=.0,coat=1,emit=.12)
        for h,z,r in((.692,1.405,.024),(.752,.42,.012)):
            q=tube([tuple(p) for p in sq(h,z)],r,'flat',g,closed=True,k=12);q.data.materials.clear();q.data.materials.append(rm);q.location.z=d+gap[3]
    return g
def area(loc,size,power,col='FFFFFF',tgt=(0,0,0)):
    l=bpy.data.lights.new('A','AREA');l.energy=power;l.size=size;l.color=lin(col)[:3];o=bpy.data.objects.new('A',l);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def world(h,st=1):
    w=bpy.data.worlds.new('W');bpy.context.scene.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=lin(h);b.inputs[1].default_value=st
def cam(z=9,fov=24,loc=None,tgt=(0,0,0)):
    c=bpy.data.cameras.new('C');c.angle=math.radians(fov);o=bpy.data.objects.new('C',c);bpy.context.collection.objects.link(o);o.location=loc or(0,0,z)
    if loc:o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    bpy.context.scene.camera=o;return o
def studio():
    world('D6EBFC',.72);area((-4,5,7),6,400);area((5,1,6),4,150,'F2F9FF');area((0,1,9),4,70);area((0,-6,3),5,60,'1FA8FF');area((3,5,-4),4,90,'8FD0FF')
def render(path,w,h,sm=64,film=True):
    s=bpy.context.scene;s.render.resolution_x=w;s.render.resolution_y=h;s.cycles.samples=sm;s.render.film_transparent=film;s.cycles.film_transparent_glass=film;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA' if film else 'RGB';s.render.filepath=path;bpy.ops.render.render(write_still=True)

# ---- shared primitives ----
_M={}
def M(k):
    if k in _M:return _M[k]
    d=dict(white=lambda:mat('White','F7FBFF',.42,coat=.15),blue=lambda:mat('Blue','0A84FA',.4,coat=.15,grad=([(0,'0058E0'),(.5,'0A84FA'),(1,'2CB8FF')],1,-1.2,1.2)),flat=lambda:mat('FlatBlue','0B6BF2',.42),pale=lambda:mat('Pale','B9DCF8',.5),ink=lambda:mat('Ink','0A1430',.35,coat=.3),glass=lambda:mat('Glass','EAF5FF',.03,trans=1,ior=1.25),sky=lambda:mat('Sky','8CC8F5',.5))
    _M[k]=d[k]();return _M[k]
def fin(o,m,p,loc,rot,seg=0):
    o.data.materials.clear();o.data.materials.append(M(m));o.location=loc;o.rotation_euler=[math.radians(a) for a in rot]
    for q in o.data.polygons:q.use_smooth=True
    if p:o.parent=p
    return o
def rbox(w,h,d,r,m,loc=(0,0,0),rot=(0,0,0),p=None,seg=5,e=None): # rounded slab: corner radius r, edge softness e
    e=e or min(.05,d*.45,r*.9);pts=[]
    for qx,qy,a in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for j in range(9):b=math.radians(a+90*j/8);pts.append((qx*(w/2-r)+r*math.cos(b),qy*(h/2-r)+r*math.sin(b)))
    rings=[]
    def ins(t,z):
        q=[]
        for (x,y) in pts:q.append((x-math.copysign(min(t,abs(x)),x)*(abs(x)>w/2-r-.001),y-math.copysign(min(t,abs(y)),y)*(abs(y)>h/2-r-.001),z))
        return q
    for i in range(seg+1):a=math.pi/2*i/seg;rings.append(ins(e*(1-math.sin(a)),-d/2+e*(1-math.cos(a))))
    for i in range(seg+1):a=math.pi/2*i/seg;rings.append(ins(e*(1-math.cos(a)),d/2-e*(1-math.sin(a))))
    n=len(pts);v=[q for R in rings for q in R];f=[]
    for j in range(len(rings)-1):
        for i in range(n):f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    f.append(tuple(range(n))[::-1]);f.append(tuple((len(rings)-1)*n+i for i in range(n)));return fin(mesh('Slab',v,f,None),m,p,loc,rot)
def turn(prof,m,loc=(0,0,0),rot=(0,0,0),p=None,k=64): # lathe around Y: (radius,y)
    v=[];f=[]
    for r,y in prof:
        for i in range(k):a=2*math.pi*i/k;v.append((r*math.cos(a),y,-r*math.sin(a)))
    for j in range(len(prof)-1):
        for i in range(k):f.append((j*k+i,j*k+(i+1)%k,(j+1)*k+(i+1)%k,(j+1)*k+i))
    f.append(tuple(range(k))[::-1]);f.append(tuple((len(prof)-1)*k+i for i in range(k)));return fin(mesh('Turned',v,f,None),m,p,loc,rot)
def cyl(r,h,m,loc=(0,0,0),rot=(0,0,0),p=None,e=.03,k=64):
    e=min(e,r*.9,h*.45);pr=[(r-e+e*math.sin(math.pi/2*i/5),-h/2+e-e*math.cos(math.pi/2*i/5)) for i in range(6)]+[(r-e+e*math.cos(math.pi/2*i/5),h/2-e+e*math.sin(math.pi/2*i/5)) for i in range(6)];return turn(pr,m,loc,rot,p,k)
def ball(r,m,loc=(0,0,0),p=None,k=48):
    return turn([(max(.001,r*math.sin(math.pi*i/24)),-r*math.cos(math.pi*i/24)) for i in range(25)],m,loc,(0,0,0),p,k)
def tube(pts,r,m,p=None,loc=(0,0,0),rot=(0,0,0),closed=False,k=16):
    v=[];f=[];n=len(pts);P=[Vector(q) for q in pts];up=Vector((0,0,1));last=None
    for i,q in enumerate(P):
        t=(P[(i+1)%n]-P[i-1]) if closed else (P[min(i+1,n-1)]-P[max(i-1,0)]);t.normalize()
        if last is None:last=(up if abs(t.dot(up))<.9 else Vector((0,1,0)))
        a=(last-t*last.dot(t)).normalized();last=a;b=t.cross(a)
        for j in range(k):w=2*math.pi*j/k;v.append(tuple(q+a*(r*math.cos(w))+b*(r*math.sin(w))))
    for i in range(n if closed else n-1):
        for j in range(k):f.append((i*k+j,i*k+(j+1)%k,((i+1)%n)*k+(j+1)%k,((i+1)%n)*k+j))
    if not closed:f.append(tuple(range(k))[::-1]);f.append(tuple((n-1)*k+j for j in range(k)))
    return fin(mesh('Tube',v,f,None),m,p,loc,rot)
def ring(R,r,m,p=None,loc=(0,0,0),rot=(0,0,0)):return tube([(R*math.cos(2*math.pi*i/72),R*math.sin(2*math.pi*i/72),0) for i in range(72)],r,m,p,loc,rot,True)
def plate(polys,d,m,p=None,loc=(0,0,0),rot=(0,0,0),bev=.03):
    o=curve('Plate',polys,M(m),d,bev,p);o.location=loc;o.rotation_euler=[math.radians(a) for a in rot];return o
def rnd(poly,r,k=7): # round the corners of a polygon
    out=[];n=len(poly)
    for i in range(n):
        a,b,c=Vector(poly[i-1]),Vector(poly[i]),Vector(poly[(i+1)%n]);q=min(r,(a-b).length*.45,(c-b).length*.45);s,e=b+(a-b).normalized()*q,b+(c-b).normalized()*q
        for j in range(k+1):u=j/k;out.append(tuple(s*(1-u)**2+b*2*u*(1-u)+e*u*u))
    return out
