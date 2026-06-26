document.addEventListener("DOMContentLoaded", function () {

    tampilkanMenu();

});

// ===============================
// Ambil Data Menu
// ===============================
function getDataMenu() {

    return JSON.parse(localStorage.getItem("dataMenu")) || [];

}

// ===============================
// Simpan Data Menu
// ===============================
function simpanDataMenu(data) {

    localStorage.setItem("dataMenu", JSON.stringify(data));

}

// ===============================
// Tambah Menu
// ===============================
function tambahMenu() {

    const nama = document.getElementById("namaMenu").value.trim();
    const harga = parseInt(document.getElementById("hargaMenu").value);
    const gambar = document.getElementById("gambarMenu").value.trim();

    if (nama === "" || isNaN(harga) || gambar === "") {

        alert("Semua data harus diisi!");

        return;

    }

    const data = getDataMenu();

    data.push({

        id: Date.now(),

        nama: nama,

        harga: harga,

        gambar: gambar

    });

    simpanDataMenu(data);

    document.getElementById("namaMenu").value = "";
    document.getElementById("hargaMenu").value = "";
    document.getElementById("gambarMenu").value = "";

    tampilkanMenu();

}

// ===============================
// Tampilkan Menu
// ===============================
function tampilkanMenu() {

    const data = getDataMenu();

    const tbody = document.getElementById("tbodyMenu");

    tbody.innerHTML = "";

    if (data.length === 0) {

        tbody.innerHTML = `
        <tr>
            <td colspan="5">Belum ada menu</td>
        </tr>
        `;

        return;

    }

    data.forEach(function(menu, index){

        tbody.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>

                <img
                src="../img/${menu.gambar}"
                width="70">

            </td>

            <td>${menu.nama}</td>

            <td>

                Rp ${menu.harga.toLocaleString("id-ID")}

            </td>

            <td>

                <button
                class="btnEdit"
                onclick="editMenu(${menu.id})">

                Edit

                </button>

                <button
                class="btnHapus"
                onclick="hapusMenu(${menu.id})">

                Hapus

                </button>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Edit Menu
// ===============================
function editMenu(id) {

    const data = getDataMenu();

    const index = data.findIndex(function(item){

        return item.id === id;

    });

    if(index === -1) return;

    const namaBaru = prompt(

        "Nama Menu",

        data[index].nama

    );

    if(namaBaru === null) return;

    const hargaBaru = prompt(

        "Harga Menu",

        data[index].harga

    );

    if(hargaBaru === null) return;

    const gambarBaru = prompt(

        "Nama File Gambar",

        data[index].gambar

    );

    if(gambarBaru === null) return;

    data[index].nama = namaBaru;
    data[index].harga = parseInt(hargaBaru);
    data[index].gambar = gambarBaru;

    simpanDataMenu(data);

    tampilkanMenu();

}

// ===============================
// Hapus Menu
// ===============================
function hapusMenu(id) {

    if(!confirm("Yakin ingin menghapus menu?")){

        return;

    }

    let data = getDataMenu();

    data = data.filter(function(item){

        return item.id !== id;

    });

    simpanDataMenu(data);

    tampilkanMenu();

}