# PGKT V2.13.11 — İşlevsel ve pedagojik kabul ön denetimi

**Kaynak:** PGKT V2.13.10 (SHA-256: e1b6c500ef4b277b5683496c0a214f7c563193420b86612234cc4bab060eb076).

## Yapılan değişiklikler

| Alan | V2.13.11 kararı |
|---|---|
| Öğrenci kayıtları | İlk düşünce taslağı dahil JSON dışa aktarımı ve aynı göreve geri yükleme; A/B/C etkin düzeni korunur. |
| EGT-11 ve EGT-14 | Yarım kalan oyun hamleleri ve kareli çalışma taslağı geri yüklenir. Daha önce kaydedilmiş eşdeğer şekiller yeniden sayılmaz. |
| Editör | Görev editör dosyasının geri açılması; 0–3 kodu için hem kanıt hem konum gerekli. Eksik karar taslak olarak kalır. |
| Matris | Kuramsal ilişki ile bağımsız kod ayrı. 168 hücre başlangıçta boş. Boş içe aktarım mevcut kodu silmez; özdeş kayıtlar ayrı sayılır; çakışma mevcut değer korunarak atlanır. |
| Kayıt doğrulama | Şema, sürüm, görev kodu, hücre kimliği, hücre sayısı, tür, dosya boyutu ve tutarsız oyun/şekil durumu kontrolü. V2.13.10 okuma uyumluluğu sentetik örneklerle denetlendi. Eski matriste konum ayrı değilse tamamlanmış sayılmaz. |
| CSV | UTF-8 BOM, ayraç/tırnak kaçışları, konum sütunu, elektronik tablo formül başlangıçlarına karşı metinleştirme. CSV tekrar içe aktarılmaz; bunun için JSON gerekir. |
| Erişilebilirlik | Sekmelerde ok, Home ve End; kare seçiminde yön tuşu; odak görünürlüğü ve yatay tablo kaydırma düzeni. Dar ekran CSS düzenlemeleri. Gerçek ekran ve klavye kabulü henüz sınanmadı. |
| Pedagoji ve matematik | EGT-01–21 geliştirici ön incelemesi; 5 örnek çözüm netleştirildi. Görünümler yetkilendirme değildir; A/B/C aynı kullanıcıya açılırsa bağımsız deney oluşturmaz. |
| Kabul | 18 maddelik gerçek tarayıcı formu eklendi; hiçbir madde otomatik olarak geçildi işaretlenmedi. |

## Test özeti

- Toplam **53 görev**: 17 kavramsal, 15 alan, 21 eğilim.
- **45 eski modül dosyası** kaynak ZIP ile bayt düzeyinde aynı; bu dosyalarda yeni pedagojik denetim iddiası yok.
- **394 statik yerel bağlantı**, **118 sözdizimi kontrolü**: hata yok. JS ile sonradan kurulan bağlantıların tümü gerçek tarayıcıda tıklanmış değildir.
- **368 kod sözleşmesi/taklit DOM kontrolü**, hata yok. Bunlar bağımsız 368 öğrenci deneyi veya gerçek tarayıcı testi değildir. Tekrar çalıştırılabilir Node testleri ZIP içindedir. Simüle edilen dosya indirme/okuma, gerçek işletim sistemi işlemlerini doğrulamaz.
- **21 görev** matematik ve pedagojik ön incelemeye alındı. Ayrıntılı tablo PEDAGOJIK_DENETIM_V2.13.11.md içinde.
- **18 gerçek tarayıcı senaryosunun 0'ı** uygulanmış durumda. Önceki turda tespit edilen yürütme kısıtı nedeniyle gerçek tarayıcı, dosya indirme/okuma, 320–390 px ekran ve fiziksel klavye testleri henüz açık.
- Bağımsız uzman kodlaması ve sınıf uygulaması yoktur; 168 editör kodu boş başlar.

## Kullanım sınırı
Tarayıcı belleği geçicidir. İndirme başlatılması dosyanın kullanıcı cihazında saklandığını garanti etmez. Kullanıcı dosyayı kontrol etmeli; eski kaydın üzerine yazmadan önce JSON dışa aktarmalıdır. Dosya sürümü ve kaynak sürüm alanı içerik kökenini gösterir, bir kişi tarafından bağımsız doğrulandığını göstermez. Sosyal görevlerde gerçek akran etkileşimi öğretmenin düzenlediği sınıf ortamına bağlıdır. Kayıtlar eğilim puanı değildir.

## Sonraki aşama
V2.13.12 için kapsam önerisi: gerçek tarayıcı kabul sonucu geldiğinde açık hataları kapatmak; eş zamanlı olarak PGKT’nin boyut ve tasarım ilkeleriyle görev kanıtları arasında izlenebilir eşleme geliştirmek. Tamamlanmamış kabulü yayın kabulü saymamak. GitHub yayını V3.0 bütünleşik sürümüne kadar ertelendi.
