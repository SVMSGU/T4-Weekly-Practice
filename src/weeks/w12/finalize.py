import zipfile,re,sys
src,out=sys.argv[1],sys.argv[2]
zin=zipfile.ZipFile(src); zout=zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED)
for it in zin.infolist():
    if it.filename.endswith('/'): continue
    d=zin.read(it.filename)
    if it.filename=='docProps/core.xml':
        t=d.decode()
        t=re.sub(r'<dc:creator>.*?</dc:creator>','<dc:creator>Dr. Renae Azziz</dc:creator>',t)
        t=re.sub(r'<cp:lastModifiedBy>.*?</cp:lastModifiedBy>','<cp:lastModifiedBy>Dr. Renae Azziz</cp:lastModifiedBy>',t)
        d=t.encode()
    if it.filename=='docProps/app.xml':
        d=re.sub(r'<Application>.*?</Application>','<Application>Microsoft Office PowerPoint</Application>',d.decode()).encode()
    if it.filename.endswith('.xml'):
        d=d.decode('utf8').replace('buChar char="\u2013"','buChar char="\u2022"').encode('utf8')
    zout.writestr(it,d)
zout.close()
z=zipfile.ZipFile(out); allx=b''.join(z.read(n) for n in z.namelist() if n.endswith('.xml')).decode('utf8')
print('pptxgen:',allx.lower().count('pptxgen'),'claude:',allx.lower().count('claude'),'emdash:',allx.count('—'),'endash:',allx.count('–'))
print(re.findall(r'<dc:creator>.*?</dc:creator>',z.read('docProps/core.xml').decode()))
