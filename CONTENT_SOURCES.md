# Klinik içerik kaynakları / Clinical content sources

## Birincil kaynak

| Alan | Bilgi |
| --- | --- |
| Belge | Hastane Öncesi Acil Tıbbi Yardım ve Bakım Akış Şemaları (Ek-2) |
| Yayımlayan | T.C. Sağlık Bakanlığı |
| Dayanak | Ambulans ve Acil Bakım Teknikerleri ile Acil Tıp Teknisyenlerinin Çalışma Usul ve Esaslarına Dair Tebliğ |
| Ek-2 değişikliği | 25 Ağustos 2026, Resmî Gazete sayı 33351 |
| Ana tebliğ | 26 Mart 2009, Resmî Gazete sayı 27181 |
| Resmî belge | [Ek-2 PDF (148 sayfa)](https://dosyamerkez.saglik.gov.tr/Eklenti/55773/0/ek-2-hastane-oncesi-acil-tibbi-yardim-ve-bakim-akis-semalaripdf.pdf) |
| Resmî Gazete | [25 Ağustos 2026 tarihli sayı](https://resmigazete.gov.tr/25.08.2026) |
| Bakanlık duyurusu | [Acil Sağlık Hizmetleri Genel Müdürlüğü, 31 Ağustos 2026](https://acilafet.saglik.gov.tr/TR-120033/hastane-oncesi-acil-tibbi-yardim-ve-bakim-akis-semalari-yayimlandi.html) |
| Alternatif resmî erişim | [İzmir İl Ambulans Servisi Başhekimliği, 12 Ekim 2026](https://izmiriasb.saglik.gov.tr/TR-394946/hastane-oncesi-acil-tibbi-yardim-ve-bakim-akis-semalari.html) |

Bağlantılar 24 Aralık 2026 tarihinde kontrol edildi. Klinik veride kayıtlı eski Bakanlık sayfası (TR-119840) o tarihte sayfa bulunamadı yanıtı verdi. Doğrudan PDF ve alternatif resmî sayfa erişilebildi. Yeni bir resmî sürüm yayımlanmışsa güncel mevzuat esas alınır.

## İçerik kapsamı ve izlenebilirlik

- Depodaki `cases-data.js`, 37 yetişkin vaka kartı ve 2 temel protokol içerir. SB-ASH-Y-01–Y-41 kaynak algoritmaları kapsanır.
- 39 kaydın tamamında kaynak ve sayfa bilgisi vardır. Kayıt düzeyindeki `source` nesnesinde belge, algoritma kodları, sayfa, yürürlük tarihi ve inceleme tarihi gibi alanlar tutulur.
- Mevcut içerik sürümü `EK2-2026.08.25-early-adult-fidelity-reaudit-2026.09.25`; kaynak ürün sürümü 0.59.10'dur. Çocuk ve doğum/yenidoğan grupları kalite kontrolü beklediği için erişime açılmamıştır.
- Kaynak Git blob kimliği `ed6f8af231e4faa434006c26ee05fcf15eb1089b`, [önceki uygulama sürümünden](https://github.com/mehmetyildiz03/gith/commit/3dd70de767aeb9d55dd64cd30cc6d215b975358b) korunmuştur.
- Kaynak geçmişi ve uygulama içi inceleme kayıtları [SOURCE-HISTORY.md](SOURCE-HISTORY.md) dosyasındadır. Bu kayıtlar bağımsız klinik validasyon veya Bakanlık onayı anlamına gelmez.

## Telif ve yeniden kullanım

5846 sayılı Fikir ve Sanat Eserleri Kanunu'nun 31. maddesi, resmen yayımlanan mevzuat ve tebliğlerden yararlanma, bunları çoğaltma, yayma ve işleme serbestisini düzenler. [Kanunun güncel resmî metni](https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=5846&mevzuatTertip=3&mevzuatTur=Kanun).

Saha112, 25.08.2026 tarihindeki resmî tebliğin Ek-2 içeriğini bu dayanakla, Türkiye'deki mevzuat çerçevesinde kaynak göstererek yapılandırmaktadır. Resmî metinler, tablolardaki resmî içerik ve bunlardan aktarılan bölümler Saha112 tarafından Apache 2.0 ile yeniden lisanslanmaz. Apache 2.0, proje tarafından oluşturulan ve üzerinde lisans verme yetkisi bulunan veri şeması, sunum ve yazılım kısmına uygulanır. Üçüncü taraf materyalleri, Bakanlık logosu ve mevzuat dışı eğitim dokümanları için ayrı hak ve izin değerlendirmesi gerekir.

Bu açıklama resmî içeriğin tüm ülkelerde aynı hukuki statüde olduğuna dair bir garanti veya kesin hukuki görüş değildir. Sağlık Bakanlığının projeyi onayladığını ya da desteklediğini göstermez.

## Klinik içerik değişiklikleri

Bir değişiklik önerildiğinde ilgili resmî sürümün tarihi, algoritma kodu ve PDF sayfası belirtilmelidir. Kaynak metin, uyarlama ve yorum açıkça ayrılmalı; doz, birim, uygulama yolu, karar dalı, istisna ve ekip yetkileri kaynakla karşılaştırılmalıdır. Belirsiz bilgiler tahminle doldurulmamalıdır. Klinik içerik değişiklikleri alan uzmanı incelemesine sunulmalı ve ilgili regresyon testleri güncellenmelidir. Güncelleme boyunca [DISCLAIMER.md](DISCLAIMER.md) ve [CONTRIBUTING.md](CONTRIBUTING.md) geçerlidir.

## English summary

The primary source is the Ministry of Health's official prehospital emergency medical aid and care flowcharts (Annex 2), published on 25 August 2026 in Official Gazette No. 33351. The app stores source and page metadata for every adult case and protocol. Article 31 of Turkish Law No. 5846 provides a basis for reuse of officially published legislation; the project does not claim ownership of or sublicense the official source material. The original software and project-authored representation are licensed under Apache 2.0 to the extent the project has authority to license them. The source records and automated tests do not constitute independent clinical validation or regulatory approval.
