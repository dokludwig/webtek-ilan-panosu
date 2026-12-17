// form.js: başvuru formu gönderilince sayfanın yenilenmesini engeller,
// bir onay iletisi gösterir ve formu temizler. Sunucu olmadığı için
// bilgiler gerçekte hiçbir yere gönderilmez.

const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", (olay) => {
  olay.preventDefault(); // Tarayıcının sayfayı yeniden yüklemesini engeller.
  ileti.textContent = "Başvurunuz alındı.";
  form.reset(); // Bütün alanları ilk hâline döndürür.
});