# Zehace — Çevrimiçi Müzik Platformu

**Web Teknolojileri Dönem Ödevi (Seçenek B – Üç Kişilik Grup Çalışması)**

## Proje Hakkında
**Zehace**, Spotify web arayüzünden esinlenilerek **HTML5**, **CSS3** ve temel düzey **JavaScript** ile geliştirilmiş özgün ve statiğe yakın bir müzik dinleme platformudur. Projede 5 farklı kategoride toplam **25 adet telifsiz (royalty-free)** şarkı yer almaktadır.

- **Örnek Alınan Web Sitesi:** https://open.spotify.com

## Grup Üyeleri ve Görev Dağılımı

| Grup Üyesi | Sorumlu Olduğu Bölümler |
| :--- | :--- |
| **Zekeriya Efe Bayram (26120205015)** | `index.html`, Zehace logosu, genel CSS3 sayfa düzeni (`css/style.css`) ve basit müzik çalar (`js/player.js`) |
| **Ceylin Melenli (26120205002)** | `kategoriler.html`, `calma-listeleri.html`, 5 kategori ve 25 telifsiz şarkının düzenlenmesi |
| **Havva Kahrıman (26120205075)** | `kitapligim.html`, `hakkimizda.html` ve iletişim/şarkı öneri formu |

## Sayfalar (5 Adet HTML5 Sayfası)
1. `index.html` — Ana Sayfa (Karşılama alanı, 5 kategori kartı ve öne çıkan 5 şarkı)
2. `kategoriler.html` — Kategoriler (5 kategorinin tamamı ve toplam 25 şarkı)
3. `calma-listeleri.html` — Hazır Çalma Listeleri (Ders ve Kodlama, Hareketli Parçalar, Gece Dinlenme)
4. `kitapligim.html` — Kitaplığım (Beğenilen şarkılar listesi)
5. `hakkimizda.html` — Hakkımızda (Proje bilgisi, 3 kişilik ekip görev dağılımı ve iletişim/şarkı öneri formu)

## Klasör Yapısı
```text
zehace/
├── index.html
├── kategoriler.html
├── calma-listeleri.html
├── kitapligim.html
├── hakkimizda.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── player.js
├── gorseller/
│   ├── zehace-logo.svg
│   ├── kapak-pop.svg
│   ├── kapak-elektronik.svg
│   ├── kapak-caz.svg
│   ├── kapak-klasik.svg
│   └── kapak-rock.svg
└── sarkilar/
    ├── pop/         (5 telifsiz MP3 şarkı)
    ├── elektronik/  (5 telifsiz MP3 şarkı)
    ├── caz/         (5 telifsiz MP3 şarkı)
    ├── klasik/      (5 telifsiz MP3 şarkı)
    └── rock/        (5 telifsiz MP3 şarkı)
```

## Kullanılan Teknolojiler ve Özellikler
- **HTML5:** Semantik etiketler (`<header>`, `<nav>`, `<aside>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<audio>`)
- **CSS3:** Flexbox, CSS Grid, mobil uyumluluk (`@media`), özel Z–H–C monogram logosu ve **6 farklı renk teması** (Yeşil, Pembe, Mavi, Sarı, Mor, Pembe+Mor+Mavi)
- **Temel JavaScript:** `js/player.js` dosyasında şarkı seçme, oynat/duraklat, önceki/sonraki parça, süre/ses çubuğu, favori butonu, `localStorage` ile kalıcı tema seçimi ve form gönderim mesajı bulunur.

## Telif Hakkı ve Müzik Lisansı
Projede yer alan 25 şarkının tamamı telifsiz (royalty-free) olup **Kevin MacLeod (incompetech.com)** tarafından **Creative Commons: By Attribution 4.0 (CC BY 4.0)** lisansı ile paylaşılmıştır.
- Lisans adresi: http://creativecommons.org/licenses/by/4.0/

## Çalıştırma ve GitHub Pages
Herhangi bir kurulum gerekmez:
1. Projeyi indirip `index.html` dosyasını tarayıcıda açarak doğrudan kullanabilirsiniz.
2. GitHub deposunda **Settings → Pages → Branch: `main` / `/ (root)`** seçilerek site doğrudan canlı olarak yayınlanabilir.
