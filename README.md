# Saha112 / Saha

Hastane öncesi acil sağlık konularında eğitim, tekrar ve resmî kaynaklara hızlı erişim için mobil öncelikli, bağımsız bir web uygulaması (PWA).

*A mobile-first, offline-capable educational and reference app for prehospital emergency care in Türkiye.*

[Uygulamayı aç / Open the app](https://mehmetyildiz03.github.io/saha/) · [Geliştirme geçmişi / Source history](SOURCE-HISTORY.md) · [Kalite kontrolleri / CI](https://github.com/mehmetyildiz03/saha/actions) · [Katkıda bulun / Contribute](CONTRIBUTING.md)

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Validate and deploy Saha](https://github.com/mehmetyildiz03/saha/actions/workflows/pages.yml/badge.svg)](https://github.com/mehmetyildiz03/saha/actions/workflows/pages.yml)

[Beş sıvı kaydının kaynak incelemesi](CLINICAL_REVIEW.md) · [Kullanım kapsamı](REGULATORY_ASSESSMENT.md)

> **Önemli:** Saha112 resmî bir Sağlık Bakanlığı uygulaması değildir. Bu sürüm yalnızca eğitim ve referans içindir. Gerçek hasta bakımında kullanmayın. [Tıbbi kullanım açıklamasını](DISCLAIMER.md) ve [resmî içerik kaynaklarını](CONTENT_SOURCES.md) okuyun.

## Türkçe

Saha112'nin amacı, Türkçe hastane öncesi acil sağlık kaynaklarını aranabilir, mobilde okunabilir ve çevrimdışı erişilebilir bir eğitim rehberine dönüştürmektir. Proje kişisel bir girişim olarak geliştirilmiştir.

### Özellikler

- 37 yetişkin vaka kartı ve 2 temel protokol; SB-ASH-Y-01–Y-41 kaynak algoritmalarına karşılık gelen kayıtlar.
- Tüm dalları birlikte inceleme, tekrar için topluca gizleme ve yeniden açma.
- Vaka, protokol ve içerik arama; kategoriye göre gezinme ve favoriler.
- Mobil öncelikli arayüz, açık/koyu tema, Hızlı Referans görünümü ve PWA olarak çevrimdışı erişim (ilk başarılı yüklemeden sonra).
- Kayıt düzeyinde algoritma kodu, PDF sayfası ve kaynak bilgileri. Çocuk ve doğum/yenidoğan bölümleri kalite kontrolü tamamlanana kadar kapalıdır.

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

## English

Saha112 is an independent project designed to make Turkish prehospital emergency care flowcharts searchable, readable on phones and available offline for education and study. It includes 37 adult case cards, two core protocols and references to official source algorithms, pages and versions.

- Compare all source branches together. Hide and reveal the group for self-study.
- Search, categories, favorites, light/dark themes and a compact reference layout.
- Static HTML, CSS and JavaScript with a progressive web app service worker.
- Automated data-integrity, UI and browser regression checks.
- Pediatric and obstetric/neonatal sections remain disabled pending quality review.

For education and reference only. Do not use for patient care. The project is **not an official Ministry of Health application** and is not independently validated for clinical decision-making. Consult the [medical disclaimer](DISCLAIMER.md) and [clinical content sources](CONTENT_SOURCES.md).

## Yerel geliştirme ve test / Local development and testing

Git, Node.js 24 ve Python 3 ile başlayın / Start with Git, Node.js 24 and Python 3.

```sh
git clone https://github.com/mehmetyildiz03/saha.git
cd saha
python3 scripts/build_icons.py
python3 -m http.server 8000
```

Tarayıcıda http://localhost:8000 adresini açın. PWA davranışı için localhost veya HTTPS kullanın.

Ayrı terminalde / In a separate terminal:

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

Son kaynak sürümü 3.1.0 için [25 Kasım 2026 (TR) CI çalışması](https://github.com/mehmetyildiz03/saha/actions/runs/45514056821) başarılıdır. Bu otomatik kontroller yazılım davranışı ve kaynak bütünlüğünü değerlendirir; bağımsız klinik validasyon yerine geçmez.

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
