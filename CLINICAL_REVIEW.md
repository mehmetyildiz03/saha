# Ek-2 ile sınırlı kaynak karşılaştırması

24 Aralık 2026 · Yetişkin algoritmaları · [Bakanlık Ek-2 PDF](https://dosyamerkez.saglik.gov.tr/Eklenti/55773/0/ek-2-hastane-oncesi-acil-tibbi-yardim-ve-bakim-akis-semalaripdf.pdf)

İnceleme yalnızca otomatik denetimde dokuz uyarı üreten beş sıvı kaydını ve bunların gösterimini kapsar. Bağımsız klinik doğrulama yapılmamıştır. Diğer ilaçlar, tüm algoritma geçişleri ve mesleki yetki kuralları için uygunluk sonucu çıkarılamaz.

| Kod | Basılı sayfa | Eski uyarı | Bulgular |
| --- | ---: | ---: | --- |
| Y-29 | 51 | 2 | Elektrik yanığı kutusunda hacim, hız ve yol belirtilmiyor. |
| Y-34 | 58 | 2 | Hidrasyon için hacim ve hız verilmiyor. Kan basıncı hedefi arayüzde “Hedef” olarak gösteriliyor. Ham verideki eski alan adı `repeat` bu kayıt için tekrar sıklığını ifade etmiyor. |
| Y-36 | 62 | 2 | Opioid zehirlenmesi şemasındaki yüklemenin hacmi ve hızı belirtilmiyor. |
| Y-37 | 64 | 2 | Trisiklik antidepresan şemasında yüklemenin yolu, hacmi ve hızı belirtilmiyor. |
| Y-40 | 71 | 1 | Basınç hedefi hacim veya hız belirtmiyor. Özet ve kayıt notu, şemadaki açık aralığı koruyor. Tam 60 ve 300 mg/dL için kaynakta dal tanımlanmamış. Uygulama bu iki değere sonuç atamıyor. |

Sayfa numaraları basılı numaralardır. Şemanın başka bir kutusundaki değer bu kayıtlara taşınmadı. Kaynak dosyasının Git kimliği `ed6f8af231e4faa434006c26ee05fcf15eb1089b` olarak korundu. Ham Y-40 özetinin kısa aralık yazımı tek başına kullanılmamalı.

`node scripts/validate.mjs` beş eşleşmeyi INFO olarak bildirir. Kayıt kimliği, sıra, algoritma, sayfa, ad, doz metni, yol, tekrar veya yetki eşleşmezse inceleme gerekir. `node scripts/design-audit.mjs` ayrıca dosyanın tamamını denetler. Klinik içerik güncellenirse resmî sürümü ve bu kayıtları uzmanla yeniden karşılaştırın.
