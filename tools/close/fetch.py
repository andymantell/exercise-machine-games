# Fetches the scanned surfaces (Poly Haven, CC0) that the detailed models are painted with: python fetch.py FOLDER
import json,urllib.request,concurrent.futures as cf,sys,os
os.makedirs(sys.argv[1],exist_ok=True); os.chdir(sys.argv[1])
S='rusty_metal_02 rust_coarse_01 black_painted_planks weathered_planks white_stucco bitumen lichen_rock painted_metal_shutter'.split()
def get(u): return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'texture-fetch'}),timeout=60).read()
def one(s):
    f=json.loads(get('https://api.polyhaven.com/files/'+s)); r=[]
    for k,o in(('Diffuse','color'),('Rough','rough'),('Displacement','height')):
        if k in f: u=f[k]['2k']['jpg']; open(f'{s}_{o}.jpg','wb').write(get(u['url'])); r.append((o,u['size']))
    return s,r
for x in cf.ThreadPoolExecutor(4).map(one,S): print(x)
