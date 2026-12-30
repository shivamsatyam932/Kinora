import re,json,pathlib,posixpath,base64
root=pathlib.Path('public')
files={}
def add(p):
 p=posixpath.normpath(p)
 if p in files:return
 text=(root/p).read_text()
 files[p]=text
 if p.endswith('.js'):
  for spec in re.findall(r'''(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"]([^'"]+)['"]''',text):
   if spec=='three': add('vendor/three.module.min.js')
   elif spec.startswith('three/addons/'):add('vendor/three-addons/'+spec[len('three/addons/'):])
   elif spec.startswith('.'):add(posixpath.join(posixpath.dirname(p),spec))
for p in ['index.html','styles.css','app.js','city.js','engine.js','vendor/lucide.min.js']:add(p)
binary={'/'+str(p.relative_to(root)):base64.b64encode(p.read_bytes()).decode() for p in [*(root/'photos').glob('*.webp'),*(root/'photos').glob('*.glb')]}
engine=re.sub(r'\bexport\s+', '',(root/'engine.js').read_text())
server=pathlib.Path('server.mjs').read_text()
helpers=server[server.index('const fail='):server.index('const cookie=')]
core=server[server.index('function filtered'):server.index('const providerConfigured')]
js='const ASSETS='+json.dumps({'/'+k:v for k,v in files.items()},ensure_ascii=True,separators=(',',':'))+';\nconst BINARY='+json.dumps(binary,separators=(',',':'))+';\nconst {seed,emptyCommunity,uid,suggest,forecast,simulate,person}=(()=>{\n'+engine+'\nreturn {seed,emptyCommunity,uid,suggest,forecast,simulate,person};})();\n'+helpers+core+pathlib.Path('worker/adapter.js').read_text()
d=pathlib.Path('dist/server');d.mkdir(parents=True,exist_ok=True);(d/'index.js').write_text(js)
m=pathlib.Path('dist/.openai');m.mkdir(exist_ok=True);(m/'hosting.json').write_text(pathlib.Path('.openai/hosting.json').read_text())
print(len(files),'assets,',len(js),'bytes')
