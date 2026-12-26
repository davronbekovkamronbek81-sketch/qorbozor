# Qorbozor: ishga tushirish

Onlayn doʻkon: sayt, server, baza, Payme va Click bitta loyihada. Qoʻshimcha paket kerak emas, faqat **Node.js 22.13+**.

## 1. Kompyuterda sinash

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
- `SHOP_CONTACT` ga doʻkon rekvizitlari va aloqa raqamini yozing.
- **Fiskal chek:** mahsulotning MXIK kodi va QQS maʼlumotini Payme/Click ga uzatish hali qoʻshilmagan. Tartibini ularning menejeridan soʻrang.
- **SMS tasdiqlash yoʻq:** hisob telefon va parol bilan ochiladi, raqam egasi tekshirilmaydi. Parol tiklash ham yoʻq.
- **Pul qaytarish** Payme yoki Click kabinetidan qilinadi. Payme qaytarganda buyurtma oʻzi yangilanadi, Clickda «Pul qaytarildi»ni bosasiz.
- Sotuvchilarga pulni taqsimlash saytdan tashqarida hal qilinadi.

## Fayllar

`server/` server, baza, toʻlov · `public/` tayyor sayt · `app.js`, `live.js`, `data.js`, `style.css`, `shell.html` manba, oʻzgartirgach `python3 build.py` · `npm test` sinovlar.
Suratlar CC BY litsenziyasida, mualliflari saytning «Suratlar mualliflari» sahifasida; bu sahifani suratlar ishlatilguncha saqlang.
