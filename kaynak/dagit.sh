#!/bin/bash
# kullanım: ./dagit.sh "ileti" "hazır dosyalar: gercek1 edeb_a ..."
# bitmemiş ekip dosyaları ve filmi hazır olmayan edebiyatçı olayları yayına girmez
set -e
H=" $2 "; D=/tmp/wd; mkdir -p $D
rm -rf $D; mkdir -p $D; tar -C /home/claude/w --exclude=./goz --exclude=./goz_site --exclude=./node_modules --exclude=./muzik_site --exclude=./nota_site --exclude=./acilis_site --exclude=./acilis --anchored --no-wildcards-match-slash --exclude='./*.jpg' --exclude='./*.png' -cf - . | tar -C $D -xf -
cd $D
for f in gercek1 gercek2 gercek3 gercek4; do case "$H" in *" $f "*) ;; *) echo "// hazırlanıyor" > site/$f.js;; esac; done
python3 - "$H" <<'P'
import sys,json,glob,os,re
H=sys.argv[1];hz=set();hep=set()
t=open('yeni_olay.txt').read().split('\n')
AD=re.compile(r"\|([^|]*(?:hayatı))\|[BDN]\|[BO]\|")
for x in 'abcdn':
    if f' edeb_{x} ' in H:
        for f in glob.glob(f'senaryo/edeb/{x}/*.json'):hz.add(json.load(open(f))['ad'].replace('’',"'"))
    else:
        open(f'site/edeb_{x}.js','w').write('// hazırlanıyor\n');open(f'site/edebmetin_{x}.js','w').write('// hazırlanıyor\n')
MA=json.load(open('senaryo/miras.json'))['film']
for q,x in(('a',range(0,18)),('b',range(18,36))):
    if f' miras_{q} ' not in H:
        open(f'site/miras_{q}.js','w').write('// hazırlanıyor\n');cik={MA[i]['ad'].replace('’',"'") for i in x};t=[l for l in t if len(l.split('|'))<2 or l.split('|')[1] not in cik]
y=[l for l in t if not (AD.search(l) and AD.search(l).group(1).replace('’',"'") not in hz)]
print('çıkarılan olay',len(t)-len(y));open('yeni_olay.txt','w').write('\n'.join(y))
P
python3 olay.py | tail -1; python3 ders.py | tail -1
cp /home/claude/w/yeni_olay.txt yeni_olay.txt
(cd /home/claude/depo && git pull -q --rebase || true)
rm -f site/alinti.js  # kullanıcının kendi dosyası: depodaki sürüm korunur
[ -n "$NOTASIZ" ] && rm -rf site/nota.js site/nota.json site/nota_yemek.js site/yemek site/ornek
bash yukle.sh >/dev/null 2>&1
cd /home/claude/depo; git add -A; git commit -qm "$1

Co-Authored-By: Claude <noreply@anthropic.com>"; git push -q 2>&1|tail -1; git log --oneline -1; python3 -c "import json;print(len(json.load(open('olaylar.json'))))"
