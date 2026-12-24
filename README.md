# Saha112

**Hastane öncesi acil sağlık eğitimi için çevrimdışı Türkçe vaka kütüphanesi.**

Saha112 is a Turkish-language web app for studying prehospital emergency care. Search **37 adult case cards** across **12 categories**, compare the branches of a flowchart and trace each card to its source. Two core protocols are included.

**[Uygulamayı aç · Open the app](https://mehmetyildiz03.github.io/saha/)** · [Türkçe](#türkçe) · [English](#english) · [Katkı · Contribute](CONTRIBUTING.md) · [Kaynaklar · Sources](CONTENT_SOURCES.md)

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Validate and deploy Saha](https://github.com/mehmetyildiz03/saha/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/mehmetyildiz03/saha/actions/workflows/pages.yml)

> [!IMPORTANT]
> Yalnızca eğitim ve tekrar içindir. Saha112 bağımsız bir projedir. Sağlık Bakanlığının resmî uygulaması değildir. Gerçek hasta bakımında kullanmayın.
>
> For education only. This independent project has no independent clinical validation and is not an official Ministry of Health app. Do not use it for patient care. [Kullanım sınırları · Medical disclaimer](DISCLAIMER.md)

![Masaüstünde Keşfet sayfası, arama alanı ve vaka kategorileri · Desktop library and search](docs/screenshots/desktop-home.png)

## Türkçe

**Örnek çalışma** — Arama kutusuna `Isırma` yazın ve **Isırma ve Sokmalar** kartını açın. Kart başlığındaki algoritma kodunu ve PDF sayfasını bulun. **Kaynak** bölümünden Ek-2'yi açıp kartı resmî şemayla karşılaştırın.

- **Tekrar yapın.** Dalları olan şemalarda tüm seçenekleri birlikte inceleyin. Kendinizi sınamak için sonuçları topluca gizleyip yeniden açın.
- **Çevrimdışı çalışın.** İlk yüklemeyi internet bağlantısıyla tamamlayın. Vaka kartları ve uygulamayla gelen beş belge çevrimdışı açılır. Bakanlığın sitesi ve harici PDF için internet gerekir.
- **Görünümü seçin.** Hızlı Referans aynı içeriğin sırasını değiştirir. Favoriler ve tema tercihi tarayıcıda saklanır.

Bu sürüm yetişkin vakalarını kapsar. Çocuk ve doğum/yenidoğan bölümleri inceleme tamamlanana kadar kapalıdır. Arama kutusuna veya hata bildirimlerine gerçek hasta bilgisi girmeyin.

## English

**Try a case** — Search for `Isırma` and open **Isırma ve Sokmalar** (bites and stings). The heading identifies the algorithm and printed page. Open **Kaynak** (source) to compare the card with the original Ek-2 flowchart.

- **Study the alternatives.** Reveal or hide all branches together for self-study. Quick Reference changes the reading order.
- **Study offline.** Load the app online once to cache the cards and five bundled documents. External websites and the Ministry PDF require connectivity.
- **Keep a reading list.** Favorites and theme preferences stay in the browser.

The interface and source material are in Turkish. Pediatric and obstetric/neonatal content remains disabled pending review. Keep patient information out of searches and issue reports.

### Mobil görünüm / Mobile preview

| Koyu tema · Dark mode | Vaka kartı · Case detail |
| :---: | :---: |
| <img src="docs/screenshots/mobile-dark.png" width="285" alt="Koyu temada mobil ana sayfa · Mobile home in dark mode"> | <img src="docs/screenshots/mobile-detail.png" width="285" alt="Isırma ve Sokmalar vaka kartı · Bites and stings case card"> |

[Tarayıcı testi ve ekran görüntüleri · Browser run and screenshots](https://github.com/mehmetyildiz03/saha/actions/runs/51595370893) · [Kaynak geçmişi · Source history](SOURCE-HISTORY.md)

## Doğrulama / Verification

| Kontrol · Check | Kapsam · Scope |
| --- | --- |
| [Veri · Data](scripts/validate.mjs) | 37 vaka ve 5 özel sıvı kaydı · 37 cases and 5 source-specific fluid checks |
| [Tarayıcı · Browser](scripts/browser-smoke.mjs) | 37 vaka, 2 protokol, 64 dal, 50 sonuç · Mobile and desktop, light and dark themes, offline access |
| [Kaynak bütünlüğü · Integrity](scripts/design-audit.mjs) | Klinik dosyanın sürümle eşleşmesi · Byte-for-byte comparison with the recorded clinical snapshot |

Otomatik kontroller yazılımın davranışını sınar. Klinik geçerlilik ayrıca değerlendirilmelidir. Automated tests do not establish clinical safety.

[Beş kaydın incelemesi · Limited source review](CLINICAL_REVIEW.md) · [Kullanım kapsamı · Intended use](REGULATORY_ASSESSMENT.md)

### Proje yapısı

| Dosya | Görev |
| --- | --- |
| `index.html`, `saha-design.css` | 3.1.0 arayüzü |
| `app-core.js` | Arama, gezinme ve etkileşimli gösterim |
| `cases-data.js` | Kaynak izleriyle yapılandırılmış klinik içerik |
| `manifest.webmanifest`, `sw.js` | PWA ve çevrimdışı çalışma |
| `scripts/` | İkon üretimi, kaynak/veri, arayüz ve tarayıcı kontrolleri |
| `SOURCE-HISTORY.md` | Önceki uygulamadan aktarılan geliştirme ve içerik geçmişi |

Uygulama HTML, CSS ve JavaScript ile çalışır. Ürün çalışırken npm veya CDN bağımlılığı yoktur. Node.js ve Playwright test ortamında, Python ise ikon üretiminde kullanılır. Yerel depolama ve önbellek kullanıcı tercihleriyle çevrimdışı işleyişi destekler.

Static HTML, CSS and JavaScript. The app has no runtime npm or CDN dependencies.

## Yerel geliştirme ve test / Local development and testing

Git, Node.js 24 ve Python 3 ile başlayın / Start with Git, Node.js 24 and Python 3.

```sh
git clone https://github.com/mehmetyildiz03/saha.git
cd saha
python3 scripts/build_icons.py
python3 -m http.server 8000
```

Tarayıcıda http://localhost:8000 adresini açın. Use localhost or HTTPS for offline support.

Proje dizininde ikinci bir terminal açın. Run these checks from the project root in a second terminal.

```sh
node --check cases-data.js
node --check app-core.js
node --check sw.js
node scripts/validate.mjs
node scripts/ui-audit.mjs
node scripts/design-audit.mjs
npm install --no-save --no-package-lock playwright@1.65.1
npx playwright install chromium
node scripts/browser-smoke.mjs
```

Linux'ta gereken sistem paketleri için `npx playwright install --with-deps chromium` kullanılabilir.

GitHub Pages, Actions yayın akışıyla çalışacak şekilde tasarlanmıştır. `main` dalındaki yayın öncesinde doğrulama ve mobil/masaüstü tarayıcı testleri yürütülür. Test çıktıları ve ekran görüntüleri [Actions](https://github.com/mehmetyildiz03/saha/actions) üzerinden takip edilebilir. Main/root statik yayın seçeneğinde test kapısı zorunlu olmayabilir.

## Lisans / License

Saha112'nin özgün yazılımı, testleri, veri şeması, özgün sunum ve dokümantasyon kısımları, proje sahibinin ve katkı verenlerin lisans verme yetkisine sahip olduğu ölçüde [Apache License 2.0](LICENSE) ile lisanslanmıştır. Telif bildirimi [NOTICE](NOTICE) dosyasındadır. Lisans ticari kullanım ve türev yazılım dağıtımına lisans koşulları dahilinde izin verir.

- Resmî Ek-2 içeriği ve doğrudan kaynak aktarımları Saha112 tarafından yeniden lisanslanmaz. Bkz. [CONTENT_SOURCES.md](CONTENT_SOURCES.md).
- Saha112/Saha adı, logosu (marka grafiği ve uygulama ikonları dahil) ve diğer marka işaretleri, marka varlığı olarak yazılım lisansı kapsamı dışındadır. Apache 2.0'ın 6. bölümü uyarınca marka kullanım hakkı verilmez; kaynağın olağan biçimde belirtilmesi saklıdır. Bu açıklama bir marka tescili iddiası değildir.
- Harici geliştirme araçları ve olası üçüncü taraf materyalleri kendi hak ve lisanslarına tabidir. Bkz. [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The original software is licensed under Apache-2.0 to the extent the project has rights to grant that license. Official clinical source material is separately attributed and is not relicensed. Project names, logos and brand artwork are excluded as brand assets; trademark rights are not granted beyond Apache 2.0 section 6. Third-party materials retain their respective licenses.

## Katkı ve güvenlik / Contributing and security

- [CONTRIBUTING.md](CONTRIBUTING.md) — katkı süreci ve klinik kaynak değişiklikleri / contribution guidelines.
- [SECURITY.md](SECURITY.md) — güvenlik açığı ve klinik içerik hatası bildirimi / reporting vulnerabilities and content discrepancies.
- [DISCLAIMER.md](DISCLAIMER.md) — tıbbi kullanım sınırları / medical-use limitations.

## Geliştirme geçmişi / Development history

Eski [Saha112 deposu](https://github.com/mehmetyildiz03/gith), projenin önceki geliştirme geçmişini içerir. Yeni depo, [V0.59.10 kaynak revizyonundan](https://github.com/mehmetyildiz03/gith/commit/3dd70de767aeb9d55dd64cd30cc6d215b975358b) bağımsız arayüze taşınmıştır. Klinik veri Git blob kimliği `ed6f8af231e4faa434006c26ee05fcf15eb1089b` olarak korunur; doz, kaynak, klinik kapsam ve yetki mantığı arayüz yenilemesi sırasında değiştirilmemiştir. Önceki depo bu lisans değişikliğinin hedefi değildir.

### Saha 2.0

Keşfet, Kütüphane ve Kaydedilenler ekranları, kategori kutuları, masaüstü sol navigasyon, mobil yüzen menü, vaka ızgarası ve zaman çizgisi tarzında kritik adımlar.

### Saha 3.1.0

Bağımsız tasarım sistemi, mobil taşma düzeltmeleri, dokunma hedefleri, duyarlı düzende karar dalları, tüm dalları karşılaştırma ve Hızlı Referans modunda DOM ile görsel sıralamanın uyumu. Kaynak referansları, uyarılar ve yetki gösterimleri korunur. Tarihsel `styles.css` git içinde kalır, ancak yüklenmez, önbelleğe alınmaz veya Actions yayınında dağıtılmaz.

The redesign preserves the previous clinical source bytes and separates its PWA cache and preferences from the earlier application. See [SOURCE-HISTORY.md](SOURCE-HISTORY.md) for detailed change and audit records.
