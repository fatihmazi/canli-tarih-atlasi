# kişilerin doğum-ölüm yılları: omur.txt → site/omur.js
import json
print('omur',len(D:=dict(l.rstrip('\n').split('|') for l in open('omur.txt') if l.strip())))
open('site/omur.js','w').write('window.OMUR='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n')
