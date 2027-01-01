// İslam tarihi filmleri: 570 – 632. Hz. Muhammed, ailesi ve dört halife hiçbir biçimde gösterilmez; yerlerini ışık, deve ya da sancak tutar.
{const{birles,B,Y,K,KON,insan}=Maket.ic,M=Maket.model,{sm,lerp,rnd}=Maket,T3=THREE,KR=(r,k=1,n=9)=>new T3.SphereGeometry(r,n,7).scale(1,k,1),AR='arapsivil',YS='flama:#1f766a',MS='flama:#8f231c',NR='nur',
MEK=[['evArap',[[-7,-5,25],[-4.4,-7,10],[4.4,-7,-10],[7,-5,-25],[-9.4,-2,50],[9.4,-2,-50]],1.3]],MT=[[-13,-9,6,4.6],[13,-9,6,4.6],[0,-15,6,5]],
MED=[['evArap',[[-7.6,-3.4,30],[-5,-6,15],[5,-6,-15],[7.6,-3.4,-30]],1.3]],HR=[[-12,4,3.4,8,'hurmaa',1],[12.4,4,3.4,8,'hurmaa',1],[-10,-8,3,6,'hurmaa',1],[10,-8,3,6,'hurmaa',1]];
Object.assign(M,{
 kandil:()=>birles([[Y(.04,.04,2.6,6),'#6b4a2b',0,1.3,0],[B(.7,.06,.06),'#6b4a2b',.3,2.6,0],[Y(.22,.14,.3,9),'#c9962a',.6,2.2,0],[KR(.14,1.6),'#ffd06a',.6,2.45,0]]),
 sahife:()=>birles([[B(2.6,3.2,.08),'#e9dcb8',0,2.3,0],[B(.4,.5,.1),'#e9dcb8',-1.1,3.9,0,0,0,.3],[B(.5,.4,.1),'#e9dcb8',1,.7,0,0,0,.4],...Array.from({length:8},(_,i)=>[B(1.5+(i%3)*.25,.09,.05),'#3a2c1e',(i%2)*.1,3.5-i*.34,.06]),[B(1.6,.5,.7),'#8a7f6c',0,.25,0]]),
 ortu:()=>birles([[B(2.4,.1,2.4),'#3f8f6a',0,.9,0],[B(2.5,.12,.14),'#e9c05a',0,.92,1.2],[B(2.5,.12,.14),'#e9c05a',0,.92,-1.2],[KR(.5,.75),'#171318',0,1.2,0],[new T3.TorusGeometry(.5,.08,6,16).rotateX(1.57),'#cfd3d6',0,1.15,0]]),
 mescitn:()=>birles([...[[-4,0,.3,6],[4,0,.3,6]].map(([x,z,w,d])=>[B(w,1.7,d),'#c9a877',x,.85,z]),[B(8.3,1.7,.3),'#c9a877',0,.85,-3],[B(3,1.7,.3),'#c9a877',-2.6,.85,3],[B(3,1.7,.3),'#c9a877',2.6,.85,3],...[-3,-1,1,3].flatMap(x=>[-2,-.6].map(z=>[Y(.14,.18,2,7),'#7a5a36',x,1,z])),[B(8,.16,2.6),'#6f8f3f',0,2.05,-1.5],[B(8,.1,.5),'#8aa84f',0,2.16,-.6],[B(1.3,1.3,1.6),'#d3b384',4.9,.65,-1.6],[B(1.3,1.3,1.6),'#d3b384',4.9,.65,.4]]),
 magarah:()=>birles([[K(3.4,5),'#8a7558',0,1.2,-1.6],[K(2.4,5),'#9c8666',-2,.9,-.6],[K(2.2,5),'#7c694e',2,.9,-.8],[new T3.ConeGeometry(.95,2,3),'#17110c',0,1.1,1.35],[K(.7,5),'#a8926e',-1.3,.3,1.5]]),
 ebabil:()=>birles([[KR(.16,.7).scale(1,1,1.8),'#2b2b33',0,0,0],[B(.7,.04,.22),'#3a3a44',-.36,.04,0,0,0,.35],[B(.7,.04,.22),'#3a3a44',.36,.04,0,0,0,-.35],[KR(.07),'#8f5a3a',0,-.18,.1]]),
 puth:()=>birles([[B(.9,.4,.8),'#7c705c',0,.2,0],[B(.6,1.2,.5),'#a08c6c',0,1,0],[KR(.34),'#a08c6c',0,1.85,0],[B(.14,.1,.1),'#3a2c1e',-.12,1.9,.3],[B(.14,.1,.1),'#3a2c1e',.12,1.9,.3],[B(.2,.7,.2),'#a08c6c',-.42,1.1,.1],[B(.2,.7,.2),'#a08c6c',.42,1.1,.1]])});
const nur=(h,x,z,a,b,k=1)=>h.ekle(NR,[[x,z,0]],k,(i,T,y,kk)=>[y+.1+Math.sin(T*1.4)*.08,0,kk*sm(h.t[a]-.3,h.t[a]+.9,T)*(1-sm((h.t[b+1]??1e9)-.7,h.t[b+1]??1e9,T))]);

/* Fil */
FM('Fil Olayı',{z:'col',tepe:MT,sabit:MEK,savas:0,
 b:[[0,0,'ebr:Ebrehe|krali|1','-3 2 90>2 4 90','olcek=1.6'],[0,1,`ord:Yemen ordusu|arapli|40,10`,'0 13 180>0 7 180','ara=1.15 1.2'],[0,1,'fil:|fil|1','0 9 180>0 3.6 180','olcek=1.25'],[1,1,`abd:|${AR}|1`,'3 2.4 200','olcek=1.5'],[1,1,'dev:|deve|6,3','7 4 250','ara=1.5 2'],[2,2,`hal:|${AR}|24,8`,'0 -1 0>-10 -7 300','ara=1.2 1.2'],[3,3,'or2:|arapli|40,10','0 8 180>6 15 20','ara=1.15 1.2'],[3,3,'fi2:|fil|1','0 4 180>-6 14 340','olcek=1.25'],[4,4,`ha2:|${AR}|30,10`,'0 5 180','ara=1.25 1.3']],
 e:[[0,0,'kiliseBizans',[[-5,-2,20]],1.9],[1,4,'kabe',[[0,-4,0]],1.1]],ses:[[3,.1,'yikim',.9],[3,.3,'nara',1],[3,.5,'yikim',.7]],ritim:[[1,'davul',.35,1.1]],
 y:[['Kâbe’yi kıskanan vali','Yemen’i yöneten Ebrehe, San’a’da görkemli bir kilise yaptırır. Hacıların Mekke yerine oraya gelmesini ister. Olmayınca Kâbe’yi yıkmaya karar verir.','o',[-1,2]],
  ['Develerini isteyen adam','Ordu Mekkelilerin develerine el koyar. Abdülmuttalib yalnız develerini ister. Şaşıran Ebrehe’ye “Ben develerin sahibiyim, Kâbe’nin de sahibi var, onu korur” dediği aktarılır.','o',[1,3]],
  ['Dağlara çekilen halk','Mekkeliler bu büyük orduyla savaşamayacaklarını bilir. Şehri boşaltıp çevredeki dağlara çıkarlar, dua ederek beklerler.','k',[0,-2]],
  ['Ebabil kuşları','Kur’an’ın Fil suresi, Allah’ın sürü sürü kuşlar gönderdiğini, onların attığı taşlarla ordunun yenilmiş ekin gibi dağıldığını bildirir.','o',[0,4]],
  ['Fil Yılı','Mekke’nin saygınlığı bütün Arabistan’da artar. Araplar yılları bu olayla anmaya başlar. Hz. Muhammed aynı yıl doğacaktır.','o',[0,1]]],
 ek(s,S,h){h.ekle('ebabil',Array.from({length:60},()=>[0,0,0]),.9,(i,T,y,k,r)=>{const q=((T-h.t[3])*.16+i*.0167)%1;r[0]=Math.sin(i*2.4)*9+Math.sin(T+i)*.6;r[1]=-14+q*30;r[2]=0;return[5+Math.sin(i*1.7)*1.6,Math.sin(T*12+i)*.3,T>h.t[3]-.6&&T<h.t[4]?k:0]});h.ekle('tas:#4a3a2c',Array.from({length:40},()=>[0,0,0]),.16,(i,T,y,k,r)=>{const q=(T*.9+i*.37)%1;r[0]=Math.sin(i*5.1)*7;r[1]=4+((i*7)%10);return[5-q*5,0,T>h.t[3]+.8&&T<h.t[4]-1?k:0]})}});

/* Doğum */
FM("Hz. Muhammed'in doğumu",{z:'col',tepe:MT,sabit:MEK,gece:[0,0],
 b:[[0,0,`hal:|${AR}|10,5`,'-4 6 160','ara=1.4 1.3'],[1,1,'suru:|koyun|24,6','3 7 90>6 6 90','ara=1.3 1.3'],[1,1,'kad:|koylukadin|3,3','-5 3 60','ara=1.3 1'],[2,2,'krv:|deve|6,1','-15 4 90>10 4 90','ara=1 2.4;yavas'],[3,3,`krv2:Ebu Talib’in kervanı|deve|8,1`,'-17 5 90>6 5 90','ara=1 2.4;yavas'],[3,3,`ada:|${AR}|8,2`,'-15 3 90>6 3 90','ara=1.2 1.5;yavas'],[3,3,'rah:Rahip Bahira|papaz|1','5 1 230','olcek=1.5'],[4,4,`ha3:|${AR}|20,10`,'0 5 180','ara=1.3 1.3']],
 e:[[-1,0,'kabe',[[0,-4,0]],1.1],[1,1,'cadirKara',[[-5,-1,20],[-1,-2.6,0],[4,-2,-20]],1.4],[2,2,'cadirKara',[[4,0,-20]],1.3],[3,3,'kiliseBizans',[[6,-3,-30]],1.2],[4,4,'kabe',[[0,-4,0]],1.1]],zt:{1:'571–575',2:'577',3:'583 dolayı',4:'590 dolayı'},
 y:[['Gecenin içindeki ışık','20 Nisan 571, Mekke. Babası Abdullah doğumundan önce ölmüştür. Annesi Âmine’dir. Adını dedesi Abdülmuttalib koyar: Muhammed, “övülen” demektir.','o',[0,-1]],
  ['Çölde geçen ilk yıllar','Mekkeliler çocuklarını temiz havada büyüsün, güzel Arapça öğrensin diye sütanneye verir. Halime’nin obasında dört yıl kadar kalır.','o',[0,2]],
  ['Annesiz dönüş','Altı yaşında annesiyle Medine’deki akrabalarını ziyarete gider. Dönüş yolunda Âmine, Ebva’da hastalanıp ölür. Ümmü Eymen onu Mekke’ye getirir.','o',[1,3]],
  ['Amcasının kervanında','Sekiz yaşında dedesini de yitirir, amcası Ebu Talib büyütür. On iki yaşında Şam kervanına katılır. Rivayete göre rahip Bahira onda peygamberlik işaretleri görür.','o',[1,3]],
  ['Çobanlıktan “güvenilir”liğe','Gençliğinde koyun güder, sonra ticaret yapar. Sözünde durduğu için Mekkeliler ona El-Emin, “güvenilir kişi” der.','o',[0,0]]],
 ek(s,S,h){nur(h,0,1.4,0,0,1.5);nur(h,0,2.4,1,1,.9)}});

/* Hılfulfudul */
FM("Hilfü'l",{z:'col',tepe:MT,sabit:[...MEK,['kabe',[[0,-5,0]],1]],gece:[2,2],mes:[2,2,[[-3.4,1],[3.4,1]]],
 b:[[0,0,`tuc:Yemenli tüccar|${AR}|1`,'-1.4 3 60','olcek=1.55'],[0,0,`zen:|${AR}|3,3`,'2.4 3 290','ara=1.3 1;olcek=1.3'],[0,0,'dev:|deve|4,2','-5 5 90','ara=1.6 2'],[1,1,`tu2:|${AR}|1`,'0 -1.4 0','olcek=1.5'],[1,1,`hal:|${AR}|30,10`,'0 5 180','ara=1.2 1.3'],[2,2,`otu:|${AR}|16,8`,'0 4 180','ara=1.5 1.3'],[2,2,`ot2:|${AR}|8,8`,'0 -1 0','ara=1.5 1'],[3,3,`tu3:|${AR}|1`,'-1.4 3 60','olcek=1.55'],[3,3,`ver:|${AR}|12,6`,'3 4 260>1.4 4 260','ara=1.3 1.3']],
 e:[[0,0,'pazar',[[5,0,-30]],1.3],[2,2,'sofra',[[0,1.4,0]],1.1],[3,3,'terazi',[[0,.4,0]],1.6]],ses:[[2,.6,'nara',.5]],
 y:[['Parası verilmeyen tüccar','Yemen’den gelen bir tüccar malını Mekke’nin güçlülerinden birine satar, parasını alamaz. Yabancıdır, arkasında kabilesi yoktur.','o',[0,2]],
  ['Kâbe’nin yanında bir çığlık','Tüccar yüksek bir yere çıkıp uğradığı haksızlığı bütün şehre duyurur. Kimileri utanır: “Biz buna nasıl göz yumarız?”','o',[0,2]],
  ['Erdemliler Birliği','Abdullah b. Cüd’an’ın evinde toplanıp söz verirler: Yerli olsun yabancı olsun, haksızlığa uğrayanın hakkı alınana kadar yanında duracağız.','o',[0,2]],
  ['Alınan hak','Birlikte gidip tüccarın malını geri alırlar. Yirmi yaşındaki Hz. Muhammed de üyedir. Yıllar sonra “Bugün çağrılsam yine giderim” demiştir.','o',[0,2]]]});

/* Evlilik */
FM('Hz. Hatice ile',{z:'col',tepe:MT,sabit:MEK,
 b:[[0,0,'krv:Hz. Hatice’nin kervanı|deve|10,1','-4 4 90>14 4 90','ara=1 2.5;yavas'],[0,0,`ada:|${AR}|10,2`,'-3 6 90>12 6 90','ara=1.2 1.6;yavas'],[1,1,`paz:|${AR}|16,8`,'0 5 180','ara=1.4 1.3'],[1,1,'de2:|deve|3,3','6 6 250','ara=1.9 1'],[2,2,`mey:Yardımcısı Meysere|${AR}|1`,'-2 3 120','olcek=1.5'],[2,2,'de3:|deve|6,1','-14 6 90>4 6 90','ara=1 2.4'],[3,3,`mis:|${AR}|20,10`,'0 5.6 180','ara=1.3 1.3'],[3,3,'kad:|koylukadin|8,8','0 8.6 180','ara=1.3 1'],[4,4,'coc:|kisi:cocuk|4,4','3 5 200','ara=1.3 1;kisi']],
 e:[[1,1,'pazar',[[-4,0,20],[0,-1,0],[4,0,-20]],1.3],[1,1,'evBizans',[[-6,-4,20],[6,-4,-20]],1.6],[2,2,'altinyig',[[1.6,3,0]],.7],[3,3,'sofra',[[0,3.4,0]],1.2],[3,4,'kandil',[[-3,1,0],[3,1,180]],1.2],[4,4,'evArap',[[0,-1,0]],2.3]],ritim:[[3,'davul',.35,.8]],zt:{4:'605 dolayı'},
 y:[['Emanet edilen kervan','Hz. Hatice Mekke’nin saygın bir tüccarıdır. Doğruluğu ile tanınan yirmi beş yaşındaki Hz. Muhammed’e Şam’a gidecek kervanını emanet eder.','o',[2,3]],
  ['Busra pazarında','Malın kusurunu saklamadan, yemin etmeden satar. Kervan beklenenden çok kazanır.','o',[0,2]],
  ['Meysere’nin anlattıkları','Yolculukta yanında olan Meysere, onun dürüstlüğünü ve güzel ahlakını Hz. Hatice’ye anlatır. Evlilik önerisi Hz. Hatice’den gelir.','o',[0,3]],
  ['Mekke’de bir düğün','Aileler toplanır, nikâhı Ebu Talib’in konuşmasıyla kıyılır. Yirmi beş yıl sürecek huzurlu bir aile kurulur.','o',[0,2]],
  ['Altı çocuklu ev','Kasım, Abdullah, Zeynep, Rukiye, Ümmü Gülsüm ve Fatıma doğar. Oğulları küçük yaşta ölür. İlk vahiyden sonra ona ilk inanan da Hz. Hatice olacaktır.','o',[0,1]]]});

/* Kâbe hakemliği */
FM('Kâbe hakemliği',{z:'col',tepe:MT,sabit:MEK,
 b:[[0,0,`ona:|neo:#a8875a:#2b1a12:c|16,8`,'0 2 180','ara=1.4 1.3;vurus'],[1,1,`ka1:|${AR}|14,7`,'-5 5 110>-2.6 4 110','ara=1.2 1.2'],[1,1,`ka2:|arapli|14,7`,'5 5 250>2.6 4 250','ara=1.2 1.2'],[2,2,`bek:|${AR}|24,12`,'0 5.4 180','ara=1.25 1.3'],[3,3,`tu1:|${AR}|2,1`,'-1.9 2 90','ara=1 1.4;olcek=1.3'],[3,3,`tu2:|arapli|2,1`,'1.9 2 270','ara=1 1.4;olcek=1.3'],[3,3,`se1:|${AR}|24,12`,'0 6.4 180','ara=1.25 1.3'],[4,4,`se2:|${AR}|30,10`,'0 5 180','ara=1.25 1.3']],
 e:[[-1,4,'kabe',[[0,-3.6,0]],1.35],[3,3,'ortu',[[0,2,0]],1]],ses:[[1,.3,'nara',1],[1,.6,'kilic',.7],[4,.3,'nara',.6]],ritim:[[0,'cekic',.4,.55]],
 y:[['Onarılan Kâbe','Sel ve yangın Kâbe’nin duvarlarını yıpratmıştır. Mekkeliler yapıyı yeniden örer, her kabile bir duvarı üstlenir.','o',[0,0]],
  ['Kim koyacak?','Sıra kutsal sayılan siyah taşa, Hacerülesved’e gelir. Her kabile bu onuru ister. Günlerce tartışılır, kılıçlara el atılır.','o',[0,3]],
  ['İlk gelen hakem olsun','Yaşlı biri bir öneri getirir: Kapıdan ilk giren karar versin. Gelen Hz. Muhammed’dir. “El-Emin geldi, hükmüne razıyız” derler.','o',[0,1]],
  ['Örtünün üstündeki taş','Taşı bir örtünün ortasına koydurur, her kabileden birine örtünün ucunu tutturur. Birlikte kaldırırlar. Yerine kendisi yerleştirir.','o',[0,2]],
  ['Savaşmadan kazanmak','Herkes onurlandırılmış, kimse kaybetmemiştir. Kan dökülmesi bir örtüyle önlenmiştir.','o',[0,-1]]],
 ek(s,S,h){nur(h,0,2.6,2,2,1.1)}});

/* İlk vahiy */
FM("İslamiyet'in doğuşu",{z:'kuru',tepe:[[0,-11,8,7],[-11,-9,5,4],[11,-9,5,4]],orman:[],gece:[1,2],
 b:[[0,0,`put:|${AR}|24,8`,'0 5 180','ara=1.3 1.3'],[0,0,`kol:|neo:#5b4232|10,2`,'-10 4 90>6 6 90','ara=1.2 1.3'],[3,3,'var:Varaka b. Nevfel|bilgeo:#8a8378|1','2.4 2.6 280','olcek=1.7'],[4,4,`ilk:İlk inananlar|${AR}|4,4`,'0 4 180','ara=1.5 1;olcek=1.3']],
 e:[[0,0,'puth',[[-4,-.6,10],[-1.4,-1.4,0],[1.4,-1.4,0],[4,-.6,-10]],1.3],[1,2,'magarah',[[0,-2.4,0]],1.5],[3,4,'evArap',[[0,-2,0]],2.4],[3,3,'kitap',[[3.4,1,-20]],.6],[3,4,'kandil',[[-3.4,1,0]],1.3]],ses:[[2,.15,'can',.4]],zt:{2:'27 Ramazan 610',3:'610',4:'610–613'},
 y:[['Cahiliye Dönemi','Mekke’de çok sayıda put vardır. Kabileler kan davası güder, güçlü güçsüzü ezer, insanlar köle olarak satılır. Kimi aileler kız çocuklarını diri diri gömer.','o',[0,1]],
  ['Hira’daki yalnızlık','Hz. Muhammed bu gidişten rahatsızdır. Ramazan aylarında Nur Dağı’ndaki Hira Mağarası’na çekilir, düşünür ve ibadet eder.','o',[0,-1]],
  ['“Oku!”','Kırk yaşındayken melek Cebrail gelir, “Oku!” der. “Ben okuma bilmem” yanıtını verir. Alak suresinin ilk beş ayeti böyle iner.','o',[0,-.4]],
  ['“Beni örtün”','Titreyerek eve döner. Hz. Hatice onu yatıştırır: “Allah seni utandırmaz.” Bilgin akrabası Varaka, gelenin Musa’ya da gelen melek olduğunu söyler.','o',[0,1]],
  ['Üç yıl gizlice','İlk inanan Hz. Hatice’dir. Onu Hz. Ali, Zeyd b. Hârise ve Hz. Ebubekir izler. Çağrı üç yıl boyunca yalnız güvenilen kişilere yapılır.','o',[0,1]]],
 ek(s,S,h){nur(h,0,.8,1,1,.8);nur(h,0,.8,2,2,2.4);nur(h,-1,2.4,3,4,1)}});

/* Açık davet */
FM('Açık davet',{z:'kuru',tepe:[[0,-9,6,3.4],[-13,-9,5,4],[13,-9,5,4]],sabit:[['evArap',[[-7.6,-3,30],[7.6,-3,-30],[-9.6,1,60],[9.6,1,-60]],1.4]],
 b:[[0,0,`erk:|${AR}|12,6`,'0 3 180','ara=1.4 1.3'],[1,1,`hal:|${AR}|40,20`,'0 9 180>0 5 180','ara=1.1 1.3'],[1,1,`leh:Ebu Leheb|arapli|1`,'4 2.4 300','olcek=1.5'],[2,2,`kur:Kureyş ileri gelenleri|arapli|5,5`,'1.4 2 250','ara=1.3 1;olcek=1.25'],[2,2,`tal:Ebu Talib|${AR}|1`,'-4 2 90','olcek=1.55'],[3,3,`bil:Bilal-i Habeşi|neo:#a8875a:#1c1410|1`,'0 2.6 60','olcek=1.5'],[3,3,'efe:|arapli|4,4','2.6 3 270','ara=1.2 1'],[4,4,`yen:|${AR}|30,10`,'0 5 180','ara=1.25 1.3']],
 e:[[0,0,'evArap',[[0,-1,0]],2.4],[0,0,'kandil',[[-3,2,0],[3,2,180]],1.2],[3,3,'tas:#7c705c',[[0,2.6,0]],1],[2,2,'altinyig',[[-1,2.6,0]],.9]],ses:[[1,.5,'nara',.7]],zt:{2:'614',4:'616'},
 y:[['Erkam’ın evi','İlk Müslümanlar Safa Tepesi’nin eteğindeki Erkam’ın evinde gizlice buluşur. Kur’an öğrenir, birlikte namaz kılarlar.','o',[0,1]],
  ['Safa Tepesi’nden sesleniş','Hz. Muhammed halkı tepeye çağırır: “Şu dağın ardında ordu var desem inanır mısınız?” “Evet, yalanını duymadık” derler. Tek Allah’a çağırınca Ebu Leheb karşı çıkar.','o',[0,1]],
  ['“Güneşi sağ elime koysalar”','Mekkeliler para, krallık, ne isterse önerir. Yanıtı şudur: “Güneşi sağ elime, ayı sol elime verseler bu işten vazgeçmem.”','o',[-1,2]],
  ['Baskı başlar','Ebu Cehil gibi önderler çıkarlarını yitirmekten korkar. Köleler ve kimsesizler işkence görür. Bilal, göğsünde kaya varken “Allah birdir” der.','o',[0,2]],
  ['Çoğalan inananlar','Baskıya karşın sayı artar. 616’da Hz. Hamza ve Hz. Ömer Müslüman olur. İnananlar ilk kez Kâbe’de açıkça namaz kılar.','o',[0,2]]],
 ek(s,S,h){nur(h,0,-4.6,1,1,1.8);nur(h,-1.6,1.6,2,2,1)}});

/* Habeşistan */
FM("Habeşistan'a hicret",{z:'kuru',deniz:(x,z)=>3.2-Math.abs(z+1+Math.sin(x*.3)*.6),tepe:[[-11,-12,5,3],[11,-12,5,3]],orman:[[-12,8,3,5,'hurmaa',.9],[12,8,3,5,'hurmaa',.9]],gece:[0,0],
 b:[[0,0,`gid:|${AR}|12,2`,'-14 8 90>4 7 90','ara=1.2 1.4;yavas'],[1,1,'gem:Ticaret gemisi|tgemi|2,1','-12 -1 90>8 -1 90','ara=1 7;sabityon'],[1,1,`kiy:|arapli|10,5`,'-3 8 180','ara=1.3 1.3'],[2,4,'nec:Necaşi Ashame|krali:#6b4a8a|1','0 5 0','olcek=1.7'],[2,2,`mek:Mekkeli elçiler|arapli|2,2`,'3 8 220','ara=1.3 1;olcek=1.35'],[3,4,`caf:Cafer b. Ebi Talib|${AR}|1`,'-2.4 8 140','olcek=1.55'],[3,4,`mus:|${AR}|10,5`,'-5 10 150','ara=1.3 1.2'],[3,4,'pap:|papaz|4,4','4 5 300','ara=1.3 1;olcek=1.2']],
 e:[[2,4,'htaht',[[0,3.8,0]],1],[2,4,'dikme',[[-4.6,3.6,0],[4.6,3.6,0]],1.2],[2,2,'altinyig',[[1.4,8.6,0]],.7],[4,4,'kitap',[[0,8,0]],.7]],zt:{3:'616 dolayı',4:'628'},
 y:[['Geceleyin yola çıkanlar','Baskı dayanılmaz olunca Hz. Muhammed güvenli bir yer gösterir: “Habeşistan’da yanında kimseye zulmedilmeyen bir kral var.” On beş kadar Müslüman yola çıkar.','o',[0,6]],
  ['Kızıldeniz’i geçerler','Limandan bir ticaret gemisine binerler. Arkalarından gelen Mekkeliler yetişemez. Sonraki yıl yaklaşık yüz kişi daha gelir.','k',[0,0]],
  ['Armağanla gelen elçiler','Mekkeliler Hristiyan kral Necaşi’ye değerli armağanlar yollar, sığınanların geri verilmesini ister. Kral iki tarafı da dinlemeden karar vermez.','o',[0,6.4]],
  ['Cafer konuşur','“Güçlü olan güçsüzü eziyordu, içimizden bir elçi geldi, doğruluğu öğretti.” Sonra Meryem suresinden ayetler okur. Kralın gözleri dolar.','o',[0,7]],
  ['“Dağ gibi altın verseler”','Necaşi armağanları geri çevirir: “Sizi dağ gibi altın verseler de teslim etmem.” Müslümanlar burada yıllarca güven içinde yaşar.','o',[0,7]]]});

/* Boykot */
FM('Boykot yılları',{z:'kuru',tepe:[[-7,-7,5,5],[7,-7,5,5],[-13,4,4,4],[13,4,4,4]],gece:[2,2],
 b:[[0,0,'kur:Kureyş ileri gelenleri|arapli|12,6','0 4 180','ara=1.3 1.3'],[1,1,`has:Haşimoğulları|${AR}|24,8`,'0 9 180>0 1 180','ara=1.2 1.3'],[1,1,'kap:|arapli|8,8','0 7.6 0','ara=1.3 1'],[2,2,`ac:|${AR}|12,6`,'-2 1.6 160','ara=1.3 1.2'],[2,2,'coc:|kisi:cocuk|4,4','2 2.4 200','ara=1.2 1;kisi'],[2,2,'dev:Gizlice gelen yiyecek|deve|1','1 12 180>1 5 180','olcek=1'],[3,3,`iyi:|${AR}|5,5`,'-1 4 180','ara=1.5 1;olcek=1.25'],[4,4,`kur2:|${AR}|24,8`,'0 0 0>0 7 0','ara=1.2 1.3']],
 e:[[0,0,'kabe',[[0,-3,0]],1.3],[0,0,'sahife',[[3.4,1,-20]],1],[3,3,'kabe',[[0,-3,0]],1.3],[3,3,'sahife',[[3.4,1,-20]],1],[1,2,'cadirKara',[[-4,-2,20],[0,-3,0],[4,-2,-20]],1.2],[4,4,'cadirKara',[[-4,-2,20],[0,-3,0],[4,-2,-20]],1.2]],zt:{3:'620',4:'620'},
 y:[['Duvara asılan karar','Mekkeliler bütün Haşimoğulları’nı cezalandırır: Onlarla alışveriş, konuşma ve evlilik yasaktır. Karar yazılıp Kâbe’ye asılır.','o',[0,1]],
  ['Vadide sıkışan aile','Müslüman olmayan akrabalar da Hz. Muhammed’i yalnız bırakmaz. Hep birlikte Ebu Talib’in vadisine çekilirler.','o',[0,2]],
  ['Ağaç yaprağı yenilen günler','Yiyecek tükenir, çocukların ağlaması geceleri Mekke’den duyulur. Vicdanlı birkaç kişi gizlice yiyecek yüklü deve salar.','o',[0,3]],
  ['Kurtların yediği yazı','Beş Mekkeli bu haksızlığa karşı çıkar. Rivayete göre asılı yazıyı ağaç kurtları yemiş, yalnız Allah’ın adı kalmıştır.','o',[1,1]],
  ['Üç yıl sonra','Boykot biter, sonuç vermemiştir. Ama yorgunluk ağırdır: Hz. Hatice ve Ebu Talib kısa süre sonra ölecektir.','o',[0,2]]]});

/* Taif */
FM('Hüzün Yılı',{z:'kuru',tepe:[[-12,-9,6,5],[12,-9,6,5],[0,-15,6,5]],orman:[[9,3,3,9,'agac',.9],[-9,4,3,7,'hurmaa',.9]],gece:[0,0],
 b:[[0,0,`yas:|${AR}|12,6`,'0 5 180','ara=1.4 1.3'],[1,1,`tai:Taif önderleri|arapli|3,3`,'1 1 0','ara=1.5 1;olcek=1.35'],[2,2,`tas:|arapli|24,12`,'-3 3 90','ara=1.2 1.2;vurus'],[3,3,'add:Addas|neo:#8a5a3a|1','-2 3.4 120','olcek=1.55'],[4,4,`don:|${AR}|8,4`,'-10 4 90>2 5 90','ara=1.3 1.3']],
 e:[[1,2,'evArap',[[-5,-4,20],[-1.6,-5,0],[1.8,-5,0],[5,-4,-20]],1.5],[3,3,'filiz',[[2,1,0],[4,0,0],[3,2.6,0],[5,2,0]],1.6],[4,4,'kabe',[[3,-4,0]],1.1]],ses:[[2,.3,'nara',.8]],
 y:[['İki büyük kayıp','620’de eşi Hz. Hatice ile koruyucusu Ebu Talib kısa arayla ölür. Hangisinin önce öldüğü kaynaklara göre değişir. Bu yıla Hüzün Yılı denir. Artık onu Mekke’de koruyacak kimse yoktur.','o',[0,2]],
  ['Yeni bir kapı: Taif','Hz. Muhammed, Zeyd b. Hârise ile yaklaşık yüz kilometre uzaktaki Taif’e gider. On gün kadar önderlerle konuşur, kimse dinlemez.','o',[0,0]],
  ['Taşlanan yolcu','Halkı kışkırtırlar, yol boyunca taş atılır. Ayakları kan içinde kalır. Zeyd bedenini siper eder.','o',[0,2]],
  ['Bir salkım üzüm','Bir bağa sığınırlar. Hristiyan köle Addas üzüm getirir, konuşmasından etkilenir. Taifliler için beddua istenince “Onlar bilmiyorlar” der, iyiliklerini diler.','o',[1,2]],
  ['Umut dönüş yolunda','Mekke’ye bir dostunun korumasıyla girer. On yıl sonra Taif halkı da kendi isteğiyle Müslüman olacaktır.','o',[1,1]]],
 ek(s,S,h){nur(h,-1.6,3,1,1,1);nur(h,3,4.4,2,2,1);nur(h,.6,3.6,3,3,1.1)}});

/* İsra */
FM('İsra ve Miraç',{z:'kuru',tepe:[[-13,-8,5,3.6],[13,-8,5,3.6]],sabit:[['evArap',[[-8,-2,40],[8,-2,-40],[-6.4,-6,20],[6.4,-6,-20]],1.3]],gece:[0,2],
 b:[[3,3,`kur:|arapli|16,8`,'0 5 180','ara=1.3 1.3'],[3,3,`ina:|${AR}|4,4`,'-5 2 120','ara=1.3 1;olcek=1.2'],[4,4,`nam:|${AR}|30,10`,'0 5.4 180','ara=1.3 1.3']],
 e:[[0,0,'kabe',[[0,-2,0]],1.5],[1,2,'kubbe',[],1],[1,2,'evArap',[[-3,-4,10],[3,-4,-10]],1.5],[1,2,'tas:#a89878',[[0,-.6,0]],3],[3,4,'kabe',[[0,-3,0]],1.3]].filter(q=>q[3].length),
 y:[['Gece yürüyüşü','Kur’an’ın İsra suresi, Allah’ın kulunu bir gece Mescid-i Haram’dan Mescid-i Aksa’ya götürdüğünü bildirir. Hadislerde bineğin adı Burak diye geçer.','o',[0,0]],
  ['Kudüs’te','Kudüs, birçok peygamberin yaşadığı şehirdir. Rivayetlere göre Hz. Muhammed burada önceki peygamberlere namaz kıldırır.','o',[0,0]],
  ['Göğe yükseliş','İslam inancına göre kayanın üzerinden göklere yükselir. Beş vakit namaz bu gece farz kılınır. Bakara suresinin son ayetleri de bu geceye bağlanır.','o',[0,-.4]],
  ['İnanmayanlar, inananlar','Ertesi gün Mekkeliler alay eder, Kudüs’ü anlatmasını ister. Hz. Ebubekir “O söylediyse doğrudur” der, bu yüzden “Sıddık”, doğrulayan diye anılır.','o',[0,2]],
  ['Miraç Kandili','Müslümanlar bu geceyi Recep ayının 27’sinde anar. Kudüs ve Mescid-i Aksa bu yüzden İslam’ın kutsal yerleri arasındadır.','o',[0,0]]],
 ek(s,S,h){nur(h,0,2.4,0,0,1.6);nur(h,0,1,1,1,1.6);h.ekle(NR,[[0,-.6,0]],2.2,(i,T,y,k)=>{const q=sm(h.t[2],h.t[3]-1,T);return[y+1.6+q*11,0,T>h.t[2]-.2&&T<h.t[3]?k*(1-q*.55):0]})}});

/* Akabe */
FM('Akabe Biatları',{z:'kuru',tepe:[[-9,-7,6,5],[9,-7,6,5],[0,-13,6,5]],gece:[1,2],mes:[2,2,[[-4,2],[4,2]]],
 b:[[0,0,`sav:Evs|arapli|16,8`,'-6 4 90>-2 4 90','ara=1.2 1.2'],[0,0,`sa2:Hazrec|${AR}|16,8`,'6 4 270>2 4 270','ara=1.2 1.2'],[1,1,`on2:On iki Medineli|${AR}|12,6`,'0 3.4 180','ara=1.4 1.3;olcek=1.15'],[2,2,`y75:Yetmiş beş kişi|${AR}|75,15`,'0 7 180','ara=1 1.1'],[3,3,`mus:Mus’ab b. Umeyr|${AR}|1`,'0 2 0','olcek=1.6'],[3,3,`din:|${AR}|20,10`,'0 5.4 180','ara=1.3 1.3'],[4,4,`goc:|${AR}|20,2`,'-3 9 90>12 3 90','ara=1.1 1.4;yavas'],[4,4,'dev:|deve|6,1','-7 6 90>9 5 90','ara=1 2.4;yavas']],
 e:[[0,0,'evArap',[[-3,-3,10],[3,-3,-10]],1.5],[3,3,'evArap',[[-5,-3,20],[0,-4,0],[5,-3,-20]],1.5],[3,3,'hurmaa',[[-3,-1,0],[3,-1,0]],1.2],[3,3,'kitap',[[0,3.4,0]],.6]],carpis:[[0,0,4,3]],ses:[[0,.5,'kilic',.8],[2,.6,'nara',.5]],zt:{0:'617 dolayı',1:'621',2:'622',3:'621–622',4:'622'},
 y:[['Savaştan yorulan şehir','Medine’nin o günkü adı Yesrib’dir. Evs ve Hazrec kabileleri yıllardır birbirini öldürmektedir. Tarafsız bir öndere ihtiyaç duyarlar.','o',[0,3]],
  ['İlk söz','Hac için gelen on iki kişi geceleyin Akabe’de buluşur: Hırsızlık yapmayacağız, çocuklarımızı öldürmeyeceğiz, iftira atmayacağız.','o',[0,1.6]],
  ['İkinci söz','Bir yıl sonra ikisi kadın yetmiş beş kişi gelir. Onu kendi aileleri gibi koruyacaklarına söz verip şehirlerine çağırırlar.','o',[0,4]],
  ['İlk öğretmen','Zengin bir ailenin çocuğu olan Mus’ab b. Umeyr her şeyini bırakıp Medine’de Kur’an öğretir. Bir yılda İslam konuşulmayan ev kalmaz.','o',[0,2]],
  ['Yol açılır','Müslümanlar küçük gruplar hâlinde Medine’ye göçmeye başlar. Sıra, tarihi değiştirecek Hicret’e gelmiştir.','o',[2,3]]],
 ek(s,S,h){nur(h,0,.4,1,2,1.5)}});

/* Mescid-i Nebi */
FM('Mescid-i Nebi',{z:'kuru',sabit:MED,orman:HR,
 b:[[0,0,`hal:|${AR}|30,10`,'0 7 180','ara=1.2 1.3'],[1,1,`isc:|${AR}|24,12`,'0 5.4 180','ara=1.3 1.3;vurus'],[1,1,'esk:|esek|4,1','-12 7 90>4 7.6 90','ara=1 2'],[2,2,`kar:Muhacirler|${AR}|8,8`,'0 2.6 0','ara=1.3 1'],[2,2,`ens:Ensar|arapli|8,8`,'0 5 180','ara=1.3 1'],[3,3,`suf:Suffe öğrencileri|${AR}|15,5`,'4 5 200','ara=1.3 1.2'],[3,3,`hoc:|${AR}|1`,'1 3.6 60','olcek=1.45'],[4,4,`bil:Bilal-i Habeşi|neo:#e9e2d0:#1c1410|1`,'-4 3.6 0','olcek=1.6'],[4,4,`nam:|${AR}|30,10`,'1 7 180','ara=1.2 1.3'],[5,5,`paz:|${AR}|20,10`,'0 5 180','ara=1.4 1.3']],
 e:[[1,4,'mescitn',[[0,-2.4,0]],1.1,'y',.6],[0,0,'devez',[[0,2,0]],1.5],[5,5,'pazar',[[-4.4,0,20],[0,-1,0],[4.4,0,-20]],1.5],[3,3,'kitap',[[3,2.6,-20]],.6]],ritim:[[1,'cekic',.3,.6]],ses:[[4,.15,'nara',.5]],
 y:[['Devenin çöktüğü yer','Medine’de herkes onu evinde konuk etmek ister. Kimse kırılmasın diye devesi Kasva’nın ipi bırakılır. Çöktüğü yere mescit yapılacaktır.','o',[0,3]],
  ['Birlikte örülen duvar','Kerpiç taşınır, hurma gövdesinden direk, yapraklarından çatı yapılır. Hz. Muhammed de herkesle birlikte kerpiç taşır.','o',[0,0]],
  ['Kardeş aileler','Mekke’de her şeyini bırakan Muhacirler, Medineli Ensar ile ikişer ikişer kardeş ilan edilir. Evlerini ve ekmeklerini bölüşürler.','o',[0,3]],
  ['Suffe: ilk okul','Mescidin gölgeliğinde evi olmayan öğrenciler barınır. Okuma yazma ve Kur’an öğrenir, öğretmen olarak başka yerlere gönderilirler.','o',[2,3]],
  ['İlk ezan','Namaza nasıl çağıralım diye konuşulur. Çan ya da boru yerine insan sesi seçilir. İlk ezanı güzel sesli Bilal-i Habeşi okur.','o',[-1,2]],
  ['Medine Pazarı','Müslümanların kendi pazarı kurulur. Yer tutmak için para alınmaz, hile ve karaborsa yasaktır. Medine, devletin ilk başkentidir.','o',[0,1]]]});
}
