# PGKT V2.13.12 — Tasarım ilkeleri ve görev kanıtları

## Sürüm ve kaynak
- Önceki kaynak paket: PGKT_V2.13.11.zip (SHA-256: b4864177a0dc75641f68cdc8147763937f9fa2bd2615605b4a43eafd24008930).
- İlke çerçevesinin kaynağı: **Matematik_Ders_Kitabini_Yeniden_Tasarlamak_V1_10.docx**, Bölüm 8, basılı s. 41–43, Tablo 8.1; doğrulanan kitap çalışma metni. Bu çalışma nihai kitapla terminoloji uzlaşması yerine geçmez. Library kaynak kimliği: libfile_25dc7e6b394c8191af2a761eb6d7966f.
- Yedi ilke, eğilimlerin sekiz kuramsal boyutundan (T1–T8) ayrı değerlendirme katmanı olarak işlendi.

| İlke | İnceleme odağı |
|---|---|
| I1 Programla tutarlılık | Hedef eylem ve ürün, program bileşeni ve dizi |
| I2 Matematiksel bütünlük | İşlem, tanım, temsil, varsayım ve geçerlilik |
| I3 İşlevsel bütünleştirme | Araç, bağlam veya temsilin matematiksel işlevi |
| I4 Matematiksel eylem ve sorumluluk | Karar alanı, strateji, destek ve kararın sahibi |
| I5 Kanıta dayalı değerlendirilebilirlik | Beklenen ürün, ölçüt, karşı kanıt |
| I6 Uygulanabilirlik ve erişilebilirlik | Ön öğrenme, süre, araç, dil ve alternatif |
| I7 Çıkarım sınırlarının korunması | Tasarım fırsatı, gerçekleşen eylem ve sonuç ayrımı |

## Yeni çalışma alanı
- 17 kavramsal + 15 matematiksel alan + 21 eğilim görevi; **53 görev × 7 ilke = 371 ön inceleme hücresi**.
- Her hücre: kaynak dosyası, metin alıntısı, konumu, geliştirici yorumu, kontrol sorusu. Eğilim görevlerinin dinamik metni veri alanından alınmıştır.
- Geliştirici önerileri: 137 koruma, 22 revizyon, 212 ek kanıt. Bunlar hipotez/öneri niteliğindedir; bağımsız uzman kararı, doğruluk oranı veya puan değildir.
- Bağımsız editör kayıtları 371 hücrede boş başlar. Koru, revize et, ek kanıt iste, uygulanamaz, henüz incelenmedi kararları; karar + bağımsız kanıt + konum + gerekçe alanları. Uygulanamaz kararı da gerekçelendirilir. Alan bütünlüğü bilimsel yeterlik anlamına gelmez.
- Modül / ilke / geliştirici önerisi / kayıt durumu / metin filtresi; hücreden görev sayfasına geçiş; JSON içe/dışa aktarım, CSV dışa aktarım, hazır boş karar JSON'u ve geliştirici ön inceleme CSV'si. Kaynak dosyaları SHA-256 izleriyle sabitlenmiştir. Yanlış sürüm veya farklı kaynak izi reddedilir. Çakışan dolu kayıtların üzerine yazılmaz; bağımsız uzlaşma manuel yapılmalıdır.
- Matriste toplam kalite puanı veya sıralama yoktur. Program bağlantısı yalnız önceki etiketlerden alınmıştır; bu sürümde resmî program yeniden doğrulanmamıştır. MBA sayfalarında geçerlilik ifadesi açık olmayan örneklere ayrı revizyon önerisi verildi. EGT kurgusal sosyal görevlerde gerçek akran etkileşimi ayrıca gerekli olabilir.

## Teknik denetim
| Kontrol | Sonuç |
|---|---:|
| Önceki modül dosyaları, baytları değişmeden | 73/73 |
| Kaynak dosyası karmaları | 55/55 |
| Kaynak alıntısı/alanı eşleşmesi (tekrarlı referanslar dahil) | 670/670 |
| Statik yerel bağlantı | 408, hata yok |
| JS sözdizimi | 122, hata yok |
| Yeni Node katalog/karar sözleşmesi kontrolü | 467, hata yok |
| Önceki Node kayıt kontrolü | 368, hata yok |
| Yeni gerçek tarayıcı kabul senaryosu | 0/6 uygulandı |
| Önceki gerçek tarayıcı kabul senaryosu | 0/18 uygulandı |
| Bağımsız uzman kayıtları | 0/371 |

Kaynak alıntısı eşleşmesi, alıntının dosyada bulunması veya dinamik veri alanıyla eşit olmasıdır; yorumun bilimsel geçerliğini kanıtlamaz. Node testleri gerçek kullanıcı veya tarayıcı deneyi değildir. Gerçek tarayıcı, indirme/açma, klavye ve mobil ekran kabulü henüz yapılmadı. Kayıt belleği geçicidir; indirme talebini saklama garantisi olarak yorumlamayın. 

## Sonraki aşama
Önceki modüllerle birlikte tasarım atlası bütünleşmesi devam edebilir. Yayınlama öncesinde gerçek tarayıcı kabulü, program/kitap kaynaklarının güncel sürümle eşleştirilmesi, matematiksel görevlerin problem/temsil doğrulaması ve uygunsa bağımsız editör incelemesi açık kalmaktadır. V3.0 bütünleşik paketine kadar HTML'lerin tek tek GitHub'a yüklenmesi önerilmez. 
