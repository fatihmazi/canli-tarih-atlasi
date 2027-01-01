# iller -> 'başlangıç-bitiş+durum' ; f=doğrudan v=bağlı o=işgal t=Türkiye
def L(s):return [x.strip() for x in s.split(',')]
T={}
def add(cc,names,iv):
    for n in L(names):T[(cc,n)]=iv
E='-1922f,1922-2030t'
def tr(names,iv):add('TUR',names,iv+E)
tr('Bilecik,Eskisehir','1299');tr('Bursa,Yalova','1326');tr('Kocaeli','1337');tr('Sakarya,Bolu,Düzce','1324')
tr('Balikesir','1345');tr('Çanakkale','1354');tr('Kinkkale','1356')
add('TUR','Ankara','1356-1922f,1922-2030t')
add('TUR','Istanbul','1453-1920f,1920-1923o,1923-2030t')
add('TUR','Edirne','1363-1829f,1829-1913f,1913-1920f,1920-1922o,1922-2030t');add('TUR','Tekirdag,Kirklareli','1364-1920f,1920-1922o,1922-2030t')
tr('Kütahya','1381-1402f,1429');tr('Isparta','1381-1402f,1423');tr('Burdur,Antalya','1391-1402f,1423')
tr('Afyonkarahisar,Usak,Denizli','1390-1402f,1429')
add('TUR','Izmir','1390-1402f,1425-1919f,1919-1922o,1922-2030t');add('TUR','Manisa','1390-1402f,1412-1919f,1919-1922o,1922-2030t')
tr('Aydin,Mugla','1390-1402f,1425')
tr('Konya,Karaman','1397-1402f,1468');tr('Aksaray,Nigde,Nevsehir','1398-1402f,1470');tr('Kirsehir,Yozgat','1398-1402f,1419')
tr('Kayseri','1398-1402f,1474');tr('Sivas','1398');tr('Tokat,Amasya,Çorum','1392');tr('Samsun','1398-1402f,1419')
tr('Sinop,Kastamonu','1392-1402f,1461');tr('Çankiri','1392-1402f,1439');tr('Karabük','1392');tr('Bartın','1460');tr('Zinguldak','1380')
tr('Ordu','1427');tr('Giresun,Trabzon,Rize','1461');add('TUR','Artvin,Kars,Ardahan','1551-1878f,1918-1922f,1922-2030t');tr('Gümüshane','1479')
tr('Bayburt,Erzincan','1514');tr('Erzurum','1517');tr('Agri,Van,Mus,Bitlis','1534');tr('Hakkari','1548');add('TUR','Iğdir','1583-1604f,1724-1735f,1920-1922f,1922-2030t')
tr('Diyarbakir,Batman,Mardin,Elazig,Bingöl,Tunceli,Siirt,Sirnak','1515');tr('Malatya,Adiyaman,K. Maras,Adana,Mersin','1516')
for n in ['Gaziantep','Kilis','Sanliurfa','Osmaniye','Adana','Mersin','K. Maras']:T[('TUR',n)]='1516-1919f,1919-1921o,1921-1922f,1922-2030t'
add('TUR','Hatay','1516-1918f,1939.55-2030t')
g=lambda n,iv:add('GRC',n,iv)
g('Anatoliki Makedonia kai Thraki','1371-1912f');g('Kentriki Makedonia','1391-1403f,1430-1912f');g('Ayion Oros','1430-1912f');g('Dytiki Makedonia','1386-1912f')
g('Thessalia','1393-1881f');g('Ipeiros','1430-1913f');g('Stereá Elláda,Attiki','1458-1829f');g('Dytiki Ellada','1460-1829f')
g('Peloponnisos','1460-1687f,1715-1829f');g('Voreio Aigaio','1462-1912f');g('Notio Aigaio','1522-1912f');g('Kriti','1669-1898f,1898-1912v')
N='1396-1878f,1878-1908v'
add('BGR','Vidin,Montana,Vratsa,Pleven,Lovech,Veliko Tarnovo,Gabrovo,Targovishte,Ruse,Razgrad,Shumen,Varna,Dobrich,Silistra','1393-1878f,1878-1908v')
add('BGR','Vidin,Montana,Vratsa',N)
add('BGR','Sofia,Grad Sofiya,Pernik,Kyustendil','1385-1878f,1878-1908v')
add('BGR','Plovdiv,Pazardzhik,Stara Zagora,Haskovo,Yambol,Sliven,Burgas','1368-1885f,1885-1908v')
add('BGR','Blagoevgrad,Smolyan,Kardzhali','1373-1912f')
C={'MKD':'1392-1912f','KOS':'1389-1455v,1455-1912f','CYP':'1571-1878f','CYN':'1571-1878f',
'SYR':'1516-1832f,1832-1840v,1840-1918f','LBN':'1516-1832f,1832-1840v,1840-1918f','ISR':'1516-1832f,1832-1840v,1840-1917f','PSX':'1516-1832f,1832-1840v,1840-1917f',
'JOR':'1517-1832f,1832-1840v,1840-1918f','KWT':'1871-1914v','ARM':'1583-1604f,1724-1735f','AZE':'1583-1606f,1724-1735f',
'TUN':'1574-1705f,1705-1881v','EGY':'1517-1798f,1798-1801o,1801-1805f,1805-1914v','ITA':'1480-1481f'}
add('ALB','Vlorë,Berat,Gjirokastër,Fier,Korçë,Elbasan','1417-1912f');add('ALB','Durrës,Tiranë,Dibër,Kukës,Lezhë,Shkodër','1479-1912f')
s=lambda n,iv:add('SRB',n,iv)
s('Nišavski,Pirotski,Toplicki','1386-1402v,1428-1878f');s('Pcinjski,Jablanicki','1455-1878f');s('Raški,Zlatiborski','1389-1455v,1455-1878f')
s('Borski,Zajecarski,Pomoravski,Moravicki','1389-1459v,1459-1815f,1815-1878v')
s('Branicevski,Podunavski,Macvanski,Kolubarski,Šumadijski','1389-1459v,1459-1718f,1739-1815f,1815-1878v');s('Grad Beograd','1521-1717f,1739-1815f,1815-1867v')
s('Sremski','1526-1718f');s('Južno-Backi,Severno-Backi,Zapadno-Backi','1529-1541v,1541-1699f');s('Južno-Banatski,Severno-Banatski,Srednje-Banatski','1529-1552v,1552-1718f')
C['BIH']='1463-1878f';add('BIH','Una-Sana,West Bosnia','1592-1878f');add('BIH','Banja Luka,Doboj,Posavina,Brčko Distrikt','1528-1878f');add('BIH','Trebinje,Herzegovina-Neretva,West Herzegovina','1482-1878f')
C['MNE']='1499-1878v';add('MNE','Podgorica,Pljevlja,Bijelo Polje,Berane,Plav,Rožaje,Andrijevica','1474-1878f');add('MNE','Budva,Kotor,Tivat',None);add('MNE','Bar,Ulcinj','1571-1878f');add('MNE','Herceg Novi','1482-1687f')
add('HRV','Osjecko-Baranjska,Vukovarsko-Srijemska,Brodsko-Posavska,Viroviticko-Podravska','1540-1687f');add('HRV','Licko-Senjska','1528-1689f');add('HRV','Šibensko-Kninska','1540-1688f');add('HRV','Dubrovacko-Neretvanska','1458-1808v')
h=lambda n,iv:add('HUN',n,iv)
h('Budapest,Pest,Bács-Kiskun,Kecskemét,Érd,Jász-Nagykun-Szolnok,Szolnok','1529-1541v,1541-1686f');h('Fejér,Székesfehérvár,Dunaújváros,Baranya,Pécs,Tolna,Szekszárd,Komárom-Esztergom,Tatabánya','1529-1541v,1543-1686f')
h('Csongrád,Szeged,Hódmezôvásárhely','1529-1541v,1543-1686f');h('Békés,Békéscsaba','1529-1566v,1566-1695f');h('Somogy,Kaposvár','1555-1686f');h('Nógrád,Salgótarján','1554-1684f')
h('Heves,Eger','1529-1570v,1596-1687f');h('Zala,Nagykanizsa','1600-1690f');h('Hajdú-Bihar,Debrecen','1529-1660v,1660-1692f');h('Szabolcs-Szatmár-Bereg,Nyíregyháza','1529-1570v')
add('SVK','Nitriansky','1663-1685f')
r=lambda n,iv:add('ROU',n,iv)
r('Arges,Bucharest,Buzau,Calarasi,Dolj,Dâmbovita,Giurgiu,Gorj,Ialomita,Ilfov,Mehedinti,Olt,Prahova,Teleorman,Vâlcea','1417-1878v');r('Braila','1417-1540v,1540-1829f,1829-1878v')
r('Bacau,Botosani,Galati,Iasi,Neamt,Suceava,Vaslui,Vrancea','1456-1878v');r('Constanta,Tulcea','1420-1878f')
r('Alba,Bistrita-Nasaud,Brasov,Cluj,Covasna,Harghita,Hunedoara,Maramures,Mures,Salaj,Satu Mare,Sibiu','1529-1699v');r('Bihor','1529-1660v,1660-1692f');r('Timis,Caras-Severin','1529-1552v,1552-1718f');r('Arad','1529-1552v,1552-1699f')
C['MDA']='1456-1812v';add('MDA','Bender,Causeni,Ștefan Vodă,Cahul,Comrat,Taraclia,Cantemir,Basarabeasca','1456-1538v,1538-1812f');add('MDA','Transnistria,Stîngă Nistrului,Camenca,Grigoriopol,Rezina',None)
add('UKR','Odessa','1484-1792f');add('UKR','Mykolayiv','1538-1792f');add('UKR','Kherson','1475-1783v');add('UKR','Zaporizhzhya','1475-1774v');add('UKR',"Khmel'nyts'kyy,Vinnytsya",'1672-1699f');add('UKR','Chernivtsi','1456-1775v')
add('RUS','Crimea,Sevastopol','1475-1774v');add('RUS','Krasnodar,Adygey','1475-1783v');add('RUS','Dagestan','1583-1606v')
add('GEO','Imereti,Guria,Samegrelo-Zemo Svaneti,Racha-Lechkhumi-Kvemo Svaneti,Abkhazia','1555-1810v');add('GEO','Samtskhe-Javakheti','1578-1829f');add('GEO','Ajaria','1551-1878f');add('GEO','Tbilisi,Kvemo Kartli,Shida Kartli','1578-1606f,1723-1735f')
add('IRN','East Azarbaijan,West Azarbaijan','1585-1603f,1725-1732f');add('IRN','Kordestan,Kermanshah','1588-1603f,1723-1732f');add('IRN','Hamadan','1589-1603f,1724-1732f')
q=lambda n,iv:add('IRQ',n,iv)
q("Ninawa,Dihok",'1517-1918f');q("Arbil,As-Sulaymaniyah,At-Ta'mim",'1534-1623f,1639-1918f');q("Baghdad,Al-Anbar,Diyala,Sala ad-Din,Babil,Karbala',Wasit,An-Najaf,Al-Qādisiyyah",'1534-1624f,1638-1917f')
q('Al-Basrah,Dhi-Qar,Maysan,Al-Muthannia','1538-1546v,1546-1624f,1624-1668v,1668-1915f')
add('SAU','Makkah,Al Madinah,Al Bahah','1517-1803f,1812-1916f');add('SAU','Tabuk','1517-1917f');add('SAU','Jizan,`Asir','1538-1636f,1871-1918f');add('SAU','Ash Sharqiyah','1550-1670f,1871-1913f')
add('YEM',"Al Hudaydah,Al Mahwit,Amanat Al Asimah,Amran,Dhamar,Hajjah,Ibb,Raymah,Sa`dah,Sana'a,Ta`izz",'1538-1636f,1872-1918f');add('YEM','`Adan,Lahij','1538-1636f')
add('SDN','Red Sea','1557-1865f,1865-1885v');add('SDN','Northern,River Nile,Khartoum,Kassala,Gezira,Sennar,White Nile,North Kordufan','1821-1885v');add('ERI','Semenawi Keyih Bahri,Debubawi Keyih Bahri','1557-1865f,1865-1885v')
C['LBY']='1551-1711f,1711-1835v,1835-1912f'
C['DZA']='1519-1671f,1671-1830v';add('DZA','Oran,Aïn Témouchent','1792-1830v')
CLIP={'LBY':(9,28.5,26,34),'DZA':(-3,33.3,9,38),'IRQ':(38,29,49,38),'EGY':(24,22,37,32)}
CLIPN={'Ash Sharqiyah':(46,24.6,52,30),'Al Madinah':(36,22,41.5,28)}
def rule(cc,n):
    if (cc,n) in T:return T[(cc,n)]
    return C.get(cc)
used=T
