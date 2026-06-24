document.addEventListener("DOMContentLoaded", function () {
    tampilkanStatus();
    // Refresh status setiap 2 detik
    setInterval(tampilkanStatus, 2000);
});

function tampilkanStatus() {
    // Ambil data pesanan terakhir
    const pesananTerakhir = JSON.parse(localStorage.getItem("pesananTerakhir"));
    if (!pesananTerakhir) {
        alert("Belum ada pesanan.");
        window.location.href = "menu.html";
        return;
    }

    // Ambil semua pesanan
    const daftarPesanan = getDaftarPesanan();

    // Cari pesanan berdasarkan nomor
    const pesanan = daftarPesanan.find(function(item){
        return item.noPesanan === pesananTerakhir.noPesanan;
    });

    if (!pesanan) return;

    // ===========================
    // Isi Data
    // ===========================
    document.getElementById("nomorPesanan").textContent =
        pesanan.noPesanan;
    document.getElementById("namaPembeli").textContent =
        pesanan.namaPembeli;
    document.getElementById("menuPesanan").textContent =
        pesanan.menu.nama;
    document.getElementById("totalPesanan").textContent =
        "Rp " + pesanan.total.toLocaleString("id-ID");
    document.getElementById("waktuPesanan").textContent =
        pesanan.waktu;

    // ===========================
    // Status
    // ===========================
    const statusElement = document.getElementById("statusPesanan");
    const informasi = document.getElementById("informasiStatus");
    statusElement.className = "status";
    switch (pesanan.status) {
        case "Menunggu":
            statusElement.classList.add("status-menunggu");
            statusElement.textContent = "🟡 Menunggu";
            informasi.textContent =
                "Pesanan Anda sedang menunggu konfirmasi dari pemilik.";
            break;
        case "Diproses":
            statusElement.classList.add("status-proses");
            statusElement.textContent = "🔵 Diproses";
            informasi.textContent =
                "Pesanan sedang diproses oleh dapur.";
            break;
        case "Selesai":
            statusElement.classList.add("status-selesai");
            statusElement.textContent = "🟢 Selesai";
            informasi.textContent =
                "Pesanan telah selesai. Silakan ambil pesanan Anda.";
            break;
        default:
            statusElement.classList.add("status-menunggu");
            statusElement.textContent = pesanan.status;
            informasi.textContent =
                "Status pesanan sedang diperbarui.";
    }
}