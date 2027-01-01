python3 - "$@" <<'P'
import sys
from PIL import Image
n=int(sys.argv[2]);p=sys.argv[1];im=[Image.open(f'{p}{i}.png').convert('RGB') for i in range(n)]
w,h=im[0].size;c=2 if n<=4 else 3;o=Image.new('RGB',(c*w,-(-n//c)*h))
for i,m in enumerate(im):o.paste(m,(i%c*w,i//c*h))
o.thumbnail((2400,2400));o.save('m.jpg',quality=86)
P
