#!/bin/bash
# usage: render.sh file.pptx prefix
SK=/root/.claude/skills/synced/37fbfba3-4cf7-4050-b730-28ac780c89c8_8dc8d613-02ec-4dd4-8e7e-54617ef4448a/pptx
mkdir -p /tmp/w13d
cp "$1" /tmp/w13d/w13r.pptx; python3 $SK/scripts/office/validate.py /tmp/w13d/w13r.pptx | tail -1
(cd /tmp/w13d && python3 $SK/scripts/office/soffice.py --headless --convert-to pdf w13r.pptx >/dev/null 2>&1)
rm -f /tmp/w13rs-*.jpg; pdftoppm -jpeg -r 45 /tmp/w13d/w13r.pdf /tmp/w13rs
python3 - "$2" <<'P'
import sys,glob
from PIL import Image
fs=sorted(glob.glob('/tmp/w13rs-*.jpg')); print(len(fs),'slides')
for k in range(0,len(fs),20):
    ims=[Image.open(f) for f in fs[k:k+20]]; w,h=ims[0].size
    S=Image.new('RGB',(w*4,h*((len(ims)+3)//4)),'white')
    for i,im in enumerate(ims): S.paste(im,((i%4)*w,(i//4)*h))
    S.save(f'/home/claude/w13/{sys.argv[1]}{k//20}.jpg')
P
