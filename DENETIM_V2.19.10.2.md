# V2.19.10.2 — Ortak öğretmen paneli

Karar, aşamalar, kaynak karşılaştırması, dönüt zamanı ve deney grupları ortak görünümde ayrı alanlar olarak gösterilir. Ham JSON korunur. Şema türü, editör hücreleri ve çelişkili kimlikler kontrol edilir.

101 sentetik test: 95 kimlik için normalizasyon ve arşiv geri yükleme; 6 olumsuz örnek. normalize.js ve panel içi JavaScript sözdizimi başarılı. Gerçek görev dışa aktarımları, tarayıcı ve öğretmen kabulü test edilmedi. EGT mod bazlı kayıtlar ham nesne olarak korunur; ortak alanlara ayrıştırılmadı. CSV ayrıntılı karar alanlarını içermez; JSON esas alınmalıdır. Boş süreç nesneleri hâlâ kabul edilebilir; bu kabul tamamlanmış öğrenci çalışması anlamına gelmez.
