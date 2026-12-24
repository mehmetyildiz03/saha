# Katkıda bulunma / Contributing

Saha112'ye hata bildirimleri, erişilebilirlik, çevrimdışı çalışma, kullanıcı deneyimi, test ve kaynak izlenebilirliği katkıları memnuniyetle karşılanır.

## Başlangıç

1. [Açık issue ve PR'ları](https://github.com/mehmetyildiz03/saha/issues) kontrol edin. Geniş kapsamlı değişiklikler için önce bir issue açmanız yararlı olur.
2. Depoyu fork edin, çalışma dalınızı oluşturun ve değişikliği dar kapsamlı commit'lerle hazırlayın.
3. [README.md](README.md#yerel-geliştirme-ve-test--local-development-and-testing) içindeki yerel kontrolleri çalıştırın.
4. Pull request açıklamasında amaç, değişen dosyalar, yürütülen testler, sonuçlar ve varsa görsel değişikliğin ekran görüntülerini belirtin. Yalnızca gerçekten çalıştırdığınız testleri raporlayın.

## Klinik içerik

Klinik kaynak değişikliklerinde [CONTENT_SOURCES.md](CONTENT_SOURCES.md) kurallarını izleyin. Resmî PDF'deki algoritma kodunu, sayfayı ve sürümü belirtin. Yapılandırılmış akış, doz, birim, uygulama yolu, uyarı, karar dalı ve yetki gösterimi kaynakla karşılaştırılmalıdır. Yeni klinik karar kuralları veya eksik bilgiler tahminle eklenmemelidir. Klinik değişiklikler uzman incelemesi ve ilgili otomatik kontroller sonrasında değerlendirilir.

`cases-data.js` için mevcut tasarım kontrolü kaynak Git blob kimliğini doğrular. Klinik değişiklik önerileri bu kontrolü gelişigüzel gevşetmemeli; doğrulanmış yeni içerik sürümü ve test güncellemesiyle birlikte sunulmalıdır.

Gerçek hasta bilgisi, kurum içi gizli belge, kişisel veri ve gizli erişim anahtarı eklemeyin. Hassas güvenlik sorunları için [SECURITY.md](SECURITY.md) yolunu kullanın.

## Katkı lisansı

Katkı gönderirken, katkıyı lisanslamak için gerekli haklara sahip olduğunuzu ve varsa üçüncü taraf kaynaklarını/lisanslarını bildirdiğinizi doğrulayın. Ayrı bir şart açıkça kabul edilmedikçe projeye kasıtlı olarak gönderilen katkılar Apache License 2.0'ın 5. bölümü uyarınca [Apache-2.0](LICENSE) şartlarıyla sunulur. Resmî kaynaklar ve marka varlıkları için [README.md](README.md#lisans--license), [CONTENT_SOURCES.md](CONTENT_SOURCES.md) ve [NOTICE](NOTICE) kapsamı uygulanır. Mevcut telif ve kaynak bildirimlerini kaldırmayın.

Katkı tartışmalarında saygılı ve somut geri bildirim verin; hasta ve kullanıcı güvenliğini önceliklendirin.

## English

Open an issue or pull request for focused improvements, include reproducible steps and actual test results, and preserve the source metadata. For clinical changes, provide the precise official source version, algorithm code, page, evidence and relevant regression tests; do not infer missing medical rules. Clinical changes require appropriate expert review before acceptance. By intentionally submitting a contribution you agree to the Apache 2.0 contribution terms in section 5, unless separately agreed, and confirm you have the necessary rights.
