// Filmler: Cumhuriyet dönemi edebiyatı
{const{birles,B,Y,K,KON}=Maket.ic,M=Maket.model,T3=THREE,KR=(r,k=1,n=9)=>new T3.SphereGeometry(r,n,7).scale(1,k,1);
const AG=[[-12.6,5,3,6,'agac',1.05],[12.6,5,3,6,'agac',1.05]],TP=[[-11,-9,5,4.4],[0,-12,6,5],[11,-9,5,4.4]],E='cumerkek',H='cumkadin',KY='kasketkoylu',KC='koylukadin',FS='feslisivil',COC='kisi:cocuk';
let n=0;const k=(c,ad,tip,yer,say='1',o='olcek=1.5')=>[c,c,'e'+(n++)+':'+ad+'|'+tip+'|'+say,yer,o],g=(c,tip,yer='0 5 180',say='10,10',o='ara=1.3 1')=>k(c,'',tip,yer,say,o),
 ZY=(c,z=5.4)=>[g(c,E,`-4 ${z} 180`,'8,8','ara=1.2 1'),g(c,'cagdaskadin',`5 ${z} 180`,'8,8','ara=1.2 1')],KT=(c,N=3,z=1.6,b=.95)=>[c,c,'kitap',Array.from({length:N},(_,i)=>[(i-(N-1)/2)*2.3,z+Math.abs(i-(N-1)/2)*.3,-(i-(N-1)/2)*7]),b,'b',.3,.25],F=(ad,o)=>FM(ad,o);
const ev=(t,b=1.3)=>[[-6,-2,20],[0,-3.6,0],[6,-2,-20]];
Object.assign(M,{
 kursuk:()=>birles([[B(3.4,1.5,2),'#7a5632',0,.75,0],[B(3.6,.14,2.2),'#5e4226',0,1.55,0],...[-1.5,1.5].map(x=>[Y(.05,.05,3.4,6),'#6b4a2b',x,2.9,-.8]),[B(1.5,.9,.05),'#222226',-.75,4.1,-.8],[B(1.5,.9,.05),'#222226',2.2,4.1,-.8]]),
 kirpi:()=>birles([[B(3,.16,1.4),'#8a8a92',0,.1,0]]),
 duraks:()=>birles([[Y(.09,.12,3.4,7),'#2b2b30',0,1.7,0],[KR(.34),'#ffe08a',0,3.5,0],[B(2.6,.14,.7),'#7a5632',2,.7,0],[B(2.6,.7,.12),'#7a5632',2,1.2,-.34],[B(.12,.7,.6),'#2b2b30',.9,.35,0],[B(.12,.7,.6),'#2b2b30',3.1,.35,0]]),
 saatt:()=>birles([...[[-2.6,2.2,.9],[0,3.2,1.2],[2.6,2.2,.9]].flatMap(([x,y,r],i)=>[[Y(r,r,.3,22).rotateX(1.571),'#5e3a22',x,y,0],[Y(r*.86,r*.86,.1,22).rotateX(1.571),'#fbf3dc',x,y,.16],[B(.1,r*.62,.05),'#2b2b30',x+Math.sin(i*2)*r*.25,y+Math.cos(i*2)*r*.25,.25,0,0,-i*2],[B(.08,r*.8,.05),'#2b2b30',x+Math.sin(i*1.3+1)*r*.34,y+Math.cos(i*1.3+1)*r*.34,.25,0,0,-i*1.3-1],[B(.3,y-r,.3),'#6b4a2b',x,(y-r)/2,0]])]),
 gecekondu:()=>birles([[B(2,1.2,1.7),'#d9c9a0',0,.6,0],[B(2.2,.12,1.9),'#8a8a92',0,1.26,0,0,0,.06],[B(.5,.8,.08),'#3d6ea8',-.4,.4,.87],[B(.5,.4,.08),'#2a3a44',.5,.7,.87],[Y(.07,.07,.7,6),'#5a5a60',.7,1.6,-.4],[B(.7,.05,.5),'#b1542a',-.5,1.36,.2]]),
 siraok:()=>birles([...[-2.4,0,2.4].flatMap(x=>[[B(1.8,.12,.8),'#a8743a',x,1,0],[B(1.8,.12,.5),'#a8743a',x,.55,.8],[B(.12,1,.7),'#2b2b30',x-.75,.5,.1],[B(.12,1,.7),'#2b2b30',x+.75,.5,.1]])]),
 tahtak:()=>birles([[B(5,2.6,.2),'#22463a',0,2.5,0],[B(5.3,.16,.3),'#7a5632',0,1.15,.05],[B(5.3,.16,.3),'#7a5632',0,3.85,0],[B(.16,2.6,.3),'#7a5632',-2.6,2.5,0],[B(.16,2.6,.3),'#7a5632',2.6,2.5,0],[B(1.6,.08,.05),'#f4f1ea',-1,3.1,.14],[B(2.4,.08,.05),'#f4f1ea',-.6,2.6,.14],[B(1.2,.08,.05),'#f4f1ea',-1.2,2.1,.14]])});
F('Millî Mücadele\'nin rom',{z:'kuru',orman:AG,tepe:TP,b:[k(0,'Halide Edip Adıvar','carsafli','0 2.4 0','1','olcek=1.45'),g(0,FS,'-3 5 175','16,8','ara=1.1 1'),g(0,'carsafli','5 5 190','8,8','ara=1.1 1'),k(1,'Halide Onbaşı','subay','-2 2.6 40','1','olcek=1.4'),g(1,'kuvaci','3 4 250','8,4'),k(2,'Feride',H,'-1.4 2.2 20'),g(2,COC,'1 5 185','12,12','ara=1.1 1;olcek=1'),k(3,'Ahmet Celal',E,'-3 2.6 60'),g(3,KY,'3 3.4 260','8,4'),k(4,'Refik Halit Karay',E,'0 2.4 20'),...ZY(5)],
 e:[[0,0,'kursuk',[[0,0,0]],1],[1,1,'cadirMahruti',[[2,-1.6,-10],[6,-1,-30]],1.3],[1,1,'kitap',[[0,1.8,0]],.8],[2,2,'tahtak',[[0,-.6,0]],1],[3,3,'evAnadolu',ev(),1.3],[4,4,'hurmaa',[[-5,0,0],[5,-1,0]],1.3],[4,4,'evArap',[[3,-3,-10]],1.4],KT(5)],zt:{0:'23 Mayıs 1919',1:'1921–1923',2:'1922',3:'1932',4:'1922–1938',5:'Bugün'},
 y:[['Sultanahmet Mitingi','Halide Edip siyah çarşafıyla kürsüye çıkar: “Milletler dostumuz, hükûmetler düşmanımızdır.” Meydan ağlar.','o',[0,2]],
  ['Ateşten Gömlek','Ankara’ya kaçar, onbaşı rütbesiyle cephede çalışır. Kurtuluş Savaşı’nın ilk romanını savaş bitmeden yazar. Sinekli Bakkal da onundur.','o',[0,1.8]],
  ['Çalıkuşu','Reşat Nuri Güntekin’in Feride’si Anadolu köylerinde öğretmenlik yapar. Binlerce genç kız onun gibi öğretmen olmak ister.','g',[0,1.8]],
  ['Yaban','Yakup Kadri Karaosmanoğlu, kolunu savaşta yitirmiş bir aydının köyde “yaban” sayılmasını anlatır. Kiralık Konak ve Nur Baba öbür romanlarındandır.','k',[0,2]],
  ['Gurbet Hikâyeleri','Refik Halit Karay, Millî Mücadele’ye karşı çıktığı için sürülür. Halep ve Beyrut’ta vatan özlemini yazar. 1938 affıyla döner.','k',[0,1.6]],
  ['Dört büyük romancı','Dördü de bugün lise programında okunur.','o',[0,1.6]]]});
F('Mehmet Âkif Mı',{z:'kuru',orman:AG,muzik:'huzun',gece:[1,1],b:[k(0,'Mehmet Âkif',FS,'-1.6 2.6 40'),g(0,'turksivil','3 4 230','8,4'),k(1,'',FS,'0 2.4 0'),k(2,'Mehmet Âkif Ersoy',E,'-1.6 2.6 30'),g(2,'arapsivil','3 4.4 220','8,8'),k(3,'',E,'-4 3 90>0 2.6 90','1','olcek=1.5;yavas'),g(4,E,'-6 4.6 90>0 4.6 90','24,8','ara=1.1 1.2;yavas'),...ZY(5)],
 e:[[0,0,'evAnadolu',ev(),1.3],[1,1,'kandil',[[1.6,2.4,0]],1.4],[1,1,'kitap',[[-1.6,1.8,0]],.8],[2,2,'hurmaa',[[-6,-1,0],[6,-1.6,0],[0,-3,0]],1.4],[2,2,'piramit',[[-3,-6,0],[4,-7,0]],1.2],[3,3,'yandan',[[3,-2,-90]],1.1],[4,4,'bayrak:#b92f26',[[2,2,0]],1.2],KT(5)],zt:{0:'1911–1933',1:'12 Mart 1921',2:'1925–1936',3:'Haziran 1936',4:'28 Aralık 1936',5:'Bugün'},
 y:[['Baytarın gördüğü halk','Veteriner olarak köy köy gezer. Küfe, Seyfi Baba, Çanakkale Şehitlerine. Yoksulu ve savaşı konuşma diliyle, aruzla yazar.','o',[0,2]],
  ['İstiklal Marşı','Ankara’da Taceddin Dergâhı’nda yazar. Beş yüz liralık ödülü yoksul kadın ve çocuklara iş öğreten kuruma bağışlar. Kışlık paltosu bile yoktur.','o',[0,1.8]],
  ['Hilvan yılları','Mısır’da üniversitede Türkçe okutur, Kur’an çevirisi üzerinde çalışır. Çevirinin yakılmasını vasiyet ettiği anlatılır.','k',[0,1.6]],
  ['Dönüş','Siroz hastası olarak döner: “Vatanımda ölmek istiyorum” der.','k',[0,1.4]],
  ['Öğrencilerin omzunda','Cenazeye resmî tören yapılmaz. Haber duyulunca üniversiteliler bayraklarla koşar, tabutunu omuzlarında taşır.','k',[0,2.4]],
  ['Bugün','Asım’ın nesline seslenen Safahat, lise programının temel kitaplarındandır. Marşı ise hepimizin ezberindedir.','o',[0,1.6]]]});
F('Âşık Veysel',{z:'kuru',orman:AG,tepe:TP,b:[k(0,'Veysel',COC,'0 2.6 0','1','kisi;olcek=1.7'),k(0,'Babası Ahmet',KY,'-2 2 30'),k(1,'Âşık Veysel',KY,'-5 3 90>1 3 90','2,2','ara=1.4 1;olcek=1.45;yavas'),k(2,'',KY,'0 2.2 0'),g(2,COC,'0 5 180','10,10','ara=1.2 1;olcek=1'),k(3,'Neşet Ertaş',E,'-3.6 2.4 30'),k(3,'Abdurrahim Karakoç',E,'-1.2 2 10'),k(3,'Şeref Taşlıova',E,'1.2 2 350'),k(3,'Murat Çobanoğlu',E,'3.6 2.4 330'),...ZY(4)],
 e:[[0,0,'evAnadolu',ev(),1.3],[0,0,'sazb',[[1.8,2.4,-15]],.7],[1,1,'yazit',[[5,1,0]],.9],[2,2,'sazb',[[1.5,2,-15]],.75],[2,2,'agac',[[-5,1,0],[-3.6,0,0],[5,1,0],[3.8,0,0]],1.2],[3,3,'sazb',[[-2.4,1.4,0],[2.4,1.4,0]],.7],[4,4,'sazb',[[0,1.6,0]],1.2]],zt:{0:'1901–1904',1:'1933',2:'1940’lar',3:'1960’lardan beri',4:'Bugün'},
 y:[['Kararan dünya','Sivas’ın Sivrialan köyünde çiçek salgını gözlerini alır. Babası ona bir saz getirir, türküler ezberletir.','k',[0,1.8]],
  ['Üç ay yürümek','Arkadaşı İbrahim’le yalınayak Ankara’ya yürür. Destanını Atatürk’e okuyamaz ama gazetede yayımlanır, adı duyulur.','o',[.6,1.6]],
  ['Köy Enstitülerinde','Öğrencilere saz öğretir. Görmeyen elleriyle köyünde meyve bahçesi kurar.','g',[0,1.8]],
  ['Halk şiirinin yeni ustaları','Bozkırın tezenesi Neşet Ertaş, Mihriban’ın şairi Abdurrahim Karakoç, Kars’ın âşıkları Taşlıova ve Çobanoğlu geleneği sürdürür.','o',[0,1.4]],
  ['Kara Toprak','Bu türküsünde toprağı insanın en sadık dostu sayar. Uzun İnce Bir Yoldayım bütün dünyada söylenir. 2023, UNESCO’nun Âşık Veysel yılıydı.','g',[0,1.4]]]});

F('Sait Faik',{z:'kuru',deniz:(x,z)=>-z-3+Math.sin(x*.4)*.5,orman:AG,b:[k(0,'Sait Faik Abasıyanık',E,'-2 3 150'),g(0,KY,'2.6 3 200','4,4'),k(0,'','sandal','-6 -5.4 90>4 -5.4 90','2,2','ara=5 1;sabityon;olcek=.9'),k(1,'Ali','isci','-1.4 2.2 40'),k(1,'Annesi',KC,'1.6 2.2 320'),k(2,'',E,'0 3 180'),k(3,'',E,'0 2.4 0'),g(3,COC,'0 5 180','8,8','ara=1.3 1;olcek=1'),...ZY(4,5)],
 e:[[0,4,'evCumba',[[-8,0,25],[7.6,0,-25]],1.4],[1,1,'kazanu',[[.1,2,0]],.8],[2,2,'kus',[[-4,-2,0],[-1,-3,20],[2,-2.6,40],[4.4,-3.4,0]],.9],[2,2,'agac',[[-4,0,0],[4,0,0]],1.3],KT(4,2,2.2,.8)],zt:{0:'1930’lar – 1954',1:'1936',2:'1952',3:'1954’ten beri',4:'Bugün'},
 y:[['Adanın gezgini','Zengin bir tüccarın oğludur ama ticareti beceremez. Zamanını balıkçılarla geçirir, pasaportuna “yazar” yazdırmak ister.','g',[0,.6]],
  ['Semaver','Fabrika işçisi Ali’nin sabahları semaver başındaki küçük mutluluğunu ve annesinin ölümünü anlatır.','k',[0,1.8]],
  ['Son Kuşlar','Kuşlar tutulur, çimenler yolunur. Sait Faik doğanın yok oluşunu yetmiş yıl önce görmüştür.','k',[0,.4]],
  ['Darüşşafaka’ya armağan','Annesi, kitaplarının gelirini babasız çocukları okutan Darüşşafaka’ya bırakır. Her yıl adına hikâye ödülü verilir.','o',[0,1.8]],
  ['Durum hikâyesi','Olaydan çok bir anı, bir duyguyu anlatan hikâyenin bizdeki en büyük ustasıdır.','o',[0,1]]]});
F('Garip ve',{z:'avlu',orman:AG,b:[k(0,'Orhan Veli Kanık',E,'0 2.2 0'),k(0,'Oktay Rifat',E,'-2 2.6 30'),k(0,'Melih Cevdet',E,'2 2.6 330'),k(1,'Süleyman Efendi',E,'0 2 20','1','olcek=1.45'),g(1,E,'0 5.2 180','10,10'),k(2,'',E,'-1.6 2.6 150'),g(2,E,'4 4 240','4,4'),k(3,'',E,'0 2.4 20'),...ZY(4)],
 e:[[0,0,'kitap',[[0,4,0]],.8],[1,1,'gazeted',[[-3,3,15],[3,3,-15]],1.1],[2,2,'golet',[[-2,-1,0],[2,-1.4,0]],2.8],[2,2,'kulesi',[],1],[2,2,'duraks',[[-5,2,0]],1],[2,2,'kus',[[1,-1,0],[3,-2,30]],.9],[3,3,'duraks',[[1.4,2,0]],1],KT(4,2,2.2,.8)].filter(q=>q[3].length),gece:[3,3],zt:{0:'Mayıs 1941',1:'1938–1941',2:'1947',3:'Kasım 1950',4:'Bugün'},
 y:[['Lise arkadaşları','Üç arkadaş ortak kitap çıkarır. Şairanelikten, ölçüden, benzetmeden vazgeçerler: Şiir herkesin olmalıdır.','o',[0,1.8]],
  ['Nasırlı Süleyman Efendi','Kitabe-i Seng-i Mezar’da nasırından başka derdi olmayan Süleyman Efendi’yi anlatır. “Bu da şiir mi?” diye günlerce tartışılır.','g',[0,1.6]],
  ['İstanbul’u dinlemek','Gözleri kapalı, kenti sesleriyle anlatan şiiri Türkçenin en sevilen şiirlerindendir.','g',[0,.8]],
  ['Kısa bir ömür','Yaprak dergisini parasız pulsuz çıkarır, paltosunu satar. Otuz altı yaşında ölür.','k',[.6,1.6]],
  ['Herkesin şairi','Anlatamıyorum, Tahattur, Bedava. Dizeleri bugün duvarlarda, şarkılarda yaşar.','o',[0,1.4]]]});
F('Necip Fazıl',{z:'avlu',orman:AG,gece:[0,0],b:[k(0,'Necip Fazıl Kısakürek',E,'-4 3 90>1 3 90','1','olcek=1.5;yavas'),k(1,'',E,'-1.8 2.6 40'),g(1,E,'3 4.4 220','8,8'),k(2,'',E,'0 1.4 0'),k(3,'Sezai Karakoç',E,'0 1.6 0'),k(3,'Nuri Pakdil',E,'-2 2 20','1','olcek=1.4'),k(3,'Cahit Zarifoğlu',E,'2 2 340','1','olcek=1.4'),k(3,'Erdem Bayazıt',E,'-4 2.6 30','1','olcek=1.4'),k(3,'Rasim Özdenören',E,'4 2.6 330','1','olcek=1.4'),...ZY(4)],
 e:[[0,0,'duraks',[[3.4,1,0],[-5,.4,0]],1],[0,0,'evApartman',[[-7,-3,20],[0,-4.4,0],[7,-3,-20]],1.3],[1,1,'dergis',[[.4,2.6,0]],1.1],[2,2,'hucre',[[0,0,0]],1.05],[3,3,'kitap',[[0,3.8,0]],.8],KT(4)],zt:{0:'1928',1:'1943–1978',2:'1943–1961',3:'1960’tan beri',4:'Bugün'},
 y:[['Kaldırımlar','Yirmi dört yaşında yazdığı şiirle tanınır. Geceyi ve kentin yalnızlığını anlatır, “Kaldırımlar şairi” diye anılır.','k',[0,1.4]],
  ['Büyük Doğu','Yaşamı değişir, dindar ve mücadeleci bir yazar olur. Büyük Doğu dergisinde tek parti yönetimini sertçe eleştirir.','o',[0,1.8]],
  ['Mahkeme ve cezaevi','Dergi defalarca kapatılır. Yazıları yüzünden birkaç kez hapis yatar, anılarını Cinnet Mustatili’nde anlatır.','k',[0,1]],
  ['Ardından gelenler','Sezai Karakoç Diriliş’i, Nuri Pakdil Edebiyat’ı çıkarır. Maraşlı arkadaşlar Mavera dergisinde buluşur.','o',[0,1.4]],
  ['Çile','Bir Adam Yaratmak, Reis Bey ve Tohum oyunları da sahnelenir. Hem şiiri hem siyaseti bugün de tartışılır.','o',[0,1.6]]]});
F('Otuz Beş Yaş',{z:'avlu',orman:AG,b:[k(0,'Cahit Sıtkı Tarancı',E,'0 1.4 0','1','olcek=1.55'),k(0,'Attilâ İlhan',E,'-2.4 2 20','1','olcek=1.45'),k(0,'Fazıl Hüsnü Dağlarca','subay','2.4 2 340','1','olcek=1.4'),g(0,E,'0 5.2 180','10,10'),k(1,'',E,'0 2.4 20'),k(2,'Ahmet Muhip Dıranas',E,'-3.4 2.2 30'),k(2,'Behçet Necatigil',E,'-1.1 1.8 10'),k(2,'Ziya Osman Saba',E,'1.1 1.8 350'),k(2,'Asaf Hâlet Çelebi',E,'3.4 2.2 330'),k(3,'Arif Nihat Asya',E,'-1.6 2.6 40'),g(3,COC,'2 4.8 200','10,10','ara=1.2 1;olcek=1'),...ZY(4)],
 e:[[0,0,'sandik',[[0,.2,0],[-2.4,1,0],[2.4,1,0]],.8],[1,1,'agac',[[3,0,0],[5,1,0]],1.4],[1,1,'duraks',[[-3.6,1.4,0]],1],[2,2,'evCumba',ev(),1.4],[3,3,'bayrak:#b92f26',[[.6,1.4,0]],1.7],KT(4,5,1.4,.8)],zt:{0:'1946',1:'1946',2:'1940’lar',3:'5 Ocak 1940',4:'Bugün'},
 y:[['Yarışmanın üçlüsü','Tarancı, Otuz Beş Yaş’la kazanır. İkinci olan yirmi bir yaşındaki Attilâ İlhan’ın adını o güne dek kimse bilmez.','o',[0,1.6]],
  ['Yolun yarısı','Diyarbakırlı Cahit Sıtkı, yaşama sevinciyle ölüm korkusunu yan yana yazar. Kendisi kırk altı yaşında ölür.','k',[0,1.6]],
  ['Saf şiir','Dıranas Fahriye Abla’yı, Necatigil evleri ve aileyi, Saba anıları, Çelebi masalları yazar.','g',[0,1.4]],
  ['Bayrak','Edebiyat öğretmeni Arif Nihat Asya, törende okunacak şiiri bir gecede yazar. “Bayrak şairi” olarak anılır.','o',[0,1.6]],
  ['Ezberimizdeki dizeler','Dağlarca yüzden fazla kitap yazar. Attilâ İlhan’ın Ben Sana Mecburum’u en çok okunan kitaplardandır.','o',[0,1.6]]]});
F('Tanpınar',{z:'avlu',orman:AG,gece:[0,0],b:[k(0,'Ahmet Hamdi Tanpınar',E,'-1.6 2.6 150'),k(1,'Mümtaz',E,'-1.2 2.6 40'),k(1,'Nuran',H,'1.2 2.6 320'),k(2,'Hayri İrdal',E,'-4.6 2.6 40'),k(2,'Halit Ayarcı',E,'4.6 2.6 320'),g(2,E,'0 5.4 180','8,8'),k(3,'Peyami Safa',E,'-3.4 2.6 40'),k(3,'Abdülhak Şinasi Hisar',E,'3.6 2.6 320'),...ZY(4)],
 e:[[0,1,'golet',[[-2,-1.6,0],[2,-2,0]],2.8],[0,1,'evCumba',[[-6.4,-1.4,20],[6.4,-1.6,-20]],1.4],[2,2,'saatt',[[0,0,0]],1],[3,3,'mescitn',[],1],[3,3,'kitap',[[-1,1.6,10],[1.6,1.6,-10]],.9],[3,3,'konak',[[5,-3,-20]],1.1],KT(4)].filter(q=>q[3].length),zt:{0:'1901–1962',1:'1949',2:'1954 – 1961',3:'1930 ve 1941',4:'Bugün'},
 y:[['Ne içindeyim zamanın','Yahya Kemal’in öğrencisidir. Şiirinde müziği ve rüyayı arar. Beş Şehir’de Ankara, Erzurum, Konya, Bursa ve İstanbul’u anlatır.','o',[0,1]],
  ['Huzur','Mümtaz ile Nuran’ın Boğaz’daki aşkı, savaşın eşiğinde bir kentin hikâyesidir. Eski musiki bütün romana siner.','k',[0,1.6]],
  ['Saatleri Ayarlama Enstitüsü','Hiç kimseye gerekmeyen bir kurum büyüdükçe büyür. Türkçenin en zekice yergilerindendir.','g',[0,1]],
  ['Aynı kuşaktan iki ad','Peyami Safa, Dokuzuncu Hariciye Koğuşu’nda kendi hastalığını yazar. Abdülhak Şinasi Hisar, Boğaziçi’nin yitip giden yalılarını anlatır.','o',[0,1.8]],
  ['Geç gelen ün','Günlüğünde “sükût suikastı”ndan yakınır. Değeri ölümünden sonra anlaşılır, bugün en çok incelenen yazarlardandır.','o',[0,1.6]]]});
F('Yaşar Kemal',{z:'kuru',orman:AG,tepe:TP,b:[k(0,'Yaşar Kemal',E,'-1.6 2.6 40'),g(0,KY,'2.6 4.4 220','8,4'),k(1,'İnce Memed',KY,'-4 2.6 80'),k(1,'Abdi Ağa',KY,'3.4 2.2 280','1','olcek=1.6'),g(1,KY,'5.4 4 270','4,2'),k(2,'Orhan Kemal',E,'-3 2.8 40'),g(2,'isci','3 4 250','9,3'),k(3,'Kemal Tahir',E,'-2.8 2.8 40'),k(3,'','atliTimarli','2.4 2 300','2,2','ara=2 1;olcek=1.2'),...ZY(4)],
 e:[[0,0,'yazit',[[.8,2.4,0]],.5],[0,0,'evAnadolu',ev(),1.3],[1,1,'citc',[[0,0,0]],1.2],[2,2,'fabrika',[[0,-2.6,0]],1.1],[3,3,'otagKece',[[1,-3,0]],1.4],[3,3,'kitap',[[-.6,2,0]],.8],KT(4)],zt:{0:'1940’lar',1:'1955',2:'1954',3:'1967',4:'Bugün'},
 y:[['Arzuhâlci Kemal','Daktilosuyla köylülere dilekçe yazar, onların öyküsünü dinler. Cumhuriyet gazetesinde Anadolu röportajlarıyla tanınır.','o',[0,1.8]],
  ['İnce Memed','Toprağı gasbedilen köylünün çocuğu ağaya boyun eğmez. Toros söylenceleriyle modern roman birleşir.','g',[0,1.8]],
  ['Bereketli Topraklar','Orhan Kemal, Çukurova’ya çalışmaya inen üç köylüyü yazar. Fabrika işçilerini, küçük memurları, yoksul kenti onun kadar yakından anlatan azdır.','k',[0,1.4]],
  ['Devlet Ana','Kemal Tahir, Osmanlı’nın kuruluşunu Ertuğrul Gazi obasından anlatır. Esir Şehrin İnsanları da işgal İstanbul’udur.','o',[0,1.6]],
  ['Dünyanın okuduğu Anadolu','Yaşar Kemal yıllarca Nobel adayları arasında anılır. Yer Demir Gök Bakır, Yılanı Öldürseler de başlıca romanlarındandır.','o',[0,1.6]]]});
F('İkinci Yeni',{z:'avlu',orman:AG,b:[k(0,'Cemal Süreya',E,'-4 2.6 30'),k(0,'Edip Cansever',E,'-2 2 15'),k(0,'Turgut Uyar','subay','0 1.8 0','1','olcek=1.4'),k(0,'İlhan Berk',E,'2 2 345'),k(0,'Ece Ayhan',E,'4 2.6 330'),k(1,'',E,'-2.6 2.8 50'),k(1,'',H,'3 2.4 310'),k(2,'Edip Cansever',E,'-2.6 2.8 40'),k(3,'Sezai Karakoç',E,'-1.6 2.6 40'),...ZY(4)],
 e:[[1,1,'kus',[[-.4,1.4,20],[1,.6,60],[2,1.6,-20],[-1,0,90]],.9],[2,2,'sofra',[[2,2,0]],.8],[2,2,'pazar',[[-5,-1,20]],1.3],[3,3,'gulb',[[1,1.6,0],[2.4,1,0],[3.6,1.8,0]],1.2],KT(4,4,1.5,.85)],zt:{0:'1954–1958',1:'1958',2:'1954 – 1986',3:'1952',4:'Bugün'},
 y:[['Adını eleştirmen koyar','Birlikte yola çıkmazlar, ortak bildirileri yoktur. Topluluğun adını 1956’da yazar Muzaffer Erdost koyar.','o',[0,1.6]],
  ['Üvercinka','Cemal Süreya aşkı ince bir alayla, beklenmedik imgelerle yazar. Maliye müfettişidir, Papirüs dergisini çıkarır.','g',[0,1.4]],
  ['Masa da masaymış','Edip Cansever, Kapalıçarşı’da bir antikacı dükkânının üst katında yazar. Masaya kapı, ışık, bulut koyduran şiiriyle bilinir.','g',[.4,1.6]],
  ['Mona Roza','Sezai Karakoç on dokuz yaşında yazdığı bu aşk şiirini uzun yıllar kitabına almaz. Elden ele çoğaltılır, ezberlenir.','k',[.6,1.4]],
  ['Zor ama büyülü','“Anlaşılmıyor” diye eleştirildiler. Bugün gençlerin en çok paylaştığı dizeler onlarındır.','o',[0,1.6]]]});
F('Hababam',{z:'avlu',orman:AG,b:[k(0,'Rıfat Ilgaz',E,'-3.4 1 60'),g(0,'cagdas:x','0 0 0','0,0'),g(0,COC,'1 4.8 185','12,6','ara=1.5 1.5;olcek=1.15'),k(1,'Kel Mahmut',E,'-3 2 60'),g(1,COC,'2 2.6 260','6,3','ara=1.3 1.2;olcek=1.2'),k(2,'Aziz Nesin',E,'-1.8 2.6 40'),g(2,E,'3 4.6 220','8,8'),k(3,'',E,'0 1.8 0'),g(3,COC,'0 4.6 180','12,12','ara=1.2 1;olcek=1.05'),...ZY(4)].filter(q=>!/0,0$/.test(q[2])),
 e:[[0,1,'tahtak',[[0,-1.4,0]],1.1],[0,0,'siraok',[[1,3.2,0]],1],[2,2,'dergis',[[.4,2.6,0]],1.1],[3,3,'konak',[[0,-3,0]],1.3],[3,3,'agac',[[-5,-1,0],[5,-1,0]],1.3],KT(4)],zt:{0:'1940’lar',1:'1957',2:'1945–1995',3:'1973’ten beri',4:'Bugün'},
 y:[['Öğretmen Rıfat','Kastamonu Cideli şair öğretmen, Sınıf adlı şiir kitabı yüzünden hapse girer, öğretmenlikten atılır.','o',[0,2.4]],
  ['Kel Mahmut ve çetesi','Güdük Necmi, İnek Şaban, Tulum Hayri. Ezbere dayalı okulla dalga geçer ama arkadaşlığı över. Filmleriyle herkesin sınıfı olur.','g',[0,1.6]],
  ['Güldüren ve düşündüren','Aziz Nesin, Yaşar Ne Yaşar Ne Yaşamaz’da kimliği çıkarılmayan adamla bürokrasiyi alaya alır. İtalya’da iki kez Altın Palmiye alır.','g',[0,1.8]],
  ['Nesin Vakfı','Kitaplarının bütün gelirini Çatalca’da kimsesiz çocukların büyüdüğü vakfa bırakır.','o',[0,1.4]],
  ['Gülmecenin gücü','Karikatür, dergi ve filmlerle Türk mizahı hâlâ onların açtığı yoldan yürür.','o',[0,1.6]]]});
F('Keşanlı',{z:'avlu',orman:AG,gece:[0,1],b:[k(0,'Keşanlı Ali',E,'0 .6 0','1','olcek=1.35'),k(0,'Zilha',H,'1.8 .8 340','1','olcek=1.3'),g(0,E,'0 6 180','20,10','ara=1.2 1'),k(1,'Haldun Taner',E,'-3.4 3 50'),g(1,E,'3.6 3.6 250','4,4'),k(2,'IV. Murad','hakan','-1.2 .8 20','1','olcek=1.35'),k(2,'',E,'-4.6 3 50'),g(2,E,'1 6 180','16,8','ara=1.2 1'),...ZY(3)],
 e:[[0,0,'gecekondu',[[-3,-1.6,15],[3,-1.8,-15],[0,-2.4,0]],1.1],[1,1,'golgeperde',[[.4,1,-10]],1],[2,2,'perdet',[[0,-.6,0]],1.1],KT(3)],zt:{0:'31 Mart 1964',1:'1964–1986',2:'1959–1980',3:'Bugün'},
 y:[['Sineklidağ’ın kahramanı','Gecekondu mahallesi, katil sandığı Ali’yi muhtar seçer. Ali gerçeği söyleyemez. Oyun şarkılarla, doğrudan seyirciye seslenerek ilerler.','g',[0,1]],
  ['Eski gelenek, yeni oyun','Haldun Taner; Karagöz, meddah ve ortaoyununu epik tiyatroyla birleştirir. Devekuşu Kabare’yi kurar. Şişhane’ye Yağmur Yağıyordu hikâyesidir.','o',[0,1.8]],
  ['Tarih sahnede','Turan Oflazoğlu IV. Murat’ı, Güngör Dilmen Midas’ın Kulakları’nı, Recep Bilginer Yunus Emre’yi, Turgut Özakman Fehim Paşa Konağı’nı yazar.','o',[0,1]],
  ['Sahne yaşıyor','Keşanlı Ali Almanya, İngiltere, Macaristan gibi ülkelerde de oynanmış, filme ve diziye çekilmiştir.','o',[0,1.6]]]});
F('Cengiz Aytmatov',{z:'bozkir',tepe:TP,orman:[],b:[k(0,'Çocuk',COC,'-1 2.6 150','1','kisi;olcek=1.6'),k(0,'Mümin Dede',KY,'-3 2.4 120'),k(1,'Nayman Ana','koylukadin','-3.4 2.6 60'),k(1,'Mankurt','turksivil','2.4 2.2 280'),k(2,'Bahtiyar Vahabzade',E,'-3 2.4 30'),k(2,'Şehriyar',E,'0 1.8 0'),k(2,'Cengiz Dağcı',E,'3 2.4 330'),k(3,'Cengiz Aytmatov',E,'0 2.2 0'),g(3,E,'0 5.2 180','10,10'),...ZY(4)],
 e:[[0,0,'golet',[[2,-1,0],[4.6,-1.6,0]],2.8],[0,0,'yandan',[[3.4,-1.2,-90]],.55],[0,0,'geyik',[[-5.6,.4,60]],1.5],[1,1,'deve',[[4.6,1.4,90],[6,.4,90],[-5,1.6,90]],1.3],[1,1,'kus',[[0,1.6,0]],.9],[2,2,'kitap',[[-1.5,3.6,0],[1.5,3.6,0]],.8],[3,3,'cadirKece',[[-6,-2,20],[6,-2,-20]],1.4],KT(4)],zt:{0:'1970',1:'1980',2:'1954–1959',3:'1958–2008',4:'Bugün'},
 y:[['Beyaz Gemi','Issık Göl’ün kıyısında dedesiyle yaşayan çocuk, Maral Ana masalına inanır. Büyüklerin acımasızlığı masalı yıkar.','k',[0,1]],
  ['Belleği silinen insan','Efsanede tutsağın başına deve derisi geçirilir, güneşte daralan deri belleğini yok eder. Mankurt, annesini bile tanımaz.','k',[0,1.8]],
  ['Aynı özlem','Vahabzade, Gülistan’da ikiye bölünen Azerbaycan’a ağlar. Tebrizli Şehriyar Heydar Babaya Selam’ı, Kırımlı Cengiz Dağcı Onlar da İnsandı’yı yazar.','o',[0,1.6]],
  ['Dünyanın tanıdığı Kırgız','Fransız şair Aragon, Cemile için dünyanın en güzel aşk hikâyesi der. Toprak Ana, Selvi Boylum Al Yazmalım da onundur.','o',[0,1.6]],
  ['11. sınıfta Türk dünyası','Bu yazarlar yeni lise programında Türk dünyası edebiyatı başlığında okunur.','o',[0,1.6]]]});
F('Oğuz Atay',{z:'avlu',orman:AG,gece:[0,0],b:[k(0,'Oğuz Atay',E,'-1.6 2.6 40'),k(1,'Turgut Özben',E,'-2 2.6 50'),k(1,'Olric',E,'.4 3.2 330','1','olcek=1.2'),k(2,'Adalet Ağaoğlu',H,'-3 2.4 30'),k(2,'Füruzan',H,'0 1.8 0'),k(2,'Nezihe Meriç',H,'3 2.4 330'),k(3,'',E,'0 2.2 0'),...ZY(4)],
 e:[[0,0,'kopru',[],1],[0,0,'kitap',[[.8,2.4,-10]],.9],[0,0,'kandil',[[2.6,2.2,0]],1.3],[1,1,'evApartman',[[-7,-3,20],[-3,-4.4,5],[3,-4.4,-5],[7,-3,-20]],1.3],[2,2,'kitap',[[-1.5,3.6,0],[1.5,3.6,0]],.8],[3,3,'kitap',[[-3,1.4,15],[3,1.4,-15]],.9],KT(4)].filter(q=>q[3].length),zt:{0:'1968–1972',1:'1972',2:'1961–1973',3:'1977',4:'Bugün'},
 y:[['Yedi yüz sayfalık ilk roman','Oğuz Atay, mühendislik hocasıdır. Romanını büyük bir coşkuyla yazar, TRT Roman Ödülü’nü alır ama kitap az satar.','o',[0,1.8]],
  ['Olric’le konuşmak','Turgut, yitirdiği arkadaşı Selim’i ararken kendi yaşamını sorgular. Aklındaki uşak Olric’le konuşur. Ansiklopedi, şiir, oyun iç içedir.','k',[0,1.8]],
  ['Yeni kadın yazarlar','Adalet Ağaoğlu bir köy okulundan doçentliğe uzanan Aysel’i, Füruzan yatılı okul kapısındaki ana kızı, Nezihe Meriç genç kadınların dünyasını yazar.','g',[0,1.4]],
  ['“Ben buradayım sevgili okuyucum”','Bir hikâyesinde böyle seslenir. Kırk üç yaşında beyin tümöründen ölür. Tehlikeli Oyunlar ve Korkuyu Beklerken de onundur.','k',[0,1.6]],
  ['Okuyucusu geldi','Bugün Türkiye’nin en çok okunan ve en çok incelenen romanlarındandır.','o',[0,1.6]]]});
F('Bu Ülke',{z:'avlu',orman:AG,b:[k(0,'Cemil Meriç',E,'-1.2 2.4 20'),k(0,'Kızı Ümit',H,'1.2 2.8 320','1','olcek=1.35'),k(1,'Küçük Ağa','alim:#2f7a5b','-1.8 2.2 40'),k(1,'Çolak Salih','kuvaci','1.6 2.4 310','1','olcek=1.4'),g(1,KY,'0 5.2 180','8,8'),k(2,'Nurullah Ataç',E,'-2.6 2.4 40'),k(2,'Salâh Birsel',E,'2.6 2.4 320'),k(2,'Mehmet Kaplan',E,'0 1.8 0'),...ZY(3)],
 e:[[0,0,'kitap',[[-3.4,2,20],[3.6,2,-20],[0,.6,0]],1],[1,1,'evAnadolu',ev(),1.3],[2,2,'sofra',[[0,3.4,0]],.8],KT(3)],zt:{0:'1955–1987',1:'1963',2:'1940–1999',3:'Bugün'},
 y:[['Karanlıkta aydınlık','Hataylı Cemil Meriç hem Batı’yı hem Doğu’yu okur. Bu Ülke’de ideolojilere körü körüne bağlanmayı eleştirir, sağcı da solcu da onu okur.','o',[0,1.6]],
  ['Küçük Ağa','Akşehir’e Millî Mücadele’ye karşı konuşmak için gönderilen İstanbullu Hoca, gerçeği görünce saf değiştirir. Tarık Buğra kurtuluşu halkın içinden anlatır.','o',[0,1.6]],
  ['Denemenin ustaları','Ataç devrik cümleyi ve öz Türkçeyi sevdirir. Salâh Birsel, Kahveler Kitabı’nı; Mehmet Kaplan, şiir tahlillerini yazar.','g',[0,2]],
  ['Başka türlü düşünmek','Deneme, kesin yargı vermeden düşünmeyi öğretir. Bu yüzden her görüşten yazar yan yana okunur.','o',[0,1.6]]]});
F('Yahya Kemal',{z:'avlu',orman:AG,b:[k(0,'Yahya Kemal Beyatlı',FS,'-1.6 2.6 40'),g(0,'silindirli','3 3.8 250','4,4'),k(1,'',FS,'0 2.4 180'),g(1,'akinci','-8 1.6 90>1 1.6 90','12,4','ara=1.5 1.6;olcek=.95'),k(2,'Yahya Kemal',E,'0 2 180'),g(2,'turksivil','-5 4.6 150','8,8'),k(3,'',E,'-1.6 2.4 40'),g(3,E,'3 4.2 230','6,6'),...ZY(4)],
 e:[[0,0,'evMansart',[[-6,-2.4,20],[0,-4,0],[6,-2.4,-20]],1.5],[2,2,'suleymaniye',[[0,-4,0]],1.1],[3,3,'dergis',[[.4,2.6,0]],1],KT(4)],zt:{0:'1903–1912',1:'Akıncılar',2:'1957',3:'1921–1922',4:'Bugün'},
 y:[['Paris’te kendini bulmak','On sekiz yaşında Paris’e kaçar. Hocası tarihçi Albert Sorel’in derslerinde Türk tarihine merak salar.','o',[0,1.8]],
  ['“Bin atlı o gün dev gibi bir orduyu yendik”','Akıncılar’da Tuna boylarına at süren bin kişinin coşkusunu yazar. Doğduğu Üsküp artık sınırın öte yanındadır.','o',[0,1.6]],
  ['Süleymaniye’de Bayram Sabahı','Camideki kalabalıkta bütün tarihi bir arada görür. Yaşayanlarla geçmiştekiler aynı safta gibidir.','g',[0,0]],
  ['Dergâh','İşgal altındaki İstanbul’da öğrencileriyle Dergâh dergisini çıkarır, Millî Mücadele’yi destekler. Tanpınar o öğrencilerdendir.','o',[0,1.8]],
  ['Sessiz Gemi','Ölümü, limandan kalkıp dönmeyen bir gemiye benzetir. Aziz İstanbul ve Eski Şiirin Rüzgârıyle de başlıca kitaplarındandır.','k',[0,1.6]]]});
}
