# PRO MARKET

Onlayn bozor: sayt, server, baza, Payme va Click bitta loyihada. Qoʻshimcha paket kerak emas, faqat **Node.js 22.13+**.

`index.html` ni ikki marta bosib ochsangiz, sinov sayti ishlaydi: tepadagi tugmalar bilan xaridor, sotuvchi va administrator boʻlib koʻriladi. U yerdagi savdo oʻylab topilgan, maʼlumot faqat shu brauzerda turadi. Haqiqiy doʻkon quyidagi server orqali ishlaydi.

**Xaridor:** qidiruv, filtrlar, oʻlcham va rang, suratlar galereyasi, taqqoslash, sevimlilar, savat, promokod, punkt yoki kuryer (kun va vaqt bilan), Payme, Click, naqd, boʻlib toʻlash, buyurtma holati, olish kodi, chek, qaytarish, suratli sharh, savol-javob, bonus va keshbek, doʻstni taklif qilish, sovgʻa kartasi, narx tushsa yoki sotuvga chiqsa xabar, yordam chati, lotin va kirill.
**Sotuvchi:** doʻkon sahifasi, mahsulot qoʻshish (6 surat, oʻlchamlar, aksiya), buyurtmalar, savollarga javob, savdo grafigi, balans va pul yechish soʻrovi.
**Boshqaruv:** hisobot, buyurtmalar va jadval (CSV), mahsulotlarni tekshirish, mijozlar, xodim huquqi, doʻkonlar, chat, promokod, sovgʻa kartasi, punkt, turkum, banner, narx va foiz sozlamalari.

## 1. Kompyuterda ishga tushirish

```bash
cp .env.example .env
```

`.env` ichida `BASE_URL=http://localhost:3000`, `TRUST_PROXY=0` qiling, soʻng:

```bash
npm run seed
```

```bash
npm run admin -- +998901234567
```

```bash
npm start
```

`http://localhost:3000` ni oching. Administrator paroli ikkinchi buyruqda bir marta chiqadi. Kirgach: Profil → Boshqaruv paneli.

## 2. Serverga qoʻyish (Ubuntu VPS)

1. Domenni server IP manziliga ulang.
2. Loyihani serverga koʻchiring, `.env` da `BASE_URL=https://domeningiz.uz`, `TRUST_PROXY=1` yozing.
3. Docker bilan:

```bash
docker build -t qorbozor . && docker run -d --name qorbozor --restart always --env-file .env -e DATA_DIR=/data -v qorbozor-data:/data -p 127.0.0.1:3000:3000 qorbozor
```

```bash
docker exec qorbozor npm run admin -- +998901234567
```

4. HTTPS uchun Caddy, `/etc/caddy/Caddyfile`:

```
domeningiz.uz {
    reverse_proxy 127.0.0.1:3000
}
```

Baza va yuklangan rasmlar `DATA_DIR` papkasida. Nusxa olish: `npm run backup` (rasmlar uchun `uploads` papkasini ham saqlang). Doimiy diski yoʻq hostingda maʼlumot oʻchib ketadi. Bir vaqtda faqat bitta server nusxasi ishlasin.

## 3. Payme

1. Payme Business bilan shartnoma tuzing (YaTT yoki MChJ, bank hisobraqami kerak), «Merchant API» turidagi kassa oching.
2. Kabinetda **Endpoint URL**: `https://domeningiz.uz/pay/payme`, hisob (account) maydoni: `order_id`.
3. `.env`: `PAYME_MERCHANT_ID`, `PAYME_KEY`. Avval sinov kaliti va `PAYME_TEST=1` bilan Payme sinov muhitidagi (test.paycom.uz) tekshiruvlardan oʻting.
4. Keyin haqiqiy kalitni yozing, `PAYME_TEST=0` qiling va serverni qayta ishga tushiring.

## 4. Click

1. Click bilan shartnoma tuzing, «SHOP API» xizmatini oching.
2. Kabinetda **Prepare URL**: `https://domeningiz.uz/pay/click/prepare`, **Complete URL**: `https://domeningiz.uz/pay/click/complete`.
3. `.env`: `CLICK_MERCHANT_ID`, `CLICK_SERVICE_ID`, `CLICK_SECRET_KEY`. Serverni qayta ishga tushiring.
4. Kichik summada bitta haqiqiy toʻlov qilib koʻring.

Kalit yozilmagan toʻlov usuli saytda koʻrinmaydi.

## 5. Haqiqiy savdodan oldin

- `npm run unseed` namuna mahsulot, punkt va promokodni olib tashlaydi. Oʻz mahsulotlaringizni «Sotuvchi kabineti»dan qoʻshing.
- Boshqaruv paneli → Sozlamalar: yetkazish narxi, bonus, komissiya, aloqa va rekvizitlarni yozing.
- Xodimga «Mijozlar» boʻlimida **Xodim** huquqini bering: u faqat buyurtma va chatni koʻradi.
- **Boʻlib toʻlash** doʻkonning oʻz nasiyasi: ariza tasdiqlanadi, oylik toʻlovlar qoʻlda belgilanadi. Bank ulanmagan, shuning uchun boshida oʻchiq turadi. Yoqishdan oldin qonuniy talablarini aniqlang.
- **Telegram:** 6-boʻlimga qarang. Xodimlarga boradigan xabarda mijoz ismi, telefoni va manzili boʻlmaydi.
- Xarid qoidalari va maxfiylik sahifalari namuna matn, ularni yurist bilan koʻrib chiqing.
- **Fiskal chek:** mahsulotning MXIK kodi va QQS maʼlumotini Payme/Click ga uzatish hali qoʻshilmagan. Tartibini ularning menejeridan soʻrang.
- **SMS tasdiqlash yoʻq:** hisob telefon va parol bilan ochiladi, raqam egasi tekshirilmaydi. Parolni unutgan mijozga administrator yoki bot (`/parol`) yangi parol beradi. Telegram orqali kirganda raqamni Telegram tasdiqlaydi.
- **Pul qaytarish** Payme yoki Click kabinetidan qilinadi. Payme qaytarganda buyurtma oʻzi yangilanadi, Clickda «Pul qaytarildi»ni bosasiz.
- Sotuvchi balansi saytda hisoblanadi, pulni oʻzingiz oʻtkazib, «Oʻtkazildi»ni bosasiz.

## 6. Telegram bot va Mini App

**Haqiqiy doʻkon.** `.env` ga `TELEGRAM_BOT_TOKEN` ni yozing (`BASE_URL` https boʻlishi shart) va serverni qayta ishga tushiring. Server oʻzi:

- botning pastki chap burchagiga «Doʻkon» tugmasini qoʻyadi, `/start` ga javob beradi;
- mijozni Telegramdagi raqami bilan parolsiz kiritadi;
- buyurtma holati va olish kodini mijozga, yangi buyurtma xabarini administrator va xodimlarga yuboradi (ular ham botga oʻz raqamini bir marta yuborishi kerak);
- botga yozilgan savolni yordam chatiga oʻtkazadi, javobni botga qaytaradi;
- `/parol` buyrugʻi bilan saytga yangi parol beradi.

Bitta tokenni bir vaqtda faqat bitta dastur ishlatsin. Tokenni hech kimga yubormang, GitHubga qoʻymang.

**Sinov koʻrinishi (serversiz).** GitHub Pages `gh-pages` shoxidan ishlaydi. Mini App manzili: `https://<login>.github.io/<repo>/mini/`. Saytni oʻzgartirgach, uni yangilash: `git push origin main:gh-pages`. Buyurtmalar faqat xaridorning telefonida qoladi, doʻkon egasiga kelmaydi.

## Fayllar

`server/core.js` doʻkonning butun qoidasi (server ham, sinov sayti ham shuni ishlatadi) · `server/` server, baza, toʻlov · `client/`, `style.css`, `shell.html`, `data.js` sayt manbasi, oʻzgartirgach `python3 build.py` · `public/` tayyor sayt · `vendor/` sinov sayti uchun sql.js (MIT) · `npm test` sinovlar.
Suratlar CC BY litsenziyasida, mualliflari saytning «Suratlar mualliflari» sahifasida; bu sahifani suratlar ishlatilguncha saqlang.
