# PGKT V2.13.12

1. ZIP içeriğini tek klasöre bütünüyle çıkarın. Dosyaları tek tek yüklemeye gerek yoktur.
2. Ana klasörde index.html dosyasını güncel bir tarayıcıda açın. JavaScript etkin olmalı; internet gerekmez.
3. 17 kavramsal + 15 alan + 21 eğilim görevi = 53 görev. Önceki 53 görevin bütün modül dosyaları korunmuştur.
4. Eğilim görevleri: ilk düşünce ve sonraki araştırma ayrı; öğrenci taslağı, oyun ve şekil kaydı JSON ile saklanabilir ve aynı görevde geri açılabilir. Editör kayıtları ve matris için JSON; matris incelemesi için ayrıca CSV. V2.13.10 kayıtları da okunabilir; eski matriste konum alanı yoksa eksik konum olarak işaretlenir.
5. Kayıtlar tarayıcı belleğindedir. İndirme isteği dosyanın gerçekten kaydedildiği garantisi değildir; indirilen dosyayı kontrol edin. Ad, okul veya kişisel bilgi yazmayın. Görünümler şifreli yetkilendirme sağlamaz.
6. Ana sayfadaki Tarayıcı kabul formu (testler/tarayici-kabul.html) 18 manuel senaryoyu içerir. Başlangıçta bütün sonuçlar boştur. Sonucu JSON olarak saklayabilirsiniz.
7. Teknik benzetim testi: Node.js kuruluysa klasörde node testler/kayit-test.cjs. Bu gerçek tarayıcı testi değildir.
8. DENETIM.md güncel teknik durum, PEDAGOJIK_DENETIM_V2.13.11.md 21 eğilim görevinin önceki ön incelemesi. Önceki denetimler geçmiş kayıt olarak saklandı. GitHub yayını yapılmadı.

9. V2.13.12 yeni İlke–kanıt atlası: ana sayfadan veya moduller/ilke-kanit/index.html dosyasından açılır. 53 görev × 7 tasarım ilkesi, 371 geliştirici ön incelemesi; alıntı/konum, yorum, kontrol sorusu, bağımsız karar kayıtları, filtre ve JSON/CSV. Bağımsız kayıtlar başlangıçta boştur. Toplam kalite puanı yoktur. Kaynak kitap V1.10 çalışma metni; güncel program/kitapla nihai teyit gereklidir.
10. Yeni veri sözleşmesi testi: node testler/ilke-kayit-test.cjs. Yeni gerçek tarayıcı kontrolü moduller/ilke-kanit/yontem.html altında 6 açık senaryo; uygulanmış sayılmaz. Ayrıntılar TEST_V2.13.12.json ve DENETIM_V2.13.12.md içindedir.
