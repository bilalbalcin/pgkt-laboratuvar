# PGKT V2.13.10 — Eğilimler laboratuvarı denetimi

## Kapsam
- Kaynak paket: V2.12.13. Önceki 17 kavramsal beceri ve 15 alan becerisi görevinin tüm modül dosyaları bayt düzeyinde aynıdır.
- EGT-01–EGT-21: 6 benlik, 5 sosyal, 10 entelektüel eğilim. Her görevde öğrenci, öğretmen, kitap yazarı ve editör görünümü.
- 21×8 = 168 kuramsal ilişki hücresi; editöryal kodlar boş başlar. Öğretmen kayıt inceleme, görev JSON, editör JSON ve matris JSON/CSV dışa aktarımı.
- Programdaki eğilim adlandırmaları önceki çalışmadaki çerçeveden taşındı. Yeni görevler özgün tasarım önerileridir. Yeni sayfa/kazanım düzeyinde resmî kaynak doğrulaması yapılmadı.

## Teknik sonuç
- 32 eski görev ve 21 yeni görev: toplam 53.
- 45 eski modül dosyası, kaynak ZIP ile bayt düzeyinde karşılaştırıldı; tümü aynıdır.
- 366 yerel bağlantıyı ve 114 JavaScript betiğini kapsayan statik denetim; hata yok.
- 195 JavaScript benzetim kontrolü geçti: 21 görev başlangıcı, ilk düşünce kapısı, örnek çözüm açılması, JSON içeriği ve dört görünüm; ayrıca EGT-01 düzen ayrımı, EGT-04 denklem, EGT-11 oyun ve EGT-14 çevre/tekilleştirme.
- GERÇEK TARAYICI KABUL TESTİ AÇIK: yerel Chromium yürütülebilir dosyası bulunamadı, bulut tarayıcısı file:// protokolüne izin vermedi. Benzetim, tarayıcı görünümü veya gerçek dosya indirme/okuma doğrulaması yerine geçmez. Özellikle matris ve öğretmen içe aktarma, indirme, mobil görünüm ve klavye erişimi gerçek tarayıcıda yeniden sınanmalı.
- GitHub yayını yapılmadı.

## Bilimsel ve pedagojik sınırlar
- 0–2 kuramsal ilişki kodu ile 0–3/N editör kararı ayrı tutuldu. Bağımsız editör kodlaması gerçekleştirilmedi.
- Öğrenci kayıtları ve kurgusal akran yanıtları eğilim ölçümü değildir. Sınıf gözlemi ve bağımsız uzman doğrulaması yoktur.
- Sosyal görevlerde gerçek etkileşim öğretmenin düzenleyeceği ortamı gerektirir. Öz bildirimler doğrulanmış davranış sayılmaz.
- Tarayıcıdaki kayıtlar geçicidir; JSON/CSV dışa aktarımı yapılmadan sayfadan ayrılmak kayıt kaybına yol açabilir.
- Bu bir geliştirme sürümüdür; nihai bilimsel veya yayın kabulü değildir.

## Sonraki aşama
V2.13.11: gerçek tarayıcı kabul testleri, veri içe/dışa aktarım senaryoları, mobil ve klavye erişimi, pedagojik ve matematiksel karşıt örnek denetimi. Sürüm yüklemesi V3.0 bütünleşik paketine kadar ertelenir.
