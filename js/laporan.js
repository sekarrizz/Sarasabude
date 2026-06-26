document.addEventListener("DOMContentLoaded", function () {

    tampilkanLaporan();

    // Refresh otomatis setiap 2 detik
    setInterval(tampilkanLaporan, 2000);

});

function tampilkanLaporan() {

    const daftarPesanan = getDaftarPesanan();

    const tbody = document.getElementById("tbodyLaporan");

    tbody.innerHTML = "";

    let totalPesanan = daftarPesanan.length;
    let menunggu = 0;
    let diproses = 0;
    let selesai = 0;
    let pendapatan = 0;

    if (daftarPesanan.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="8">
                    Belum ada transaksi
                </td>
            </tr>
        `;

    }

    daftarPesanan.forEach(function (pesanan, index) {

        if (pesanan.status === "Menunggu") {
            menunggu++;
        }

        if (pesanan.status === "Diproses") {
            diproses++;
        }

        if (pesanan.status === "Selesai") {
            selesai++;
            pendapatan += Number(pesanan.total);
        }

        tbody.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${pesanan.noPesanan}</td>

            <td>${pesanan.namaPembeli}</td>

            <td>${pesanan.sumber || "Online"}</td>

            <td>${pesanan.menu.nama}</td>

            <td>
                Rp ${Number(pesanan.total).toLocaleString("id-ID")}
            </td>

            <td>${pesanan.status}</td>

            <td>${pesanan.waktu}</td>

        </tr>

        `;

    });

    // ==========================
    // Ringkasan
    // ==========================

    document.getElementById("totalPesanan").textContent =
        totalPesanan;

    document.getElementById("menunggu").textContent =
        menunggu;

    document.getElementById("diproses").textContent =
        diproses;

    document.getElementById("selesai").textContent =
        selesai;

    document.getElementById("pendapatan").textContent =
        "Rp " + pendapatan.toLocaleString("id-ID");

}