import json
from pathlib import Path
import re
import subprocess
from PIL import Image, ImageDraw

work = Path("D:/B_IntroLA/temp/foundations_review")
build = work/"final"
data = json.loads((work/"results.json").read_text(encoding="utf-8"))
pages = (build/"book.txt").read_text(encoding="utf-8").split("\f")[:-1]
thumbs = build/"thumb"
proofs = build/"proofs"
thumbs.mkdir(exist_ok=True)
proofs.mkdir(exist_ok=True)
markers = [
    "用两条记录看为什么要选择主元", "两种步法的系数", "一次不改变营养", "一间饮品店",
    "用刚求出的", "当天的库存量", "同一次消元读出", "按新输入", "代数余子式依次为",
    "恒等排列", "沿路的有符号速率", "接近相关时", "归纳中的", "实际构造",
    "把权重下界放到", "伪逆只把第一个系数", "前面那个非对角", "输出平面的残差",
    "同一条观测经过中心化", "垂直距离为", "把图中高亮的一行算开",
]
def locate(marker):
    found = [i+1 for i,s in enumerate(pages) if marker in re.sub(r"\s+","",s)]
    return found[-1] if found else None
matched = {m:locate(m) for m in markers}
targets = sorted(set([1,2,*[i for i in matched.values() if i],data["reading_page"],data["pages"]]))
subprocess.run(["pdftoppm","-scale-to","228","-png",str(build/"main.pdf"),str(thumbs/"p")],check=True)
for page in targets:
    subprocess.run(["pdftoppm","-f",str(page),"-l",str(page),"-singlefile","-r","150","-png",str(build/"main.pdf"),str(proofs/f"page-{page:03}")],check=True)
def sheets(files, basepath, columns, rows, w, h):
    for base in range(0,len(files),columns*rows):
        chosen=files[base:base+columns*rows]
        sheet=Image.new("RGB",(columns*w,rows*h),"#ddd")
        draw=ImageDraw.Draw(sheet)
        for i,src in enumerate(chosen):
            with Image.open(src) as im:
                im.thumbnail((w-10,h-22))
                x=(i%columns)*w+(w-im.width)//2
                y=(i//columns)*h+2
                sheet.paste(im,(x,y))
            draw.text(((i%columns)*w+10,(i//columns)*h+h-17),str(int(src.stem.split("-")[-1])),fill="black")
        sheet.save(basepath.parent/f"{basepath.name}-{base//(columns*rows)+1}.png")
sheets(sorted(thumbs.glob("p-*.png")),build/"contact",6,5,139,186)
sheets(sorted(proofs.glob("page-*.png")),build/"proof-sheet",3,2,460,634)
(build/"proof-pages.json").write_text(json.dumps({"matched":matched,"targets":targets},ensure_ascii=False,indent=2),encoding="utf-8")
print(targets)

