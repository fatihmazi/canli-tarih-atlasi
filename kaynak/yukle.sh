#!/bin/bash
# site ve kaynakları depoya kopyalar
D=/home/claude/depo; cp -r site/* $D/
cp *.txt *.py *.js sira.json besteci_sure.json $D/kaynak/ 2>/dev/null; rm -f $D/kaynak/duz12.py $D/kaynak/duzelt.py $D/kaynak/birlestir.py
# önbellek karışmasın: her yüklemede bütün dosyalar aynı sürüm numarasıyla istenir
python3 - <<'P'
import re,time
p='/home/claude/depo/index.html';s=open(p).read();v=format(int(time.time()),'x')
s=re.sub(r'(<script src=")([\w.]+\.js)(")',rf'\1\2?s={v}\3',s);s=re.sub(r'(href=")(cubuk\.css)(")',rf'\1\2?s={v}\3',s)
s=s.replace('</head>',f"<script>(f=>{{window.fetch=(u,o)=>f(typeof u=='string'&&/^[\\w.]+\\.json$/.test(u)?u+'?s={v}':u,o)}})(fetch)</script>\n</head>",1)
open(p,'w').write(s)
P
# kaynak yedeği: senaryolar, ekip belgeleri, denetim araçları, müzik üreticileri
cp *.md *.sh $D/kaynak/ 2>/dev/null
for k in senaryo arac nota_kod; do mkdir -p $D/kaynak/$k; cp -r $k/. $D/kaynak/$k/; done
rm -rf $D/kaynak/nota_kod/yemek; find $D/kaynak -name __pycache__ -prune -exec rm -rf {} +
