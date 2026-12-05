# 🎨 my-drawing

import turtle
import math
import random

random.seed(10)

screen = turtle.Screen()
screen.setup(1100, 800)
screen.bgcolor("skyblue")
screen.title("My Beautiful Garden House")

t = turtle.Turtle()
t.speed(0)
t.hideturtle()

# -------------------------
# 基础绘画函数
# -------------------------

def polygon(points, color, outline="black", size=2):
    t.penup()
    t.goto(points[0])
    t.pendown()
    t.pensize(size)
    t.color(outline, color)
    t.begin_fill()

    for p in points[1:]:
        t.goto(p)

    t.goto(points[0])
    t.end_fill()

def rect(x, y, w, h, color):
    polygon([
        (x,y), (x+w,y),
        (x+w,y+h), (x,y+h)
    ], color)

def circle(x, y, r, color, outline="black"):
    t.penup()
    t.goto(x, y-r)
    t.pendown()
    t.pensize(2)
    t.color(outline, color)
    t.begin_fill()
    t.circle(r)
    t.end_fill()

def line(points, color, size=3):
    t.penup()
    t.goto(points[0])
    t.pendown()
    t.color(color)
    t.pensize(size)

    for p in points[1:]:
        t.goto(p)

# -------------------------
# 太阳
# -------------------------

circle(410, 265, 65, "yellow", "orange")

for angle in range(0,360,30):
    a = math.radians(angle)
    x1 = 410 + 80*math.cos(a)
    y1 = 265 + 80*math.sin(a)
    x2 = 410 + 110*math.cos(a)
    y2 = 265 + 110*math.sin(a)

    line([(x1,y1),(x2,y2)],"orange",7)

# -------------------------
# 白云
# -------------------------

def cloud(x,y,s=1):
    circle(x,y,25*s,"white","white")
    circle(x+25*s,y+12*s,32*s,"white","white")
    circle(x+55*s,y+5*s,28*s,"white","white")
    circle(x+80*s,y,22*s,"white","white")

cloud(-440,280,1.2)
cloud(100,310,0.8)
cloud(300,100,0.7)

# -------------------------
# 远处灌木
# -------------------------

for x in range(-530,531,55):
    circle(
        x,-45,50,
        random.choice([
            "forestgreen",
            "green",
            "limegreen"
        ]),
        "forestgreen"
    )

# -------------------------
# 大树
# -------------------------

def tree(x,y,s=1):

    # 树干
    polygon([
        (x-22*s,y),
        (x-12*s,y+120*s),
        (x+12*s,y+120*s),
        (x+25*s,y)
    ],"saddlebrown")

    # 树枝
    line([
        (x,y+65*s),
        (x-40*s,y+115*s)
    ],"saddlebrown",12)

    line([
        (x+5*s,y+75*s),
        (x+45*s,y+120*s)
    ],"saddlebrown",12)

    # 树叶
    for dx,dy,r in [
        (-35,125,48),
        (0,155,55),
        (40,130,48),
        (-15,100,45),
        (30,95,40)
    ]:
        circle(
            x+dx*s,
            y+dy*s,
            r*s,
            "limegreen",
            "forestgreen"
        )

tree(-440,-90,1.2)
tree(320,-50,0.75)
tree(-250,-60,0.65)

# -------------------------
# 草坪
# -------------------------

rect(-550,-350,1100,270,"lawngreen")

# 草地小草
for i in range(45):
    x = random.randint(-520,520)
    y = random.randint(-320,-100)

    line([
        (x,y),
        (x-8,y+15),
        (x,y+5),
        (x+8,y+20)
    ],"forestgreen",3)

# -------------------------
# 池塘外面的石头
# -------------------------

pond = []

for i in range(100):
    a = 2*math.pi*i/100
    x = 300+175*math.cos(a)
    y = -180+95*math.sin(a)
    pond.append((x,y))

polygon(pond,"gray","dimgray",4)

# -------------------------
# 池塘蓝色水面
# -------------------------

water = []

for i in range(100):
    a = 2*math.pi*i/100
    x = 300+158*math.cos(a)
    y = -180+78*math.sin(a)
    water.append((x,y))

polygon(water,"deepskyblue","royalblue",3)

# 水面波纹
for x,y in [
    (230,-150),
    (300,-190),
    (360,-140),
    (270,-220),
    (390,-200),
    (340,-165)
]:
    line([
        (x,y),
        (x+35,y+3),
        (x+55,y)
    ],"lightcyan",4)

# 池塘石头
for i in range(15):
    a = 2*math.pi*i/15

    x = 300+170*math.cos(a)
    y = -180+90*math.sin(a)

    circle(
        x,y,13,
        random.choice([
            "silver",
            "darkgray",
            "lightgray"
        ])
    )

# -------------------------
# 池塘里的绿色荷叶
# 注意：没有荷花
# -------------------------

circle(330,-180,30,"forestgreen")
circle(380,-190,24,"green")
circle(300,-205,22,"limegreen")

# -------------------------
# 池塘边的芦苇
# -------------------------

line([(440,-100),(445,-35)],"green",6)
line([(465,-100),(475,-25)],"green",6)

circle(445,-35,9,"goldenrod")
circle(475,-25,9,"goldenrod")

# -------------------------
# 房子烟囱
# -------------------------

rect(65,120,45,175,"firebrick")


# -------------------------
# 房子墙壁
# -------------------------

rect(-180,-80,360,230,"yellow")

# -------------------------
# 红色屋顶
# -------------------------

polygon([
    (-210,135),
    (0,290),
    (210,135)
],"red","black",5)

line([
    (-180,155),
    (0,285),
    (180,155)
],"darkred",3)

# -------------------------
# 四个蓝色窗户
# -------------------------

def window(x,y):
    rect(x,y,65,70,"deepskyblue")

    line([
        (x+32,y),
        (x+32,y+70)
    ],"white",4)

    line([
        (x,y+35),
        (x+65,y+35)
    ],"white",4)

window(-145,55)
window(80,55)
window(-145,-55)
window(80,-55)

# -------------------------
# 棕色大门
# -------------------------

rect(-35,-80,70,110,"saddlebrown")

circle(20,-30,6,"gold")

# -------------------------
# 房子旁边的小花
# -------------------------

def flower(x,y,color):

    # 花茎
    line([
        (x,y-10),
        (x,y-55)
    ],"green",4)

    # 叶子
    circle(x-12,y-35,9,"limegreen","green")
    circle(x+12,y-45,9,"green","green")

    # 花瓣
    for angle in range(0,360,60):
        a = math.radians(angle)

        circle(
            x+15*math.cos(a),
            y+15*math.sin(a),
            11,color,color
        )

    # 花心
    circle(x,y,9,"yellow","orange")

flower(-230,-125,"red")
flower(-170,-145,"hotpink")
flower(220,-125,"purple")
flower(280,-145,"orange")

# -------------------------
# 又长又宽的长方形小路
# 从大门一直通到画面底部
# -------------------------

polygon([
    (-35,-80),
    (35,-80),
    (110,-350),
    (-110,-350)
],"wheat","tan",5)

# 小路中间的装饰线
line([
    (0,-100),
    (0,-330)
],"burlywood",3)

# -------------------------
# 前景植物
# -------------------------

for x in [-490,490,-300,500]:

    line([
        (x,-330),
        (x-10,-285)
    ],"green",6)

    line([
        (x,-330),
        (x+15,-290)
    ],"green",6)

    line([
        (x,-330),
        (x,-280)
    ],"green",6)

# -------------------------
# 完成
# -------------------------

t.hideturtle()
turtle.done()
