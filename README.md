# Staj ve İş İlanı Panosu

Web Teknolojileri dönem ödevi.

- **Hazırlayan:** Murat Cihan Karahasanoğlu
- **Site:** https://dokludwig.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0 – Depo ve yayın:** GitHub'da `webtek-ilan-panosu` deposunu açtım, bilgisayarıma klonladım ve GitHub Pages ile yayına aldım.
- **Adım 1 – Anlamsal iskelet:** Sayfayı `header`, `nav`, `main`, `section` ve `footer` öğeleriyle kurdum. Menüdeki bağlantılar ilgili bölümlere gidiyor.
- **Adım 2 – Başvuru formu:** Zorunlu alanları, e-posta ve URL türlerini, telefon için `pattern` ve `title` kullanan bir form yaptım. `form.js` gönderimde sayfanın yenilenmesini engelliyor, "Başvurunuz alındı." yazıyor ve formu temizliyor.
- **Adım 3 – Tema:** Renkleri `stil.css` içinde CSS değişkenleriyle tanımladım. Tonum 302; ana renk `hsl(var(--ton) 60% 35%)` ile bu tondan üretiliyor.
- **Adım 4 – Duyarlı ızgara:** İlan kartlarını `repeat(auto-fit, minmax(18rem, 1fr))` ile dizdim. Telefonda tek, geniş ekranda üç sütun oluyor.
- **Adım 5 – Veriden ilanlar:** `app.js` ilanları `fetch` ile `ilanlar.json` dosyasından okuyup kart olarak çiziyor. Yanıt başarısızsa durum koduyla hata fırlatılıyor ve `#durum` içinde gösteriliyor. JSON dosyasına 9 ve 10 numaralı iki hayali ilan ekledim.
- **Adım 6 – Süzgeç ve arama:** Alan seçimi ve arama kutusu birlikte çalışıyor. Arama pozisyon ve firma adında, büyük/küçük harfe bakmadan yapılıyor.
- **Adım 7 – Başvuracaklarım:** Her kartta "Listeme ekle / Listemden çıkar" düğmesi var. Liste `localStorage`'da `basvuracaklarim` anahtarıyla id dizisi olarak saklanıyor ve sayfa yenilenince korunuyor.
- **Adım 8 – Modüller:** Veriyi getiren kodu `veri.js` modülüne taşıdım. `app.js` onu `import` ile kullanıyor ve sayfaya `type="module"` ile bağlı.

## Yapay zekâ kullanımı

Bu ödevde Claude adlı yapay zekâ asistanını kullandım:

- Hatalı kodları incelemede ve düzeltmede yardımcı olarak kullandım.
- Git ve GitHub Pages kurulumunda karşılaştığım sorunları (örneğin Pages'te eski sayfanın görünmesi, tarayıcı önbelleği) Claude'a danıştım ve sorunu çözebildim.
- "Deneyin" kutularındaki denemeleri kendim yaptım; DevTools'ta gördüğüm ekranları Claude ile birlikte yorumlamasını yaptık.
- Belli bölümlerde kodları yazmada yardımcı araç olarak kullandım.