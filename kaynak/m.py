from openpyxl import Workbook
from openpyxl.styles import *
from openpyxl.worksheet.datavalidation import DataValidation as V
from collections import Counter
K=dict(S='Savaş',T='Saray ve taht',A='Antlaşma ve sınır',B='Bilim, sanat, mimari',F='Toplum ve felaket')
D=dict(B='Büyük',O='Orta',K='Kısa')
R=[l.strip().split('|') for l in open('d.txt') if l.strip()]
assert all(len(r)==6 for r in R),[r for r in R if len(r)!=6]
ys=[int(r[0]) for r in R];assert ys==sorted(ys)
print(len(R),Counter(r[2] for r in R),Counter(r[3] for r in R))
w=Workbook();s=w.active;s.title='Olaylar'
s.append(['Yıl','Olay','Sahne','Kararınız','Konu','Nasıl canlanır','Yer','Sizin notunuz'])
for r in R:s.append([int(r[0]),r[1],D[r[3]],'Kalsın',K[r[2]],r[5],r[4],None])
n=len(R)+1
for c in s[1]:c.fill=PatternFill('solid',fgColor='F3F3F3')
col={'Büyük':'F4CCCC','Orta':'FCE5CD'}
for row in s.iter_rows(min_row=2):
  for c in row:c.alignment=Alignment(wrap_text=c.column in(2,6,7,8),vertical='top')
  if row[2].value in col:row[2].fill=PatternFill('solid',fgColor=col[row[2].value])
for k,v in dict(A=8,B=34,C=11,D=13,E=20,F=48,G=24,H=30).items():s.column_dimensions[k].width=v
for rng,o in (('C','Büyük,Orta,Kısa'),('D','Kalsın,Çıksın,Konuşalım')):
  v=V(type='list',formula1=f'"{o}"');v.add(f'{rng}2:{rng}{n}');s.add_data_validation(v)
s.freeze_panes='A2';s.auto_filter.ref=f'A1:H{n}'
w.save('/mnt/user-data/outputs/olaylar.xlsx')
