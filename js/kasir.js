document.addEventListener("DOMContentLoaded", function () {

    const radioMenu = document.querySelectorAll("input[name='menu']");
    const topping = document.querySelectorAll(".topping");
    const totalHarga = document.getElementById("totalHarga");
    const btnCheckout = document.getElementById("btnCheckout");

    // Hitung total
    function hitungTotal() {
        let total = 0;
        const menu = document.querySelector("input[name='menu']:checked");
        if (menu) {
            total += Number(menu.value);
        }
        topping.forEach(function(item) {
            if (item.checked) {
                total += Number(item.value);
            }
        });
        totalHarga.textContent =
            "Rp " + total.toLocaleString("id-ID");
    }

    // Event menu
    radioMenu.forEach(function(item) {
        item.addEventListener("change", hitungTotal);
    });

    // Event topping
    topping.forEach(function(item) {
        item.addEventListener("change", hitungTotal);
    });

    // Tombol Checkout
    btnCheckout.addEventListener("click", function () {
        const nama = document.getElementById("namaPembeli").value.trim();
        if (nama === "") {
            alert("Nama pelanggan harus diisi.");
            return;
        }
        const menu = document.querySelector("input[name='menu']:checked");
        if (!menu) {
            alert("Silakan pilih menu.");
            return;
        }

        // Ambil topping
        let daftarTopping = [];
        let total = Number(menu.value);
        topping.forEach(function(item){
            if(item.checked){
                daftarTopping.push({
                    nama:item.dataset.menu,
                    harga:Number(item.value)
                });
                total += Number(item.value);
            }
        });

        // Data pesanan
        const pesanan = {
            noPesanan: generateNomorPesanan(),
            namaPembeli: nama,
            menu:{
                nama: menu.dataset.menu,
                harga: Number(menu.value)
            },
            topping: daftarTopping,
            level: document.getElementById("level").value,
            catatan: document.getElementById("catatan").value,
            total: total,
            status:"Menunggu",
            sumber:"Kasir",
            waktu:new Date().toLocaleString("id-ID")
        };

        // Simpan ke localStorage
        tambahPesanan(pesanan);

        // Simpan sebagai pesanan terakhir
        localStorage.setItem(
            "pesananTerakhir",
            JSON.stringify(pesanan)
        );

        alert("Pesanan berhasil disimpan.");

        // Reset form
        document.getElementById("namaPembeli").value="";
        radioMenu.forEach(function(item){
            item.checked=false;
        });
        topping.forEach(function(item){
            item.checked=false;
        });
        document.getElementById("level").selectedIndex=0;
        document.getElementById("catatan").value="";
        totalHarga.textContent="Rp 0";
    });
});