from pathlib import Path
from PIL import Image, ImageDraw

work = Path("D:/B_IntroLA/temp/foundations_review")
files = sorted((work/"thumb").glob("p-*.png"))
for base in range(0,len(files),30):
    chosen=files[base:base+30]
    sheet=Image.new("RGB",(6*139,5*186),"#ddd")
    draw=ImageDraw.Draw(sheet)
    for i,src in enumerate(chosen):
        with Image.open(src) as im:
            im.thumbnail((129,164))
            x=(i%6)*139+(139-im.width)//2
            y=(i//6)*186+2
            sheet.paste(im,(x,y))
        draw.text(((i%6)*139+10,(i//6)*186+169),str(base+i+1),fill="black")
    sheet.save(work/f"contact-{base//30+1}.png")

