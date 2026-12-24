# Güvenlik politikası / Security policy

## Bakım kapsamı

Bu bağımsız projede güvenlik incelemeleri öncelikle `main` dalının en güncel sürümü için yürütülür. Eski depo ve geçmiş sürümler için düzenli güvenlik desteği veya belirli müdahale süresi taahhüt edilmez.

## Güvenlik açığı bildirimi

Yetkisiz veri erişimi, komut veya HTML enjeksiyonu, PWA/önbellek güvenliği, bağımlılık açıklığı ve benzeri hassas güvenlik bulgularını herkese açık issue ya da PR içinde ayrıntılı olarak paylaşmayın.

- Repoda etkinse GitHub **Security → Report a vulnerability** üzerinden [özel güvenlik bildirimi](https://github.com/mehmetyildiz03/saha/security/advisories/new) oluşturun.
- Bu seçenek görünmüyorsa [proje sahibi](https://github.com/mehmetyildiz03) üzerinden özel iletişim kanalını isteyin. Gerekiyorsa herkese açık issue'da yalnızca özel iletişim talebinizi paylaşın, açığın ayrıntılarını eklemeyin.
- Bildirime etkilenen sürümü/commit'i, yeniden üretme adımlarını, olası etkiyi ve önerilen çözümü ekleyin. Hasta verisi, kişisel bilgi, erişim anahtarı veya üretim sırrı göndermeyin. Sahte veya anonimleştirilmiş örnekler kullanın.

Açığı yalnızca yetkiniz dahilindeki test ortamında doğrulayın ve başkalarının sistemlerine veya verilerine erişmeyin. Proje sahibi inceleme, düzeltme ve güvenli açıklama zamanlaması için bildirim sahibiyle koordinasyon kurabilir.

## Klinik güvenlik ve içerik hataları

Kaynak, doz, birim, karar akışı, ekip yetkisi veya güncellik hataları klinik güvenlik açısından önemlidir. Gerçek hasta üzerinde uygulama yapmadan, ilgili algoritma kodunu, resmî PDF sayfasını, mevcut uygulama sürümünü ve gözlenen farkı bildirin. Kişisel veri içermeyen ve kötüye kullanım doğurmayan içerik hataları [issue](https://github.com/mehmetyildiz03/saha/issues/new) üzerinden bildirilebilir. Hassas bir bulguysa yukarıdaki özel bildirim yolunu kullanın. Acil klinik durumlar için bu kanalları beklemeyin. [Tıbbi kullanım açıklamasına](DISCLAIMER.md) bakın.

## English

Please report sensitive vulnerabilities privately using GitHub's vulnerability reporting option if enabled. If unavailable, request a private contact channel from the project maintainer, without describing the vulnerability in public. Include the affected revision, reproduction steps and impact. Never submit patient-identifiable information or secrets. Non-sensitive clinical content discrepancies can be reported with the official source code, page and version through GitHub issues. No guaranteed response time or support for historical releases is implied.
