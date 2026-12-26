const CATS={
bayram:{n:'Yangi yil',bg:'#e6f1ea',ic:'archa'},elektronika:{n:'Elektronika',bg:'#dfecf3',ic:'quloqchin'},texnika:{n:'Maishiy texnika',bg:'#e7edf0',ic:'choynak-elektr'},
kiyim:{n:'Kiyim',bg:'#f6e6e4',ic:'sharf'},poyabzal:{n:'Poyabzal',bg:'#f2eadf',ic:'etik'},gozallik:{n:'Goʻzallik',bg:'#fae6ea',ic:'lab-boyogi'},
uy:{n:'Uy va oshxona',bg:'#f8eedb',ic:'yostiq'},bolalar:{n:'Bolalar',bg:'#fdeed2',ic:'ayiqcha'},sport:{n:'Sport',bg:'#e0eff0',ic:'gantel'},
oziq:{n:'Oziq-ovqat',bg:'#fdebd3',ic:'mandarin'},kitob:{n:'Kitob va daftar',bg:'#e9e9f3',ic:'kundalik'},avto:{n:'Avto',bg:'#e2e9ed',ic:'gilamcha'}};
// id | nomi | turkum | tur | narx | eski narx | baho | baholar soni | ombor | sotuvchi | oʻlchamlar | rasm | tavsif | xususiyatlar
const RAW=`1|Bezatilgan stol archasi|bayram|Archalar|289000|390000|4.8|214|18|Archazor||archa|Qor qoʻngan shoxlari shar va lentalar bilan bezatilgan.|Turi:sunʼiy;Joyi:stol yoki tokcha
2|Shisha archa shari|bayram|Bezaklar|39000|52000|4.7|386|60|Archazor||shar|Pushti chiziqli, qoʻlda puflangan koʻrinishda.|Materiali:shisha;Soni:1 dona
3|Rangli girlyanda, 10 metr|bayram|Bezaklar|79000||4.6|531|120|Nurli uy||girlyanda|Ingichka simli mayda chiroqlar, xonaga iliq kayfiyat beradi.|Uzunligi:10 m;Chiroqlar:100 dona
109|Kompyuter karnaylari|elektronika|Karnaylar|249000|320000|4.7|640|35|Zarra Texno||karnay|Ixcham juft karnay, ovoz balandligi old tomonidan buraladi.|Soni:2 dona;Quvvati:USB orqali
5|Simsiz quloqchin Sado Air|elektronika|Quloqchinlar|349000|450000|4.7|908|74|Zarra Texno||quloqchin|Gʻilofi bilan 28 soat ishlaydi.|Ishlash vaqti:28 soat;Ulanish:Bluetooth 5.3
110|Simli klaviatura|elektronika|Klaviaturalar|159000|199000|4.8|467|42|Zarra Texno||klaviatura|Tugmalari yumshoq va ovozi past.|Ulanish:USB;Rangi:qora
7|Elektron qoʻl soati|elektronika|Soatlar|179000|229000|4.5|422|33|Zarra Texno||soat|Sekundomer, uygʻotgich va yoritilgan ekran.|Tasmasi:silikon;Rangi:qizil
8|Elektr choynak, 1,7 litr|texnika|Oshxona texnikasi|229000|289000|4.7|655|48|Qulay Uy||choynak-elektr|Suv qaynaganda oʻzi oʻchadi, sathi yon oynadan koʻrinadi.|Hajmi:1,7 l;Korpusi:zanglamas poʻlat
9|Changyutgich, idishli|texnika|Tozalash|890000|1150000|4.6|198|14|Qulay Uy||changyutgich|Chang idishi yuviladi, alohida qop kerak emas.|Turi:siklonli;Kafolat:12 oy
10|Blender, 1200 W|texnika|Oshxona texnikasi|619000||4.5|241|27|Qulay Uy||blender|Muz va yongʻoqni ham maydalaydi, itargichi bilan birga.|Quvvati:1200 W;Idishi:2 l
11|Kir yuvish mashinasi, 7 kg|texnika|Yirik texnika|2750000|3290000|4.8|89|6|Qulay Uy||kir-mashina|Yuqoridan yuklanadi, tor xonaga ham sigʻadi.|Sigʻimi:7 kg;Yuklash:yuqoridan
12|Qalpoqli parka|kiyim|Ustki kiyim|649000|890000|4.8|734|40|Ayoz Moda|S,M,L,XL|parka|Shamol va yomgʻirdan saqlaydi, beli tortib bogʻlanadi.|Rangi:zaytun;Mavsum:kuz–qish
13|Toʻqilgan kardigan|kiyim|Sviterlar|279000|350000|4.7|312|52|Ayoz Moda|S,M,L,XL|kardigan|Yumshoq toʻqima, ustidan tashlab yurishga qulay.|Rangi:kulrang;Yuvish:30 °C
14|Paxta futbolka|kiyim|Futbolkalar|89000||4.6|1502|200|Paxtaoy|S,M,L,XL|futbolka|Zich toʻqilgan paxta, yuvilganda choʻzilmaydi.|Tarkibi:100% paxta;Rangi:qora
15|Jun sharf|kiyim|Aksessuarlar|129000|169000|4.9|278|65|Ayoz Moda||sharf|Uzun va yumshoq, boʻyinga ikki marta oʻraladi.|Uzunligi:190 sm;Rangi:kulrang
106|Toʻqilgan qalpoq|kiyim|Aksessuarlar|99000|129000|4.8|345|80|Ayoz Moda||qalpoq|Qalin toʻqima, qulogʻingizni toʻliq yopadi.|Rangi:toʻq qizil;Mavsum:qish
16|Moʻynali qishki etik|poyabzal|Etiklar|549000|720000|4.7|403|31|Qadam|37,38,39,40,41|etik|Ichi issiq moʻyna, tagi yumshoq.|Rangi:qum rang;Mavsum:qish
17|Yengil krossovka|poyabzal|Krossovkalar|389000|480000|4.6|866|57|Qadam|37,38,39,40,41,42,43|krossovka|Bogʻichsiz kiyiladi, har kungi yurish uchun.|Rangi:qizil;Taglik:EVA
18|Kristall atir idishi|gozallik|Atir idishlari|219000|289000|4.8|190|22|Nafis||atir|Naqsh oʻyilgan koʻk shisha, qopqogʻi zich yopiladi.|Materiali:shisha;Rangi:koʻk
111|Pardoz choʻtkalari toʻplami|gozallik|Pardoz|189000|240000|4.7|577|50|Nafis||pardoz|Yogʻoch dastali choʻtkalar, bogʻlanadigan gʻilofi bilan.|Dastasi:yogʻoch;Gʻilofi:bor
112|Massaj taroq|gozallik|Soch parvarishi|59000||4.6|231|90|Nafis||taroq|Keng taroq, sochni tortmasdan tarqatadi.|Rangi:qora
20|Lab boʻyogʻi va qalam|gozallik|Pardoz|89000|119000|4.5|349|110|Nafis||lab-boyogi|Bir xil tusdagi boʻyoq va qalam.|Soni:2 dona;Tusi:toʻq sariq-qizil
21|Naqshli yostiq|uy|Toʻqimachilik|149000|190000|4.9|256|44|Rishton uyi||yostiq|Jildi yechib yuviladi, naqshi toʻqib tushirilgan.|Oʻlchami:45×45 sm
22|Gulli chinni choynak|uy|Idishlar|259000|320000|4.9|468|38|Rishton uyi||choynak|Oq chinnida koʻk gul naqshi.|Hajmi:1 l;Materiali:chinni
108|Sopol krujkalar, 4 dona|uy|Idishlar|169000|210000|4.7|203|36|Rishton uyi||krujka|Barg naqshli yashil krujkalar.|Soni:4 dona;Materiali:sopol
23|Chinni stol chirogʻi|uy|Yoritish|389000||4.6|143|19|Nurli uy||chiroq|Gul naqshli chinni tagligi va oq soyaboni bor.|Balandligi:60 sm;Patroni:E27
24|Choʻyan tova, 26 sm|uy|Idishlar|319000|395000|4.7|392|41|Qulay Uy||tova|Sirli choʻyan issiqni uzoq ushlaydi.|Diametri:26 sm;Materiali:sirli choʻyan
25|Oq yumshoq ayiqcha|bolalar|Oʻyinchoqlar|139000|179000|4.9|821|70|Quvnoq||ayiqcha|Boʻynida koʻk lentasi bor, mayin va yengil.|Boʻyi:40 sm;Yoshi:3+
26|Yogʻoch kubiklar|bolalar|Oʻyinchoqlar|159000||4.8|264|58|Quvnoq||kubik|Boʻyalmagan silliq yogʻoch, qalʼa va uylar quriladi.|Materiali:yogʻoch;Yoshi:3+
101|Rivojlantiruvchi yogʻoch toʻplam|bolalar|Oʻyinchoqlar|359000|430000|4.8|117|16|Quvnoq||oyinchoq|Shakl, rang va sanashni oʻrgatadigan oʻyinlar.|Materiali:yogʻoch;Yoshi:2+
107|Maktab ryukzagi|bolalar|Maktab uchun|189000|249000|4.7|412|64|Quvnoq||ryukzak|Old choʻntagi keng, tasmalari yumshoq.|Rangi:koʻk
113|Dastali mashq toʻpi|sport|Fitnes|249000|310000|4.7|139|23|Chempion||top|Ikki dastali ogʻir toʻp, kuch mashqlari uchun.|Vazni:2,7 kg
29|Gantellar, 2 dona|sport|Fitnes|199000||4.8|205|24|Chempion||gantel|Qoplamasi sirpanmaydi, polni tirnamaydi.|Vazni:2×2,7 kg
30|Yoga toʻshagi|sport|Fitnes|129000|165000|4.6|310|66|Chempion||gilam-yoga|Koʻtarish tasmasi bilan birga.|Oʻlchami:183×61 sm;Rangi:pushti
31|Mandarin, 1 kg|oziq|Mevalar|24000|32000|4.8|1893|300|Bogʻbon||mandarin|Shirin va oson archiladi.|Vazni:1 kg;Saqlash:7 kun
102|Apelsin, 1 kg|oziq|Mevalar|28000||4.7|745|220|Bogʻbon||apelsin|Sersuv, sharbat uchun ham mos.|Vazni:1 kg;Saqlash:10 kun
103|Qora choy, 100 g|oziq|Choy|32000|42000|4.7|1120|180|Bogʻbon||choy|Toʻq rangli, xushboʻy damlama.|Vazni:100 g;Turi:qora choy
34|Charm muqovali kundalik|kitob|Daftarlar|119000|149000|4.6|287|40|Varaq||kundalik|Muqovasiga yurak naqshi bosilgan, tasma bilan yopiladi.|Muqovasi:charm
104|Qattiq muqovali kitob|kitob|Kitoblar|79000||4.9|376|45|Varaq||kitob|Mato muqovali sovgʻabop nashr.|Muqovasi:qattiq
105|Avtomobil gilamchalari|avto|Salon uchun|229000|290000|4.5|152|29|Yoʻldosh||gilamcha|Qor va loyni ushlab qoladi, suvda yuviladi.|Soni:4 dona;Materiali:rezina
37|Qor tozalash choʻtkasi|avto|Qishki anjomlar|59000|75000|4.7|498|95|Yoʻldosh||chotka|Bir tomoni choʻtka, bir tomoni muz qirgʻich.|Uzunligi:62 sm`;
const BASE=RAW.split('\n').map(l=>{const a=l.split('|');return{id:+a[0],nm:a[1],cat:a[2],sub:a[3],price:+a[4],old:+a[5]||0,r:+a[6],rn:+a[7],stock:+a[8],by:a[9],col:['asl'],siz:a[10]?a[10].split(','):[],img:`img/${a[11]}.jpg`,d:a[12],sp:a[13].split(';').map(x=>{const k=x.indexOf(':');return[x.slice(0,k),x.slice(k+1)]})}});
// CC BY suratlar mualliflari: rasm, nomi, muallif, manba
const CREDITS=[["archa", "I'm Dreaming of a White Christmas", "Mike Hammerton", "https://www.flickr.com/photos/mikehamm/5235251042"], ["shar", "20140103_80", "Robbie Sproule", "https://www.flickr.com/photos/robbie1/11830341964/"], ["parka", "Raincoat", "inger maaike", "https://www.flickr.com/photos/ingermaaike2/9407835345"], ["kardigan", "_DSC0063", "dangersquirrel", "https://www.flickr.com/photos/12076765@N05/15021515881"], ["atir", "carafe-en-verre-taille-1422", "ozalee.fr", "https://www.flickr.com/photos/92753474@N03/8431615114"], ["choynak", "Hizen Porcelain Teapot", "Rob Chant", "https://www.flickr.com/photos/cyberpunkdreams/3122254035"], ["mandarin", "DSCN6178", "redazadi", "https://www.flickr.com/photos/r4andred/2163980493"], ["apelsin", "Orange", "Roger H. Goun", "https://www.flickr.com/photos/sskennel/4581922160/"], ["choy", "Aeropress on the mountain", "Alper Çuğun", "https://www.flickr.com/photos/alper/14959046062"], ["kitob", "DesNamorados-28", "Rafael Nepô", "https://www.flickr.com/photos/rafaelnepo/14421389794"], ["manzara", "The tree road", "Justin Russell", "https://www.flickr.com/photos/nightthree/72436832"]];
const CITY=['Toshkent','Samarqand','Buxoro','Andijon','Fargʻona','Namangan','Qarshi','Termiz','Jizzax','Guliston','Navoiy','Urganch','Nukus','Nurafshon'];
const POINTS=CITY.flatMap((c,i)=>['Markaziy punkt','Bozor yonidagi punkt','Vokzal yonidagi punkt'].slice(0,i<6?3:2).map((n,j)=>({id:i*3+j+1,c,n,h:j==1?'08:00–20:00':'09:00–21:00',f:j!=1})));
const PLAN={3:0,6:.08,12:.18,24:.36};
const FAQ=[['Qanday buyurtma beraman?','Mahsulotni savatga qoʻshing, savatda «Rasmiylashtirish»ni bosing, punkt yoki kuryerni tanlang va toʻlov usulini belgilang.'],['Yetkazib berish qancha turadi?','Topshirish punktiga yetkazish bepul. Kuryer 25 000 soʻm, 500 000 soʻmdan oshgan buyurtmada bepul.'],['Boʻlib toʻlash qanday ishlaydi?','Rasmiylashtirishda «Boʻlib toʻlash»ni va muddatni tanlang: 3 oyga ustama yoʻq, 6 oyga 8%, 12 oyga 18%, 24 oyga 36%. Oylik toʻlov mahsulot sahifasida koʻrinadi.'],['Mahsulotni qaytarsam boʻladimi?','Ha, 10 kun ichida. Buyurtmalar sahifasida yetib kelgan buyurtma yonidagi «Qaytarish» tugmasini bosing.'],['Promokodni qayerga yozaman?','Savatdagi «Promokod» maydoniga. Hozir QOR10 kodi 10% chegirma beradi.'],['Buyurtmani qanday bekor qilaman?','Buyurtma yoʻlga chiqquncha «Buyurtmalarim» sahifasida bekor qilish mumkin.'],['Sotuvchi boʻlish uchun nima kerak?','«Sotuvchi kabineti»ga kiring, mahsulot nomi, narxi va rasmini qoʻshing. Mahsulot darhol katalogda chiqadi.']];
