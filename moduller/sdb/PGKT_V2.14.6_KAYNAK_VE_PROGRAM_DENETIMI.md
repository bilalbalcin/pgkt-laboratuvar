# PGKT V2.14.6 — Kaynak ve program denetimi

**Tarih:** 27 Aralık 2026  
**Kapsam:** V2.14.x aşamasındaki SDL-01–SDL-09 taslaklarının program ilişkisi, resmî SDB kod envanteri ve seçilmiş ders kitabı örneklerinin karşılaştırılması.  
**Statü:** Kaynak denetimi tamamlanan alanlar ve açık kalan kararlar. Bu belge bir HTML paketi, saha uygulaması ya da bağımsız uzman onayı değildir.

## 1. Resmî sosyal-duygusal öğrenme becerileri

MEB, Türkiye Yüzyılı Maarif Modeli Öğretim Programları Ortak Metni (2025), EK-11, basılı s. 122–130 (158 sayfalık PDF'de s. 123–131). Her gösterge kodu kaynak metinden ayrıştırılmış; tekrarlar kaldırılmış; süreç bileşenleri üst kodlarına göre gruplanmıştır. Eşlik eden JSON dosyası tüm gösterge kodlarını içerir.

| Beceri | Süreç bileşeni | Gösterge | Basılı sayfa |
| --- | ---: | ---: | ---: |
| SDB1.1 Kendini tanıma (öz farkındalık) | 3 | 16 | 122 |
| SDB1.2 Kendini düzenleme (öz düzenleme) | 5 | 33 | 123 |
| SDB1.3 Kendine uyarlama (öz yansıtma) | 2 | 6 | 124 |
| SDB2.1 İletişim | 5 | 32 | 125 |
| SDB2.2 İş birliği | 5 | 30 | 126 |
| SDB2.3 Sosyal farkındalık | 4 | 18 | 127 |
| SDB3.1 Uyum | 5 | 16 | 128 |
| SDB3.2 Esneklik | 2 | 12 | 129 |
| SDB3.3 Sorumlu karar verme | 5 | 26 | 130 |
| **Toplam** | **36** | **189** | |

**Yorum sınırı:** 189 resmî gösterge, PGKT'nin 189 göstergenin hepsini kapsadığını göstermez. Bir görevde SDB fırsatının tasarlanması, öğrencinin beceriyi gerçekleştirdiğinin kanıtı değildir. Görevde hangi öğrenci eyleminin istendiği ve hangi ürünün gözlemlenebileceği ayrı ayrı tanımlanmalıdır. Kaynak kodları ile PGKT'ye ait tasarım kodları birbirine karıştırılmamalıdır.

## 2. Matematik programının sürümü

Kayıtlı eski program ile güncel portalın tema sıralaması farklıdır. MEB portalında 2026 tarihli program PDF bağlantısı bulunmakta, ancak bu dosyanın bütün metni bu oturumda okunamamıştır. Aşağıdaki eşleştirmeler 27.12.2026 tarihinde erişilebilen resmî tema sayfalarının öğrenme çıktıları ve süreç bileşenleri üzerinden yapılmıştır. Özellikle MAT.10.2.1 kodu güncel portalda iki kategorik değişkenli istatistiksel araştırmayla ilgilidir; 10. sınıf nicelikler ve değişimler teması MAT.10.4.* kodlarını kullanır.

Durumlar:
- **Kısmi:** Matematiksel içeriğe veya belirli süreçlere ilişkin doğrudan ilişki vardır; çıktı bütününü kapsamaz.
- **Hazırlık:** İlgili çıktıya ön koşul niteliğinde; doğrudan tam çıktı ataması yapılmaz.
- **Koşullu:** Belirtilen görev revizyonu sonrası eşleştirme savunulabilir.
- **Açık:** Kesin kod için görev metni ve sınırlar yeniden kontrol edilmeli.

## 3. Dokuz görev için program ve revizyon kararları

Aşağıdaki ifadeler görevlerin kısa içerik açıklamalarıdır; özgün başlık veya kesinleştirilmiş nihai HTML metni yerine geçmez.

| Görev | Matematiksel içerik | Güncel program ilişkisi | Karar ve gözlenebilir kanıt |
| --- | --- | --- | --- |
| SDL-01 | Denklem çözme stratejilerini karşılaştırma | MAT.9.2.3 — hazırlık/kısmi; bağlam ve temsil dönüşümü yoksa bütün çıktı olarak kodlanmaz. | Öğrencinin seçtiği yöntem, eşdeğer dönüşümlerin gerekçesi ve bağımsız kontrolü kaydedilmeli. |
| SDL-02 | Alan optimizasyonu | MAT.10.4.2 ve MAT.10.4.6 — koşullu/kısmi; karesel model kuruluyorsa. | Tanım kümesi, modelin türetilmesi, maksimum için gerekçe; sadece kaydırıcıyla en yüksek değeri bulmak yeterli değil. |
| SDL-03 | Deneysel ve teorik olasılık | MAT.9.7.1 (a–c), MAT.9.7.2 (a–c) — kısmi; deney ve teorik ilişki öğrenciye bırakılmalı. | Deney öncesi tahmin, farklı tekrar sayıları, sonuçların karşılaştırılması ve tahmin revizyonu; yakınlaşmanın her adımda zorunlu olmadığı açıklanır. |
| SDL-04 | Doğrusal/sabit fonksiyonda sınır durum | MAT.9.2.1 — kısmi; a=0 özel durumu, a≠0 koşullu asıl öğrenme çıktısından ayrılır. | Eğimin işaretine göre varsayım ve a=0 karşı örneği; grafik-cebir ilişkisi ve genellemenin sınırı. |
| SDL-05 | Sabit alan, en düşük çevre/maliyet | MAT.10.3.1 — yalnızca iki kenar pozitif tam sayılı ve bölenleri sistematik araştıran varyantta kısmi; MAT.10.4.6 — denklem/eşitsizlik ve temsil ilişkisi kurulursa koşullu; doğrudan MAT.10.4.4 tam çıktı değil. | Birim maliyet sabit tutulur; pozitif reel, tek kenarı tam sayı ya da iki kenarı tam sayı koşulları ayrıştırılır; en küçük değerin gerekçesi yazılır. |
| SDL-06 | Gruplar arası erişim/tercih oranları | MAT.10.2.1 d–g ve MAT.10.2.2 a–c — kısmi; her alternatif için ayrı grup × ikili sonuç tablosu. | Payda, koşullu oran ve karar ölçütü öğrenciye açık olmalı; hazır veriyi analiz etmek tüm araştırma sürecinin yerine geçmez. |
| SDL-07 | Alan optimizasyonunda değişen koşullar | MAT.10.4.2 / MAT.10.4.6 — koşullu/kısmi; karesel model ve yeni kısıt varsa. | İlk strateji ve yeni koşul sonrası revizyon ayrı kaydedilmeli; neden değişen koşulun çözümü değiştirdiği açıklanır. |
| SDL-08 | Bilet satışları, denklem sistemi ve tutarlılık | MAT.9.2.3 — kısmi/koşullu; iki bilinmeyenli durum tek değişkenli doğrusal modele dönüştürülebilir. | Toplam kişi ve toplam ücret kısıtları, negatif olmayan tam sayı şartı, iki veriye geri kontrol; sayı değişince imkânsızlık da ele alınabilir. |
| SDL-09 | Bütçe paylaştırma ve adalet ölçütleri | MAT.9.2.3 — ancak doğrusal eşitsizlikler ve temsillerle modellendiğinde kısmi; oran ve bütçe hesabı tek başına tam çıktı değildir. | Asgari pay, bütçe toplamı, ölçüt seçimi ve gerekçesi; farklı geçerli dağılımlar ve hangi ölçütte tercih edildikleri. |

**Kritik sınır:** SDL-02 / SDL-07 aynı matematiksel yapının tekrarına dönüşmemeli. Birincisinde model kurma ve optimum kanıtı; ikincisinde başlangıç varsayımı değiştiğinde strateji revizyonu ayrı tasarım hedefleridir. Bu ayrım görevlerin bütün metniyle V2.14.7'de yeniden sınanmalıdır.

## 4. Seçilmiş ders kitabı örnekleriyle karşılaştırma

Kullanıcının Library dosyalarından aşağıdaki sayfalardaki ilgili görev veya anlatımlar doğrudan okunmuştur. Bu bölüm seçilmiş örnek karşılaştırmasıdır; tüm örneklerin tarandığı ya da küresel özgünlük doğrulandığı iddiası yoktur.

| Kaynak / sayfa | Kaynakta görülen matematiksel görev | PGKT açısından karşılaştırma ve tasarım sınırı |
| --- | --- | --- |
| 9. sınıf 1. kitap, s. 110, 4. Uygulama | Sabit fonksiyonları grafikle inceleme ve eğim/nitel özellik genellemesi. | SDL-04 için a=0 incelemesi zaten vardır. İlave değer, öğrencinin ilk genellemesini karşı örnekle sınaması, kapsamını daraltması ve revizyonunu kaydetmesidir. |
| 9. sınıf 2. kitap, s. 206–207, 3. Uygulama | İki çark ile gruplara ayrılmış deney, 25 ve 50 tekrar, sıklık ve göreli sıklık grafikleri. | SDL-03'te dijital deney, grup ve farklı tekrar sayıları tek başına yenilik değildir. Deney öncesi tahminin kayıt altına alınması, kanıt sonrası revizyon ve belirsizlik ifadesi tasarımda görünür kılınmalıdır. |
| 10. sınıf, s. 114 | Sınıf düzeyi ve kurs tercihi üzerinden çapraz tablo ve koşullu göreli sıklık gösterimi. | SDL-06 aynı istatistiksel tekniği kullanabilir; fark, alternatif karar ölçütleriyle sonuçların değişmesinin öğrenci tarafından incelenmesidir. Her alternatif ayrı ikili tablo olmalıdır. |
| 10. sınıf, s. 176, soru 9 | Sabit 30 birimkare alanın tam sayı kenar seçenekleri ve eşit birim maliyetle en düşük çevre maliyeti. | SDL-05 için çok yakın örnek; sadece alanı 96 yapmak tasarım ayrımı sağlamaz. Tam sayı/reel koşullarının karşılaştırılması, tek optimum iddiasının kanıtı ve tasarım kısıtlarının gerekçeli seçimi gerekli. |
| 10. sınıf, s. 301, 24. Örnek | Farklı çevrelere sahip dikdörtgen bahçelerin alanlarını karesel fonksiyonlarla karşılaştıran çözümlü problem. | SDL-02/07'nin alan-çevre/karesel model bağıntısı ders kitabında vardır. Öğrenciye model, tanım kümesi, doğrulama ve koşul revizyonu kararları bırakılmalıdır. |

SDL-01, SDL-08 ve SDL-09 için doğrudan en yakın kitap görevi bu aşamada kesinleştirilmemiştir. 9. sınıf 1. kitaptaki s. 45 bilet örneği sayı aralıkları ve uygunluk koşullarıyla ilgilidir; gelir denklemine dayalı SDL-08 için doğrudan eşdeğer değildir. Bu üç görev içerik benzerliği bakımından açık tutulmuştur.

## 5. Matematiksel kontrol — bağlayıcı tasarım notları

- **SDL-05:** Sabit alan A=96 ve x>0 için P(x)=2(x+96/x). Reel iki kenar koşulunda minimum 4√96 ≈ 39,1918; x=y=√96. Yalnızca x tam sayı ve y reel ise x=10, y=9,6, P=39,2. İki kenar da pozitif tam sayı ise 8×12 ve 12×8 aynı geometrik biçimi verir, P=40. Bu üç problem aynı değildir. Birim maliyet sabitken P en aza indirilir. Birim maliyet de değişecekse toplam maliyet ayrı modellenmeli.
- **SDL-06:** Grup büyüklükleri 40, 60, 20 olarak ele alındığında A için uyumlu kişi sayıları 8, 48, 4; B için 28, 42, 8; C için 16, 30, 16. Toplamlar sırasıyla 60, 78, 62; minimum grup içi oranlar %20, %40, %40. En yüksek toplam B; en yüksek asgari erişim ölçütünde B ve C eşit. Alternatifler aynı kişilerin birden fazla koşula uygun olması nedeniyle tek çok-kategorili tercih tablosu gibi birleştirilemez. Her alternatif için ayrı 3×2 tablo kullanılır. Veriler örnek/simülasyon niteliğinde; gerçek öğrenci araştırması olarak sunulmaz.
- **SDL-08:** 37 bilet ve 15 birim öğrenci bileti üzerinden taban gelir 555; 230 ek farkın 10 birim farkla bölünmesi 23 yetişkin ve 14 öğrenci sonucunu verir (yetişkin bilet 25, gelir 785 varsayımlarıyla). Kontrol: 23+14=37; 23×25+14×15=785. Sayısal koşullar nihai metinle senkronlanmalı.
- **SDL-09:** 12.000 toplam için oransal seçenek (6.000,4.000,2.000), eşit seçenek (4.000,4.000,4.000) ve alternatif (5.000,4.000,3.000) toplam bakımından geçerlidir. Önceki taslaktaki asgari pay şartları ile yeniden kontrol edilmelidir. Açıkça belirlenmiş amaç fonksiyonu yoksa bir dağılım mutlak matematiksel/etik optimum ilan edilmemeli.

## 6. V2.14.7'ye aktarılacak kayıt yapısı

Her görev için: görev ID, hedeflenen öğrenci eylemi, resmi MÖP çıktısı, ilgili süreç adımı, ilişki gücü, resmi SDB üst kodu, SDB süreç kodu, gösterge kodu, gözlenebilir öğrenci ürünü, karşı örnek / sınır, kaynak sayfa ve karar durumu.

Atama sözdizimi: yalnızca JSON envanterindeki kodlara izin verilir; kaynak sayfası ve somut görev eylemi referansı olmadan gösterge ataması kesinleştirilmez. Bir eylem birden fazla beceriyle ilişkiliyse her atama için ayrı gerekçe tutulur.

## 7. Açık kalanlar ve yayın kararı

1. 2026 tarihli matematik programı PDF'sinin tamamını arşivleyip portal ile karşılaştırmak.
2. SDL-01, SDL-08, SDL-09 için doğrudan benzer kitap görevlerini sayfa düzeyinde araştırmak.
3. Dokuz prototipin tam metinleri üzerinde öğrenci eylemi–SDB süreç–gösterge karar matrisi oluşturmak.
4. Bu matris doğrulandıktan sonra HTML uygulamalarına aktarmak; matematiksel, işlevsel, erişilebilirlik ve çevrimdışı kabul testleri yapmak.
5. Mevcut V2.13.12 paketini korumak; 9 yeni görev gerçek HTML dosyaları olarak oluşturulup test edilmeden 62 görevli paket yayımlandı denilmemeli.

## 8. Kaynaklar

**Resmî kaynaklar (erişim 27.12.2026)**

- MEB (2025), Öğretim Programları Ortak Metni, EK-11: https://tymm.meb.gov.tr/upload/brosur/ortak_metin.pdf
- MEB Matematik Dersi Öğretim Programı: https://tymm.meb.gov.tr/ogretim-programlari/ders/matematik-dersi
- 9. sınıf 2. tema: https://tymm.meb.gov.tr/matematik-dersi/unite/23
- 9. sınıf 7. tema: https://tymm.meb.gov.tr/matematik-dersi/unite/97
- 10. sınıf 2. tema: https://tymm.meb.gov.tr/matematik-dersi/unite/271
- 10. sınıf 3. tema: https://tymm.meb.gov.tr/matematik-dersi/unite/244
- 10. sınıf 4. tema: https://tymm.meb.gov.tr/matematik-dersi/unite/250
- 11. sınıf 1. tema (iki nicel değişken; SDL-06 ile karıştırılmamalı): https://tymm.meb.gov.tr/matematik-dersi/unite/298

**Kullanıcının sağladığı ders kitabı nüshaları**

- 9. sınıf 1. kitap: matematik-9sinif-ders-kitabi-1kitap(3).pdf (Library: libfile_94e3d9af045881919a75845c457c3c5c), s. 110; ayrıca s. 45'te konu ayrımı.
- 9. sınıf 2. kitap: matematik-9sinif-ders-kitabi-2(3).pdf (Library: libfile_13a8324b83488191818d3dab346fa48a), s. 206–207.
- 10. sınıf: matematik-10sinif-ders-kitabi-sıkıştırıldı.pdf (Library: libfile_68983f4145848191af51b1a6ef747047), s. 114, 176 ve 301.

Bu karşılaştırma bir doküman incelemesidir; öğrenci gelişimi, öğretim etkisi ve kapsamlı özgünlük hakkında deneysel sonuç çıkarılmaz.
