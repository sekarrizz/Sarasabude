document.addEventListener("DOMContentLoaded", function () {
    tampilkanDashboard();

    // Refresh otomatis setiap 2 detik
    setInterval(tampilkanDashboard, 2000);
});

// =========================================
// Menampilkan Dashboard
// =========================================
function tampilkanDashboard() {
    const daftarPesanan = getDaftarPesanan();
    const tbody = document.getElementById("tbodyPesanan");
    tbody.innerHTML = "";
    let totalPendapatan = 0;
    let menunggu = 0;
    let diproses = 0;
    let selesai = 0;
    daftarPesanan.forEach(function(pesanan, index){
        if(pesanan.status === "Menunggu"){
            menunggu++;
        }
        if(pesanan.status === "Diproses"){
            diproses++;
        }
        if(pesanan.status === "Selesai"){
            selesai++;
            totalPendapatan += pesanan.total;
        }
        tbody.innerHTML += `
        <tr>
            <td>${pesanan.noPesanan}</td>
            <td>${pesanan.namaPembeli}</td>
            <td>${pesanan.sumber || "Online"}</td>
            <td>${pesanan.menu.nama}</td>
            <td>${pesanan.level}</td>
            <td>Rp ${pesanan.total.toLocaleString("id-ID")}</td>
            <td>${pesanan.status}</td>
            <td>
                <button
                    onclick="prosesPesanan(${index})">
                    Proses
                </button>
                <button
                    onclick="selesaikanPesanan(${index})">
                    Selesai
                </button>
                <button
                    onclick="hapusPesananDashboard(${index})">
                    Hapus
                </button>
            </td>
        </tr>
        `;
    });
    document.getElementById("totalPesanan").textContent =
        daftarPesanan.length;
    document.getElementById("pesananMenunggu").textContent =
        menunggu;
    document.getElementById("pesananDiproses").textContent =
        diproses;
    document.getElementById("pesananSelesai").textContent =
        selesai;
    document.getElementById("totalPendapatan").textContent =
        "Rp " + totalPendapatan.toLocaleString("id-ID");
}

// =========================================
// Proses Pesanan
// =========================================
function prosesPesanan(index){
    updateStatus(index,"Diproses");
    tampilkanDashboard();
}

// =========================================
// Selesaikan Pesanan
// =========================================
function selesaikanPesanan(index){
    updateStatus(index,"Selesai");
    tampilkanDashboard();
}

// =========================================
// Hapus Pesanan
// =========================================
function hapusPesananDashboard(index){
    if(confirm("Yakin ingin menghapus pesanan ini?")){
        hapusPesanan(index);
        tampilkanDashboard();
    }
}