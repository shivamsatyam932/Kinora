"""Original handcrafted fictional Meadowbrook architecture. Run under Blender 4.3.
Outputs model, original map render, same-model preview, and projected place coordinates.
No internet assets or generative services are used."""
import bpy, math, random, json, re, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from collections import defaultdict
from pathlib import Path
random.seed(30)
BASE=Path.cwd()
OUT=BASE/'public'/'photos'
OUT.mkdir(exist_ok=True)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
for m in bpy.data.materials: bpy.data.materials.remove(m)
M={}; batches={}
def rgb(h):
    h=h.lstrip('#'); v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4 for x in v)
def mat(name,h,rough=.78,metal=0,emit=0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*rgb(h),1);m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*rgb(h),1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
    if emit: p.inputs['Emission Color'].default_value=(*rgb(h),1);p.inputs['Emission Strength'].default_value=emit
    M[name]=m;return name
for n,h in [('grass','778b45'),('grass2','8fa459'),('grass3','637938'),('soil','8d785f'),('asphalt','56595a'),('asphalt2','686b69'),('stone','d0bda8'),('pave','b3aa99'),('curb','d6c5b0'),('white','ece3cc'),('trim','e7d6bd'),('wood','6c4833'),('fence','9a8269'),('dark','282e2c'),('metal','495758'),('water','527e80'),('riverwall','81786d'),('glass','355069'),('window','ffb45e'),('window2','f6d58c'),('brick','ab6e50'),('roofedge','453d39'),('flower1','c06071'),('flower2','f7db8a'),('flower3','c8b6df'),('paper','ece4d9')]:
    mat(n,h,.30 if n in ('glass','water') else .8,.1 if n in ('metal','water') else 0,1.15 if n=='window' else .35 if n=='window2' else 0)
for i,h in enumerate(['e8ceb1','c7a88a','dba88e','b77c63','e8dec8','b6b5a0','bdbcca','d9bc8f','b9c9c4','ccaa96','ac8f79','d6d2bf']):mat('wall'+str(i),h)
for i,h in enumerate(['8e4e3a','9d6347','b4714d','514d48','63666a','725e50','985841','484b50','776e62']):mat('roof'+str(i),h)
for i,h in enumerate(['355a31','496c3a','5c7c42','6c8d48','82984e','455e32','9ca658','78813e']):mat('leaf'+str(i),h,.92)
for i,h in enumerate(['813f3b','526b69','315b6f','f3e2c2','c59761','4c5058','a4a9a7','c27560']):mat('accent'+str(i),h,.63)
def v(x,y,z):return (x,-z,y)
def append(name,verts,faces):
    ps,fs=batches.setdefault(name,([],[])); off=len(ps);ps.extend([v(*p) for p in verts]);fs.extend([tuple(off+i for i in f) for f in faces])
def box(n,x,y,z,w,h,d,angle=0):
    # x, vertical y, z (Three.js convention)
    c,s=math.cos(angle),math.sin(angle)
    pts=[]
    for px,py,pz in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]:
        a,b=px*w/2,pz*d/2;pts.append((x+c*a-s*b,y+py*h/2,z+s*a+c*b))
    append(n,pts,[(0,3,2,1),(4,5,6,7),(0,4,7,3),(1,2,6,5),(3,7,6,2),(0,1,5,4)])
def prism(n,x,y,z,w,d,rise):
    # gabled roof with ridge along depth
    a=w/2;b=d/2;pts=[(x-a,y,z-b),(x+a,y,z-b),(x,y+rise,z-b),(x-a,y,z+b),(x+a,y,z+b),(x,y+rise,z+b)]
    append(n,pts,[(0,2,1),(3,4,5),(0,1,4,3),(0,3,5,2),(1,2,5,4)])
def segment(n,a,b,r,steps=7):
    a=Vector(a); b=Vector(b); t=(b-a).normalized(); u=t.cross(Vector((0,1,0)))
    if u.length<.01:u=t.cross(Vector((1,0,0)))
    u.normalize();q=t.cross(u)
    pts=[tuple(p+r*(math.cos(2*math.pi*i/steps)*u+math.sin(2*math.pi*i/steps)*q)) for p in [a,b] for i in range(steps)]
    append(n,pts,[tuple(range(steps-1,-1,-1)),tuple(range(steps,steps*2))]+[(i,(i+1)%steps,(i+1)%steps+steps,i+steps) for i in range(steps)])
# shared irregular ellipsoid geometry. 12-sided + 3 rings gives natural canopy silhouettes.
def blob(n,x,y,z,rx,ry,rz):
    pts=[(x,y-ry,z)]
    steps=7
    for ring in [-.57,.12,.70]:
        rr=math.sqrt(1-ring*ring)
        for k in range(steps):
            a=math.tau*k/steps+(ring+.6)*.7
            q=random.uniform(.90,1.10)
            pts.append((x+math.cos(a)*rx*rr*q,y+ring*ry,z+math.sin(a)*rz*rr*q))
    pts.append((x,y+ry,z)); faces=[]
    for k in range(steps):
        j=(k+1)%steps;faces.append((0,1+j,1+k));faces.append((1+2*steps+k,1+2*steps+j,len(pts)-1))
        for i in range(2):faces.append((1+i*steps+k,1+i*steps+j,1+(i+1)*steps+j,1+(i+1)*steps+k))
    append(n,pts,faces)
def tree(x,z,s=1):
    h=random.uniform(2.6,4.0)*s;segment('wood',(x,.25,z),(x+.10*s,h*.77,z),.105*s)
    for k in range(3):
        a=k*2.094+random.random();dx=math.cos(a)*.58*s;dz=math.sin(a)*.58*s
        segment('wood',(x,h*.43,z),(x+dx,h*.75,z+dz),.045*s,5)
    for k in range(8):
        a=k*2.399; rr=random.uniform(.15,.85)*s
        cx=x+rr*math.cos(a);cz=z+rr*math.sin(a)
        blob('leaf'+str(random.randrange(8)),cx,h*.83+random.uniform(-.35,.75)*s,cz,random.uniform(.62,.94)*s,random.uniform(.65,1.0)*s,random.uniform(.63,.91)*s)
def hedge(x,z,w,d):
    box('leaf2',x,.48,z,w,.48,d)
    for k in range(max(1,int(w/.75))):blob('leaf'+str(random.randrange(2,6)),x-w/2+.4+k*.75,.75,z,.49,.30,d*.59)
def garden(x,z,w,d):
    box('grass2',x,.22,z,w,.08,d);box('pave',x,.29,z,1.0,.05,d)
    for xx in [-1,1]:
        hedge(x+xx*w*.35,z+d*.31,w*.25,.52)
        box('soil',x+xx*w*.30,.29,z-d*.30,w*.22,.06,.8)
        for k in range(6):
            blob('flower'+str(1+(k%3)),x+xx*w*.30+(k-2.5)*.22,.45,z-d*.3,.12,.16,.13)
def window(x,y,z,w,h,fac,lit=False,shutter=False):
    # deep reveal and sill (front faces +z)
    def p(a,b,c,ww,hh,dd,n):
        if fac==0:box(n,x+a,y+b,z+c,ww,hh,dd)
        elif fac==2:box(n,x-a,y+b,z-c,ww,hh,dd)
        elif fac==1:box(n,x+c,y+b,z-a,dd,hh,ww)
        else:box(n,x-c,y+b,z+a,dd,hh,ww)
    p(0,0,.017,w+.16,h+.16,.12,'trim')
    p(0,0,.085,w,h,.045,'window' if lit else 'glass')
    p(0,0,.114,.048,h,.035,'wood');p(0,.06,.114,w,.047,.035,'wood')
    p(0,-h/2-.08,.10,w+.3,.10,.32,'stone')
    if shutter:
        for a in [-1,1]:p(a*(w/2+.14),0,.10,.21,h+.07,.08,'accent1')
def roof(x,z,w,d,y,rc,rise):
    # solid gabled silhouette, stepped tiles and ridge.
    prism(rc,x,y,z,w,d,rise)
    for sign in [-1,1]:
        # thin linear seam detailing roof surface; each strip follows ridge
        for row in range(1,6):
            xx=sign*w/2*row/6; yy=y+rise*(1-row/6)+.023
            box('roofedge',x+xx,yy,z,.032,.037,d)
        box('roofedge',x+sign*w/2,y-.015,z,.095,.10,d+.10)
    box('roofedge',x,y+rise+.04,z,.13,.09,d+.15)
    # brick chimney near one roof slope
    cx=x+w*.23;cz=z-d*.28; cy=y+rise*.55
    box('brick',cx,cy+.52,cz,.55,1.2,.62);box('stone',cx,cy+1.15,cz,.68,.11,.73)
def house(x,z,w,d,h,style=0,kind='house'):
    y=.25
    floors=max(1,round(h/2.35)); high=h
    wall='wall'+str(style%12);rc='roof'+str(style%9);acc='accent'+str(style%8)
    box('stone',x,.35,z,w+.27,.21,d+.30)
    box(wall,x,y+h/2,z,w,h,d)
    box('trim',x,y+.25,z,w+.10,.21,d+.10)
    # masonry corners and cornice, decorative facade trim
    for f in range(1,floors):
        box('trim',x,y+f*h/floors,z,w+.14,.105,d+.14)
    box('trim',x,y+h+.06,z,w+.26,.18,d+.22)
    for sx in [-1,1]:
        for f in range(floors):
            for k in range(3):box('trim',x+sx*(w/2-.09),y+(f+.20+k*.22)*h/floors,z+d/2+.055,.17,.14,.10)
    for f in range(floors):
        yy=y+(f+.56)*h/floors
        n=max(2,min(4,int(w/1.9)))
        for k in range(n):
            xx=x+(k-(n-1)/2)*w/n
            if not(f==0 and k==n//2):
                window(xx,yy,z+d/2,min(1.03,w/n*.67),1.30,0,random.random()<.72,style%3==0)
            window(xx,yy,z-d/2,min(.91,w/n*.64),1.18,2,random.random()<.38)
        for k in range(max(2,int(d/3))):
            zz=z+(k-(max(2,int(d/3))-1)/2)*d/max(2,int(d/3))
            window(x+w/2,yy,zz,.90,1.18,1,random.random()<.55)
            window(x-w/2,yy,zz,.90,1.18,3,random.random()<.40)
    # front entrance and arched/covered storefront
    box('trim',x,y+.98,z+d/2+.02,1.23,1.96,.14)
    box(acc,x,y+.94,z+d/2+.11,.95,1.80,.11);box('metal',x+.31,y+.96,z+d/2+.22,.07,.07,.05)
    box('stone',x,.30,z+d/2+.45,1.7,.16,1.05)
    if kind in ('shop','clinic','hub') or style%4==2:
        box(acc,x,2.39,z+d/2+.12,w*.76,.27,.20);box('trim',x,2.16,z+d/2+.62,w*.76,.13,1.12)
        for j in range(8):box(acc if j%2==0 else 'white',x+(j-3.5)*w*.093,2.26,z+d/2+.66,w*.091,.10,1.04)
        for sx in [-1,1]:
            window(x+sx*w*.27,1.2,z+d/2, min(w*.24,1.4),1.28,0,True)
    if kind in ('clinic','school','apartments'):
        box('roofedge',x,y+h+.16,z,w+.4,.29,d+.4)
        box(wall,x,y+h+.64,z-d*.18,w*.39,.82,d*.38)
        box('roofedge',x,y+h+1.10,z-d*.18,w*.43,.12,d*.42)
        if kind=='apartments':
            for f in range(1,floors):
                yy=y+f*h/floors+.2
                box('stone',x,yy,z+d/2+.48,w*.78,.15,.84);box('metal',x,yy+.68,z+d/2+.90,w*.78,.05,.06)
                for j in range(7):box('metal',x+(j-3)*w*.11,yy+.34,z+d/2+.90,.045,.64,.05)
    else:
        rise=w*random.uniform(.35,.51);roof(x,z,w+.41,d+.48,y+h+.17,rc,rise)
        # two dormers at front and timber beam details under gables
        if w>5.8:
            for ss in [-1,1]:
                dx=x+ss*w*.23;dz=z+d/2-.24;hh=y+h+.60
                box(wall,dx,hh,dz,1.25,1.05,.70)
                prism(rc,dx,hh+.52,dz,1.55,.96,.46)
                window(dx,hh,dz+.35,.66,.68,0,True)
        if style%3==0:
            for sx in [-1,1]:segment('wood',(x+sx*w*.43,y+h+.14,z+d/2+.08),(x,y+h+rise*.81,z+d/2+.08),.045,4)
    if kind=='clinic':
        box('white',x,y+h-.5,z+d/2+.17,1.65,1.65,.10);box('accent0',x,y+h-.5,z+d/2+.24,1.25,.27,.10);box('accent0',x,y+h-.5,z+d/2+.24,.27,1.25,.10)
    return y+h+(0.35 if kind in ('school','clinic','apartments') else w*.40)
def lamp(x,z):
    segment('metal',(x,.29,z),(x,2.4,z),.055,6);segment('metal',(x,2.4,z),(x+.35,2.6,z),.045,6)
    box('window2',x+.35,2.59,z,.28,.26,.25);box('metal',x+.35,2.77,z,.35,.08,.3)
def bench(x,z):
    box('wood',x,.59,z,1.45,.10,.40);box('wood',x,.84,z-.2,1.45,.30,.08)
    for sx in [-1,1]:box('metal',x+sx*.54,.37,z,.08,.42,.38)
# Landscape: extend terrain beyond the view, without a diorama pedestal.
box('grass',-8,-.30,0,98,1,112);box('grass',59,-.30,0,27,1,112)
# Canal runs north/south; gentle garden embankments.
box('riverwall',40.5,.03,0,1.95,.35,112);box('riverwall',48.3,.035,0,1.8,.35,112)
box('pave',39.9,.23,0,1.50,.12,112);box('pave',49.0,.23,0,1.50,.12,112)
# roads and footpaths align with the existing animated vehicle paths.
for x in [-41,-21,0,20,37]:
    box('curb',x,.19,0,4.95,.10,108);box('asphalt',x,.255,0,3.55,.09,108)
    for z in range(-51,54,5):
        if any(abs(z-a)<3 for a in [-35,-14,10,35]):continue
        box('white',x,.311,z,.065,.014,1.8)
for z in [-35,-14,10,35]:
    box('curb',-1,.20,z,83,.12,4.9);box('asphalt',-1,.27,z,83,.09,3.6)
    box('curb',57,.20,z,17,.12,4.9);box('asphalt',57,.27,z,17,.09,3.6)
    for x in range(-40,39,5):
        if any(abs(x-a)<3 for a in [-41,-21,0,20,37]):continue
        box('white',x,.32,z,1.75,.012,.07)
    # flat masonry bridge with stone parapets and arches underneath
    box('riverwall',44.5,.025,z,9.1,.60,4.9);box('asphalt2',44.5,.32,z,9.3,.13,3.5)
    for dz in [-2.13,2.13]:
        box('stone',44.5,.69,z+dz,9.1,.38,.37)
        for k in range(6):box('trim',40.3+k*1.68,.99,z+dz,.36,.25,.42)
    for x in [40.8,48.2]:box('riverwall',x,-.35,z,1.3,1.4,5.0)
for x in [-21,0,20]:
    for z in [-14,10]:
        for k in range(5):box('white',x-1.1+k*.52,.325,z+2.27,.30,.01,1.05)
# Main 14 sites; positions are kept identical to engine.js, not real-world addresses.
places=[('h1',-31,-25,'house'),('h2',-12,-25,'house'),('h3',10,-25,'house'),('h4',29,-25,'house'),('h5',-31,-3,'house'),('park',-12,-3,'park'),('h6',10,-3,'house'),('h7',29,-3,'apartments'),('school',-31,21,'school'),('h8',-12,21,'house'),('hub',10,21,'hub'),('h9',29,21,'house'),('clinic',54,-18,'clinic'),('market',54,16,'shop')]
markers={}
for i,(key,x,z,kind) in enumerate(places):
    if kind=='park':
        box('grass3',x,.235,z,15.8,.10,17.4)
        box('pave',x,.27,z,1.2,.06,16);box('pave',x,.27,z,14,.06,1.2)
        for xx in [-5.2,5.2]:
            for zz in [-5.4,5.4]:tree(x+xx,z+zz,1.4);bench(x+xx*.65,z+zz*.63)
        # ornamental planted beds and a little circular fountain.
        for k in range(14):
            a=math.tau*k/14;blob('flower'+str(k%3+1),x+2.7*math.cos(a),.43,z+2.7*math.sin(a),.28,.21,.28)
        segment('stone',(x,.27,z),(x,.54,z),2.1,24);segment('water',(x,.53,z),(x,.59,z),1.86,24)
        segment('stone',(x,.59,z),(x,1.22,z),.27,12);markers[key]=(x,1.5,z);continue
    w,d,h=(8.4,8.0,5.1) if kind=='house' else (12.3,10.2,5.3)
    if key=='h7':w,d,h=12.0,9.7,8.8
    if key in ['h1','h4','h8']:w,d,h=6.5,7.9,4.35
    if key in ['h2','h3','h6','h9']:w,d,h=7.5,8.5,5.6
    if kind=='clinic':w,d,h=10.0,9.3,6.5
    if kind=='shop':w,d,h=10.6,8.2,4.0
    zz=z-1.6
    roofh=house(x,zz,w,d,h,i+1,kind)
    # residential property gardens, carports, front flower beds
    garden(x,z+5.8,min(w+1.8,12.3),3.5)
    for dx in [-1,1]:
        if kind!='clinic' or dx==1:tree(x+dx*min(6.0,w*.71),z+4.5,random.uniform(.85,1.15))
    if kind=='house':
        # neighboring narrow townhouse on varying side, enough space to avoid building intersections
        side=-1 if i%2 else 1
        if w<=7.5:
            house(x+side*5.8,zz+.25,3.4,5.8,random.uniform(3.1,4.5),(i+4)%12,'house')
        else:
            box('fence',x+w/2+.75,.67,z-3,.10,.65,5.2)
    if kind=='shop':
        for dx in [-3,3]:
            segment('wood',(x+dx,.24,z+4.5),(x+dx,1.03,z+4.5),.07,6)
            segment('accent3',(x+dx,1.02,z+4.5),(x+dx,1.12,z+4.5),.65,12)
    markers[key]=(x,roofh+.65,zz)
# Perimeter homes, terraced street front and garden belts, not interactive user locations.
for i,x in enumerate([-52,-47,-32,-24,-14,-6,6,14,27,34,54,63]):
    for side,z in enumerate([-44,44]):
        if 40<x<49:continue
        if x in [-52,-47] and side==1:continue
        house(x,z,random.uniform(4.4,5.6),random.uniform(5.3,6.8),random.uniform(3.5,5.7),i+side*3,'house')
        tree(x+random.uniform(-1.4,1.4),z+(-1 if side else 1)*4.8,.9)
for z in [-44,-27,-7,17,39]:
    house(-52,z,5.7,6.0,4.55,random.randrange(12),'house');tree(-48,z+4,1.1)
for z in [-43,-28,-7,6,27,43]:
    tree(39.6,z,1.20);tree(49.8,z+.5,1.05);bench(39.5,z+1.8)
# Avenue trees and lampposts.
for x in [-38.8,-23.7,-2.6,17.4,34.9]:
    for z in [-29,-19,-6,2,17,28]:
        lamp(x,z)
        if random.random()<.60:tree(x+.7,z+.8,random.uniform(.65,.91))
# Additional forested landscaped perimeter, ornamental waterside gardens.
for i in range(40):
    x=random.uniform(-61,66);z=random.choice([-1,1])*random.uniform(48.2,54)
    if 40<x<49:continue
    tree(x,z,random.uniform(.85,1.45))
def flush():
    for name,(verts,faces) in batches.items():
        mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
        obj=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(obj);obj.data.materials.append(M[name])
        if name.startswith('leaf'):
            for p in mesh.polygons:p.use_smooth=True
    batches.clear()
flush()
# Export watertight original geometry for the live WebGL scene (water/vehicles are live JS).
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=str(OUT/'meadowbrook.glb'),export_format='GLB',export_materials='EXPORT',export_cameras=False,export_lights=False,export_yup=True)
# Render-only original water with micro-ripples and small boats.
box('water',44.5,-.11,0,8.0,.04,112)
for i,z in enumerate([-25,-3,24]):
    box('wood',44.4,.02,z,1.1,.22,3.4);box('white',44.4,.18,z,1.02,.22,2.7);box('glass',44.4,.29,z-.43,.7,.17,.72)
# static parked/traffic cars in baked map and preview only
for i,(x,z) in enumerate([(-40,-22),(-20,1),(1,-28),(19,24),(36,4),(-28,10.8),(7,-13.1),(42.5,35),(56,10)]):
    cl='accent'+str(i%8);box(cl,x,.56,z,.96,.53,1.94);box('glass',x,.91,z,.77,.35,.98);box(cl,x,1.13,z,.78,.12,1.04)
    for a in [-.48,.48]:
        for b in [-.62,.62]:box('dark',x+a,.44,z+b,.15,.25,.36)
flush()
# Render water shader is only used on offline reference views.
wm=M['water'];nodes=wm.node_tree.nodes;links=wm.node_tree.links; p=nodes.get('Principled BSDF');p.inputs['Roughness'].default_value=.17;p.inputs['Metallic'].default_value=.22
n=nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=10.;n.inputs['Detail'].default_value=2.;b=nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=.24;b.inputs['Distance'].default_value=.13;links.new(n.outputs['Fac'],b.inputs['Height']);links.new(b.outputs[0],p.inputs['Normal'])
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=36;scene.cycles.use_denoising=False;scene.cycles.use_adaptive_sampling=True;scene.cycles.adaptive_threshold=.055;scene.cycles.max_bounces=5;scene.cycles.diffuse_bounces=3
scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.render.film_transparent=False
scene.world.use_nodes=True; bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.64,.76,1,1);bg.inputs[1].default_value=.52
bpy.ops.object.light_add(type='SUN',location=(-20,-20,40));sun=bpy.context.object;sun.data.energy=3.0;sun.data.color=(1.0,.79,.56);sun.data.angle=math.radians(4);sun.rotation_euler=(math.radians(32),math.radians(-30),math.radians(-35))
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=.3
bpy.ops.object.camera_add();camera=bpy.context.object;scene.camera=camera;camera.data.type='ORTHO'
def set_camera(loc,target,scale,width,height):
    camera.location=v(*loc);camera.rotation_euler=(Vector(v(*target))-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.ortho_scale=scale
    scene.render.resolution_x=width;scene.render.resolution_y=height
    bpy.context.view_layer.update()
# Flat-enough aerial camera to keep all 14 markers readable.
set_camera((40,132,98),(9,1,0),132,1500,1054)
pos={}
for key,(x,y,z) in markers.items():
    p=world_to_camera_view(scene,camera,Vector(v(x,y,z)));pos[key]=[round(p.x,6),round(1-p.y,6)]
(BASE/'public'/'map-projection.js').write_text('export const mapProjection='+json.dumps(pos,separators=(',',':'))+';\n')
scene.render.filepath='/tmp/kinora-v030-map.png';bpy.ops.render.render(write_still=True)
# same geometry, lower intimate view for WebGL-disabled preview and visual QA
scene.cycles.samples=30
set_camera((53,47,77),(4,2,10),78,1280,800)
scene.render.filepath='/tmp/kinora-v030-home.png';bpy.ops.render.render(write_still=True)
print('KINORA_RENDER_COMPLETE',len(pos),flush=True)
