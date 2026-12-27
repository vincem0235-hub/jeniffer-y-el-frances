import cairocffi as cairo, math, random
def heart(ctx,cx,cy,s):
    ctx.move_to(cx,cy+s*0.9)
    ctx.curve_to(cx-s*1.25,cy+s*0.05, cx-s*0.95,cy-s*0.95, cx,cy-s*0.38)
    ctx.curve_to(cx+s*0.95,cy-s*0.95, cx+s*1.25,cy+s*0.05, cx,cy+s*0.9);ctx.close_path()
def sparkle(ctx,x,y,r):
    ctx.move_to(x,y-r);ctx.curve_to(x+r*.12,y-r*.12,x+r*.12,y-r*.12,x+r,y);ctx.curve_to(x+r*.12,y+r*.12,x+r*.12,y+r*.12,x,y+r)
    ctx.curve_to(x-r*.12,y+r*.12,x-r*.12,y+r*.12,x-r,y);ctx.curve_to(x-r*.12,y-r*.12,x-r*.12,y-r*.12,x,y-r);ctx.close_path()
def draw(S,path,round_=False):
    sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,S,S);c=cairo.Context(sf);c.scale(S/512,S/512)
    g=cairo.RadialGradient(256,190,10,256,256,380);g.add_color_stop_rgb(0,.16,.19,.45);g.add_color_stop_rgb(.55,.07,.09,.24);g.add_color_stop_rgb(1,.035,.05,.13)
    c.rectangle(0,0,512,512);c.set_source(g);c.fill()
    g2=cairo.RadialGradient(256,470,10,256,470,300);g2.add_color_stop_rgba(0,.45,.16,.36,.45);g2.add_color_stop_rgba(1,.45,.16,.36,0);c.rectangle(0,0,512,512);c.set_source(g2);c.fill()
    rnd=random.Random(14122025)
    for i in range(46):
        x,y=rnd.uniform(30,482),rnd.uniform(30,482);r=rnd.choice([.9,1.1,1.4,1.8]);a=rnd.uniform(.35,.95)
        c.arc(x,y,r,0,2*math.pi);c.set_source_rgba(1,1,1,a);c.fill()
    # lune (croissant) dorée
    gold=cairo.LinearGradient(150,120,360,400);gold.add_color_stop_rgb(0,.97,.88,.66);gold.add_color_stop_rgb(.5,.86,.71,.45);gold.add_color_stop_rgb(1,.70,.52,.27)
    c.push_group();c.arc(238,262,150,0,2*math.pi);c.set_source(gold);c.fill()
    c.set_operator(cairo.OPERATOR_DEST_OUT);c.arc(300,222,128,0,2*math.pi);c.set_source_rgba(0,0,0,1);c.fill()
    c.set_operator(cairo.OPERATOR_OVER);c.pop_group_to_source();c.paint()
    # halo doux
    h=cairo.RadialGradient(238,262,140,238,262,200);h.add_color_stop_rgba(0,.92,.78,.5,.10);h.add_color_stop_rgba(1,.92,.78,.5,0);c.arc(238,262,200,0,2*math.pi);c.set_source(h);c.fill()
    # cœur rose dans le creux du croissant
    hg=cairo.LinearGradient(270,230,330,330);hg.add_color_stop_rgb(0,.96,.72,.80);hg.add_color_stop_rgb(1,.79,.42,.57)
    heart(c,306,262,40);c.set_source(hg);c.fill()
    heart(c,306,262,40);c.set_source_rgba(1,1,1,.25);c.set_line_width(1.5);c.stroke()
    # étoiles scintillantes dorées
    for x,y,r in [(372,132,16),(404,190,8),(150,140,9),(360,372,7)]:
        sparkle(c,x,y,r);c.set_source_rgba(.97,.88,.66,.95);c.fill()
    sf.write_to_png(path)
import os
out=os.environ.get("OUT","/home/claude/jen-app")
draw(512,out+"/icon-512.png");draw(192,out+"/icon-192.png");draw(180,out+"/apple-touch-icon.png");draw(1024,"/tmp/icon-preview.png")
print("ok")
