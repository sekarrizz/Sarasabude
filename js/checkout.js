document.addEventListener("DOMContentLoaded", function () {

    // ===========================
    // Ambil data dari menu.html
    // ===========================
    const menu = JSON.parse(localStorage.getItem("menu"));
    const topping = JSON.parse(localStorage.getItem("topping")) || [];
    const level = localStorage.getItem("level") || "-";
    const catatan = localStorage.getItem("catatan") || "-";
    const total = Number(localStorage.getItem("total")) || 0;

    // ===========================
    // Elemen HTML
    // ===========================
    const menuPesanan = document.getElementById("menuPesanan");
    const listTopping = document.getElementById("listTopping");
    const levelPedas = document.getElementById("levelPedas");
    const catatanPesanan = document.getElementById("catatan");
    const grandTotal = document.getElementById("grandTotal");
    const checkoutPage = document.getElementById("checkoutPage");
    const successPage = document.getElementById("success");
    const btnCheckout = document.getElementById("btnCheckout");

    // ===========================
    // Validasi
    // ===========================
    if (!menu) {
        alert("Belum ada pesanan.");
        window.location.href = "menu.html";
        return;
    }

    // ===========================
    // Tampilkan Menu
    // ===========================
    menuPesanan.innerHTML = `
        <div class="row">
            <span>${menu.nama}</span>
            <span>Rp${menu.harga.toLocaleString("id-ID")}</span>
        </div>
    `;

    // ===========================
    // Tampilkan Topping
    // ===========================
    if (topping.length === 0) {
        listTopping.innerHTML = "<li>Tidak ada topping</li>";
    } else {
        topping.forEach(function(item){
            listTopping.innerHTML += `
                <li>
                    ${item.nama}
                    (Rp${item.harga.toLocaleString("id-ID")})
                </li>
            `;
        });
    }

    // ===========================
    // Level
    // ===========================
    levelPedas.textContent = level;

    // ===========================
    // Catatan
    // ===========================
    catatanPesanan.textContent = catatan;

    // ===========================
    // Total
    // ===========================
    grandTotal.textContent =
        "Rp" + total.toLocaleString("id-ID");

    // ===========================
    // Checkout
    // ===========================
    btnCheckout.addEventListener("click", function(){
        const nomorPesanan = generateNomorPesanan();
        const pesanan = {
            noPesanan : nomorPesanan,
            namaPembeli :
                sessionStorage.getItem("customerName"),
            sumber : "online",
            menu : menu,
            topping : topping,
            level : level,
            catatan : catatan,
            total : total,
            status : "Menunggu",
            waktu :
                new Date().toLocaleString("id-ID")
        };

        // Simpan ke daftarPesanan
        tambahPesanan(pesanan);

        // Simpan pesanan terakhir
        localStorage.setItem(
            "pesananTerakhir",
            JSON.stringify(pesanan)
        );

        // Bersihkan data sementara
        localStorage.removeItem("menu");
        localStorage.removeItem("topping");
        localStorage.removeItem("level");
        localStorage.removeItem("catatan");
        localStorage.removeItem("total");

        // Tampilkan halaman sukses
        checkoutPage.style.display = "none";
        successPage.style.display = "block";
    });
});