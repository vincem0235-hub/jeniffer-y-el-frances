# Icônes de l'appli à partir de l'image maîtresse 1024 px (proposition 3 « Bonjour / ¡Hola! »)
import os
from PIL import Image
out=os.environ.get("OUT","/home/claude/jen-app");src=Image.open("/home/claude/icon-master.png").convert("RGB")
for n,sz in [("icon-512.png",512),("icon-192.png",192),("apple-touch-icon.png",180)]:src.resize((sz,sz),Image.LANCZOS).save(os.path.join(out,n))
# version « maskable » (Android rogne en cercle) : dessin réduit à 78 % sur le même dégradé
bg=Image.new("RGB",(1024,1024));px=bg.load()
c0,c1=(0x6a,0x8d,0xff),(0xb4,0x5c,0xcf)
for y in range(1024):
    for x in range(0,1024):
        t=(x+y)/2046;px[x,y]=tuple(int(c0[i]+(c1[i]-c0[i])*t) for i in range(3))
small=src.resize((800,800),Image.LANCZOS);bg.paste(small,(112,112))
bg.resize((512,512),Image.LANCZOS).save(os.path.join(out,"icon-maskable-512.png"));print("ok")
