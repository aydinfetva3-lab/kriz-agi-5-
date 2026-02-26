// API linki ve LocalStorage
const apiURL = "https://api.npoint.io/433d2b54b3c3bb324e23";
let ilanlar = [];
let gorevler = JSON.parse(localStorage.getItem("gorevler")) || [];

// HTML elementleri
const ilanListesi = document.getElementById("ilanListesi");
const gorevListesi = document.getElementById("gorevListesi");
const statusBar = document.getElementById("statusBar");

// Online / Offline durumunu güncelle
function updateStatus() {
    if (!navigator.onLine) {
        statusBar.textContent = "🔴 Çevrimdışı Mod - Son Veriler Gösteriliyor";
        statusBar.className = "offline";
        ilanlar = JSON.parse(localStorage.getItem("sonVeriler")) || [];
        displayIlanlar(ilanlar);
    } else {
        statusBar.textContent = "🟢 Sistem Aktif - Online";
        statusBar.className = "online";
    }
}

// Online / Offline eventleri
window.addEventListener("online", updateStatus);
window.addEventListener("offline", updateStatus);

// API'den veri çek
fetch(apiURL)
    .then(res => res.json())
    .then(data => {
        ilanlar = data;
        localStorage.setItem("sonVeriler", JSON.stringify(data));
        displayIlanlar(ilanlar);
    })
    .catch(() => {
        ilanlar = JSON.parse(localStorage.getItem("sonVeriler")) || [];
        displayIlanlar(ilanlar);
    });

// İlanları listele
function displayIlanlar(data) {
    ilanListesi.innerHTML = "";
    data.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        // item.title güvenli şekilde JSON.stringify ile ekleniyor
        card.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <p><strong>Kategori:</strong> ${item.category}</p>
            <button onclick='gorevEkle(${JSON.stringify(item.title)})'>Ben Üstleniyorum</button>
        `;
        ilanListesi.appendChild(card);
    });
}

// Görev ekle ve LocalStorage'a kaydet
function gorevEkle(title) {
    if (!gorevler.includes(title)) {
        gorevler.push(title);
        localStorage.setItem("gorevler", JSON.stringify(gorevler));
        displayGorevler();
    }
}

// Üstlenilen görevleri göster
function displayGorevler() {
    gorevListesi.innerHTML = "";
    gorevler.forEach(g => {
        const p = document.createElement("p");
        p.textContent = g;
        gorevListesi.appendChild(p);
    });
}

// Sayfa açıldığında görevleri ve durumu göster
displayGorevler();
updateStatus();