// Filmler: sürülen, hapsedilen ve öldürülen bilim insanları ile yazarlar
{const{birles,B,Y,K,KON}=Maket.ic,M=Maket.model,T3=THREE,KR=(r,k=1,n=9)=>new T3.SphereGeometry(r,n,7).scale(1,k,1),TS='turksivil',VZ='vezir:#2f7a5b',HK='hakan:#3a4a7a';
const AG=[[-12.6,5,3,6,'agac',1.05],[12.6,5,3,6,'agac',1.05]],SD=[[-12.6,5,3,7,'sedir',1.05],[12.6,5,3,7,'sedir',1.05]];
const OS=[['duvarOsm',[[-7,-6,20],[0,-7.4,0],[7,-6,-20]],1.2]],AV=[['evMansart',[[-9,-5,25],[-5,-6.4,10],[5,-6.4,-10],[9,-5,-25]],1.5]],CU=[['evCumhuriyet',[[-9,-5,25],[-4.6,-6.6,10],[4.6,-6.6,-10],[9,-5,-25]],1.5]];
const ZY=(c,z=6)=>[[c,c,'zy'+c+':|cumerkek|8,8',`-4 ${z} 180`,'ara=1.2 1'],[c,c,'zk'+c+':|cagdaskadin|8,8',`5 ${z} 180`,'ara=1.2 1']];
Object.assign(M,{
 hucre:()=>birles([[B(9,4.6,.4),'#8f887a',0,2.3,-2],[B(.4,4.6,4),'#9a9384',-4.5,2.3,0],[B(.4,4.6,4),'#9a9384',4.5,2.3,0],[B(1.9,1.5,.5),'#f6dfa0',0,3.1,-1.98],...[-.6,-.2,.2,.6].map(x=>[Y(.06,.06,1.6,6),'#2b2b30',x,3.1,-1.68]),[B(1.9,.08,.08),'#2b2b30',0,3.1,-1.66],[B(2.6,.3,1.3),'#7a5632',-2.9,.6,-.9],[B(2.5,.2,1.2),'#c9c1ab',-2.9,.82,-.9],[B(.6,.18,1.1),'#f2ead6',-3.8,1,-.9],[B(1.7,.12,1),'#7a5632',2.8,1.2,-.8],...[[2.1,-1.2],[3.5,-1.2],[2.1,-.4],[3.5,-.4]].map(([x,z])=>[B(.12,1.2,.12),'#5e4226',x,.6,z]),[B(.7,.05,.5),'#fbf7ea',2.7,1.29,-.7],[B(.5,.16,.4),'#8f231c',3.3,1.34,-.9]]),
 hapisane:()=>birles([[B(11,4.2,3),'#a79b84',0,2.1,0],[B(11.4,.3,3.4),'#7f745f',0,4.3,0],[B(2.2,5.4,3.4),'#b3a78f',0,2.7,.1],[B(1.4,2.4,.2),'#3a2c1e',0,1.2,1.84],...[-4.4,-3,-1.8,1.8,3,4.4].flatMap(x=>[1.3,3.1].flatMap(y=>[[B(.7,.8,.1),'#2a241c',x,y,1.52],...[-.2,0,.2].map(d=>[Y(.03,.03,.84,5),'#c9c1ab',x+d,y,1.6])])),[Y(.03,.03,1.8,5),'#6b4a2b',0,6.2,0]]),
 bavulg:()=>birles([[B(1.7,1.1,.5),'#7a4a26',0,.6,0],[B(1.74,.1,.54),'#3a2414',0,.8,0],[T3.TorusGeometry?new T3.TorusGeometry(.22,.05,6,12,3.14):B(.4,.1,.1),'#3a2414',0,1.15,0],[B(.9,.16,.65),'#8f231c',1.6,.1,.5],[B(.8,.14,.58),'#fbf7ea',1.6,.24,.52],[new T3.TorusGeometry(.17,.03,6,14),'#2b2b30',1.4,.36,.5,-1.57],[new T3.TorusGeometry(.17,.03,6,14),'#2b2b30',1.8,.36,.5,-1.57]]),
 brunoh:()=>birles([[B(3,.5,3),'#8a8478',0,.25,0],[B(2.1,2.2,2.1),'#a49d8e',0,1.6,0],[B(2.4,.2,2.4),'#8a8478',0,2.8,0],[KON(.75,2.6,9),'#4a4f48',0,4.1,0],[KR(.34),'#4a4f48',0,5.35,0],[KON(.5,.8,9),'#3e433c',0,5.6,-.05],[B(.9,.16,.6),'#59605a',0,4.2,.6]]),
 yeldeg:()=>birles([[Y(.9,1.2,3,12),'#f2ead6',0,1.5,0],[KON(1.15,1.1,12),'#5a4a3a',0,3.5,0],[B(.16,4.6,.06),'#6b4a2b',0,3,1.25,0,0,.6],[B(4.6,.16,.06),'#6b4a2b',0,3,1.25,0,0,.6],[B(.5,1.7,.04),'#e9dfc8',-.9,4.2,1.3,0,0,.6],[B(.5,1.7,.04),'#e9dfc8',.9,1.8,1.3,0,0,.6],[B(1.7,.5,.04),'#e9dfc8',1.2,3.9,1.3,0,0,.6],[B(1.7,.5,.04),'#e9dfc8',-1.2,2.1,1.3,0,0,.6]]),
 perdet:()=>birles([[B(9,.5,4),'#7a4a26',0,.25,0],[B(.7,5,.7),'#8f231c',-4.4,2.9,1],[B(.7,5,.7),'#8f231c',4.4,2.9,1],[B(9.6,1,.8),'#b92f26',0,5.4,1],[B(8.6,4.4,.1),'#c9d8dc',0,2.8,-1.8],[B(8.6,1.2,.14),'#6f8f5a',0,1,-1.74],[B(3,2,.16),'#9a8a6a',1.6,2,-1.7],...[.7,1.6,2.5].map(x=>[B(.5,.5,.16),'#9a8a6a',x,3.2,-1.7])]),
 tohumr:()=>birles([...[-2.6,2.6].map(x=>[B(.18,4,1),'#6b4a2b',x,2,0]),...[.3,1.5,2.7,3.9].map(y=>[B(5.3,.12,1),'#7a5632',0,y,0]),...[.3,1.5,2.7].flatMap((y,j)=>Array.from({length:7},(_,i)=>[Y(.25,.25,.7,9),['#d9b24a','#8a5a2e','#e9dfc8','#7f9a4a','#b1542a'][(i+j*2)%5],-2.1+i*.7,y+.45,0]))]),
 gazeted:()=>birles([[B(2,.12,1.4),'#f4ecd6',0,1,0],[B(1.6,.02,.24),'#2b2b30',0,1.08,-.4],...[-.4,.4].flatMap(x=>[.0,.16,.32].map(z=>[B(.6,.02,.06),'#6a5a4a',x,1.08,z])),[Y(.07,.07,1,6),'#7a5632',0,.5,0]])});
/* ---------- 1495 Molla Lütfi ---------- */
FM('Molla Lütfi',{z:'avlu',orman:AG,sabit:OS,muzik:'huzun',gece:[3,3],
 b:[[0,0,'fa:Fatih|'+HK+'|1','-1.6 2.6 50','olcek=1.6'],[0,0,'mo:Molla Lütfi|alim:#7a4f96|1','1.4 2.6 310','olcek=1.5'],[1,1,'m1:|alim:#7a4f96|1','0 2 0','olcek=1.55'],[1,1,'og:|alim|10,10','0 5 180','ara=1.3 1;olcek=.95'],[2,2,'m2:|alim:#7a4f96|1','-3 3 60','olcek=1.5'],[2,2,'ra:Rakipler|alim:#8f231c|8,8','3.4 3.6 280','ara=1.2 1;olcek=1.1'],[3,3,'ka:Divan|alim|8,8','0 1.2 0','ara=1.5 1;olcek=1.1'],[3,3,'m3:|alim:#7a4f96|1','0 4.6 180','olcek=1.5'],[4,4,'hl:|turksivil|20,10','0 5.4 180','ara=1.3 1.3'],...ZY(5)],
 e:[[0,0,'kitap',[[-3.6,0,20],[-2.6,-.4,60],[3.4,0,-20]],.80],[1,1,'mezar',[[-2.4,0,0],[2.4,0,0]],1.6],[1,1,'kitap',[[0,.2,0]],1.00],[4,4,'kitap',[[0,1,20]],1.30],[5,5,'rahleli',[[0,1.6,0]],1.4]],zt:{0:'1470’ler',1:'1480’ler',2:'1490’lar',3:'1494–1495',4:'23 Ocak 1495',5:'Bugün'},
 y:[['Fatih’in kütüphanecisi','Tokatlı Lütfi, Sinan Paşa’nın öğrencisidir. Ali Kuşçu’dan matematik dersi alır, Fatih’in saray kitaplığını düzenler.','o',[0,1.6]],
  ['İki kat büyük sunak','Eski Yunan’ın ünlü bilmecesini anlatan bir kitap yazar: Küp biçimli bir sunağın hacmi nasıl tam iki katına çıkarılır?','o',[0,2]],
  ['Sivri dil','Deli Lütfi diye anılır. Ünlü hocaların yanlışlarını herkesin içinde alaya alır. Düşmanları çoğalır.','o',[0,2.6]],
  ['Dava','Dinden çıkmakla suçlanır. Suçlamaları kabul etmez. Kararı veren kurulda rakipleri de vardır, bazı bilginler karara karşı çıkar.','k',[0,2.6]],
  ['At Meydanı','II. Bayezid hükmü onaylar, Molla Lütfi idam edilir. Halk ona acır, ölümüne “şehit” diye tarih düşürenler olur.','k',[0,2]],
  ['Neden öldürüldü?','Eski kaynakların çoğu kıskançlığı gösterir. Bugünün tarihçileri medreseler arası rekabeti ve siyaseti de tartışır.','o',[0,2]]]});
/* ---------- 1575 Cervantes ---------- */
FM('Cervantes',{z:'kuru',deniz:(x,z)=>-z-3.4+Math.sin(x*.4)*.5,gece:[3,3],muzik:'huzun',orman:[[-12,6,3,5,'hurmaa',1],[12,6,3,5,'hurmaa',1]],
 b:[[0,0,'g0:|kadirga|4,4','-9 -8 90>9 -8 90','ara=4 2;sabityon;olcek=.4'],[0,0,'ce:Cervantes|morion|1','0 2.4 0','olcek=1.5'],[1,1,'g1:|kadirga|3,3','-4 -7 90','ara=4 1;sabityon;olcek=.42'],[1,1,'ko:|azapli|8,4','-4 3.4 90','ara=1.3 1'],[1,1,'c1:|morion|1','1 3 270','olcek=1.45'],[2,2,'c2:|avkoylu|1','0 2.2 0','olcek=1.5'],[2,2,'es:|avkoylu|10,5','0 5 180','ara=1.3 1'],[3,3,'c3:|avkoylu|4,4','-6 2 60>-1 3 60','ara=1.3 1;olcek=1.2;yavas'],[3,3,'nb:|azapli|6,6','4.6 3 270','ara=1.3 1'],[4,4,'pa:Rahipler|ruhban|2,2','-2.4 3 60','ara=1.4 1;olcek=1.3'],[4,4,'dy:Hasan Paşa|'+VZ+'|1','2.2 2.6 300','olcek=1.5'],[4,4,'c4:|avkoylu|1','0 4.6 180','olcek=1.45'],[5,5,'c5:|avsoylu|1','-3 3 50','olcek=1.5']],
 e:[[1,4,'hisarTas',[[7,-1.6,-20]],.9],[1,4,'evMagrip',[[-8,-.6,20],[10,2,-40]],1.3],[2,2,'duvarOsm',[[0,0,0]],1.2],[4,4,'cuval',[[.6,3,0],[1.2,3.5,40]],1],[5,5,'yeldeg',[[3,1,-15],[7.4,0,-25]],1.3],[5,5,'kitap',[[-1,3.4,20]],.90]],zt:{0:'1571',1:'Eylül 1575',2:'1575–1580',3:'1576–1579',4:'Eylül 1580',5:'1605'},
 y:[['İnebahtı’daki asker','Cervantes, Osmanlı donanmasına karşı İnebahtı’da savaşır. Yaralanır, sol elini bir daha kullanamaz.','o',[0,1]],
  ['Dönüş yolunda','Ülkesine dönerken gemisini Cezayir korsanları ele geçirir. Yanındaki övgü mektupları yüzünden önemli biri sanılır, fidyesi yükseltilir.','o',[0,1.6]],
  ['Yirmi beş bin tutsak','O yıllarda Akdeniz’in iki kıyısında da insanlar denizde yakalanıp satılırdı. Cezayir’de binlerce Hristiyan, İspanya ve İtalya’da binlerce Müslüman tutsak vardı.','o',[0,2.4]],
  ['Dört kaçış','Dört kez kaçmayı dener. Her seferinde suçu üstlenir, arkadaşlarını ele vermez. Cezayir beylerbeyi onu öldürtmez.','o',[-.6,2.4]],
  ['Son anda gelen fidye','İstanbul’a götürülecek gemiye bindirilmişken rahipler beş yüz altını tamamlar. Beş yıl sonra özgürdür.','o',[0,2.6]],
  ['Yel değirmenleri','Don Kişot’u yazar. Kitapta Cezayir’den kaçan bir tutsağın öyküsü de vardır, o kısım kendi anılarına dayanır.','o',[1,1.4]]]});
/* ---------- 1600 Giordano Bruno ---------- */
FM('Giordano Bruno',{z:'tas',sabit:AV,muzik:'huzun',gece:[1,3],
 b:[[0,0,'br:Giordano Bruno|ruhban|1','0 2 0','olcek=1.55'],[0,0,'dn:|avsoylu|12,12','0 5 180','ara=1.3 1'],[1,1,'b1:|ruhban|1','0 2.6 180','olcek=1.5'],[2,2,'b2:|ruhban|1','0 1.4 0','olcek=1.5'],[3,3,'yg:Engizisyon|papaz|8,8','0 .8 0','ara=1.5 1;olcek=1.2'],[3,3,'b3:|ruhban|1','0 4.4 180','olcek=1.5'],[4,4,'hl:|avkoylu|20,10','0 5.4 180','ara=1.3 1.2'],...ZY(5)],
 e:[[1,1,'yildiz',[],1],[1,1,'gunes',[],1],[2,2,'hucre',[[0,0,0]],1.05],[4,4,'mesale',[[-3,1,0],[3,1,0]],1.5],[4,4,'kitap',[[0,1.6,10]],1.10],[5,5,'brunoh',[[0,0,0]],1.15]].filter(q=>q[3].length),
 ek(s,S,h){h.ekle('gunes',[[0,0,0],[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0]],.5,(i,T,y,k,r)=>{const a=h.t[1];if(T<a||T>h.t[2])return[-30,0,.001];r[0]=-7+i*2.8;r[1]=-3-(i%2)*1.6;r[2]=0;return[4.6+Math.sin(i*2.1)*1.3+Math.sin(T+i)*.1,0,.5+.35*(i%3)]})},zt:{0:'1583–1591',1:'1584',2:'1592–1600',3:'1599–1600',4:'17 Şubat 1600',5:'1889’dan beri'},
 y:[['Gezgin düşünür','Napolili eski keşiş Bruno; Paris, Londra ve Frankfurt’ta ders verir. Kopernik’i savunur, hemen her yerde tartışma çıkarır.','o',[0,1.8]],
  ['Sayısız güneş','Yıldızların uzaktaki güneşler, çevrelerinde de başka dünyalar olduğunu yazar. Ona göre evrenin merkezi yoktur.','g',[0,0]],
  ['Yedi yıl zindan','Venedik’te ihbar edilir, Roma Engizisyonu’na verilir. Yıllarca sorguya çekilir.','k',[0,1]],
  ['Geri almıyorum','Görüşlerinden dönmesi istenir, reddeder. Yargıçlarına “Kararı okurken siz benden çok korkuyorsunuz” dediği aktarılır.','k',[0,2.4]],
  ['Çiçek Meydanı','Roma’da Campo de’ Fiori’de yakılarak öldürülür. Kitapları yasaklar listesine girer.','k',[0,2]],
  ['Meydandaki heykel','Öldürüldüğü yere 1889’da heykeli dikilir. Mahkûmiyetinde gökbilimden çok din öğretisine aykırı görüşleri etkilidir, yine de düşünce özgürlüğünün simgesidir.','o',[0,1.4]]]});
/* ---------- 1635 Nef'î ---------- */
FM('Şair Nef',{z:'avlu',orman:AG,sabit:OS,muzik:'huzun',gece:[3,4],
 b:[[0,0,'ne:Ömer, sonraki adıyla Nef’î|kisi:cocuk|1','0 2.4 0','kisi;olcek=1.8'],[1,1,'n1:Nef’î|alim:#b07c1e|1','1.5 2.8 310','olcek=1.55'],[1,1,'iv:IV. Murad|'+HK+'|1','-1.6 2.4 50','olcek=1.6'],[1,1,'sa:|'+VZ+'|6,6','0 5.4 180','ara=1.4 1;olcek=1.1'],[2,2,'n2:|alim:#b07c1e|1','0 1.8 0','olcek=1.55'],[2,2,'dv:|'+VZ+'|8,8','0 5 180','ara=1.4 1;olcek=1.1'],[3,3,'i3:|'+HK+'|1','0 2 0','olcek=1.6'],[4,4,'by:Bayram Paşa|'+VZ+'|1','-2 2.4 50','olcek=1.55'],[4,4,'n4:|alim:#b07c1e|1','2 3 300','olcek=1.5'],[5,5,'og:|turksivil|12,6','0 5 180','ara=1.3 1.2']],
 e:[[0,0,'hisarTas',[[-4,-2,20]],.9],[2,2,'yazit',[],1],[2,2,'okoku',[],1],[3,3,'kitap',[[2.2,2.6,20]],1.00],[5,5,'kitap',[[0,1.8,0]],1.40]].filter(q=>q[3].length),isik:1,zt:{0:'1572 dolayı',1:'1623–1634',2:'1630’lar',3:'1630’lar',4:'27 Ocak 1635',5:'Bugün'},
 y:[['Hasankale’den İstanbul’a','Erzurum’un Hasankale’sinde doğar. Genç yaşta İstanbul’a gelir, sarayda kâtiplik yapar.','o',[0,1.4]],
  ['Övgünün ustası','Kasidelerinde padişahları da kendi şairliğini de görkemle över. IV. Murad onu yanından ayırmaz.','o',[0,2.2]],
  ['Kaza Okları','Hicivlerini “Siham-ı Kaza”, yani Kaza Okları adıyla toplar. Sadrazamlar, şairler, hatta babası bu oklardan payını alır.','o',[0,2.4]],
  ['Gök gürler','Padişah bu kitabı okurken yanına yıldırım düştüğü anlatılır. IV. Murad kitabı yırtar, Nef’î’ye hicvi yasaklar. Bu, kaynaklara söylenti olarak geçmiştir.','k',[.6,2]],
  ['Son hiciv','Sözünde duramaz, Sadaret kaymakamı Bayram Paşa’yı hicveder. Padişahın izniyle sarayda öldürülür.','k',[0,2.4]],
  ['Sözü kaldı','Bugün lise kitaplarında kasidenin en büyük ustası olarak okutulur. Hicivleri de edebiyatımızın en keskin örnekleridir.','o',[0,2]]]});
/* ---------- 1849 Dostoyevski ---------- */
FM('Dostoyevski',{z:'tas',sabit:AV,muzik:'huzun',gece:[3,4],
 b:[[0,0,'do:Dostoyevski|silindirli|1','0 2.2 0','olcek=1.5'],[0,0,'ar:|silindirli|8,8','0 4.8 180','ara=1.3 1'],[1,1,'d1:|avkoylu|3,3','0 1.4 0','ara=1.5 1;olcek=1.3'],[1,1,'sk:|sako|12,12','0 5.4 180','ara=1.2 1'],[1,1,'hl:|avkoylu|10,5','-8 3 90','ara=1.3 1.3'],[2,2,'hb:Çarın habercisi|atliHusar|1','8 3 270>1.4 2.6 270','olcek=1.35'],[2,2,'d2:|avkoylu|3,3','-3 1.4 40','ara=1.5 1;olcek=1.3'],[3,3,'d3:|avkoylu|8,4','-6 3 90>2 3 90','ara=1.5 1.3;yavas'],[3,3,'s3:|sako|2,2','4.6 3 270','ara=1.4 1'],[4,4,'d4:|silindirli|1','0 2 0','olcek=1.5'],[5,5,'ok:|avsoylu|12,6','0 5.2 180','ara=1.3 1.2']],
 e:[[0,0,'kitap',[[-1.4,2.8,20],[1.4,2.8,-20]],.65],[1,2,'dikme',[[-2,0,0],[0,-.4,0],[2,0,0]],1.1],[3,3,'evIzba',[[-5,-2,20],[5,-2.4,-20]],1.5],[4,4,'sofra',[[1.6,2.4,0]],1.2],[4,4,'kandil',[[-1.8,2.4,0]],1.4],[5,5,'kitap',[[-2.4,1.6,15],[0,1.4,0],[2.4,1.6,-15]],1.10]],
 ek(s,S,h){const N=70;h.ekle('kar',Array.from({length:N},(_,i)=>[0,0,0]),.5,(i,T,y,k,r)=>{if(T<h.t[1]||T>h.t[4])return[-30,0,.001];r[0]=((i*7.3)%22)-11;r[1]=((i*3.7)%12)-5;r[2]=0;return[6-((T*1.1+i*.83)%6),0,1]})},zt:{0:'1847–1849',1:'22 Aralık 1849',2:'22 Aralık 1849',3:'1850–1854',4:'1859’dan sonra',5:'1862–1880'},
 y:[['Yasak kitaplar','Genç yazar, cuma akşamları yasak kitapların okunduğu Petraşevski topluluğuna katılır. Nisan 1849’da hepsi tutuklanır.','o',[0,2]],
  ['Direğin önünde','Sekiz ay hücrede bekler. Karlı meydanda idam hükmü okunur, ilk üç kişi direğe bağlanır. Dostoyevski sıradaki altıncı kişidir.','k',[0,2]],
  ['Çarın oyunu','Ateş emrinden hemen önce bir atlı gelir: Ceza Sibirya’da kürek cezasına çevrilmiştir. Her şey önceden planlanmış bir korkutmadır.','o',[0,2]],
  ['Omsk’ta dört yıl','Ayağında prangayla tuğla taşır, kar kürer. Yanında bir tek kitap vardır. Hırsızlarla, katillerle birlikte yaşar.','k',[0,2.4]],
  ['İnsanın içine bakmak','Dönünce suçu, vicdanı ve acıyı yazar. Hapiste tanıdığı insanlar romanlarının kahramanları olur.','o',[0,1.6]],
  ['Büyük romanlar','Ölüler Evinden Anılar, Suç ve Ceza, Budala, Karamazov Kardeşler. Dünyanın her dilinde okunur.','o',[0,1.8]]]});
M.kar=M.kar||(()=>birles([[KR(.1),'#ffffff',0,0,0]]));
/* ---------- 1873 Namık Kemal ---------- */
FM('Namık Kemal',{z:'avlu',orman:AG,muzik:'huzun',gece:[0,2],deniz:(x,z,T)=>-99,
 b:[[0,0,'oy:|sako|4,4','-2 1.2 20','ara=1.3 1'],[0,0,'zk:Zekiye|hatun|1','1.6 1.2 340','olcek=1.3'],[0,0,'se:|feslisivil|24,12','0 6 180','ara=1.1 1'],[1,1,'hl:|feslisivil|24,8','-8 4.6 90>0 4.6 90','ara=1.2 1.2'],[2,2,'nk:Namık Kemal|feslisivil|1','0 2 0','olcek=1.55'],[2,2,'za:|sako|2,2','4.4 3.4 290','ara=1.4 1'],[3,3,'n3:|feslisivil|1','0 1.4 0','olcek=1.5'],[4,4,'n4:|feslisivil|1','0 2 0','olcek=1.5'],[4,4,'kr:|feslisivil|16,8','0 5.4 180','ara=1.2 1.2'],[5,5,'zt:|feslisivil|8,4','0 5 180','ara=1.3 1.2']],
 e:[[0,0,'perdet',[[0,-.6,0]],1.1],[2,2,'hisarTas',[[-4,-2,15]],1.1],[3,3,'hucre',[[0,0,0]],1.05],[4,4,'kapiSaray',[[0,-3,0]],1],[5,5,'mezar',[[0,1.4,0]],1.8],[5,5,'kitap',[[-2.4,1.8,20],[2.4,1.8,-20]],.90]],ses:[[1,.1,'nara',.7]],zt:{0:'1 Nisan 1873',1:'Nisan 1873',2:'Nisan 1873',3:'1873–1876',4:'1876',5:'1877–1888'},
 y:[['“Vatan” sahnede','Gedikpaşa Tiyatrosu’nda Vatan yahut Silistre oynanır. Gönüllü olarak cepheye giden gençleri anlatır. Seyirciler ayağa kalkar.','o',[0,1.4]],
  ['Yaşasın vatan!','Seyirciler sokaklarda “Yaşasın vatan, yaşasın Kemal!” diye bağırır. Hükûmet bu coşkudan kaygılanır, İbret gazetesini kapatır.','o',[0,2]],
  ['Magosa’ya','Namık Kemal dört arkadaşıyla birlikte yargılanmadan sürülür. Ona Kıbrıs’ta Magosa Kalesi düşer. Ne kadar kalacağı söylenmez.','k',[-.6,1.6]],
  ['Otuz sekiz ay','İlk günlerini nemli bir zindanda geçirir. Sıtmaya yakalanır ama durmadan yazar: İntibah, Gülnihal, Zavallı Çocuk, Akif Bey.','k',[0,1]],
  ['Kahraman gibi dönüş','Abdülaziz tahttan inince bağışlanır, İstanbul’da sevinçle karşılanır. Kanun-ı Esasi’yi hazırlayan kurulda çalışır.','o',[0,1.8]],
  ['Sürgünde biten ömür','II. Abdülhamid döneminde yeniden sürülür; Midilli, Rodos ve Sakız’da görev yapar. 1888’de Sakız’da ölür, Bolayır’a gömülür. Atatürk onu çok okumuştur.','o',[0,1.6]]]});
/* ---------- 1925 Halikarnas Balıkçısı ---------- */
FM('Halikarnas Bal',{z:'kuru',deniz:(x,z)=>-z-2.6+Math.sin(x*.4)*.5,orman:[[-12,6,3,5,'agaciri',1],[12,6,3,5,'agaciri',1]],gece:[0,0],
 b:[[0,0,'ce:Cevat Şakir|cumerkek|1','0 3.4 180','olcek=1.5'],[0,0,'mh:|kalpaklisivil|4,4','0 .4 0','ara=1.5 1;olcek=1.2'],[1,1,'c1:|cumerkek|1','-6 4 90>0 3 90','olcek=1.5;yavas'],[1,1,'jn:|subay|2,2','-8 4 90>-2.4 4 90','ara=1.4 1;yavas'],[2,2,'c2:|cumerkek|1','0 2.2 0','olcek=1.5'],[2,2,'ba:|kasketkoylu|8,4','-4 3.6 70','ara=1.4 1'],[2,2,'g2:|sandal|4,2','-6 -5 90>4 -5 90','ara=3.4 2;sabityon;olcek=.9'],[3,3,'c3:|cumerkek|1','0 2.4 200','olcek=1.5'],[3,3,'co:|kisi:cocuk|4,4','3 4 250','ara=1.3 1;olcek=1'],[4,4,'g4:|sandal|3,3','-8 -5 90>8 -5 90','ara=5 2;sabityon;olcek=1.2'],[4,4,'ar:|cumerkek|4,4','-2 3.4 180','ara=1.3 1'],...ZY(5,5.4)],
 e:[[1,5,'hisarTas',[[7.4,-1.4,-20]],.9],[1,5,'evEge',[[-9,0,25],[-6,-.6,10]],1.4],[3,5,'hurmaa',[[-3,0,0],[2.4,-.2,0],[0,0,40]],1.3],[3,3,'filiz',[[1,3.2,0]],1.6],[5,5,'kitap',[[0,2.4,0]],1.10]],zt:{0:'1925',1:'1925',2:'1925–1926',3:'1930’lar',4:'1945 dolayı',5:'Bugün'},
 y:[['Bir öykü, bir dava','Resimli Hafta dergisinde, yargılanmadan kurşuna dizilen asker kaçaklarını anlatır. İstiklal Mahkemesi üç yıl kalebentlik verir.','o',[0,2]],
  ['Yokuşbaşı','Jandarmalarla haftalar süren yolun sonunda Bodrum’u görür. Mavi, onu büyüler.','o',[0,1]],
  ['“Merhaba!”','Kale oturulacak durumda değildir, kiraladığı evde kalır. Balıkçılar, süngerciler arkadaşı olur. Yazılarına artık Halikarnas Balıkçısı adını atar.','g',[0,1]],
  ['Bahçıvan yazar','Cezası bitince İstanbul’da duramaz, geri döner. Yurt dışından tohum getirtir, sokaklara palmiye, okaliptüs, greyfurt diker.','g',[0,1.4]],
  ['Mavi Yolculuk','Sabahattin Eyüboğlu ve Azra Erhat’la süngerci tekneleriyle koyları gezer, Anadolu’nun eski uygarlıklarını anlatır.','g',[0,-.6]],
  ['Sürgünden cennete','Aganta Burina Burinata ve Deniz Gurbetçileri denizin en güzel romanlarındandır. Mezarı Bodrum’dadır.','g',[0,1.2]]]});
/* ---------- 1937 Türk dünyası ---------- */
FM('Türk dünyasının sust',{z:'tas',muzik:'huzun',gece:[1,3],sabit:[['evTugla',[[-9,-5,25],[9,-5,-25]],1.5]],orman:[],
 b:[[0,0,'ah:Ahmed Cevad|cumerkek|1','-3 2.6 30','olcek=1.5'],[0,0,'hc:Hüseyin Cavid|cumerkek|1','0 2.2 0','olcek=1.5'],[0,0,'mi:Mikayıl Müşfik|cumerkek|1','3 2.6 330','olcek=1.45'],[0,0,'ok:|cumkadin|6,6','0 5.4 180','ara=1.3 1'],[1,1,'nk:|sovyetli|6,3','-6 3.4 90>-1 3.4 90','ara=1.4 1.2;yavas'],[1,1,'ya:|cumerkek|1','2.4 2.6 270','olcek=1.5'],[2,2,'ca:Çobanzade|cumerkek|1','-1.6 1.6 20','olcek=1.4'],[2,2,'a2:|cumerkek|1','1.6 1.6 340','olcek=1.4'],[3,3,'qd:Abdulla Kadiri|cumerkek|1','-3 2.4 30','olcek=1.5'],[3,3,'co:Çolpan|cumerkek|1','0 2 0','olcek=1.5'],[3,3,'fi:Fıtrat|cumerkek|1','3 2.4 330','olcek=1.5'],[4,4,'ai:|cumkadin|3,3','0 3.6 180','ara=1.6 1;olcek=1.2'],...ZY(5)],
 e:[[0,0,'kitap',[[-1.5,3.4,10],[1.5,3.4,-10]],.75],[2,2,'hucre',[[0,0,0]],1.05],[3,3,'medrese',[[0,-4.4,0]],1.1],[4,4,'evIzba',[[-4,-1.4,20],[4,-1.8,-20]],1.4],[5,5,'kitap',[[-3,2,15],[-1,1.7,5],[1,1.7,-5],[3,2,-15]],1.00]],zt:{0:'1920’ler',1:'1937',2:'12–13 Ekim 1937',3:'4 Ekim 1938',4:'1937–1941',5:'1956’dan sonra'},
 y:[['Yeni bir edebiyat','Azerbaycan’da, Kırım’da ve Türkistan’da yazarlar halkın diliyle yazar. Ahmed Cevad bugünkü Azerbaycan marşının sözlerini yazmıştır.','o',[0,2]],
  ['“Halk düşmanı”','Stalin yönetimi milletini seven yazarı milliyetçi ve casus diye suçlar. İnsanlar gece evlerinden alınır.','k',[0,2.4]],
  ['Bakü’de bir gece','Ahmed Cevad ve Kırımlı dil bilimci Bekir Sıtkı Çobanzade birkaç dakikalık duruşmalardan sonra öldürülür. Genç şair Müşfik 29 yaşındadır.','k',[0,1]],
  ['Taşkent','Ötken Künler’in yazarı Abdulla Kadiri, şair Çolpan ve bilgin Fıtrat aynı gün kurşuna dizilir. Kazak şair Mağcan Cumabay da o yıl öldürülür.','k',[0,1.8]],
  ['Sibirya','Hüseyin Cavid kampa gönderilir, 1941’de orada ölür. Aileleri de sürülür, kitapları yakılır, adları silinir.','k',[0,2.4]],
  ['Geri dönen adlar','Stalin’in ölümünden sonra suçsuz oldukları kabul edilir. Kitapları yeniden basılır, bugün lise programımızda da yer alırlar.','o',[0,1.8]]]});
/* ---------- 1933 Üniversite Reformu ---------- */
FM('Üniversite Ref',{z:'avlu',orman:AG,gece:[1,1],
 b:[[0,0,'ma:Albert Malche|cumerkek|1','0 2.2 0','olcek=1.5'],[0,0,'hc:|feslisivil|0,0','0 5 180',''],[0,0,'h0:|cumerkek|8,8','0 5 180','ara=1.3 1'],[1,1,'na:|kolonyal|0,0','0 0 0',''],[1,1,'al:|cumerkek|8,4','-4 3.6 90>3 3.6 90','ara=1.5 1.2;yavas'],[1,1,'ak:|cumkadin|4,4','-7 4 90>0 4.8 90','ara=1.4 1.2;yavas'],[2,2,'sc:Philipp Schwartz|cumerkek|1','-1.6 2.6 50','olcek=1.5'],[2,2,'rg:Reşit Galip|cumerkek|1','1.6 2.6 310','olcek=1.5'],[3,3,'pr:|cumerkek|4,4','0 1.6 0','ara=1.8 1;olcek=1.35'],[3,3,'og:|cumerkek|10,10','-3 5 180','ara=1.2 1'],[3,3,'ok:|cumkadin|8,8','3.6 5 180','ara=1.2 1'],[4,4,'gi:|cumerkek|6,3','2 3 90>7 3 90','ara=1.4 1.2;yavas'],...ZY(5)].filter(q=>!/0,0'?$/.test(q[2])),
 e:[[0,5,'duvarOsm',[[0,-5.6,0]],1.35],[1,1,'bavulg',[[-2,4.6,10],[1,4.8,-10]],.9],[2,2,'sofra',[[0,2.6,0]],1.2],[3,3,'mikroskop',[[-2.6,2.4,20]],1],[3,3,'teleskop',[[2.8,2.2,-20]],.8],[4,4,'bavulg',[[0,2.6,0]],1],[5,5,'kitap',[[0,2,0]],1.20]],zt:{0:'1932',1:'1933',2:'6 Temmuz 1933',3:'1 Ağustos 1933’ten sonra',4:'1933',5:'Bugün'},
 y:[['İsviçreli uzmanın raporu','Atatürk üniversitenin çağdaşlaşmasını ister. Profesör Malche, Darülfünun’un kitaptan ezberleten, araştırma yapmayan bir okul olduğunu yazar.','o',[0,1.6]],
  ['Kapı dışarı edilen bilginler','Aynı yıl Hitler, Yahudi ve muhalif öğretim üyelerini işten atar. Yüzlerce bilim insanı ülkesiz kalır.','k',[0,2.6]],
  ['Yedi saatlik toplantı','Zürih’te yardım derneği kuran patolog Philipp Schwartz Ankara’ya gelir. Bir günde onlarca profesör için anlaşma yapılır.','o',[0,2]],
  ['İstanbul’a sığınan bilim','Yeni üniversitenin 65 kürsü hocasından 38’i yabancıdır. Hirsch hukuk, Reichenbach felsefe, Nissen cerrahi okutur. Dersler çevirmenle yapılır.','g',[0,2]],
  ['Gidenler','Darülfünun’un 240 hocasından 157’si görevden alınır. Aralarında değerli bilginler de vardır, bu yüzden reform bugün de tartışılır.','k',[2,2]],
  ['Kalan iz','Tıp, hukuk, iktisat ve gökbilimde yeni kuşaklar yetişir. Savaştan sonra hocaların çoğu ABD’ye ya da ülkesine döner.','o',[0,1.6]]]});
/* ---------- 1938 Nâzım Hikmet ---------- */
FM('Nâzım Hikmet',{z:'avlu',orman:AG,muzik:'huzun',gece:[1,2],
 b:[[0,0,'na:Nâzım Hikmet|cumerkek|1','0 2.2 0','olcek=1.55'],[0,0,'di:|cumerkek|8,8','-3.6 5 170','ara=1.3 1'],[0,0,'dk:|cumkadin|6,6','3.8 5 190','ara=1.3 1'],[1,1,'yg:|subay|5,5','0 .8 0','ara=1.5 1;olcek=1.2'],[1,1,'n1:|cumerkek|1','0 4.4 180','olcek=1.5'],[2,2,'n2:|cumerkek|1','0 1.4 0','olcek=1.5'],[3,3,'n3:|cumerkek|1','-1.8 2.4 40','olcek=1.5'],[3,3,'ok:Orhan Kemal|cumerkek|1','0 3 350','olcek=1.4'],[3,3,'ib:İbrahim Balaban|kasketkoylu|1','2 2.4 320','olcek=1.4'],[4,4,'an:|cumkadin|8,8','0 4.8 180','ara=1.3 1'],[4,4,'ca:|cumerkek|8,4','-7 4 90>-3 4 90','ara=1.3 1'],[5,5,'n5:|cumerkek|1','0 2 0','olcek=1.5'],...ZY(6)],
 e:[[0,0,'sofra',[[1.8,2.4,0]],1.1],[2,2,'hucre',[[0,0,0]],1.05],[3,4,'hapisane',[[0,-3.4,0]],1],[4,4,'gazeted',[[-1.4,3.2,15],[1.6,3.2,-15]],1.1],[5,5,'golet',[[3,-2,0]],2],[5,5,'sandal',[[3,-2,90]],1.1],[6,6,'kitap',[[-2,1.8,12],[0,1.6,0],[2,1.8,-12]],1.05]],zt:{0:'1929–1937',1:'1938',2:'1938–1950',3:'1940–1950',4:'1949–1950',5:'1951–1963',6:'2009 ve bugün'},
 y:[['Yeni bir ses','Serbest ölçüyle yazdığı şiirler büyük yankı uyandırır. Komünist olduğunu açıkça söyler, hakkında art arda davalar açılır.','o',[0,1.8]],
  ['İki dava','Askerî öğrencilerde ve donanmada kitapları bulununca “isyana kışkırtma”dan yargılanır. Toplam 28 yıl 4 ay ceza alır.','k',[0,2.4]],
  ['Duvarların içinde','Kurtuluş Savaşı’nı anlatan Kuvâyi Milliye Destanı’nı ve Memleketimden İnsan Manzaraları’nı cezaevinde yazar.','k',[0,1]],
  ['Hapishane okulu','Bursa’da Orhan Kemal’e öykü yazmayı, köylü Balaban’a resmi öğütler. İkisi de ünlü birer sanatçı olur.','o',[0,1.8]],
  ['Özgürlük kampanyası','Annesi köprüde imza toplar. Dünyadan aydınlar destek verir. Temmuz 1950’de yasayla serbest kalır.','o',[0,2.2]],
  ['Gurbet','1951’de öldürüleceği kaygısıyla kayıkla Karadeniz’e açılır, Moskova’ya gider. Vatandaşlıktan çıkarılır, 1963’te orada ölür.','k',[1,1]],
  ['Vatandaş Nâzım','2009’da vatandaşlıktan çıkarma kararı kaldırılır. Şiirleri elliden fazla dilde okunur, okul kitaplarında yer alır.','o',[0,1.6]]]});
/* ---------- 1943 Vavilov ---------- */
FM('Vavilov',{z:'cayir',orman:AG,muzik:'huzun',gece:[2,4],
 b:[[0,0,'va:Vavilov|cumerkek|1','0 2.2 0','olcek=1.5'],[0,0,'ko:|kasketkoylu|10,5','0 5 180','ara=1.3 1.2'],[1,1,'v1:|cumerkek|1','-1.8 2.8 50','olcek=1.5'],[2,2,'ly:Lisenko|cumerkek|1','2.2 1.8 320','olcek=1.5'],[2,2,'v2:|cumerkek|1','-2.2 2.4 50','olcek=1.45'],[2,2,'ku:|cumerkek|12,12','0 5.6 180','ara=1.2 1'],[3,3,'v3:|cumerkek|1','0 1.4 0','olcek=1.5'],[4,4,'gr:|cumkadin|3,3','-3 2.6 40','ara=1.4 1;olcek=1.2'],[4,4,'g2:|cumerkek|2,2','3 2.6 320','ara=1.4 1;olcek=1.2'],...ZY(5)],
 e:[[0,0,'evHint',[],1],[0,0,'cuval',[[-2.4,2.4,0],[2.4,2.6,30],[3.4,2,60]],1.1],[1,1,'tohumr',[[2,0,-10]],1.2],[2,2,'bayrak:#b92f26',[[-5,-2,0],[0,-3,0],[5,-2,0]],1.2],[3,3,'hucre',[[0,0,0]],1.05],[4,5,'tohumr',[[0,-.4,0]],1.2],[5,5,'filiz',[[-3,2,0],[3,2,0],[-4,3,0],[4,3,0]],1.5]].filter(q=>q[3].length),zt:{0:'1916–1933',1:'1921–1940',2:'1930’lar',3:'1940–1943',4:'1941–1944',5:'Bugün'},
 y:[['Tohum avcısı','Rusya’daki kıtlıkları gören Vavilov, beş kıtada eski buğday, mısır ve patates türlerini arar. Bitkilerin nerede evcilleştirildiğini haritalar.','g',[0,2]],
  ['Dünyanın ilk büyük tohum bankası','Leningrad’daki enstitüde yüz binlerce tohum örneği saklanır. Amacı hastalığa ve soğuğa dayanıklı bitki yetiştirmektir.','o',[.4,1.6]],
  ['Yalancı bilim','Lisenko genleri reddeder, çabuk ürün sözü verir. Stalin ona inanır. Genetik “burjuva bilimi” sayılır.','k',[0,2.2]],
  ['Saratov hapishanesi','Vavilov casuslukla suçlanır, ölüm cezası hapse çevrilir. Dünyayı doyurmak isteyen bilgin 26 Ocak 1943’te hapiste açlıktan ölür.','k',[0,1]],
  ['Açlıkta bekçilik','Leningrad kuşatmasında enstitü çalışanlarından bazıları açlıktan ölür. Yanlarındaki pirinç ve buğday tohumlarına dokunmazlar.','k',[0,1.4]],
  ['Aklanan bilgin','1955’te suçsuz olduğu açıklanır. Enstitü bugün onun adını taşır, tohumları hâlâ yeni türler için kullanılır.','g',[0,1.4]]]});
/* ---------- 1948 Sabahattin Ali ---------- */
FM('Sabahattin Ali',{z:'cayir',muzik:'huzun',gece:[1,4],orman:[[-11,3,5,12,'agac',1.15],[11,3,5,12,'agac',1.15],[-7,-6,4,8,'agac',1.15],[7,-6,4,8,'agac',1.15]],
 b:[[0,0,'sa:Sabahattin Ali|cumerkek|1','0 2 0','olcek=1.5'],[0,0,'og:|kisi:cocuk|8,8','0 5 180','ara=1.3 1;olcek=1'],[1,1,'s1:|cumerkek|1','0 1.4 0','olcek=1.5'],[2,2,'s2:|cumerkek|1','-1.6 2.6 50','olcek=1.5'],[2,2,'an:Aziz Nesin|cumerkek|1','1.4 2.6 310','olcek=1.45'],[2,2,'hk:|cumerkek|10,5','0 5.6 180','ara=1.3 1.2'],[3,3,'s3:|cumerkek|1','-1 5.4 180>-.4 .6 180','olcek=1.4;yavas'],[3,3,'re:|cumerkek|1','.8 4.4 180>1.2 -.4 180','olcek=1.4;yavas'],...ZY(5)],
 e:[[1,1,'hucre',[[0,0,0]],1.05],[2,2,'gazeted',[[0,2.8,0],[-3.4,3,20],[3.4,3,-20]],1.1],[4,4,'bavulg',[[-.4,2.6,15]],1.5],[5,5,'kitap',[[-2.2,1.8,12],[0,1.5,0],[2.2,1.8,-12]],1.10]],zt:{0:'1927–1937',1:'1932–1933',2:'1946–1947',3:'31 Mart – 2 Nisan 1948',4:'1948',5:'Bugün'},
 y:[['Öğretmen yazar','Anadolu’da Almanca öğretmenliği yapar. Köylüyü, yoksulu, haksızlığı yazar. Kuyucaklı Yusuf 1937’de çıkar.','o',[0,1.6]],
  ['Sinop Cezaevi','Yöneticileri yeren bir şiir okuduğu suçlamasıyla Konya ve Sinop’ta yatar. “Aldırma Gönül” diye bestelenen şiirini Sinop’ta yazar.','k',[0,1]],
  ['Markopaşa','Aziz Nesin ve Rıfat Ilgaz’la iktidarı eleştiren mizah gazetesi Markopaşa’yı çıkarır. Gazete çok satar, art arda davalar açılır, yine hapse girer.','o',[0,2.4]],
  ['Sınıra doğru','Pasaport alamaz, gizlice Bulgaristan’a geçmeye karar verir. Yanında ona yol gösterecek Ali Ertekin vardır.','k',[0,1]],
  ['Ormanda','Kırklareli yakınlarında öldürülür, bedeni haziranda bulunur. Ertekin “millî duygularla” öldürdüğünü söyler, dört yıl ceza alır. Arkasında başkaları var mıydı, bugün de tartışılır.','k',[0,2]],
  ['En çok okunan yazar','Mezarının yeri bilinmiyor. Kürk Mantolu Madonna ise ölümünden onlarca yıl sonra Türkiye’nin en çok satan romanlarından biri oldu.','o',[0,1.6]]]});
}
