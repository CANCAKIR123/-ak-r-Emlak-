const evListesi = [
    { id: 1, baslik: "4+1 Modern Cam Cepheli Villa", konum: "Yeşilvadi Bölgesi", fiyat: 9850000, resim: "images/ev1.jpg" },
    { id: 2, baslik: "3+1 Verandalı Müstakil Ev", konum: "Bahçelievler Mahallesi", fiyat: 5400000, resim: "images/ev2.jpg" },
    { id: 3, baslik: "4+2 Geniş Balkonlu Çelik Villa", konum: "Yenişehir Mevkii", fiyat: 7650000, resim: "images/ev3.jpg" },
    { id: 4, baslik: "2+1 Verandalı Müstakil Bungalow", konum: "Merkez Mahallesi", fiyat: 4250000, resim: "images/ev4.jpg" },
    { id: 5, baslik: "5+2 Çift Garajlı Lüks Villa", konum: "Göl Kenarı Prestij Bölgesi", fiyat: 14500000, resim: "images/ev5.jpg" }
];

function formatTL(rakam) {
    return rakam.toLocaleString("tr-TR") + " TL";
}

function listeyeEkle(id) {
    let secilenler = JSON.parse(localStorage.getItem("cakir_emlak_liste")) || [];
    const ev = evListesi.find(item => item.id === id);
    if (!ev) return;

    const varMi = secilenler.some(item => item.id === id);
    if (!varMi) {
        secilenler.push(ev);
        localStorage.setItem("cakir_emlak_liste", JSON.stringify(secilenler));
        alert(ev.baslik + " seçilen ilanlar listesine eklendi.");
    } else {
        alert("Bu ilan zaten seçilenler listenizde bulunuyor.");
    }
    sayacGuncelle();
}

function listedenCikar(id) {
    let secilenler = JSON.parse(localStorage.getItem("cakir_emlak_liste")) || [];
    secilenler = secilenler.filter(item => item.id !== id);
    localStorage.setItem("cakir_emlak_liste", JSON.stringify(secilenler));
    sepetiGoster();
    sayacGuncelle();
}

function listeyiTemizle() {
    localStorage.removeItem("cakir_emlak_liste");
    sepetiGoster();
    sayacGuncelle();
}

function sayacGuncelle() {
    const secilenler = JSON.parse(localStorage.getItem("cakir_emlak_liste")) || [];
    const sayacEl = document.getElementById("liste-sayac");
    if (sayacEl) {
        sayacEl.textContent = secilenler.length;
    }
}

function sepetiGoster() {
    const tabloGovde = document.getElementById("sepet-govde");
    const toplamEl = document.getElementById("genel-toplam");
    if (!tabloGovde) return;

    const secilenler = JSON.parse(localStorage.getItem("cakir_emlak_liste")) || [];
    tabloGovde.innerHTML = "";
    let toplam = 0;

    if (secilenler.length === 0) {
        tabloGovde.innerHTML = '<tr><td colspan="4">Henüz seçilmiş bir konut ilanı bulunmamaktadır.</td></tr>';
        if (toplamEl) toplamEl.textContent = "0 TL";
        return;
    }

    secilenler.forEach(ev => {
        toplam += ev.fiyat;
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${ev.baslik}</td>
            <td>${ev.konum}</td>
            <td><strong>${formatTL(ev.fiyat)}</strong></td>
            <td><button class="btn btn-ikincil" onclick="listedenCikar(${ev.id})">Kaldır</button></td>
        `;
        tabloGovde.appendChild(tr);
    });

    if (toplamEl) {
        toplamEl.textContent = formatTL(toplam);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    sayacGuncelle();
    sepetiGoster();
});
