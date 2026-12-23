# Oy altyapısı

## Nasıl çalışıyor
1. Seçim önce cihaza yazılır. Bağlantı yoksa sırada bekler, gelince gider.
2. Sayfa ilk oyda sessizce misafir hesabı açar. Google girişi açılırsa aynı kişinin oyları her cihazda aynı kalır.
3. Oy ve sayaç tek işlemde yazılır: `votes/{hesap}/{kategori}/{tur}` ve `counts/{kategori}/{tur}/{aday}`.
4. Yüzdeler yalnızca sayaçtan okunur. Milyonlarca oyu tek tek saymak gerekmez.

## Kurallar neyi engelliyor (`database.rules.json`)
- Aynı turda ikinci oy. Oy değişirse eski sayaç 1 düşer, yenisi 1 artar.
- Oy vermeden sayaç artırma, birden fazla artırma, başkasının oyuna dokunma.
- Başkasının tek tek oylarını okuma. Herkes yalnızca toplamları görür.

Kurallar şunu engellemez: birinin çok sayıda misafir hesabı açması. Bunun için 2. aşama var.

## Kurulum (bir kez)
1. console.firebase.google.com > proje oluştur.
2. Authentication > Sign-in method > **Anonymous** aç. (İstersen Google da aç, Authorized domains listesine site adresini ekle.)
3. Realtime Database > oluştur (Avrupa, locked mode).
4. Rules sekmesine `database.rules.json` içeriğini yapıştır, yayınla.
5. Proje ayarları > Web uygulaması ekle. apiKey ve veritabanı adresini `oy-ayar.js` içine yaz.

## Büyüme planı
| Aşama | Ne zaman | Yapılacak |
|---|---|---|
| 1 | Arkadaşlar, ilk yayınlar | Ücretsiz plan (ayda yaklaşık 10 GB indirme) |
| 2 | Herkese duyurmadan önce | App Check, bütçe uyarısı, Google girişi, gizlilik metni (KVKK) |
| 3 | Ücretsiz sınır dolunca | Kullandıkça öde planı |
| 4 | Saniyede 1.000 yazmaya yaklaşınca | İkinci veritabanı. `db` listesine eklenir, kategoriler otomatik dağılır |
| 5 | Yüzde okumaları pahalılaşınca | Sayaçları dakikada bir dosyaya döküp CDN'den sunmak |

4. aşama dikkat: `db` listesi değişince kategorilerin yeri değişir. Eklemeden önce eski veriler taşınmalı.

`kick.html` ortak oylara katılmaz: orada seçimi sohbet yapar, tek kişinin oyu sayılmaz.

## Kütüphanem
Kaydedilenler önce cihazda durur; ortak sunucu açılınca `lib/{hesap}/{öğe}` altına da yazılır (`s`: 1 listede, 2 bitti, 0 çıkarıldı; `t`: değişiklik zamanı). İki cihaz aynı hesaba girince en son değişiklik geçerli olur. Kütüphaneyi yalnızca sahibi okuyup yazabilir; bunun için `database.rules.json` dosyasının son hâli kullanılmalı.
