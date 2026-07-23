# 🏛️ Filozoflar Tartışıyor

Bir konu ver, 4 büyük filozof (**Sokrates**, **Aristoteles**, **Platon**, **Nietzsche**) kendi karakteristik felsefi tarzlarına göre o konu hakkında tartışsın.

Bu proje, Git/GitHub öğrenimi için hazırlanmış basit, bağımlılığı az bir Node.js konsol uygulamasıdır.

## 📸 Örnek Çıktı

```
$ npm start
Tartışma konusu girin (Örn: "Adalet nedir?"): Özgürlük nedir?

====================================================
  FİLOZOFLAR TARTIŞIYOR 🏛️
  Konu: "Özgürlük nedir?"
====================================================

Sokrates:  (Sokratik Sorgulama)
Peki "Özgürlük nedir?" derken tam olarak neyi kastediyoruz?
...
```

## 🚀 Kurulum

```bash
git clone https://github.com/KULLANICI_ADIN/filozoflar-tartisiyor.git
cd filozoflar-tartisiyor
npm install
```

## ▶️ Çalıştırma

```bash
npm start
```
Terminal sizden bir tartışma konusu isteyecek. Alternatif olarak konuyu doğrudan komutla da verebilirsiniz:

```bash
node main.js "Adalet nedir?"
```

## 📁 Proje Yapısı

```
filozoflar-tartisiyor/
├── package.json
├── main.js                  → Uygulamayı başlatan ana dosya
├── philosophers/
│   ├── socrates.js          → Sokrates'in cevap mantığı
│   ├── socrates.skill.md    → Sokrates'in "kimlik kartı" (felsefe, üslup)
│   ├── aristotle.js
│   ├── aristotle.skill.md
│   ├── plato.js
│   ├── plato.skill.md
│   ├── nietzsche.js
│   └── nietzsche.skill.md
└── README.md
```

## ➕ Yeni Bir Filozof Ekleme

1. `philosophers/` klasörüne `kant.js` ve `kant.skill.md` dosyaları ekleyin.
2. `kant.js` içinde diğer filozof dosyalarındaki yapıyı (`name`, `file`, `color`, `generateResponse`) örnek alın.
3. `main.js` içindeki `philosophers` dizisine yeni modülü ekleyin.

## 📄 Lisans

MIT — bkz. [LICENSE](./LICENSE)
