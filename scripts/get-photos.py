import hashlib,urllib.parse,subprocess,concurrent.futures,json,pathlib, tempfile
from PIL import Image,ImageOps
# Verified Wikimedia Commons file-description pages; resized only.
items={
'laptop':('Dell Laptop.jpg','Allan Kibe','CC BY-SA 4.0'),
'monitor':('Computer monitor.jpg','Zzubnik','Public domain'),
'keyboard':('Keyboard with mouse.jpg','Jreph','CC BY-SA 3.0'),
'repair':('Laptop hardware.jpg','Rider Adil','CC BY 3.0'),
'books':('Stack of books.jpg','Nipunbayas','CC BY-SA 3.0'),
'books2':('Stack of Books.jpg','Heffloaf','CC BY-SA 4.0'),
'ride':('Toyota Land Cruiser 4x4 VX 2005.jpg','Captainmorlypogi1959','CC BY-SA 4.0'),
'tools':('Hand tools.jpg','M338','Public domain'),
'bike':('City Bike.jpg','Giovanni Buccolieri','CC BY-SA 4.0'),
'clothes':('Down jackets (09-09-2022).jpg','PaulGorduiz106','CC BY-SA 4.0'),
'tutor':('Studying.jpg','Gnarlycraig','Public domain'),
'desk':('Standing-desk-with-computer.jpg','Nelsnelson','CC BY-SA 4.0'),
'lamp':('Lamp on a Desk, 25.Oktober.2021.jpg','Alexia Lechner','CC BY-SA 4.0'),
'fan':('Table fan.jpg','DIVYALAKSHWIN','CC BY-SA 4.0'),
}
def download(pair):
 key,(filename,author,license)=pair
 fn=filename.replace(' ','_'); m=hashlib.md5(fn.encode()).hexdigest(); esc=urllib.parse.quote(fn)
 url=f'https://upload.wikimedia.org/wikipedia/commons/{m[0]}/{m[:2]}/{esc}'
 output=pathlib.Path('public/photos')/(key+'.webp')
 try:
  with tempfile.NamedTemporaryFile(suffix='.jpg') as t:
   if key=='laptop' and pathlib.Path('public/photos/laptop.jpg').exists(): data=pathlib.Path('public/photos/laptop.jpg')
   else:
    p=subprocess.run(['curl','-sS','-fL','--max-time','25',url,'-o',t.name],capture_output=True)
    if p.returncode: print(key,'blocked',p.stderr.decode()[:100]);return None
    data=t.name
   im=ImageOps.exif_transpose(Image.open(data)).convert('RGB');im.thumbnail((900,800));im.save(output,'WEBP',quality=82)
  print(key,output.stat().st_size,flush=True)
  return key,{'path':'/photos/'+key+'.webp','title':filename,'author':author,'license':license,'source':'https://commons.wikimedia.org/wiki/File:'+esc}
 except Exception as e:print(key,e,flush=True);return None
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as p:results=dict(x for x in p.map(download,items.items()) if x)
pathlib.Path('public/photos/credits.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
pathlib.Path('public/photo-data.js').write_text('export const photoData='+json.dumps(results,ensure_ascii=False)+';\n')
