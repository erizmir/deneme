const atolyeler = [
  { baslik: "İlk Web Sayfam", konu: "HTML", aciklama: "Başlık, bağlantı ve liste kullanarak sayfa yapısı kur." },
  { baslik: "CSS ile Kart Tasarımı", konu: "CSS", aciklama: "Renk, boşluk ve Grid ile düzenli bir kart tasarla." },
  { baslik: "JavaScript ile Etkileşim", konu: "JavaScript", aciklama: "Bir seçim değiştiğinde sayfa içeriğini güncelle." }
];

function kartOlustur(atolye) {
  const kart = document.createElement("article");
  kart.className = "kart";

  const konu = document.createElement("p");
  konu.className = "etiket";
  konu.textContent = atolye.konu;

  const baslik = document.createElement("h2");
  baslik.textContent = atolye.baslik;

  const aciklama = document.createElement("p");
  aciklama.textContent = atolye.aciklama;

  kart.appendChild(konu);
  kart.appendChild(baslik);
  kart.appendChild(aciklama);
  return kart;
}

const konuSecimi = document.getElementById("konu");
if (konuSecimi) {
  const liste = document.getElementById("atolye-listesi");
  const sayi = document.getElementById("atolye-sayisi");

  function atolyeleriGoster() {
    liste.textContent = "";
    let adet = 0;
    for (const atolye of atolyeler) {
      if (konuSecimi.value === "" || atolye.konu === konuSecimi.value) {
        liste.appendChild(kartOlustur(atolye));
        adet++;
      }
    }
    sayi.textContent = adet + " atölye gösteriliyor.";
  }

  konuSecimi.addEventListener("change", atolyeleriGoster);
  atolyeleriGoster();
}

const form = document.getElementById("katilim-formu");
if (form) {
  const rumuz = document.getElementById("rumuz");
  const oturum = document.getElementById("oturum");
  const sonuc = document.getElementById("form-sonucu");

  form.addEventListener("submit", function (olay) {
    olay.preventDefault();
    const ad = rumuz.value.trim();

    if (ad.length < 2 || oturum.value === "") {
      sonuc.textContent = "En az iki karakterli bir rumuz yazın ve bir oturum seçin.";
      sonuc.classList.add("hata");
      return;
    }

    sonuc.classList.remove("hata");
    sonuc.textContent = "Merhaba " + ad + "! Seçtiğiniz oturum: " + oturum.value + ".";
  });

  document.getElementById("ozet-dugmesi").disabled = false;
}
