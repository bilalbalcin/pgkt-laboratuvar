# PGKT V2.19.5 — Çoklu deney, ilk alt aşama
BTG-04 revize edildi. Her n=20,200,1000 için 100 bağımsız Bernoulli örneklemi (p=.08), ham sayımlar, ortalama, örneklem standart sapması ve ortak ölçekli histogram eklendi. Çoklu deney tamamlanmadan geri bildirim açılmaz. JSON batches alanı eklendi.
10 yüzde puanlık sınıflar büyük n için kaba kalabilir; daha ince ortak ölçek sonraki revizyonda incelenmeli.
Node sözdizimi ve deterministik sınır testleri başarılı. Gerçek tarayıcı, öğretmen paneli, kaynak matrisi ve uzman onayı yapılmadı. MBA-14 ve SDL-03 henüz değiştirilmedi. 100 tekrar tasarım kararıdır. Simülasyon gerçek üretim kanıtı değildir.
