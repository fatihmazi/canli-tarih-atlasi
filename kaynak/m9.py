from PIL import Image
import sys
im=[Image.open(f'j{i}.png').convert('RGB') for i in range(18)]
for q in range(2):
  o=Image.new('RGB',(2280,1680))
  for i,m in enumerate(im[q*9:q*9+9]):o.paste(m.resize((760,560)),(i%3*760,i//3*560))
  o.save(f'm{q+1}.jpg',quality=84)
