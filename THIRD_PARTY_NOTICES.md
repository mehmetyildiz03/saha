# Third-party notices / Üçüncü taraf bildirimleri

Saha112'nin özgün yazılımı [Apache-2.0](LICENSE) lisansı altındadır. Aşağıdaki bileşenler kendi lisans ve bildirim koşullarına tabidir. Bu liste, mevcut depo kaynakları ve CI tanımlarındaki doğrudan dış araçlar için hazırlanmıştır.

## Geliştirme ve CI araçları

| Bileşen | Kullanım | Lisans ve kaynak |
| --- | --- | --- |
| Playwright 1.65.1 | Tarayıcı testi, geliştirme bağımlılığı | [Apache-2.0](https://github.com/microsoft/playwright/blob/v1.65.1/LICENSE), [NOTICE](https://github.com/microsoft/playwright/blob/v1.65.1/NOTICE) |
| actions/checkout@v7 | GitHub Actions | [MIT](https://github.com/actions/checkout/blob/v7/LICENSE) |
| actions/setup-node@v7 | GitHub Actions | [MIT](https://github.com/actions/setup-node/blob/v7/LICENSE) |
| actions/upload-artifact@v7 | GitHub Actions | [MIT](https://github.com/actions/upload-artifact/blob/v7/LICENSE) |
| actions/configure-pages@v5 | GitHub Pages | [MIT](https://github.com/actions/configure-pages/blob/v5/LICENSE) |
| actions/deploy-pages@v5 | GitHub Pages | [MIT](https://github.com/actions/deploy-pages/blob/v5/LICENSE) |
| Node.js 24 | JavaScript çalışma ve test ortamı | [MIT ve bileşen lisansları](https://github.com/nodejs/node/blob/v24.x/LICENSE) |
| Python 3 | PNG ikon üretimi, standart kütüphane | [Python Software Foundation lisansı ve diğer bildirimler](https://docs.python.org/3/license.html) |
| Chromium | Playwright tarafından test için kurulan tarayıcı | [Chromium lisansı ve üçüncü taraf bileşenler](https://chromium.googlesource.com/chromium/src/+/main/LICENSE) |

Playwright ve onun Chromium dağıtımı uygulamaya gömülmez; CI/geliştirme ortamına ayrıca kurulur. Playwright, Microsoft ve katkıda bulunanların eseridir; Puppeteer kaynaklı bölümleri de içerdiği kendi NOTICE dosyasında belirtilir. Yukarıdaki sürüm bağlantıları ilgili doğrudan bağımlılıkların lisans metinlerine erişim sağlar. Bunlar bir bağımlılık ağacı veya geçişli bağımlılıkların eksiksiz SBOM denetimi değildir. Bu araçlar ayrıca paketlenirse, ilgili tam lisans metinleri ve bildirimleri de dağıtıma eklenmelidir.

## İstemci tarafı ve varlıklar

- Mevcut statik uygulamanın HTML, CSS ve JavaScript yükleme tanımlarında harici JavaScript paketi, CDN veya harici font yüklemesi tespit edilmedi. Depoda bir npm paket manifesti veya kilit dosyası bulunmuyor.
- `icon.svg`, `icon-192.png`, `icon-512.png` ve `apple-touch-icon.png` marka varlıklarıdır. PNG'ler `scripts/build_icons.py` tarafından üretilir. Marka işaretleri için [NOTICE](NOTICE) ve [README.md](README.md#lisans--license) kapsamına bakın.
- OSS-1 kapsamında `index.html` ve `app-core.js` içindeki 24×24 arayüz simgeleri ve 12 kategori çizimi proje için yeniden çizildi. Harici simge paketi kullanılmadı. Önceki çizimlerin kökeni tespit edilemedi. 220×220 giriş illüstrasyonu ve ayrı marka dosyaları korunmuştur. Bunların kaynak geçmişi ayrıca teyit edilmelidir.
- Resmî Bakanlık içeriğinin kaynağı ve kullanım dayanağı ayrı olarak [CONTENT_SOURCES.md](CONTENT_SOURCES.md) içinde belirtilmiştir.

## English summary

The static runtime has no identified bundled npm or CDN dependencies. Testing and GitHub Actions tools are installed separately and retain their respective upstream licenses. The list covers direct tools observed in the current repository, not a complete transitive dependency inventory. The 24×24 interface icons were redrawn for this project without an external icon pack. The retained hero illustration and brand assets still require provenance review. If you find unattributed third-party material, report it using the [contribution](CONTRIBUTING.md) or [security reporting](SECURITY.md) instructions as appropriate.
