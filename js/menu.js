document.addEventListener("DOMContentLoaded", function () {

    // ===========================
    // CEK LOGIN PEMBELI
    // ===========================
    const customerName = sessionStorage.getItem("customerName");
    if (!customerName) {
        alert("Silakan login terlebih dahulu.");
        window.location.href = "../login.html";
        return;
    }

    // ===========================
    // ELEMENT
    // ===========================
    const form = document.getElementById("orderForm");
    const displayTopping = document.getElementById("displayTopping");
    const displayGrandTotal = document.getElementById("displayGrandTotal");

    // ===========================
    // HITUNG TOTAL
    // ===========================
    function hitungTotal() {
        const menu = document.querySelector("input[name='menu_utama']:checked");
        let hargaMenu = menu ? Number(menu.value) : 0;
        let totalTopping = 0;
        document.querySelectorAll("input[name='topping']:checked")
            .forEach(item => {
                totalTopping += Number(item.value);
            });
        const grandTotal = hargaMenu + totalTopping;
        displayTopping.textContent =
            "Rp" + totalTopping.toLocaleString("id-ID");
        displayGrandTotal.textContent =
            "Rp" + grandTotal.toLocaleString("id-ID");
    }

    // ===========================
    // EVENT MENU & TOPPING
    // ===========================
    document.querySelectorAll(
        "input[name='menu_utama'], input[name='topping']"
    ).forEach(item => {
        item.addEventListener("change", hitungTotal);
    });
    // Hitung pertama kali
    hitungTotal();

    // ===========================
    // SUBMIT PESANAN
    // ===========================
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const menu =
            document.querySelector("input[name='menu_utama']:checked");
        const dataMenu = {
            nama: menu.dataset.name,
            harga: Number(menu.value)
        };

        // =====================
        // TOPPING
        // =====================
        let dataTopping = [];
        document.querySelectorAll("input[name='topping']:checked")
            .forEach(item => {
                dataTopping.push({
                    nama: item.dataset.name,
                    harga: Number(item.value)
                });
            });

        // =====================
        // LEVEL
        // =====================
        const level =
            document.querySelector(
                "input[name='level_pedas']:checked"
            ).value;

        // =====================
        // CATATAN
        // =====================
        const catatan =
            document.getElementById("catatan").value.trim();

        // =====================
        // TOTAL
        // =====================
        let total = dataMenu.harga;
        dataTopping.forEach(item => {
            total += item.harga;
        });

        // =====================
        // SIMPAN KE LOCALSTORAGE
        // =====================
        localStorage.setItem(
            "menu",
            JSON.stringify(dataMenu)
        );

        localStorage.setItem(
            "topping",
            JSON.stringify(dataTopping)
        );

        localStorage.setItem(
            "level",
            level
        );

        localStorage.setItem(
            "catatan",
            catatan
        );

        localStorage.setItem(
            "total",
            total
        );

        // =====================
        // PINDAH KE CHECKOUT
        // =====================
        window.location.href = "checkout.html";
    });
});