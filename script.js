const screens = {
  splash: {
    title: "Açılış Deneyimi",
    text:
      "Açılış ekranı, uygulamadaki gerçek ilk izlenime daha yakın olacak şekilde optik form fotoğrafı, koyu perde, merkez ikon ve net marka metniyle yenilendi.",
    points: [
      "Fotoğraf üzerinde yumuşak karartma ile metin okunabilirliği korunur.",
      "Mavi optik halka katmanı uygulamanın tarama hissini güçlendirir.",
      "İkon, başlık ve açıklama metni gerçek mobil splash ekranına daha yakın yerleştirildi."
    ],
    className: "app-splash",
    markup: `
      <div class="android-status"><span>15:03</span><i></i></div>
      <div class="splash-center">
        <span class="splash-logo"></span>
        <strong>Optik Proje</strong>
        <em>Hızlı · Şık · Güvenilir</em>
        <small>Optik formları kolayca tara ve değerlendir</small>
      </div>
      <div class="android-nav"><span></span><span></span><span></span></div>
    `
  },
  home: {
    title: "Ana Menü",
    text:
      "Ana menü uygulamanın tüm ana işlerini tek ekranda toplar: optik oku, dersler, kaydedilen sınavlar ve Excel aktarımı.",
    points: [
      "Büyük ve renk kodlu butonlarla işlem seçimi hızlanır.",
      "Kayıtlı sınav sayısı ilk bakışta görünür.",
      "Kart yapısı mobil uygulamadaki sade akışı korur."
    ],
    className: "app-home",
    markup: `
      <div class="mobile-status"><span>15:03</span><i></i></div>
      <div class="mobile-hero"><small>Optik Proje</small><strong>14 kayıtlı sınav hazır</strong></div>
      <div class="mobile-card action-stack">
        <button>Optik Oku</button>
        <button>Dersler</button>
        <button>Kaydedilen Sınavlar</button>
        <button>Excel'e Aktar</button>
      </div>
    `
  },
  settings: {
    title: "Sınav Ayarları",
    text:
      "Sınav oluşturma adımı tek bir sakin panelde çözülür. Kullanıcı soru sayısını girip cevap anahtarı alanına hızlıca geçer.",
    points: [
      "Odak tek işlemde kalır: soru sayısı ve devam.",
      "Form alanları daha geniş, okunabilir ve dokunmaya uygundur.",
      "Geçiş animasyonu kullanıcıyı cevap anahtarına hazırlar."
    ],
    className: "app-settings",
    markup: `
      <div class="screen-title">Sınav Ayarları</div>
      <div class="form-card">
        <label class="field">Soru Sayısı <span>Örn: 200</span></label>
        <div class="full-button">Devam Et</div>
      </div>
    `
  },
  answer: {
    title: "Cevap Anahtarı",
    text:
      "Cevap anahtarı ekranı optik form mantığını doğrudan yansıtır. Baloncuk düzeni web vitrininde de korunarak kullanıcıya tanıdık his verir.",
    points: [
      "A, B, C, D, E kolonları net biçimde ayrışır.",
      "Seçili cevaplar turuncu odak rengiyle vurgulanır.",
      "Uzun sınavlarda bile ritmik satır yapısı korunur."
    ],
    className: "app-answer",
    markup: `
      <div class="answer-head">
        <h4>Cevap Anahtarı</h4>
        <span>Her soru için doğru seçeneği işaretleyin</span>
      </div>
      <div class="answer-grid">
        <div class="answer-labels"><span>No</span><span>A</span><span>B</span><span>C</span><span>D</span><span>E</span></div>
        ${answerRows(8)}
      </div>
    `
  },
  lessons: {
    title: "Dersler",
    text:
      "Dersler ekranı kayıtlı cevap anahtarlarını yönetir. Her ders kartında okutma, düzenleme ve silme işlemleri ayrı aksiyon olarak görünür.",
    points: [
      "Ders adı, hoca ve sınav bilgisi daha kolay taranır.",
      "Optiği Tara butonu birincil eylem olarak öne çıkar.",
      "Düzenle ve Sil işlemleri renklerle ayrıştırılır."
    ],
    className: "app-lessons",
    markup: `
      <div class="screen-title">Dersler</div>
      <div class="lesson-card">
        <strong>Yapay Sinir Ağları</strong>
        <small>Hoca: Erhan KAHYA<br />Sınav: YARI YIL SINAVI | Soru: 50</small>
        <div class="lesson-actions"><span>Optiği Tara</span><span>Düzenle</span><span>Sil</span></div>
      </div>
      <div class="lesson-card">
        <strong>Yapay Zeka</strong>
        <small>Hoca: Erhan Kahya<br />Sınav: ARA SINAV | Soru: 20</small>
        <div class="lesson-actions"><span>Optiği Tara</span><span>Düzenle</span><span>Sil</span></div>
      </div>
    `
  },
  saved: {
    title: "Kaydedilen Sınavlar",
    text:
      "Kayıtlı sınavlar ekranı daha okunabilir bir listeye taşındı. Seçili kayıt, güncelleme, silme ve detay alanı aynı hikayede birleşir.",
    points: [
      "Kayıt kartları öğrenci, okul numarası ve sınav özetini ayırır.",
      "Seçili kayıt net bir işaretle vurgulanır.",
      "Detay görünümü soru bazlı sonucu anlaşılır kılar."
    ],
    className: "app-saved",
    markup: `
      <div class="screen-title">Kaydedilen Sınavlar</div>
      <div class="record-card selected"><i></i><div>2026-05-17 14:56<br />Ad Soyad: ESMA ŞENTÜRK<br />Sınav: MAZERET | D:3 Y:15 B:2 G:0</div></div>
      <div class="record-card"><i></i><div>2026-05-13 14:53<br />Ad Soyad: ALI AY<br />Sınav: ARA SINAV | D:4 Y:16 B:0 G:0</div></div>
      <div class="record-card"><i></i><div>2026-05-11 16:25<br />Ad Soyad: Yeşim<br />Sınav: YARI YIL SINAVI | D:15 Y:35 B:0 G:0</div></div>
      <div class="record-card"><i></i><div>2026-04-26 17:03<br />Ad Soyad: gamze<br />Sınav: ARA SINAV | D:0 Y:10 B:0 G:0</div></div>
    `
  },
  excel: {
    title: "Excel'e Aktar",
    text:
      "Excel aktarım ekranı ders ve sınav türüne göre seçili ya da tüm kayıtları dışa aktarma senaryosunu sadeleştirir.",
    points: [
      "Ders ve sınav türü alanları ayrı seçim bloklarıdır.",
      "Seçili kayıt ve tüm kayıt aksiyonları net ayrılır.",
      "Kurumsal raporlama ihtiyacı tek ekranda karşılanır."
    ],
    className: "app-excel",
    markup: `
      <div class="screen-title">Excel'e Aktar</div>
      <div class="export-card">
        <label class="field">Ders <span>Yapay Sinir Ağları - YARI YIL SINAVI</span></label>
        <label class="field">Sınav Türü <span>ARA SINAV</span></label>
        <div class="export-buttons"><span>Seçili Kayıtları Aktar</span><span>Tüm Kayıtları Aktar</span></div>
      </div>
    `
  },
  camera: {
    title: "Optik Tarama",
    text:
      "Kamera ekranı artık web tanıtımında güçlü bir sahneye sahip. Yeşil köşe işaretleri ve hareketli tarama çizgisi formun okunduğunu hissettirir.",
    points: [
      "Form bulundu durumunu canlı bir kamera arayüzüyle gösterir.",
      "Hareketli tarama çizgisi optik okuma hissini güçlendirir.",
      "Çek ve Oku eylemi uygulamanın ana değerini netleştirir."
    ],
    className: "app-camera",
    markup: `
      <div class="camera-top">
        <small>Form bulundu</small>
        <strong>Optik Proje v1.2</strong>
        <p>Form bulundu. Fotoğraf üzerinden okunuyor...</p>
      </div>
      <div class="camera-frame"></div>
      <div class="camera-button">Çek ve Oku</div>
    `
  }
};

function answerRows(count) {
  return Array.from({ length: count }, (_, index) => {
    const selected = (index % 5) + 1;
    const bubbles = Array.from({ length: 5 }, (_, bubbleIndex) => {
      const state = bubbleIndex + 1 === selected ? " bubble on" : "bubble";
      return `<span class="${state}"></span>`;
    }).join("");

    return `<div class="answer-row"><span>${index + 1}.</span>${bubbles}</div>`;
  }).join("");
}

const tabs = document.querySelectorAll(".screen-tab");
const title = document.querySelector("#screen-title");
const text = document.querySelector("#screen-text");
const points = document.querySelector("#screen-points");
const preview = document.querySelector("#phone-preview");
const previewPhone = document.querySelector(".preview-phone");
const lens = document.querySelector(".transition-lens");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

function activateLens(source) {
  const box = source.getBoundingClientRect();
  lens.style.setProperty("--lens-x", `${box.left + box.width / 2}px`);
  lens.style.setProperty("--lens-y", `${box.top + box.height / 2}px`);
  lens.classList.remove("active");
  window.requestAnimationFrame(() => lens.classList.add("active"));
}

function setScreen(key, source) {
  const selected = screens[key];

  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.screen === key));
  title.textContent = selected.title;
  text.textContent = selected.text;
  points.innerHTML = selected.points.map((point) => `<li>${point}</li>`).join("");
  preview.className = `phone-screen ${selected.className}`;
  preview.innerHTML = selected.markup;

  previewPhone.classList.remove("swap");
  window.requestAnimationFrame(() => previewPhone.classList.add("swap"));

  if (source) {
    activateLens(source);
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setScreen(tab.dataset.screen, tab));
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => activateLens(link));
});

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
