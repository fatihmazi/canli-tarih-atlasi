// İslam tarihi filmleri: 624 – 632. Savaşlarda iki tarafın savaşçıları görünür. Hz. Muhammed ve dört halife figürle gösterilmez; yerlerini deve, ışık ya da sancak tutar.
FM.ask=1;
{const AR='arapsivil',YS='flama:#1f766a',MS='flama:#8f231c',KZ='devez',{sm}=Maket,MED=[['evArap',[[-7.6,-3.4,30],[-5,-6,15],[5,-6,-15],[7.6,-3.4,-30]],1.3]],MEK=[['evArap',[[-7,-5,25],[-4.4,-7,10],[4.4,-7,-10],[7,-5,-25],[-9.4,-2,50],[9.4,-2,-50]],1.3]],MT=[[-13,-9,6,4.6],[13,-9,6,4.6],[0,-15,6,5]],HR=[[-12,4,3.4,8,'hurmaa',1],[12.4,4,3.4,8,'hurmaa',1],[-10,-8,3,6,'hurmaa',1],[10,-8,3,6,'hurmaa',1]],
nur=(h,x,z,a,b,k=1)=>h.ekle('nur',[[x,z,0]],k,(i,T,y,kk)=>[y+.1+Math.sin(T*1.4)*.08,0,kk*sm(h.t[a]-.3,h.t[a]+.9,T)*(1-sm((h.t[b+1]??1e9)-.7,h.t[b+1]??1e9,T))]),KV=(a,b,yol)=>[a,b,'kas:Hz. Muhammed’in devesi|'+KZ+'|1',yol,'olcek=1'];
/* Kıble */
FM('Kıblenin',{z:'kuru',sabit:MED,orman:HR,
 b:[[0,0,`nam:|${AR}|24,8`,'0 3 180','ara=1.3 1.2'],[1,1,`na1:|${AR}|24,8`,'0 3 180','ara=1.3 1.2'],[2,2,`na2:|${AR}|24,8`,'0 -1 0','ara=1.3 1.2'],[3,3,`ver:|${AR}|12,4`,'-5 4 110>-1 4 110','ara=1.3 1.3'],[3,3,`al:|neo:#8a7a5a|12,4`,'4 4 260','ara=1.3 1.3'],[4,4,`bug:|${AR}|40,20`,'0 5 180','ara=1 1.2']],
 e:[[1,2,'mescitn',[[0,-2.6,0]],1.1],[3,3,'cuval',[[1,3,0],[1.6,4.4,0],[.6,5.4,0]],.42],[4,4,'kabe',[[0,-3,0]],1.4],[0,0,'mescit',[[0,-4,0]],1.4],[2,2,'kabe',[[3,8.4,180]],.55]].filter(q=>q[3].length),
 y:[['Kudüs’e dönülen namaz','Medine’de ilk on altı on yedi ay Müslümanlar Kudüs’e, kuzeye dönerek namaz kılar. Hz. Muhammed gönlünde Kâbe’ye dönmeyi ister.','o',[0,0]],
  ['Namazın ortasında','624’te bir mescitte namaz kılınırken Bakara suresinin 144. ayeti gelir: “Yüzünü Mescid-i Haram’a çevir.”','o',[0,1]],
  ['Saf geriye döner','Cemaat namazı bozmadan yüzünü güneye, Mekke’ye çevirir. Bu yüzden yere Mescid-i Kıbleteyn, “iki kıbleli mescit” denir.','o',[0,2]],
  ['Oruç ve zekât','Aynı yıl ramazan orucu ve zekât farz kılınır. Varlıklı olan, malının bir bölümünü yoksula vermekle yükümlü olur.','o',[0,3]],
  ['Tek yön','Bugün dünyanın her yerinde Müslümanlar aynı noktaya döner. Eski camilerin yönünü hesaplamak, astronomi ve geometriyi de geliştirmiştir.','o',[0,0]]]});
/* Bedir */
FM('Bedir Savaşı',{z:'col',savas:1,muzik:'huzun',tepe:[[-13,-4,5,2.6],[13,-9,5,2.4]],orman:[[-11,10,2.6,7,'hurmaa',.9],[11,7,2.6,6,'hurmaa',.9]],gece:[1,1],
 b:[KV(0,2,'-4 8 180'),[0,0,`mu:Müslümanlar|${YS}|15,5`,'-10 12 150>0 6 180','ara=1.5 1.6'],[0,0,'dev:|deve|4,2','-12 14 150>-7 9 180','ara=1.6 2'],[1,1,`mu1:Müslümanlar|${YS}|15,15`,'0 4 180','ara=1.3 1;duzgun'],[1,1,`me1:Mekke ordusu|${MS}|45,15`,'0 -14 0>0 -7 0','ara=1.3 1.6;duzgun'],[2,2,'hmz:Hz. Hamza|kiliclib:#2f5a8a|1','-2.6 3 180>-2.6 -.7 180','olcek=1.5;vurus'],[2,2,`ali:Hz. Ali’nin sancağı|${YS}|1`,'0 3 180>0 -.5 180','olcek=1.3'],[2,2,'ubd:Ubeyde b. Hâris|kiliclib:#8a6a2a|1','2.6 3 180>2.6 -.7 180','olcek=1.5;vurus'],[2,2,`tm:|${MS}|3,3`,'0 -6 0>0 -2.2 0','ara=2.6 1;olcek=1.2'],[2,2,`mu2:|${YS}|15,15`,'0 5 180','ara=1.3 1;duzgun'],[2,2,`me2:|${MS}|45,15`,'0 -7 0','ara=1.3 1.6;duzgun'],[3,3,`mu3:|${YS}|15,15`,'0 4 180>0 -3 180','ara=1.3 1;duzgun'],[3,3,`me3:|${MS}|45,15`,'0 -5 0>0 -17 180','ara=1.3 1.6'],[4,4,`esr:Okuma bilen esirler|arapli|4,4`,'-1 2.4 20','ara=2.2 1;olcek=1.2'],[4,4,'coc:|kisi:cocuk|20,10','0 5 180','ara=1.3 1.2;kisi']],
 e:[[0,3,'kuyu',[[3,8,0],[5.6,7,0]],1.3],[4,4,'kitap',[[-3.4,3.6,0],[0,3.6,0],[3.4,3.6,0]],.45],[4,4,'evArap',[[-4,-2,20],[0,-3,0],[4,-2,-20]],1.6]],carpis:[[2,0,-1.3,2],[3,0,-2,4]],ses:[[2,.2,'kilic',1],[2,.4,'kilic',1],[2,.6,'kilic',1],[3,.15,'nara',1.2]],zt:{1:'13 Mart 624',4:'624 sonrası'},
 y:[['Kuyular kimin elinde?','Mekkeliler, göçenlerin mallarına el koyup Şam’da satmıştır. Karşılaşma Bedir’de olur. Müslümanlar önce varıp su kuyularını tutar, bu öneri Hubab b. Münzir’den gelir.','o',[0,6]],
  ['Üç yüz kişi, bin kişi','Müslümanlar yaklaşık üç yüz kişidir, yalnız iki atları vardır. Karşılarında üç kat kalabalık bir ordu durur. Gece yağan yağmur kumu sertleştirir.','g',[0,-2]],
  ['Teke tek dövüş','Gelenek gereği önce üç kişi karşılaşır. Hz. Hamza, Hz. Ali ve Ubeyde b. Hâris öne çıkar. Hamza ile Ali kazanır, Ubeyde aldığı yaradan iki gün sonra şehit olur.','o',[0,-1]],
  ['İlk büyük zafer','Saf düzeni bozulmaz. Öğleye doğru Mekke ordusu dağılır, Ebu Cehil ölür. Küçük topluluk artık bütün Arabistan’ın tanıdığı bir güçtür.','o',[0,-2]],
  ['Özgürlüğün bedeli: on öğrenci','Yetmiş esire iyi davranılması istenir. Okuma bilen her esir, on çocuğa okuma yazma öğreterek özgür kalır.','o',[0,3]]]});
/* Uhud */
FM('Uhud Savaşı',{z:'col',savas:1,muzik:'huzun',tepe:[[-4,13,7,4.6],[6,14,6,4],[-10,4,2.8,2.2]],orman:[[13,4,2.6,6,'hurmaa',.9]],gece:[4,4],
 b:[KV(0,1,'3 8 180'),[0,1,`okc:Okçular tepesi|${YS}|5,5`,'-10 4 180','ara=.8 1;olcek=1'],[0,0,`mu:Müslümanlar|${YS}|16,8`,'1 9 180>1 5 180','ara=1.5 1.5;duzgun'],[0,0,`me:Mekke ordusu|${MS}|48,12`,'1 -15 0>1 -6 0','ara=1.4 1.6;duzgun'],[1,1,`mu1:|${YS}|16,8`,'1 4 180>1 -1 180','ara=1.5 1.5;duzgun'],[1,1,`me1:|${MS}|48,12`,'1 -5 0>1 -13 180','ara=1.4 1.6'],[2,2,`ine:|${YS}|5,5`,'-10 4 120>-4 -1 120','ara=.9 1'],[2,3,`hal:Halid b. Velid’in atlıları|atliArap:#8f231c|12,4`,'-13 -8 180>-14 3 180>-7 8 90>-3 5 110','ara=1.7 2.1;yavas'],[2,2,`mu2:|${YS}|16,8`,'1 -1 180','ara=1.5 1.5'],[3,3,`mu3:|${YS}|14,7`,'1 1 0','ara=1.4 1.5'],[3,3,`me3:|${MS}|48,12`,'1 -12 0>1 -4 0','ara=1.4 1.6'],[4,5,`mu4:|${YS}|12,6`,'1 4 0>0 8.6 0','ara=1.4 1.4'],KV(4,5,'2.6 9.4 180'),[4,4,`me4:|${MS}|48,12`,'1 -5 180>1 -15 180','ara=1.4 1.6']],
 e:[[2,2,'cuval',[[-3,-4,0],[0,-5,0],[3,-4,0]],.42]],carpis:[[1,1,-3,4],[3,0,2,4]],ates:[],ses:[[1,.2,'nara',1],[2,.5,'nal',1],[3,.2,'nara',1.1],[3,.5,'kilic',1]],zt:{0:'23 Mart 625'},
 y:[['Yerinizden ayrılmayın','Üç bin Mekkeliye karşı yedi yüz Müslüman vardır. Hz. Muhammed arkadaki geçidi elli okçuya emanet eder: “Bizi yenilmiş görseniz de yerinizi bırakmayın.”','o',[-2,3],168],
  ['Zafer çok yakın','İlk saldırıda Mekke ordusu çözülür, geri çekilmeye başlar.','o',[0,-1],192],
  ['Tepeden inenler','Okçuların çoğu savaş bitti sanır, geride kalan malları toplamak için tepeden iner. Komutanları Abdullah b. Cübeyr ve birkaç kişi kalır.','o',[-6,2],160],
  ['Arkadan gelen atlılar','Mekke atlılarının komutanı Halid b. Velid boşalan geçidi görür, dolanıp arkadan vurur. Hz. Hamza şehit olur, Hz. Muhammed yaralanır.','o',[-2,2],196],
  ['Dağın yamacında','Yetmiş kadar Müslüman şehit olur. Kalanlar Uhud’un eteğinde toparlanır. Mekkeliler Medine’ye girmeden döner.','k',[1,4],172],
  ['Uhud’un dersi','Bir savaşı kazandıran kadar kaybettiren de disiplindir. O günkü rakip Halid b. Velid, birkaç yıl sonra Müslüman olup büyük bir komutan olacaktır.','o',[0,8],188]]});
/* Reci */
FM('Recî',{z:'col',tepe:[[-9,-8,6,5],[9,-8,6,5],[0,-14,6,5]],orman:[[-12,7,3,6,'hurmaa',.9]],gece:[2,2],
 b:[[0,0,`ist:|arapli|4,4`,'2 4 250','ara=1.3 1;olcek=1.2'],[0,0,`suf:Suffe öğrencileri|${AR}|12,6`,'-3 4 90','ara=1.3 1.3'],[1,1,`yol:|${AR}|10,2`,'-14 5 90>-1 4 80','ara=1.2 1.4;yavas'],[1,2,'dev:|deve|3,1','-16 7 90>-3 6 80','ara=1 2.4;yavas'],[2,2,`yo2:|${AR}|10,5`,'0 4 0','ara=1.3 1.2'],[2,2,'pus:|arapli|30,10','0 -5 0>0 -.6 0','ara=1.3 1.3'],[3,3,`hub:Hubeyb b. Adiy|${AR}|1`,'0 2 0','olcek=1.6'],[3,3,'mek:|arapli|12,12','0 5 180','ara=1.3 1'],[4,4,`ogr:|${AR}|20,10`,'0 5 180','ara=1.3 1.3']],
 e:[[0,0,'mescitn',[[-3,-2.4,0]],.9],[4,4,'mescitn',[[0,-2.4,0]],1.1],[4,4,'kitap',[[0,3,0]],.7]],ses:[[2,.3,'nara',1]],
 y:[['Öğretmen isteyen kabileler','Uhud’dan sonra bazı kabileler gelir: “Müslüman olduk, bize dini öğretecek kişiler gönderin.” Suffe’nin en iyi öğrencileri yola çıkar.','o',[0,2]],
  ['Güvenle çıkılan yol','Recî’ye on kişi, Bi’r-i Maune’ye yetmiş kadar öğretmen gider. Yanlarında savaş hazırlığı yoktur.','o',[0,4]],
  ['Pusu','Su başlarında çevreleri sarılır. Recî’de ve Bi’r-i Maune’de neredeyse hepsi öldürülür.','o',[0,1]],
  ['Son iki rekât','Hubeyb Mekkelilere satılır. Öldürülmeden önce iki rekât namaz kılar. Arkadaşı Zeyd b. Desine, “Peygamberin senin yerinde olsun ister miydin?” sorusuna “Ayağına diken batmasını bile istemem” der.','o',[0,2]],
  ['Susmayan okul','Medine derin bir yasa girer. Hz. Muhammed bir ay kadar sabah namazlarında bu ihaneti yapan kabilelere beddua eder. Öğretmen gönderme işi yine de durmaz.','o',[0,2]]]});
/* Hendek */
{const hen=(x,z)=>1.5-Math.abs(z+1.4+Math.sin(x*.35)*.7);
FM('Hendek Savaşı',{z:'kuru',savas:1,muzik:'huzun',boya:(x,z)=>hen(x,z)>0?'#5b452c':hen(x,z)>-.5?'#c9a86c':0,tepe:[[-15,1,4,2.6],[15,1,4,2.6]],orman:[[-11,12,2.6,6,'hurmaa',.9],[11,12,2.6,6,'hurmaa',.9]],sabit:[['evArap',[[-5,9,0],[-2,10.4,0],[1.6,9.6,0],[5,9.4,0],[-3.6,12.6,0],[3,12.6,0]],1.3]],gece:[2,3],
 b:[[0,0,`sel:Selman-ı Farisi|${AR}|1`,'-2 4 150','olcek=1.6'],[0,0,`din:|${AR}|12,6`,'3 4.6 210','ara=1.3 1.3'],[1,1,`kaz:|neo:#c9b48a:#2b1a12:c|40,20`,'0 -.2 180','ara=1.1 1.3;vurus'],[1,1,`ka2:|neo:#a8875a:#2b1a12:c|20,20`,'0 -3 0','ara=1.1 1;vurus'],[2,3,`mu:Müslümanlar|${YS}|20,20`,'0 3 180','ara=1.2 1;duzgun'],KV(2,3,'0 5.6 180'),[2,2,`me:Mekke ve müttefikleri|${MS}|60,20`,'0 -17 0>0 -7 0','ara=1.3 1.6;duzgun'],[3,3,`me2:|${MS}|60,20`,'0 -7 0','ara=1.3 1.6;duzgun'],[4,4,`me3:|${MS}|48,16`,'0 -8 180>0 -20 180','ara=1.3 1.6'],[4,4,`mu2:|${YS}|20,20`,'0 3 180','ara=1.2 1;duzgun']],
 e:[[3,3,'cadirKara',[[-6,-10,0],[0,-11,0],[6,-10,0]],1.3]],ses:[[3,.3,'ok',1],[3,.5,'ok',1],[4,.2,'nara',.7]],ates:[[2,'mu>me',3,.05]].map(q=>[3,'mu>me2',3,.05]),ritim:[[1,'cekic',.35,.45]],zt:{4:'627'},
 y:[['İran’dan gelen öneri','On bin kişilik bir ordunun geldiği duyulur. Selman-ı Farisi “Bizde düşman çoksa hendek kazılır” der. Arabistan’da bu yöntem bilinmemektedir.','o',[0,4]],
  ['Açlıkla kazılan toprak','Yaklaşık üç bin kişi kilometrelerce hendeği iki hafta kadar sürede kazar. Hz. Muhammed de toprak taşır, açlıktan karnına taş bağlar.','o',[0,-1]],
  ['Duran atlar','Müttefik ordu hendeğin önünde şaşırıp kalır. Atlar atlayamaz. Kuşatma bir aya yakın sürer.','g',[0,-2]],
  ['Soğuk geceler','Oklar karşılıklı uçar. Nuaym b. Mesud iki tarafın arasına güvensizlik sokar, müttefikler birbirinden kuşkulanır.','o',[0,-2]],
  ['Fırtına','Şiddetli bir rüzgâr çadırları söker, ateşleri söndürür. Kuşatmacılar dağılır. Bu, Müslümanların Medine’deki son savunma savaşıdır.','o',[0,-4]]],
 ek(s,S,h){for(let T=h.t[4]-1;T<S-1;T+=.035)s.ekle('duman',{t:T,o:1.6,x:-16+Maket.rnd()*6,y:.6+Maket.rnd()*2,z:-3-Maket.rnd()*13,vx:13,vy:.3,r:.5,toz:1})}})}
/* Hudeybiye */
FM('Hudeybiye Antlaşması',{z:'col',tepe:MT,orman:[[9,4,2.6,5,'agac',1]],
 b:[KV(0,1,'-4 5 150'),[0,0,`hac:|${AR}|40,10`,'-8 10 120>0 5 160','ara=1.2 1.3'],[0,0,'kur:|koyun|12,6','8 8 250','ara=1.3 1.3'],[1,1,`eng:Mekke atlıları|atliArap|12,6`,'2 -7 0>1 -2 0','ara=1.6 1.8'],[1,1,`ha1:|${AR}|40,20`,'0 5.4 180','ara=1.1 1.2'],[2,2,`biat:|${AR}|40,10`,'1 6 180','ara=1.2 1.2'],[3,3,'suh:Süheyl b. Amr|arapli|1','2.4 2.4 280','olcek=1.6'],[3,3,'yaz:|katip:#d9d2c0|1','0 3.4 180','olcek=1.3'],[3,3,`ta:|${AR}|12,6`,'-4 5 130','ara=1.3 1.3'],[4,4,`cog:|${AR}|60,20`,'0 5 180','ara=1.05 1.2']],
 e:[[0,1,'kabe',[[0,-9,0]],.7],[2,2,'agac',[[1,1,0]],2],[3,3,'masa',[[0,1.6,0]],1.2],[3,3,'mektup',[[-1.8,.6,20]],1.3,'d',1.6],[4,4,'kabe',[[0,-4,0]],1.2]],ses:[[2,.5,'nara',.5],[3,.6,'muhur',.9]],zt:{4:'629–630'},
 y:[['Savaşmak için değil','Bin dört yüz Müslüman umre yapmak için ihram giyip yola çıkar. Yanlarında kurbanlıklar vardır, yalnız yolcu kılıcı taşırlar.','o',[-1,3]],
  ['Yol kesilir','Mekkeliler atlılarını gönderip şehre girmelerine izin vermez. Hudeybiye’de beklenir, elçiler gidip gelir.','o',[0,1]],
  ['Ağacın altındaki söz','Elçi olarak giden Hz. Osman gecikince öldürüldüğü sanılır. Müslümanlar bir ağacın altında ayrılmama sözü verir: Rıdvan Biatı.','o',[0,3]],
  ['Ağır görünen koşullar','On yıl savaş olmayacak, bu yıl Kâbe’ye girilmeyecek, Mekke’den kaçan geri verilecektir. Birçok Müslüman üzülür, bunu yenilgi sayar.','o',[0,2]],
  ['Barışın kazandırdığı','Kur’an bunu “apaçık bir fetih” diye anar. İki yıllık barışta Müslüman olanların sayısı, önceki on sekiz yıldan fazladır.','o',[0,1]]],
 ek(s,S,h){nur(h,1,3,2,2,1.1);nur(h,-1.8,2.4,3,3,1)}});
/* Mektuplar */
FM("İslam'a davet",{z:'avlu',sabit:[],
 b:[[0,0,'yaz:|katip:#d9d2c0|4,4','0 3 180','ara=1.8 1;olcek=1.25'],[0,0,`elc:Elçiler|atliArap|4,4`,'0 6.6 180','ara=2.4 1'],[1,1,'her:Herakleios|togali:#7b2d8b|1','0 .6 0','olcek=1.7'],[1,1,`dih:Dihye|${AR}|1`,'-2 4 150','olcek=1.45'],[1,1,'ask:|bizansli|10,10','0 -2.4 0','ara=1.5 1'],[2,2,'hus:II. Hüsrev|krali|1','0 .6 0','olcek=1.7'],[2,2,`abd:|${AR}|1`,'-2 4 150','olcek=1.45'],[2,2,'per:|persli|10,10','0 -2.4 0','ara=1.5 1'],[3,3,'muk:Mukavkıs|misirsivil|1','0 .6 0','olcek=1.65'],[3,3,`hat:|${AR}|1`,'-2 4 150','olcek=1.45'],[4,4,'nec:Necaşi|krali:#6b4a8a|1','0 .6 0','olcek=1.65'],[4,4,`amr:|${AR}|1`,'-2 4 150','olcek=1.45'],[5,5,`don:|atliArap|6,3`,'-10 5 90>6 5 90','ara=2 2;yavas']],
 e:[[0,0,'masa',[[0,1,0]],1.3],[0,0,'mektup',[[-3,1,30],[3,1,-30]],1,'d',1],[1,4,'htaht',[[0,-.6,0]],1],[1,4,'mektup',[[3.6,1.4,-25]],.75,'d',1.6],[1,1,'kiliseBizans',[[-6,-4,20]],1.3],[2,2,'dikme',[[-5,-2,0],[5,-2,0],[-7,1,0],[7,1,0]],1.4],[3,3,'piramit',[[-6,-5,0]],1.3],[3,3,'altinyig',[[4,3,0]],.7],[4,4,'dikme',[[-5,-3,0],[5,-3,0]],1.5],[5,5,'mescitn',[[0,-3,0]],1.1]],ses:[[0,.6,'muhur',1],[2,.5,'yikim',.3]],
 y:[['Mühürlü mektuplar','Hudeybiye barışından sonra hükümdarlara elçiler yollanır. “Muhammed Resulullah” yazılı gümüş bir mühür yapılır, çünkü krallar mühürsüz mektup okumaz.','o',[0,3]],
  ['Herakleios dinler','Bizans imparatoru mektubu saygıyla alır. O sırada bölgede bulunan Ebu Süfyan’ı çağırıp sorular sorar. İlgi duyar ama tahtını düşünür.','o',[0,2]],
  ['Hüsrev yırtar','Sasani hükümdarı, adı kendisinden önce yazıldığı için öfkelenir ve mektubu parçalar. Aynı yıl oğlu tarafından tahttan indirilir.','o',[0,2]],
  ['Mukavkıs armağan yollar','Mısır yöneticisi elçiyi nazikçe ağırlar, armağanlar gönderir ama inanmaz.','o',[0,2]],
  ['Necaşi kabul eder','Habeş kralı daha önce de Müslümanları korumuştur. İslam kaynaklarına göre daveti kabul eder.','o',[0,2]],
  ['Arabistan’dan dünyaya','Bu mektuplar İslam’ın yalnız Araplara değil bütün insanlara seslendiğini gösterir. Mektuplardan biri olduğu kabul edilen bir örnek Topkapı Sarayı’ndadır.','o',[0,1]]]});
/* Hayber */
FM("Hayber'in",{z:'kuru',savas:1,muzik:'huzun',tepe:[[0,-6,5.4,3.4],[-10,-8,4,2.8],[10,-8,4,2.8]],orman:[[-12,5,3.4,11,'hurmaa',1],[12,5,3.4,11,'hurmaa',1],[-6,11,3,7,'hurmaa',1]],
 b:[[0,1,`mu:Müslümanlar|${YS}|24,12`,'0 13 180>0 7 180','ara=1.3 1.4;duzgun'],KV(0,2,'4 8 180'),[0,1,'sav:|flama:#6d4b8d|8,8','0 -3 0','ara=1 1'],[2,2,`san:Hz. Ali’ye verilen sancak|${YS}|1`,'0 6 180>0 -1 180','olcek=1.9'],[2,2,`mu2:|${YS}|24,12`,'0 7 180>0 2 180','ara=1.3 1.4;duzgun'],[3,3,'cif:|neo:#8a7a5a:#2b1a12:c|12,6','0 5 180','ara=1.7 1.5;vurus'],[4,4,`krv:|deve|8,1`,'-16 6 90>8 6 90','ara=1 2.4;yavas']],
 e:[[-1,4,'hisarKerpic',[[0,-6,0]],1.2],[-1,4,'kuleArap',[[-9.4,-7],[9.4,-7]],1.4],[3,3,'cuval',[[-4,2,0],[-3,2.6,0],[3,2,0],[4,2.6,0]],.42],[3,3,'terazi',[[0,1.6,0]],1.4]],ates:[[1,'mu>sav',1,.06]],ses:[[2,.3,'nara',1],[2,.6,'yikim',1]],
 y:[['Hurmalıkların ortasındaki kaleler','Medine’nin yaklaşık 150 kilometre kuzeyinde, Yahudilerin yaşadığı güçlü kaleler vardır. Hendek’teki ittifakta bu bölgenin de payı olmuştur.','g',[0,-1]],
  ['Uzayan kuşatma','Kaleler birer birer alınır, ama en sağlamı Kamus günlerce dayanır.','o',[0,0]],
  ['Sancak Hz. Ali’de','Hz. Muhammed “Yarın sancağı Allah’ı seven ve Allah’ın sevdiği birine vereceğim” der. Ertesi gün Hz. Ali’ye verir, kale alınır.','o',[0,0]],
  ['Toprakta kalan halk','Yahudi çiftçiler yurtlarında kalır. Ürünün yarısını vergi olarak verir, inançlarını sürdürürler.','o',[0,3]],
  ['Açılan yol','Şam ticaret yolu güvenli olur. Aynı günlerde Habeşistan’daki Müslümanlar da yıllar sonra geri döner.','k',[0,2]]]});
/* Mute */
FM('Mute Savaşı',{z:'col',savas:1,muzik:'huzun',tepe:[[-13,-8,5,3],[13,-9,5,3]],orman:[[-12,8,2.6,6,'hurmaa',.9]],gece:[3,3],
 b:[[0,0,`mu:Müslümanlar|${YS}|15,5`,'-14 8 110>-2 4 150','ara=1.4 1.5'],[1,2,'bz:Bizans ve Gassani ordusu|flama:#6d4b8d|96,24','0 -15 0>0 -6 0','ara=1.1 1.4;duzgun'],[1,2,`mu1:|${YS}|15,15`,'0 3.4 180','ara=1.3 1;duzgun'],[2,2,`uc:Zeyd, Cafer, Abdullah|${YS}|3,3`,'0 2 180>0 -.6 180','ara=2.4 1;olcek=1.4'],[3,3,`hl:|${YS}|30,6`,'-12 9 90>0 5 120','ara=1.3 1.5;yavas'],[3,3,'bz2:|flama:#6d4b8d|96,24','0 -7 0','ara=1.1 1.4;duzgun'],[4,4,`don:Halid b. Velid|${YS}|15,5`,'0 4 180>-3 14 20','ara=1.4 1.5'],[4,4,'bz3:|flama:#6d4b8d|96,24','0 -8 0','ara=1.1 1.4;duzgun']],
 carpis:[[2,0,-2,4]],ses:[[1,.3,'davul',1],[2,.3,'kilic',1],[2,.5,'nara',1],[3,.5,'nal',1]],
 y:[['Öldürülen elçi','Busra’ya giden İslam elçisi, Bizans’a bağlı Gassani valisi tarafından öldürülür. Elçiye dokunmak her yerde savaş nedenidir. Üç bin kişi kuzeye yürür.','o',[-2,4]],
  ['Çok kalabalık bir ordu','Ürdün’deki Mute’de karşılarına Bizans ve bağlı Araplardan oluşan, kat kat büyük bir ordu çıkar. Kaynaklarda verilen yüz bin sayısı abartılı olabilir.','g',[0,-3]],
  ['Elden ele geçen sancak','Zeyd b. Hârise düşünce sancağı Cafer, o da düşünce Abdullah b. Revaha alır. Üçü de şehit olur. Hz. Muhammed haberi Medine’de gözyaşıyla verir.','o',[0,0]],
  ['Halid’in hilesi','Askerler komutan olarak Halid b. Velid’i seçer. Gece sağ kanadı sola, arkayı öne alır. Sabah yeni yüzler gören Bizanslılar yardım geldiğini sanır.','o',[-2,3]],
  ['Allah’ın kılıcı','Ordu büyük kayıp vermeden geri çekilir. Halid b. Velid bu ustalığı nedeniyle Seyfullah, “Allah’ın kılıcı” diye anılır.','o',[-1,4]]]});
/* Mekke'nin fethi */
FM("Mekke'nin Fethi",{z:'kuru',tepe:[[-13,-9,5.6,4.4],[13,-9,5.6,4.4],[0,-15,6,4]],sabit:[['evArap',[[-6,-5,25],[-3,-8,10],[3,-8,-10],[6,-5,-25],[-8,-1,60],[8,-1,-60]],1.3]],gece:[0,0],savas:0,
 b:[[0,0,'ebs:Ebu Süfyan|arapli|1','0 4 180','olcek=1.5'],[1,1,`ka1:|${YS}|15,3`,'-15 3 90>-6 3 90','ara=1.3 1.4;duzgun'],[1,1,`ka2:|${YS}|15,3`,'15 3 270>6 3 270','ara=1.3 1.4;duzgun'],[1,1,`ka3:|${YS}|15,5`,'0 16 180>0 8 180','ara=1.3 1.4;duzgun'],[1,2,'kas:Hz. Muhammed’in devesi|devez|1','2 13 180>2 5 180','olcek=1.05'],[2,2,`hal:|${AR}|30,10`,'-5 5 130','ara=1.1 1.2'],[3,3,`mek:Mekkeliler|arapli|40,20`,'0 5 180','ara=1.1 1.2'],[4,4,`bil:Bilal-i Habeşi|neo:#e9e2d0:#1c1410|1`,'2.4 0 0','olcek=1.45'],[4,4,`nam:|${AR}|50,10`,'0 7 180','ara=1.2 1.2']],
 e:[[-1,4,'kabe',[[0,-2.6,0]],1.4],[0,1,'puth',[[-3.4,-1,10],[3.4,-1,-10],[-2.6,1.4,20],[2.6,1.4,-20]],1,'b'],[2,2,'tas:#a08c6c',[[-3.4,-1,10],[3.4,-1,-10],[-2.6,1.4,20],[2.6,1.4,-20]],.9]],ses:[[1,.2,'davul',.7],[2,.15,'yikim',.9],[3,.6,'nara',.7]],tozu:[[2,-3,0,0,2],[2,3,0,.3,2]],zt:{1:'11 Ocak 630'},
 y:[['On bin ateş','Mekke’ye bağlı bir kabile Hudeybiye barışını bozar. On bin kişilik ordu sessizce yaklaşır. Gece her asker ayrı ateş yakar, dağlar yıldız gibi parlar.','g',[0,0]],
  ['Dört koldan giriş','“Evinde oturana, silahını bırakana, Kâbe’ye sığınana dokunulmayacak” diye duyurulur. Güneydeki kısa çatışma dışında kan dökülmez.','k',[0,2]],
  ['Putlar devrilir','Kâbe’deki üç yüz altmış kadar put kaldırılır. “Hak geldi, batıl yok oldu” ayeti okunur.','o',[0,0]],
  ['“Bugün size kınama yok”','Yıllarca işkence edenler karşısında bekler. “Gidin, hepiniz özgürsünüz” denir. Birkaç kişi dışında herkes bağışlanır.','o',[0,2]],
  ['Kâbe’de ezan','Eskiden köle olduğu için ezilen Bilal, Kâbe’nin yanında ezan okur. Mekke halkının çoğu Müslüman olur.','o',[1,2]]],
 ek(s,S,h){for(let i=0;i<30;i++){const q=[[-12,-9],[12,-9],[-5,-13],[5,-13]][i%4],x=q[0]+(Maket.rnd()-.5)*7,z=q[1]+(Maket.rnd()-.5)*7;if(Math.hypot(x,z)<17)h.ates(s,x,z,-.5,h.t[1]-.4,1.1)}nur(h,0,1.4,3,3,1.5)}});
/* Huneyn */
FM('Huneyn',{z:'kuru',savas:1,muzik:'huzun',tepe:[[-8,-5,5.4,5],[8,-5,5.4,5],[-12,2,4,3],[12,2,4,3],[0,-15,5,4]],gece:[0,0],
 b:[[0,0,`mu:Müslümanlar|${YS}|48,6`,'0 16 180>0 5 180','ara=1.2 1.4'],[1,1,'pus:Hevazin okçuları|flama:#8a5a2a|16,8','-5.4 -2 100','ara=1 1.3'],[1,1,'pu2:|flama:#8a5a2a|16,8','5.4 -2 260','ara=1 1.3'],[1,1,`mu1:|${YS}|48,6`,'0 2 180>0 15 20','ara=1.3 1.4'],[1,3,'kas:Hz. Muhammed’in devesi|devez|1','0 3 180','olcek=1.1'],[2,3,`mu2:|${YS}|48,8`,'0 14 180>0 6 180','ara=1.2 1.3'],[3,3,'hev:|flama:#8a5a2a|24,8','0 -3 180>0 -14 180','ara=1.3 1.4'],[4,4,`kus:|${YS}|30,10`,'0 9 180','ara=1.2 1.3'],[5,5,`esr:|${AR}|40,10`,'0 6 180','ara=1.2 1.3'],[5,5,'koy:|koyun|20,5','-7 9 60','ara=1.1 1.1']],
 e:[[4,4,'surKerpic',[[-5,1,0],[-2.4,1,0],[2.4,1,0],[5,1,0]],1.4],[4,4,'kuleKerpic',[[0,1],[-6.6,1],[6.6,1]],1.5],[4,4,'mancinik',[[-4,7,180],[4,7,180]],1]],ates:[[1,'pus>mu1',1,.06],[1,'pu2>mu1',1,.06]],ses:[[1,.1,'nara',1],[2,.3,'nara',1.1],[4,.5,'top',.5]],zt:{},
 y:[['Kalabalığa güvenmek','Fetihten sonra Hevazin ve Sakif kabileleri birleşir. On iki bin kişilik ordu yola çıkınca “Bugün az olduğumuz için yenilmeyiz” diyenler olur.','o',[0,6]],
  ['Vadideki pusu','Sabahın karanlığında dar Huneyn vadisine girilir. İki yandan ok yağar. Öndekiler kaçınca ordu dağılır.','o',[0,3]],
  ['Yerinden ayrılmayan','Hz. Muhammed yanındaki az kişiyle kalır. Amcası Abbas gür sesiyle seslenir: “Ey ağacın altında söz verenler!” Askerler geri döner.','o',[0,5]],
  ['Yenilgiden zafere','Toparlanan ordu kısa sürede kazanır. Kur’an bu günü, sayıya güvenmenin yanlışlığına örnek gösterir.','o',[0,0]],
  ['Taif surları','Kaçanlar Taif’e sığınır. Mancınık kullanılır ama şehir alınmadan kuşatma kaldırılır. Taifliler bir yıl sonra kendileri gelir.','o',[0,3]],
  ['Serbest bırakılan altı bin esir','Hevazinliler af isteyince binlerce esir karşılıksız geri verilir. Aralarında Hz. Muhammed’in süt kardeşi Şeyma da vardır.','o',[0,4]]]});
/* Tebük */
FM('Tebük',{z:'col',tepe:[[-13,-8,5,3],[13,-9,5,3]],orman:[[9,-5,3,9,'hurmaa',1],[11,0,2.4,5,'hurmaa',1]],
 b:[[0,0,`bag:|${AR}|24,8`,'0 5.4 180','ara=1.3 1.3'],[1,1,`yur:Zorluk ordusu|${YS}|40,4`,'-16 5 90>6 4 90','ara=1.2 1.4;yavas'],[1,1,'dev:|deve|8,1','-18 8 90>5 7.6 90','ara=1 2.4;yavas'],[2,2,`kmp:|${YS}|30,10`,'0 6 180','ara=1.3 1.3'],[3,3,'kom:|bizsivil|4,4','3 3.6 250','ara=1.3 1;olcek=1.2'],[3,3,`mus:|${AR}|12,6`,'-4 5 130','ara=1.3 1.3'],[4,4,`kab:Kâ’b b. Mâlik|${AR}|1`,'0 2.6 0','olcek=1.55'],[4,4,`top:|${AR}|20,10`,'0 6 180','ara=1.3 1.3'],[0,2,'kas:Hz. Muhammed’in devesi|devez|1','4 2 90','olcek=1.05']],
 e:[[0,0,'altinyig',[[-1.4,2,0],[1.4,2,0]],.8],[0,0,'cuval',[[-3,2.4,0],[3,2.4,0],[0,1.4,0]],.42],[2,2,'cadirKara',[[-5,-1,20],[0,-2.4,0],[5,-1,-20]],1.4],[2,3,'kuyu',[[7,1,0]],1.3],[3,3,'masa',[[-.4,2,0]],1.1],[3,3,'mektup',[[-2,1,20]],1.1,'d',1],[4,4,'mescitn',[[0,-3,0]],1.1]],
 y:[['Herkesin verdiği ordu','Bizans’ın saldırı hazırlığında olduğu duyulur. Hava çok sıcaktır, kıtlık vardır. Hz. Osman’ın ordunun üçte birini donattığı aktarılır, Hz. Ebubekir bütün malını getirir.','o',[0,3]],
  ['Yedi yüz kilometre','Otuz bin kişi yola çıkar. Birkaç kişi bir deveye sırayla biner, susuzluk çekilir. Bu yüzden “zorluk ordusu” denir.','k',[0,4]],
  ['Gelmeyen düşman','Tebük’te yirmi gün kadar beklenir, Bizans ordusu görünmez. Savaş olmaz.','o',[1,2]],
  ['Antlaşmalar','Çevredeki Hristiyan ve Yahudi topluluklar gelip antlaşma yapar. Vergi verir, can ve inanç güvencesi alırlar.','o',[0,2]],
  ['Doğruyu söyleyen üç kişi','Sefere katılmayanlardan çoğu bahane uydurur. Kâ’b b. Mâlik ve iki arkadaşı “Özrümüz yoktu” der. Elli gün yalnız bırakılır, sonra bağışlandıkları bildirilir.','o',[0,2]]]});
/* Heyetler */
FM('Heyetler',{z:'kuru',sabit:MED,orman:HR,
 b:[[0,0,`h1:|${AR}|12,4`,'-12 7 90>-4 4 130','ara=1.2 1.3'],[0,0,'h2:|arapli|12,4','12 7 270>4 4 230','ara=1.2 1.3'],[0,0,'dev:|deve|4,1','-14 9 90>-3 8 90','ara=1 2.4'],[1,1,'nec:Necranlı Hristiyanlar|papaz|12,6','4 9 200>0 4 180','ara=1.3 1.3'],[2,2,'ne2:|papaz|12,6','0 3 90','ara=1.3 1.3'],[2,2,`mus:|${AR}|12,6`,'0 7.6 180','ara=1.3 1.3'],[3,3,'ne3:|papaz|4,4','2.4 3.6 270','ara=1.2 1;olcek=1.2'],[3,3,`ya:|katip:#d9d2c0|1`,'-.6 4 150','olcek=1.3'],[4,4,`mua:Muaz b. Cebel|${AR}|1`,'-2 4 90>6 5 90','olcek=1.55'],[4,4,'de2:|deve|1','-4 5.4 90>4 6.4 90','olcek=1'],[4,4,`hal:|${AR}|12,6`,'-3 7 150','ara=1.3 1.3']],
 e:[[-1,4,'mescitn',[[0,-3,0]],1.1],[3,3,'masa',[[0,2,0]],1.1],[3,3,'mektup',[[-2.4,2.4,20]],1.2,'d',1.2]],
 y:[['Kapıda bekleyen kabileler','Mekke’nin fethinden sonra Arabistan’ın her yanından temsilciler gelir. 631’e Senetü’l-vüfud, “heyetler yılı” denir.','o',[0,2]],
  ['Necran’dan gelen konuklar','Yemen’e yakın Necran’dan altmış kadar Hristiyan gelir. Aralarında din adamları ve bilginler vardır.','o',[0,2]],
  ['Mescitte Hristiyan ibadeti','İbadet vakti gelince Mescid-i Nebi’de doğuya dönüp kendi dualarını ederler. Engel olmak isteyenlere “Bırakın” denir.','o',[0,2]],
  ['Yazılı güvence','Hz. İsa hakkında tartışırlar, anlaşamazlar. Yine de antlaşma yapılır: Canları, malları ve kiliseleri güvencededir, din adamları yerinde kalır.','o',[0,2]],
  ['Öğretmen valiler','Yemen’e gönderilen Muaz b. Cebel’e şu öğüt verilir: “Kolaylaştırın, zorlaştırmayın. Müjdeleyin, nefret ettirmeyin.”','o',[2,4]]],
 ek(s,S,h){nur(h,-2,1.6,1,1,1);nur(h,-2.6,2,4,4,1)}});
/* Veda */
FM('Veda Haccı',{z:'kuru',tepe:[[0,-8,5,4],[-13,-9,5,3.4],[13,-9,5,3.4]],savas:0,
 b:[[0,0,`yol:|${AR}|60,6`,'-15 7 90>3 5 90','ara=1.1 1.3;yavas'],[0,0,'dev:|deve|8,1','-18 10 90>1 9 90','ara=1 2.4;yavas'],[1,1,`tav:|${AR}|40,20`,'0 5 180','ara=1 1.2'],[2,4,`hal:|${AR}|96,24`,'0 7 180','ara=1 1.2'],[2,4,`te1:Sözü uzağa aktaranlar|${AR}|2,2`,'0 3 0','ara=12 1;olcek=1.3'],[5,5,`do:|${AR}|40,10`,'0 5 180>-3 12 20','ara=1.2 1.3']],
 e:[[1,1,'kabe',[[0,-2.4,0]],1.4],[2,4,'devez',[[0,-5.6,0]],1.3],[3,3,'terazi',[[5,1,-20]],1.3],[5,5,'dikme',[[0,-8,0]],1.2]],zt:{2:'Mart 632'},
 y:[['İlk ve son hac','632’de hacca gideceği duyulunca yüz bini aşkın kişi toplanır. Herkes aynı beyaz giysiyi giyer, zengin ile yoksul ayırt edilemez.','k',[0,3]],
  ['Hac böyle yapılır','Kâbe’yi tavaf eder, Safa ile Merve arasında yürür. Müslümanlar haccın kurallarını onun yaptıklarından öğrenir.','o',[0,1]],
  ['Arafat’ta bir ses','Devesinin üstünden konuşur. Söyledikleri uzaktakilere ulaşsın diye gür sesli kişiler cümle cümle tekrar eder.','o',[0,0]],
  ['Dokunulmaz üç şey','“Canlarınız, mallarınız ve onurunuz dokunulmazdır.” Kan davaları ve faiz kaldırılır. Kadınların erkekler, erkeklerin kadınlar üzerinde hakkı olduğunu hatırlatır.','o',[0,0]],
  ['Üstünlük yok','“Arap’ın Arap olmayana, beyazın siyaha üstünlüğü yoktur. Üstünlük ancak takvadadır.” Sonra sorar: “Görevimi yaptım mı?” Kalabalık “Evet” der.','o',[0,0]],
  ['Bir veda','Kur’an’ı emanet bıraktığını söyler. Kimi rivayetler buna sünnetini, kimileri Ehlibeyt’ini ekler. “Bu yıldan sonra belki burada bir daha buluşamayız” sözü doğru çıkar. Yaklaşık üç ay sonra vefat eder.','o',[0,1]]],
 ek(s,S,h){nur(h,2,1.4,1,1,1.1)}});
/* Gadir */
FM('Gadîr',{z:'col',tepe:[[-13,-8,5,3],[13,-8,5,3]],orman:[[-6,-3,2,4,'agac',1],[6,-3,2,4,'agac',1]],nehir:{yol:[[7,8],[10,7],[12,9]],en:3},
 b:[[0,0,`yol:|${AR}|60,6`,'-15 6 90>1 5 90','ara=1.1 1.3;yavas'],[1,2,`hal:|${AR}|70,14`,'-2 6 180','ara=1 1.2'],[3,3,`sun:|${AR}|24,8`,'-6 5 140','ara=1.2 1.2'],[3,3,`sii:|${AR}|24,8`,'6 5 220','ara=1.2 1.2'],[4,4,`bay:|${AR}|30,10`,'0 6 180','ara=1.2 1.3']],
 e:[[1,2,'devez',[[3.4,-1,-20]],1.1],[1,2,'cuval',[[-.8,0,0],[0,-.2,0],[.8,0,0],[-.4,.6,0],[.4,.6,0]],.42],[3,3,'kitap',[[-3,2,20],[3,2,-20]],.7],[4,4,'mesale',[[-4,1],[0,0],[4,1]],1.3]],
 y:[['Hac dönüşü bir mola','Veda Haccı’ndan dönenler Mekke ile Medine arasındaki Hum gölcüğünün, yani gadîrin yanında durdurulur. Yollar burada ayrılmaktadır.','k',[0,3]],
  ['Eyerlerden bir kürsü','Deve eyerleri üst üste konup yüksek bir yer yapılır. Hz. Muhammed buradan topluluğa konuşur.','o',[0,2]],
  ['“Ben kimin mevlâsıysam”','Hz. Ali’nin elini kaldırıp “Ben kimin mevlâsıysam, Ali de onun mevlâsıdır” dediği hem Sünni hem Şii kaynaklarda aktarılır.','o',[0,1]],
  ['Bir söz, iki yorum','“Mevlâ” sözcüğü dost, koruyucu, yönetici anlamlarına gelir. Şiilere göre bu söz Hz. Ali’nin halifeliğini bildirir. Sünnilere göre sevgi ve dostluk çağrısıdır.','o',[0,3]],
  ['Bugün','Şii ve Alevi topluluklar bu günü Gadir Bayramı olarak kutlar. Hz. Ali’ye sevgi ve saygı ise bütün Müslümanların ortak değeridir.','o',[0,2]]],
 ek(s,S,h){nur(h,0,.2,1,2,1.3)}});
/* Vefat */
FM("Hz. Muhammed'in vefatı",{z:'kuru',sabit:MED,orman:HR,gece:[1,2],
 b:[[0,0,`mes:|${AR}|30,10`,'0 5.4 180','ara=1.2 1.3'],[1,1,`bek:|${AR}|24,8`,'0 6 180','ara=1.3 1.3'],[2,2,`yas:|${AR}|40,10`,'0 6 180','ara=1.2 1.3'],[3,3,`din:|${AR}|40,10`,'0 6 180','ara=1.2 1.3'],[4,4,`zyr:|${AR}|40,10`,'0 7 180','ara=1.2 1.3']],
 e:[[-1,3,'mescitn',[[0,-2.6,0]],1.2],[1,3,'kandil',[[4,2,0],[-5,2,0]],1.2],[4,4,'camiMedine',[[0,-4,0]],1.2]],zt:{0:'Mayıs 632',1:'Haziran 632',2:'8 Haziran 632',4:'Bugün'},
 y:[['Son günler','Veda Haccı’ndan yaklaşık üç ay sonra ateşlenir. Halktan helallik ister: “Kimin bende hakkı varsa gelsin, alsın.” Evindeki son altını da yoksullara dağıttırır.','o',[0,1]],
  ['Namazı Ebubekir kıldırsın','Hastalığı ağırlaşınca mescide çıkamaz. Namazları Hz. Ebubekir’in kıldırmasını ister.','o',[0,1]],
  ['8 Haziran 632','Hz. Âişe’nin odasında, altmış üç yaşında vefat eder. Kimse inanmak istemez. Medine’nin o günden daha karanlık bir gün görmediği anlatılır.','o',[0,0]],
  ['“Allah ölümsüzdür”','Hz. Ebubekir halka seslenir: “Kim Muhammed’e tapıyorsa bilsin ki o öldü. Kim Allah’a tapıyorsa bilsin ki O diridir, ölmez.” Herkes gerçeği kabul eder.','o',[0,2]],
  ['Ravza-i Mutahhara','Vefat ettiği odaya defnedilir. Bugün kabri Mescid-i Nebi’nin içinde, yeşil kubbenin altındadır. Geride ne saray ne servet bırakır.','k',[0,0]]],
 ek(s,S,h){h.ekle('nur',[[5.6,-3,0]],1,(i,T,y,k)=>{const q=sm(h.t[2]+1,h.t[3],T);return[y+.4+q*8,0,T>=h.t[0]-1&&T<h.t[3]?k*(1-q):0]})}});
}
FM.ask=0;
