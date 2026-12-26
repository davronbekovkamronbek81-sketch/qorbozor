const CATS={
bayram:{n:'Yangi yil',bg:'#e6f1ea',pic:'img/archa.webp'},elektronika:{n:'Elektronika',bg:'#dfecf3',pic:'img/quloqchin.webp'},texnika:{n:'Maishiy texnika',bg:'#e7edf0',pic:'img/choynak-elektr.webp'},
kiyim:{n:'Kiyim',bg:'#f6e6e4',pic:'img/sharf.webp'},poyabzal:{n:'Poyabzal',bg:'#f2eadf',pic:'img/etik.webp'},gozallik:{n:'Goʻzallik',bg:'#fae6ea',pic:'img/lab-boyogi.webp'},
uy:{n:'Uy va oshxona',bg:'#f8eedb',pic:'img/yostiq.webp'},bolalar:{n:'Bolalar',bg:'#fdeed2',pic:'img/ayiqcha.webp'},sport:{n:'Sport',bg:'#e0eff0',pic:'img/gantel.webp'},
oziq:{n:'Oziq-ovqat',bg:'#fdebd3',pic:'img/mandarin.webp'},kitob:{n:'Kitob va daftar',bg:'#e9e9f3',pic:'img/kundalik.webp'},avto:{n:'Avto',bg:'#e2e9ed',pic:'img/gilamcha.webp'}};
// nomi | turkum | tur | narx | eski narx | baho | baholar soni | ombor | sotuvchi | oʻlchamlar | rasm | tavsif | xususiyatlar | rang | rang guruhi | aksiya narxi | qoʻshimcha rasmlar soni
// baho va baholar soni faqat sinov saytida ishlatiladi, haqiqiy bazaga yozilmaydi
const RAW=`Bezatilgan stol archasi|bayram|Archalar|289000|390000|4.8|214|18|Archazor||archa|Qor qoʻngan shoxlari shar va lentalar bilan bezatilgan.|Turi:sunʼiy;Joyi:stol yoki tokcha||||
Shisha archa shari|bayram|Bezaklar|39000|52000|4.7|386|60|Archazor||shar|Pushti chiziqli, qoʻlda puflangan koʻrinishda.|Materiali:shisha;Soni:1 dona|||29000|
Rangli girlyanda, 10 metr|bayram|Bezaklar|79000||4.6|531|120|Nurli uy||girlyanda|Ingichka simli mayda chiroqlar, xonaga iliq kayfiyat beradi.|Uzunligi:10 m;Chiroqlar:100 dona||||
Kompyuter karnaylari|elektronika|Karnaylar|249000|320000|4.7|640|35|Zarra Texno||karnay|Ixcham juft karnay, ovoz balandligi old tomonidan buraladi.|Soni:2 dona;Quvvati:USB orqali||||3
Simsiz quloqchin Sado Air|elektronika|Quloqchinlar|349000|450000|4.7|908|74|Zarra Texno||quloqchin|Gʻilofi bilan 28 soat ishlaydi.|Ishlash vaqti:28 soat;Ulanish:Bluetooth 5.3||||3
Simli klaviatura|elektronika|Klaviaturalar|159000|199000|4.8|467|42|Zarra Texno||klaviatura|Tugmalari yumshoq va ovozi past.|Ulanish:USB;Rangi:qora||||2
Elektron qoʻl soati|elektronika|Soatlar|179000|229000|4.5|422|33|Zarra Texno||soat|Sekundomer, uygʻotgich va yoritilgan ekran.|Tasmasi:silikon;Rangi:qizil|||149000|1
Elektr choynak, 1,7 litr|texnika|Oshxona texnikasi|229000|289000|4.7|655|48|Qulay Uy||choynak-elektr|Suv qaynaganda oʻzi oʻchadi, sathi yon oynadan koʻrinadi.|Hajmi:1,7 l;Korpusi:zanglamas poʻlat||||2
Changyutgich, idishli|texnika|Tozalash|890000|1150000|4.6|198|14|Qulay Uy||changyutgich|Chang idishi yuviladi, alohida qop kerak emas.|Turi:siklonli;Kafolat:12 oy||||3
Blender, 1200 W|texnika|Oshxona texnikasi|619000||4.5|241|27|Qulay Uy||blender|Muz va yongʻoqni ham maydalaydi, itargichi bilan birga.|Quvvati:1200 W;Idishi:2 l||||2
Kir yuvish mashinasi, 7 kg|texnika|Yirik texnika|2750000|3290000|4.8|89|6|Qulay Uy||kir-mashina|Yuqoridan yuklanadi, tor xonaga ham sigʻadi.|Sigʻimi:7 kg;Yuklash:yuqoridan||||
Qalpoqli parka|kiyim|Ustki kiyim|649000|890000|4.8|734|40|Ayoz Moda|S,M,L,XL|parka|Shamol va yomgʻirdan saqlaydi, beli tortib bogʻlanadi.|Rangi:zaytun;Mavsum:kuz–qish|||569000|
Toʻqilgan kardigan|kiyim|Sviterlar|279000|350000|4.7|312|52|Ayoz Moda|S,M,L,XL|kardigan|Yumshoq toʻqima, ustidan tashlab yurishga qulay.|Rangi:kulrang;Yuvish:30 °C||||
Paxta futbolka|kiyim|Futbolkalar|89000||4.6|1502|200|Paxtaoy|S,M,L,XL|futbolka|Zich toʻqilgan paxta, yuvilganda choʻzilmaydi.|Tarkibi:100% paxta;Rangi:qora||||1
Jun sharf|kiyim|Aksessuarlar|129000|169000|4.9|278|65|Ayoz Moda||sharf|Uzun va yumshoq, boʻyinga ikki marta oʻraladi.|Uzunligi:190 sm;Rangi:kulrang||||1
Toʻqilgan qalpoq|kiyim|Aksessuarlar|99000|129000|4.8|345|80|Ayoz Moda||qalpoq|Qalin toʻqima, qulogʻingizni toʻliq yopadi.|Rangi:toʻq qizil;Mavsum:qish||||
Moʻynali qishki etik|poyabzal|Etiklar|549000|720000|4.7|403|31|Qadam|37,38,39,40,41|etik|Ichi issiq moʻyna, tagi yumshoq.|Rangi:qum rang;Mavsum:qish|qum rang|etik||3
Yengil krossovka|poyabzal|Krossovkalar|389000|480000|4.6|866|57|Qadam|37,38,39,40,41,42,43|krossovka|Bogʻichsiz kiyiladi, har kungi yurish uchun.|Rangi:qizil;Taglik:EVA|||329000|3
Kristall atir idishi|gozallik|Atir idishlari|219000|289000|4.8|190|22|Nafis||atir|Naqsh oʻyilgan koʻk shisha, qopqogʻi zich yopiladi.|Materiali:shisha;Rangi:koʻk||||
Pardoz choʻtkalari toʻplami|gozallik|Pardoz|189000|240000|4.7|577|50|Nafis||pardoz|Yogʻoch dastali choʻtkalar, bogʻlanadigan gʻilofi bilan.|Dastasi:yogʻoch;Gʻilofi:bor||||3
Massaj taroq|gozallik|Soch parvarishi|59000||4.6|231|90|Nafis||taroq|Keng taroq, sochni tortmasdan tarqatadi.|Rangi:qora||||2
Lab boʻyogʻi va qalam|gozallik|Pardoz|89000|119000|4.5|349|110|Nafis||lab-boyogi|Bir xil tusdagi boʻyoq va qalam.|Soni:2 dona;Tusi:toʻq sariq-qizil||||2
Naqshli yostiq|uy|Toʻqimachilik|149000|190000|4.9|256|44|Rishton uyi||yostiq|Jildi yechib yuviladi, naqshi toʻqib tushirilgan.|Oʻlchami:45×45 sm||||3
Gulli chinni choynak|uy|Idishlar|259000|320000|4.9|468|38|Rishton uyi||choynak|Oq chinnida koʻk gul naqshi.|Hajmi:1 l;Materiali:chinni|||199000|
Sopol krujkalar, 4 dona|uy|Idishlar|169000|210000|4.7|203|36|Rishton uyi||krujka|Barg naqshli yashil krujkalar.|Soni:4 dona;Materiali:sopol||||
Chinni stol chirogʻi|uy|Yoritish|389000||4.6|143|19|Nurli uy||chiroq|Gul naqshli chinni tagligi va oq soyaboni bor.|Balandligi:60 sm;Patroni:E27||||3
Choʻyan tova, 26 sm|uy|Idishlar|319000|395000|4.7|392|41|Qulay Uy||tova|Sirli choʻyan issiqni uzoq ushlaydi.|Diametri:26 sm;Materiali:sirli choʻyan||||3
Oq yumshoq ayiqcha|bolalar|Oʻyinchoqlar|139000|179000|4.9|821|70|Quvnoq||ayiqcha|Boʻynida koʻk lentasi bor, mayin va yengil.|Boʻyi:40 sm;Yoshi:3+||||3
Yogʻoch kubiklar|bolalar|Oʻyinchoqlar|159000||4.8|264|58|Quvnoq||kubik|Boʻyalmagan silliq yogʻoch, qalʼa va uylar quriladi.|Materiali:yogʻoch;Yoshi:3+||||
Rivojlantiruvchi yogʻoch toʻplam|bolalar|Oʻyinchoqlar|359000|430000|4.8|117|16|Quvnoq||oyinchoq|Shakl, rang va sanashni oʻrgatadigan oʻyinlar.|Materiali:yogʻoch;Yoshi:2+||||3
Maktab ryukzagi|bolalar|Maktab uchun|189000|249000|4.7|412|64|Quvnoq||ryukzak|Old choʻntagi keng, tasmalari yumshoq.|Rangi:koʻk||||3
Dastali mashq toʻpi|sport|Fitnes|249000|310000|4.7|139|23|Chempion||top|Ikki dastali ogʻir toʻp, kuch mashqlari uchun.|Vazni:2,7 kg||||1
Gantellar, 2 dona|sport|Fitnes|199000||4.8|205|24|Chempion||gantel|Qoplamasi sirpanmaydi, polni tirnamaydi.|Vazni:2×2,7 kg||||2
Yoga toʻshagi|sport|Fitnes|129000|165000|4.6|310|66|Chempion||gilam-yoga|Koʻtarish tasmasi bilan birga.|Oʻlchami:183×61 sm;Rangi:pushti|pushti|yoga||2
Mandarin, 1 kg|oziq|Mevalar|24000|32000|4.8|1893|300|Bogʻbon||mandarin|Shirin va oson archiladi.|Vazni:1 kg;Saqlash:7 kun||||
Apelsin, 1 kg|oziq|Mevalar|28000||4.7|745|220|Bogʻbon||apelsin|Sersuv, sharbat uchun ham mos.|Vazni:1 kg;Saqlash:10 kun||||
Qora choy, 100 g|oziq|Choy|32000|42000|4.7|1120|180|Bogʻbon||choy|Toʻq rangli, xushboʻy damlama.|Vazni:100 g;Turi:qora choy||||
Charm muqovali kundalik|kitob|Daftarlar|119000|149000|4.6|287|40|Varaq||kundalik|Muqovasiga yurak naqshi bosilgan, tasma bilan yopiladi.|Muqovasi:charm||||3
Qattiq muqovali kitob|kitob|Kitoblar|79000||4.9|376|45|Varaq||kitob|Mato muqovali sovgʻabop nashr.|Muqovasi:qattiq||||
Avtomobil gilamchalari|avto|Salon uchun|229000|290000|4.5|152|29|Yoʻldosh||gilamcha|Qor va loyni ushlab qoladi, suvda yuviladi.|Soni:4 dona;Materiali:rezina||||3
Qor tozalash choʻtkasi|avto|Qishki anjomlar|59000|75000|4.7|498|95|Yoʻldosh||chotka|Bir tomoni choʻtka, bir tomoni muz qirgʻich.|Uzunligi:62 sm||||3
Simli quloqchin, bolalar uchun|elektronika|Quloqchinlar|189000|239000|4.6|174|38|Zarra Texno||quloqchin-katta|Ovozi cheklangan, quloqni toliqtirmaydi. Yigʻilib, sumkaga oson sigʻadi.|Ulanish:simli;Rangi:binafsha||||3
Klassik qoʻl soati, charm tasmali|elektronika|Soatlar|429000|520000|4.8|203|21|Zarra Texno||soat-klassik|Yupqa korpus, kumushrang siferblat va jigarrang charm tasma.|Tasmasi:charm;Mexanizmi:kvars||||1
Qoʻl soati, toʻqima tasmali|elektronika|Soatlar|269000||4.6|158|26|Zarra Texno||soat-kanvas|Raqamlari yirik, bir qarashda oʻqiladi.|Tasmasi:toʻqima;Mexanizmi:kvars||||1
Shisha elektr choynak, 1 litr|texnika|Oshxona texnikasi|289000|350000|4.8|312|30|Qulay Uy||choynak-shisha|Issiqqa chidamli shisha, poʻlat qopqoq va aylanadigan taglik.|Hajmi:1 l;Korpusi:shisha va poʻlat||||3
Qoʻl blenderi|texnika|Oshxona texnikasi|249000|310000|4.6|267|44|Qulay Uy||blender-qol|Bir nechta tezlik, poʻlat pichoq. Shoʻrva va pyure uchun qulay.|Tezliklari:bir nechta;Rangi:oq||||3
Quruq va nam changyutgich|texnika|Tozalash|1290000|1590000|4.7|96|9|Qulay Uy||changyutgich-suv|Toʻkilgan suvni ham tortadi, bir nechta uchligi bor.|Turi:quruq va nam;Idishi:poʻlat||||3
Qovurgʻali qalpoq|kiyim|Aksessuarlar|89000|119000|4.7|188|75|Ayoz Moda||qalpoq-pushti|Yumshoq toʻqima, cheti qayiriladi.|Mavsum:qish;Oʻlchami:yagona|pushti|qalpoq||
Qovurgʻali qalpoq|kiyim|Aksessuarlar|89000|119000|4.7|164|62|Ayoz Moda||qalpoq-yashil|Yumshoq toʻqima, cheti qayiriladi.|Mavsum:qish;Oʻlchami:yagona|zaytun|qalpoq||
Pomponli qalpoq|kiyim|Aksessuarlar|139000||4.8|241|48|Ayoz Moda||qalpoq-pompon|Yirik toʻqima va yumshoq pompon.|Mavsum:qish;Rangi:bej||||
Moʻynali qishki etik|poyabzal|Etiklar|549000|720000|4.7|298|35|Qadam|36,37,38,39,40|etik-qora|Ichi issiq moʻyna, tagi yumshoq, orqasida zanjiri bor.|Mavsum:qish;Fasoni:kalta|qora|etik||3
Poshnali qishki botinka|poyabzal|Etiklar|689000|860000|4.6|127|28|Qadam|36,37,38,39,40|etik-poshna|Barqaror poshna, moʻynali yoqa va bogʻich.|Rangi:qora;Mavsum:kuz–qish||||3
Yugurish krossovkasi|poyabzal|Krossovkalar|459000|590000|4.7|519|49|Qadam|39,40,41,42,43,44|krossovka-kok|Toʻr mato oyoqni terlatmaydi, tagligi zarbani yumshatadi.|Rangi:toʻq koʻk;Taglik:EVA||||3
Qora keda|poyabzal|Krossovkalar|329000||4.5|402|66|Qadam|37,38,39,40,41,42,43|keda|Sodda va yengil, har kuni kiyishga qulay.|Rangi:qora;Taglik:rezina||||3
Koʻk naqshli yostiq|uy|Toʻqimachilik|139000|175000|4.7|182|52|Rishton uyi||yostiq-kok|Ikki tomoni ikki xil, ayvonda ham ishlatsa boʻladi.|Oʻlchami:43×43 sm||||3
Oq keramik chiroq|uy|Yoritish|359000|450000|4.8|221|17|Nurli uy||chiroq-ananas|Tagligi ananas shaklida, yorugʻligi iliq.|Balandligi:46 sm;Patroni:E27|||289000|3
Shisha tagli chiroq|uy|Yoritish|429000||4.7|109|14|Nurli uy||chiroq-shisha|Och yashil shisha shar va oq soyabon.|Balandligi:53 sm;Patroni:E27||||3
Poʻlat tova, qopqogʻi bilan|uy|Idishlar|279000|349000|4.6|236|33|Qulay Uy||tova-polat|Uch qavatli tub, induksion plitaga ham mos.|Diametri:22 sm;Hajmi:1,5 l||||3
Yogʻoch rangli salat kosasi|uy|Idishlar|199000|259000|4.7|148|29|Rishton uyi||kosa-yogoch|Katta kosa, qoshiq va sanchqisi bilan.|Diametri:35 sm;Materiali:melamin||||3
Firuza idishlar, 12 dona|uy|Idishlar|489000|620000|4.9|274|18|Rishton uyi||idish-firuza|Toʻrt kishilik likop va kosalar, sirida mayda darz naqshi bor.|Soni:12 dona;Materiali:melamin|||399000|3
Oq kosalar, 4 dona|uy|Idishlar|189000||4.8|305|40|Rishton uyi||kosa-oq|Sirtida mayin boʻrtma naqsh.|Soni:4 dona;Rangi:oq||||3
Shisha krujka|uy|Idishlar|29000|39000|4.6|487|140|Rishton uyi||krujka-shisha|Kakao, latte va choy uchun baland krujka.|Hajmi:350 ml;Materiali:shisha||||2
Arqon savat|uy|Saqlash|219000|279000|4.7|133|25|Rishton uyi||savat|Kiyim, oʻyinchoq yoki choyshab uchun keng savat.|Oʻlchami:55×35 sm;Materiali:paxta arqon||||1
Sayohat ryukzagi|bolalar|Ryukzaklar|429000|540000|4.8|196|22|Quvnoq||ryukzak-pushti|Chamadon kabi ochiladi, ichida choʻntaklari koʻp.|Rangi:pushti||||3
Shahar ryukzagi|bolalar|Ryukzaklar|379000|460000|4.7|171|27|Quvnoq||ryukzak-kok|Usti buklab yopiladi, noutbuk uchun boʻlimi bor.|Rangi:koʻk||||2
Gantellar toʻplami, tokchasi bilan|sport|Fitnes|1190000|1450000|4.9|84|8|Chempion||gantel-toplam|Uch xil vaznli olti gantel va poʻlat tokcha.|Soni:6 dona;Umumiy vazni:27 kg||||2
Yoga toʻshagi|sport|Fitnes|169000|210000|4.7|142|37|Chempion||gilam-qora|Rezina asosli, qoʻl va oyoq sirpanmaydi.|Qalinligi:5 mm;Materiali:rezina|qora|yoga||2
Akkumulyator kabeli|avto|Qishki anjomlar|189000|240000|4.8|357|43|Yoʻldosh||kabel-avto|Sovuqda oʻtirib qolgan akkumulyatorni boshqa mashinadan yoqish uchun.|Uzunligi:4,9 m;Gʻilofi:bor|||149000|3
Yukxona sumkasi|avto|Salon uchun|179000|229000|4.6|128|31|Yoʻldosh||sumka-avto|Boʻlimlarga ajratilgan, yigʻilganda yupqa boʻladi.|Uzunligi:58 sm;Rangi:qora||||2
Shina bosimi oʻlchagichi|avto|Anjomlar|259000||4.7|93|20|Yoʻldosh||nasos|Raqamli ekran va egiluvchan shlang.|Turi:raqamli||||
Oʻrindiq himoyasi, 2 dona|avto|Salon uchun|149000|195000|4.5|167|46|Yoʻldosh||pardoz-avto|Oʻrindiq orqasini kir va oyoq izidan saqlaydi, choʻntaklari bor.|Soni:2 dona;Rangi:qora||||2`;
const ITEMS=RAW.split('\n').map(l=>{const a=l.split('|');return{nm:a[0],cat:a[1],sub:a[2],price:+a[3],old:+a[4]||0,r:+a[5],rn:+a[6],stock:+a[7],by:a[8],siz:a[9]?a[9].split(','):[],imgs:[`img/${a[10]}.webp`,...Array.from({length:+a[16]||0},(_,i)=>`img/${a[10]}-${i+1}.webp`)],d:a[11],sp:a[12].split(';').map(x=>{const k=x.indexOf(':');return[x.slice(0,k),x.slice(k+1)]}),col:a[13],grp:a[14],deal:+a[15]||0}});
// CC BY suratlar mualliflari: rasm, nomi, muallif, manba
const CREDITS=[["archa", "I'm Dreaming of a White Christmas", "Mike Hammerton", "https://www.flickr.com/photos/mikehamm/5235251042"], ["shar", "20140103_80", "Robbie Sproule", "https://www.flickr.com/photos/robbie1/11830341964/"], ["parka", "Raincoat", "inger maaike", "https://www.flickr.com/photos/ingermaaike2/9407835345"], ["kardigan", "_DSC0063", "dangersquirrel", "https://www.flickr.com/photos/12076765@N05/15021515881"], ["atir", "carafe-en-verre-taille-1422", "ozalee.fr", "https://www.flickr.com/photos/92753474@N03/8431615114"], ["choynak", "Hizen Porcelain Teapot", "Rob Chant", "https://www.flickr.com/photos/cyberpunkdreams/3122254035"], ["mandarin", "DSCN6178", "redazadi", "https://www.flickr.com/photos/r4andred/2163980493"], ["apelsin", "Orange", "Roger H. Goun", "https://www.flickr.com/photos/sskennel/4581922160/"], ["choy", "Aeropress on the mountain", "Alper Çuğun", "https://www.flickr.com/photos/alper/14959046062"], ["kitob", "DesNamorados-28", "Rafael Nepô", "https://www.flickr.com/photos/rafaelnepo/14421389794"], ["manzara", "The tree road", "Justin Russell", "https://www.flickr.com/photos/nightthree/72436832"]];
const CITY=['Toshkent','Samarqand','Buxoro','Andijon','Fargʻona','Namangan','Qarshi','Termiz','Jizzax','Guliston','Navoiy','Urganch','Nukus','Nurafshon'];
const POINTS=CITY.flatMap((c,i)=>['Markaziy punkt','Bozor yonidagi punkt','Vokzal yonidagi punkt'].slice(0,i<6?3:2).map((n,j)=>({c,n,h:j==1?'08:00–20:00':'09:00–21:00',f:j!=1})));
// sarlavha, matn, tugma, sahifa, rasm, rang
const BANNERS=[['Issiq kiyin, sovuqda yayra','Parka, sharf va qalpoqlar bir joyda.','Qishki kiyim','turkum-kiyim','img/parka.webp','#8f2338'],['Dasturxonga firuza rang','Yangi yil kechasi uchun idishlar.','Idishlarni koʻrish','turkum-uy','img/idish-firuza-1.webp','#0d6f7b'],['Mashinani qishga tayyorlang','Kabel, choʻtka va gilamchalar.','Avto boʻlimi','turkum-avto','img/chotka-1.webp','#24465c']];
