// Zehace basit muzik calar

var ses = document.getElementById("ses-oynatici");
var kapak = document.getElementById("calici-kapak");
var adYazi = document.getElementById("calici-ad");
var sanatciYazi = document.getElementById("calici-sanatci");
var oynatBtn = document.getElementById("oynat-btn");
var sureCubugu = document.getElementById("ilerleme-cubugu");
var gecenYazi = document.getElementById("gecen-sure");
var toplamYazi = document.getElementById("toplam-sure");
var sesCubugu = document.getElementById("ses-cubugu");

var satirlar = document.querySelectorAll(".sarki-satir");
var aktifSira = -1;

// Saniyeyi dakika:saniye olarak yazar
function sureYaz(saniye) {
  if (isNaN(saniye)) return "0:00";
  var dk = Math.floor(saniye / 60);
  var sn = Math.floor(saniye % 60);
  if (sn < 10) sn = "0" + sn;
  return dk + ":" + sn;
}

// Butona tiklaninca o satirdaki sarkiyi calar
function sarkiSec(buton) {
  var satir = buton.parentElement.parentElement;
  for (var i = 0; i < satirlar.length; i++) {
    if (satirlar[i] === satir) {
      sarkiCal(i);
      break;
    }
  }
}

// Sirasi verilen sarkiyi baslatir
function sarkiCal(sira) {
  if (!ses || satirlar.length === 0) return;

  var satir = satirlar[sira];
  aktifSira = sira;

  adYazi.textContent = satir.getAttribute("data-ad");
  sanatciYazi.textContent = satir.getAttribute("data-sanatci");
  kapak.src = satir.getAttribute("data-kapak");

  for (var i = 0; i < satirlar.length; i++) {
    satirlar[i].classList.remove("caliyor");
  }
  satir.classList.add("caliyor");

  ses.src = satir.getAttribute("data-src");
  ses.play();
  oynatBtn.textContent = "Duraklat";
}

function oynatDurdur() {
  if (!ses) return;

  if (aktifSira === -1 && satirlar.length > 0) {
    sarkiCal(0);
    return;
  }

  if (ses.paused) {
    ses.play();
    oynatBtn.textContent = "Duraklat";
  } else {
    ses.pause();
    oynatBtn.textContent = "Oynat";
  }
}

function oncekiSarki() {
  if (satirlar.length === 0) return;
  var yeni = aktifSira - 1;
  if (yeni < 0) yeni = satirlar.length - 1;
  sarkiCal(yeni);
}

function sonrakiSarki() {
  if (satirlar.length === 0) return;
  var yeni = aktifSira + 1;
  if (yeni >= satirlar.length) yeni = 0;
  sarkiCal(yeni);
}

function favoriDegistir(buton) {
  buton.classList.toggle("aktif");
  if (buton.classList.contains("aktif")) {
    buton.textContent = "♥";
  } else {
    buton.textContent = "♡";
  }
}

// Sure cubugunu guncelle
if (ses) {
  ses.ontimeupdate = function () {
    if (ses.duration) {
      sureCubugu.value = (ses.currentTime / ses.duration) * 100;
      gecenYazi.textContent = sureYaz(ses.currentTime);
      toplamYazi.textContent = sureYaz(ses.duration);
    }
  };

  ses.onended = function () {
    sonrakiSarki();
  };
}

if (sureCubugu && ses) {
  sureCubugu.oninput = function () {
    if (ses.duration) {
      ses.currentTime = (sureCubugu.value / 100) * ses.duration;
    }
  };
}

if (sesCubugu && ses) {
  sesCubugu.oninput = function () {
    ses.volume = sesCubugu.value / 100;
  };
}

// Iletisim formu
var form = document.getElementById("iletisim-formu");
if (form) {
  form.onsubmit = function (e) {
    e.preventDefault();
    document.getElementById("form-sonuc").textContent = "Mesajınız gönderildi, teşekkürler.";
    form.reset();
  };
}

// Tema degistirme (yesil, pembe, mavi, sari, mor, karisik)
function temaDegistir(tema) {
  document.body.classList.remove("tema-yesil", "tema-pembe", "tema-mavi", "tema-sari", "tema-mor", "tema-karisik");
  document.body.classList.add("tema-" + tema);
  localStorage.setItem("zehaceTema", tema);
}

// Sayfa acilinca kayitli temayi uygula
var kayitliTema = localStorage.getItem("zehaceTema");
if (kayitliTema) {
  temaDegistir(kayitliTema);
}
