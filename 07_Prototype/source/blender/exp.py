from objs import *;import lib
def join(root,name):
    bpy.context.view_layer.update();by={}
    for o in [c for c in root.children_recursive if c.type in('MESH','CURVE')]:
        bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
        if o.type=='CURVE':bpy.ops.object.convert(target='MESH')
        by.setdefault(o.data.materials[0].name.split('.')[0],[]).append(o)
    for m,os in by.items():
        bpy.ops.object.select_all(action='DESELECT')
        for o in os:
            w=o.matrix_world.copy();o.parent=None;o.matrix_world=w;o.select_set(True)
        bpy.context.view_layer.objects.active=os[0]
        if len(os)>1:bpy.ops.object.join()
        bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);bpy.context.object.name=f'{name}__{m}'
reset();g=key();
for o in g.children_recursive:pass
join(g,'key')
for i,k in enumerate(('software','ai','design','commerce','consulting')):
    lib._M.clear();r=OBJ[k]();join(r,k)
for o in list(bpy.data.objects):
    if o.type!='MESH':bpy.data.objects.remove(o)
print([(o.name,len(o.data.vertices)) for o in bpy.data.objects]);
for o in bpy.data.objects:
    for p in o.data.polygons:p.use_smooth=True
    if o.name.startswith('key__') and o.name.split('__')[1] in('Ink','White') or 'Blue' in o.name or 'FlatBlue' in o.name:
        bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40)) 
bpy.ops.export_scene.gltf(filepath='/root/w/bl/kit.glb',export_format='GLB',export_yup=False,export_apply=True,export_materials='NONE',export_texcoords=False,export_animations=False)
