import cairocffi as cairo, math, random, json
from PIL import Image, ImageDraw, ImageFont
S=1024
def surf():
    s=cairo.ImageSurface(cairo.FORMAT_ARGB32,S,S);c=cairo.Context(s);c.set_line_join(cairo.LINE_JOIN_ROUND);c.set_line_cap(cairo.LINE_CAP_ROUND);return s,c
def lin(x0,y0,x1,y1,stops):
    g=cairo.LinearGradient(x0,y0,x1,y1)
    for o,col in stops:g.add_color_stop_rgba(o,*col) if len(col)==4 else g.add_color_stop_rgb(o,*col)
    return g
def rad(cx,cy,r0,r1,stops,cx2=None,cy2=None):
    g=cairo.RadialGradient(cx,cy,r0,cx if cx2 is None else cx2,cy if cy2 is None else cy2,r1)
    for o,col in stops:g.add_color_stop_rgba(o,*col) if len(col)==4 else g.add_color_stop_rgb(o,*col)
    return g
H=lambda h:tuple(int(h[i:i+2],16)/255 for i in (1,3,5))
def heart(c,cx,cy,s):
    c.move_to(cx,cy+s*0.9);c.curve_to(cx-s*1.25,cy+s*0.05,cx-s*0.95,cy-s*0.95,cx,cy-s*0.38);c.curve_to(cx+s*0.95,cy-s*0.95,cx+s*1.25,cy+s*0.05,cx,cy+s*0.9);c.close_path()
def rrect(c,x,y,w,h,r):
    c.new_sub_path();c.arc(x+w-r,y+r,r,-math.pi/2,0);c.arc(x+w-r,y+h-r,r,0,math.pi/2);c.arc(x+r,y+h-r,r,math.pi/2,math.pi);c.arc(x+r,y+r,r,math.pi,1.5*math.pi);c.close_path()
def shadow(c,fn,dx=0,dy=18,a=.25,blur_steps=8,spread=10):
    for i in range(blur_steps):
        c.save();c.translate(dx,dy);fn(c,spread*(blur_steps-i)/blur_steps);c.set_source_rgba(0,0,0,a/blur_steps);c.fill();c.restore()
def text(path,items):
    im=Image.open(path).convert("RGBA")
    for t,font,size,xy,fill,anchor in items:
        ImageDraw.Draw(im).text(xy,t,font=ImageFont.truetype(font,size),fill=fill,anchor=anchor)
    im.save(path)
CI,CB,JO="/tmp/corm-600i.ttf","/tmp/corm-700.ttf","/tmp/jost-500.ttf"

# 1 · Corazón de dos banderas
s,c=surf()
c.rectangle(0,0,S,S);c.set_source(rad(512,420,40,760,[(0,H("#fffaf2")),(1,H("#f1e6d6"))]));c.fill()
HS=330;HY=545
hp=lambda c,e=0:heart(c,512,HY,HS+e)
shadow(c,hp,dy=26,a=.35)
left=512-HS*1.06;wst=(512-left)/3
c.save();hp(c);c.clip()
for i,col in enumerate(["#0055A4","#FFFFFF","#EF4135"]):
    c.rectangle(left+i*wst-2,0,wst+4,S);c.set_source_rgb(*H(col));c.fill()
top=HY-HS*0.95;bot=HY+HS*0.9;mid=(top+bot)/2
c.rectangle(512,0,S,mid);c.set_source_rgb(*H("#FFD100"));c.fill()
c.rectangle(512,mid,S,(bot-mid)/2);c.set_source_rgb(*H("#034EA2"));c.fill()
c.rectangle(512,mid+(bot-mid)/2,S,S);c.set_source_rgb(*H("#ED1C24"));c.fill()
c.rectangle(0,0,S,S);c.set_source(lin(0,top,0,bot,[(0,(1,1,1,.18)),(.5,(1,1,1,0)),(1,(0,0,0,.10))]));c.fill()
c.restore()
c.move_to(512,HY-HS*0.38+6);c.line_to(512,HY+HS*0.9-8);c.set_source_rgba(1,1,1,.95);c.set_line_width(6);c.set_dash([18,12]);c.stroke();c.set_dash([])
hp(c);c.set_source_rgb(1,1,1);c.set_line_width(16);c.stroke()
s.write_to_png("/tmp/i2-1.png")

# 2 · Carte : Guichen – Loja avec la vraie côte
s,c=surf()
c.rectangle(0,0,S,S);c.set_source(lin(0,0,0,S,[(0,H("#4fb3d9")),(1,H("#15608f"))]));c.fill()
g=json.load(open("/home/claude/mapwork/geo.json"))
L0,L1,B0,B1=-95,15,-22,62
P=lambda lon,lat:((lon-L0)/(L1-L0)*S,(B1-lat)/(B1-B0)*S)
c.set_source_rgb(*H("#f4e9d3"))
for f in g["land"]["features"]:
    geom=f["geometry"];polys=geom["coordinates"] if geom["type"]=="MultiPolygon" else [geom["coordinates"]]
    for poly in polys:
        ring=poly[0]
        if max(p[0] for p in ring)<L0-30 or min(p[0] for p in ring)>L1+30:continue
        for i,(lo,la) in enumerate(ring):
            x,y=P(lo,la);(c.move_to if i==0 else c.line_to)(x,y)
        c.close_path()
c.fill_preserve();c.set_source_rgba(.55,.42,.25,.5);c.set_line_width(2);c.stroke()
G=P(-1.79,47.97);LJ=P(-79.2,-3.99)
c.move_to(*LJ);c.curve_to(LJ[0]+120,LJ[1]-420,G[0]-360,G[1]-160,G[0],G[1]);c.set_source_rgb(1,1,1);c.set_line_width(9);c.set_dash([22,16]);c.stroke();c.set_dash([])
# avion au milieu de l'arc
t=.55;bx=lambda a,b,c_,d:(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c_+t**3*d
ax=bx(LJ[0],LJ[0]+120,G[0]-360,G[0]);ay=bx(LJ[1],LJ[1]-420,G[1]-160,G[1])
c.save();c.translate(ax,ay);c.rotate(-0.35);c.scale(2.2,2.2)
c.move_to(14,0);c.curve_to(12,-3,-12,-3,-14,0);c.curve_to(-12,3,12,3,14,0);c.set_source_rgb(1,1,1);c.fill()
c.move_to(2,0);c.line_to(-6,-14);c.line_to(-9,-14);c.line_to(-4,0);c.line_to(-9,14);c.line_to(-6,14);c.close_path();c.fill()
c.move_to(-10,0);c.line_to(-15,-6);c.line_to(-16,-6);c.line_to(-14,0);c.line_to(-16,6);c.line_to(-15,6);c.close_path();c.fill();c.restore()
for (x,y) in [G,LJ]:
    c.save();c.translate(x,y-70)
    c.move_to(0,70);c.curve_to(-40,20,-46,-6,-46,-24);c.arc(0,-24,46,math.pi,0);c.curve_to(46,-6,40,20,0,70);c.close_path()
    c.set_source_rgb(*H("#e8364f"));c.fill();heart(c,0,-26,20);c.set_source_rgb(1,1,1);c.fill();c.restore()
s.write_to_png("/tmp/i2-2.png")

# 3 · Bonjour / ¡Hola!
s,c=surf()
c.rectangle(0,0,S,S);c.set_source(lin(0,0,S,S,[(0,H("#6a8dff")),(1,H("#b45ccf"))]));c.fill()
def bubble(c,x,y,w,h,tail_left=True,e=0):
    r=h/2;rrect(c,x-e,y-e,w+2*e,h+2*e,r+e)
    if tail_left:c.move_to(x+r*.6,y+h-10);c.line_to(x+r*.2,y+h+80+e);c.line_to(x+r*1.5,y+h-10);c.close_path()
    else:c.move_to(x+w-r*1.5,y+h-10);c.line_to(x+w-r*.2,y+h+80+e);c.line_to(x+w-r*.6,y+h-10);c.close_path()
shadow(c,lambda c,e:bubble(c,110,190,600,230,True,e),dy=20,a=.25)
bubble(c,110,190,600,230,True);c.set_source_rgb(1,1,1);c.fill()
shadow(c,lambda c,e:bubble(c,330,560,580,230,False,e),dy=20,a=.25)
bubble(c,330,560,580,230,False);c.set_source_rgb(*H("#ffd34d"));c.fill()
heart(c,800,300,70);c.set_source_rgb(*H("#ff4d6d"));c.fill()
s.write_to_png("/tmp/i2-3.png")
text("/tmp/i2-3.png",[("Bonjour",CI,170,(410,300),(30,40,110,255),"mm"),("¡Hola!",CI,180,(620,670),(120,40,30,255),"mm")])

# 4 · Le café de Boston (latte cœur et neige)
s,c=surf()
c.rectangle(0,0,S,S);c.set_source(lin(0,0,0,S,[(0,H("#8fb8d8")),(1,H("#4c7ea8"))]));c.fill()
r=random.Random(4)
for i in range(60):
    x,y=r.uniform(0,S),r.uniform(0,S);rr=r.uniform(3,9);c.arc(x,y,rr,0,7);c.set_source_rgba(1,1,1,r.uniform(.5,.95));c.fill()
cx,cy=512,560
shadow(c,lambda c,e:(c.arc(cx,cy,340+e,0,7)),dy=24,a=.35)
c.arc(cx,cy,340,0,7);c.set_source(rad(cx-80,cy-80,20,360,[(0,H("#ffffff")),(1,H("#e7e2da"))]));c.fill()
c.arc(cx,cy,250,0,7);c.set_source_rgb(*H("#f3efe8"));c.fill();c.arc(cx,cy,250,0,7);c.set_source_rgba(0,0,0,.08);c.set_line_width(6);c.stroke()
c.arc(cx,cy,215,0,7);c.set_source(rad(cx,cy,20,215,[(0,H("#c98a55")),(.8,H("#8a5229")),(1,H("#5e3417"))]));c.fill()
heart(c,cx,cy+5,118);c.set_source(rad(cx,cy-20,10,150,[(0,H("#fff7ea")),(1,H("#f0dcc0"))]));c.fill()
heart(c,cx,cy+5,70);c.set_source_rgba(.75,.5,.3,.35);c.set_line_width(5);c.stroke()
c.save();c.translate(cx+330,cy-40);rrect(c,-40,-55,120,110,55);c.set_source_rgb(1,1,1);c.set_line_width(34);c.stroke();c.restore()
s.write_to_png("/tmp/i2-4.png")

# 5 · Phare breton et Andes au coucher du soleil
s,c=surf()
c.rectangle(0,0,S,S);c.set_source(lin(0,0,0,S,[(0,H("#3d2c8d")),(.45,H("#ff6f91")),(.7,H("#ffb36b")),(1,H("#ffd59e"))]));c.fill()
heart(c,512,430,105);c.set_source(rad(512,400,10,180,[(0,H("#fff3c4")),(1,H("#ffc65c"))]));c.fill()
c.rectangle(0,0,S,S);c.set_source(rad(512,430,60,420,[(0,(1,.9,.6,.35)),(1,(1,.9,.6,0))]));c.fill()
c.move_to(430,700)
for x,y in [(520,560),(600,630),(700,470),(790,580),(860,520),(1024,640),(1024,760),(430,760)]:c.line_to(x,y)
c.close_path();c.set_source_rgb(*H("#6b3f8f"));c.fill()
c.move_to(700,470);c.line_to(730,505);c.line_to(705,500);c.line_to(680,515);c.close_path();c.set_source_rgba(1,1,1,.85);c.fill()
c.move_to(0,760);c.line_to(0,600);c.curve_to(80,640,160,640,330,690);c.line_to(360,760);c.close_path();c.set_source_rgb(*H("#3a2a5e"));c.fill()
lx=200
c.move_to(lx-34,640);c.line_to(lx-22,330);c.line_to(lx+22,330);c.line_to(lx+34,640);c.close_path();c.set_source_rgb(1,1,1);c.fill()
for y0 in [410,500,590]:
    c.save();c.move_to(lx-34,640);c.line_to(lx-22,330);c.line_to(lx+22,330);c.line_to(lx+34,640);c.close_path();c.clip();c.rectangle(lx-60,y0,120,45);c.set_source_rgb(*H("#e23b4e"));c.fill();c.restore()
c.rectangle(lx-30,290,60,40);c.set_source_rgb(*H("#ffe28a"));c.fill();c.move_to(lx-38,290);c.line_to(lx,250);c.line_to(lx+38,290);c.close_path();c.set_source_rgb(*H("#e23b4e"));c.fill()
c.move_to(lx+30,300);c.line_to(lx+320,250);c.line_to(lx+320,350);c.close_path();c.set_source_rgba(1,.95,.7,.25);c.fill()
c.rectangle(0,760,S,264);c.set_source(lin(0,760,0,S,[(0,H("#2f4fa3")),(1,H("#1c2d66"))]));c.fill()
for i,y in enumerate(range(790,1000,34)):
    w=220-i*26;c.move_to(512-w,y);c.line_to(512+w,y);c.set_source_rgba(1,.85,.5,.55-i*.07);c.set_line_width(8);c.stroke()
s.write_to_png("/tmp/i2-5.png")

# 6 · Timbre : J & V · Boston 14·XII·2025
s,c=surf()
c.rectangle(0,0,S,S);c.set_source(lin(0,0,S,S,[(0,H("#2a9d8f")),(1,H("#1d6f66"))]));c.fill()
x0,y0,w,h=170,150,684,724
def stamp(c,e=0):
    c.rectangle(x0-e,y0-e,w+2*e,h+2*e)
shadow(c,stamp,dy=20,a=.35)
c.rectangle(x0,y0,w,h);c.set_source_rgb(*H("#fbf4e6"));c.fill()
c.set_operator(cairo.OPERATOR_CLEAR)
for i in range(13):
    for (px,py) in [(x0+i*w/12,y0),(x0+i*w/12,y0+h)]:c.arc(px,py,18,0,7);c.fill()
for i in range(14):
    for (px,py) in [(x0,y0+i*h/13),(x0+w,y0+i*h/13)]:c.arc(px,py,18,0,7);c.fill()
c.set_operator(cairo.OPERATOR_OVER)
# fond sous les perforations
img=cairo.ImageSurface(cairo.FORMAT_ARGB32,S,S);ci=cairo.Context(img);ci.rectangle(0,0,S,S);ci.set_source(lin(0,0,S,S,[(0,H("#2a9d8f")),(1,H("#1d6f66"))]));ci.fill()
c.set_operator(cairo.OPERATOR_DEST_OVER);c.set_source_surface(img);c.paint();c.set_operator(cairo.OPERATOR_OVER)
ix,iy,iw,ih=x0+50,y0+50,w-100,430
c.rectangle(ix,iy,iw,ih);c.set_source(lin(0,iy,0,iy+ih,[(0,H("#ffd6a5")),(1,H("#ff9f7a"))]));c.fill()
c.move_to(ix,iy+ih)
for x,y in [(ix+120,iy+250),(ix+190,iy+300),(ix+290,iy+180),(ix+400,iy+300),(ix+iw,iy+260),(ix+iw,iy+ih)]:c.line_to(x,y)
c.close_path();c.set_source_rgb(*H("#7b5ea7"));c.fill()
ex=ix+iw*0.3
c.set_source_rgb(*H("#2b2d42"));c.set_line_width(7)
c.move_to(ex,iy+60);c.line_to(ex,iy+90);c.stroke()
c.move_to(ex-6,iy+90);c.curve_to(ex-14,iy+250,ex-40,iy+340,ex-80,iy+ih);c.stroke()
c.move_to(ex+6,iy+90);c.curve_to(ex+14,iy+250,ex+40,iy+340,ex+80,iy+ih);c.stroke()
c.move_to(ex-30,iy+260);c.line_to(ex+30,iy+260);c.move_to(ex-50,iy+340);c.line_to(ex+50,iy+340);c.stroke()
heart(c,ix+iw*0.72,iy+140,62);c.set_source_rgb(*H("#e63946"));c.fill()
c.rectangle(ix,iy,iw,ih);c.set_source_rgb(*H("#2b2d42"));c.set_line_width(4);c.stroke()
s.write_to_png("/tmp/i2-6.png")
text("/tmp/i2-6.png",[("J & V",CI,120,(512,y0+570),(43,45,66,255),"mm"),("BOSTON · 14 · XII · 2025",JO,34,(512,y0+660),(190,60,70,255),"mm")])

ims=[Image.open(f"/tmp/i2-{k}.png").convert("RGB") for k in range(1,7)]
labels=["1 · Cœur des deux drapeaux","2 · Carte Guichen – Loja","3 · Bonjour / ¡Hola!","4 · Le café de Boston","5 · Phare breton et Andes","6 · Timbre J & V"]
sz=400;cols=3;board=Image.new("RGB",(cols*sz+(cols+1)*40,2*(sz+130)+20),(245,242,236));d=ImageDraw.Draw(board);f=ImageFont.truetype(JO,36)
for i,im in enumerate(ims):
    t=im.resize((sz,sz),Image.LANCZOS);m=Image.new("L",(sz,sz),0);ImageDraw.Draw(m).rounded_rectangle((0,0,sz,sz),radius=int(sz*.225),fill=255)
    x=40+(i%cols)*(sz+40);y=40+(i//cols)*(sz+130);board.paste(t,(x,y),m);d.text((x+sz/2,y+sz+45),labels[i],font=f,fill=(30,30,50),anchor="mm")
board.save("/home/claude/Propositions icone 2.png");print("ok")
