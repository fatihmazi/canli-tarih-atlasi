# müzik listesindeki tarihler: gerçek kayıtlarda beste ve kayıt tarihi (Commons sayfalarından), eski ezgilerde beste tarihi. Bilinmeyen açıkça yazılır.
import json,re
B='kayıt yılı belirtilmemiş'
K='''|1919
1877 dolayı|1900 dolayı
1876 dolayı|20. yüzyıl başı
1839|
1829|
1908|
1909 dolayı|20. yüzyıl başı
1924|
|29 Ekim 1933
|1930
bilinmiyor|1939 öncesi
doğaçlama|1912 dolayı
Endülüs geleneği, kesin yılı bilinmiyor|1900’lerin başı
sözlü gelenek|1930’lar
13. yüzyıl|
12. yüzyıl|2006
13. yüzyıl|2010
15. yüzyıl|2013
1505 dolayı|2007
1638|2007
1670|
1690’lar|
1725|
1704–1707 dolayı|2007
1720 dolayı|1930’lar
1742|1916
1794|1951
1783 dolayı|2000
1787|
1808|2000
1811|2022
1824|
1825|2009
1832|
1839|2003
1847|
1871|
1856|1921
1869|1989
1876|1933
1880|
1891|
1867|
1848|1992
1792|1907
1912|1914
1917|1917
1917|26 Şubat 1917
1924|1924
1833|1915
1888|1944
|8 Aralık 1941
|19 Mayıs 1940
|26 Haziran 1963
|21 Temmuz 1969
Tang dönemi şiiri, 8. yüzyıl|2013
sözlü gelenek|2011
sözlü gelenek|
19. yüzyıl sonu|
1829|20. yüzyıl başı
1919|'''.split('\n')
SN=[175,191,173,146,95,200,178,173,424,142,189,219,209,224,150,96,434,72,103,357,130,346,215,521,149,222,347,180,252,436,102,60,325,271,551,545,307,257,123,150,754,292,177,153,156,202,209,190,566,116,74,26,610,22,24,350,203,383,183,259,131]
assert len(K)==61==len(SN)
E={0:'13. yüzyıl',1:'15. yüzyıl',2:'14–15. yüzyıl',3:'14–15. yüzyıl',4:'16. yüzyıl',5:'1600 dolayı',6:'1600 dolayı',7:'1600 dolayı',8:'17. yüzyıl',9:'17. yüzyıl',10:'17. yüzyıl',11:'17. yüzyıl',12:'17. yüzyıl',14:'17. yüzyıl',15:'17. yüzyıl',16:'1700 dolayı',17:'1700 dolayı',18:'1800 dolayı',19:'1800 dolayı',20:'1800 dolayı',21:'19. yüzyıl başı',22:'19. yüzyıl başı',23:'19. yüzyıl başı',24:'19. yüzyıl',25:'1850’ler',26:'19. yüzyıl',27:'1877 dolayı',30:'1900 dolayı',31:'1900 dolayı',32:'1900 dolayı',33:'1900 dolayı',34:'1910’lar',35:'1910’lar',36:'1910’lar',37:'1915',38:'1915',40:'1918 dolayı',41:'1921 dolayı',42:'1919–1923',46:'1924',
55:'2. yüzyıl',56:'13. yüzyıl',57:'16. yüzyıl',58:'1725',59:'1725 dolayı',60:'1783 dolayı',61:'1787',62:'1792',63:'18. yüzyıl',64:'1824',65:'1808',66:'1839',67:'1876',68:'1848',69:'19. yüzyıl sonu',70:'19. yüzyıl',71:'18. yüzyıl',72:'MÖ 1400 dolayı',73:'MÖ 128',74:'MÖ 128',75:'MÖ 408',76:'MÖ 3. yüzyıl',77:'2. yüzyıl',78:'2. yüzyıl',79:'3. yüzyıl sonu',80:'1193'}
n=len(json.load(open('site/ezgi.json')))
def yil(s):
    if not s:return 9999
    s=s.replace('’','');m=re.search(r'\d+',s)
    if not m:return 9999
    v=int(m.group())
    if 'yüzyıl' in s:v=v*100-50+(40 if 'sonu' in s else -40 if 'başı' in s else 0) if 'MÖ' not in s else v*100-50
    return -v if 'MÖ' in s else v
R=[[*k.split('|'),s,yil(k.split('|')[0] or k.split('|')[1])] for k,s in zip(K,SN)]
R[11][3]=1912;R[12][3]=1300;R[13][3]=1930;R[56][3]=1500;R[57][3]=1450;R[10][3]=1890
Z=[[E.get(i,'halk ezgisi, yüzyılı kesin değil'),yil(E.get(i,''))] for i in range(n)]
open('site/muztarih.js','w').write('window.MUZT='+json.dumps([R,Z],ensure_ascii=False,separators=(',',':'))+';')
