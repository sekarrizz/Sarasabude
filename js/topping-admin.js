document.addEventListener("DOMContentLoaded", function () {

    // Membuat data awal jika belum ada
    if (!localStorage.getItem("dataTopping")) {

        const toppingAwal = [
            {
                id: 1,
                nama: "Bakso",
                harga: 3000,
                gambar: "bakso.jpg"
            },
            {
                id: 2,
                nama: "Sosis",
                harga: 3000,
                gambar: "sosis.jpg"
            },
            {
                id: 3,
                nama: "Dumpling",
                harga: 4000,
                gambar: "dumpling.jpg"
            },
            {
                id: 4,
                nama: "Ceker",
                harga: 5000,
                gambar: "ceker.jpg"
            }
        ];

        simpanDataTopping(toppingAwal);
    }

    tampilkanTopping();

});

// ===============================
// Ambil Data Topping
// ===============================
function getDataTopping() {

    return JSON.parse(localStorage.getItem("dataTopping")) || [];

}

// ===============================
// Simpan Data Topping
// ===============================
function simpanDataTopping(data) {

    localStorage.setItem("dataTopping", JSON.stringify(data));

}

// ===============================
// Tambah Topping
// ===============================
function tambahTopping() {

    const nama = document.getElementById("namaTopping").value.trim();
    const harga = parseInt(document.getElementById("hargaTopping").value);
    const gambar = document.getElementById("gambarTopping").value.trim();

    if (nama === "" || isNaN(harga) || gambar === "") {

        alert("Semua data harus diisi!");
        return;

    }

    const data = getDataTopping();

    const sudahAda = data.some(function(item){

        return item.nama.toLowerCase() === nama.toLowerCase();

    });

    if(sudahAda){

        alert("Topping sudah ada!");
        return;

    }

    data.push({

        id: Date.now(),

        nama: nama,

        harga: harga,

        gambar: gambar

    });

    simpanDataTopping(data);

    document.getElementById("namaTopping").value = "";
    document.getElementById("hargaTopping").value = "";
    document.getElementById("gambarTopping").value = "";

    tampilkanTopping();

}

// ===============================
// Tampilkan Topping
// ===============================
function tampilkanTopping() {

    const data = getDataTopping();

    const tbody = document.getElementById("tbodyTopping");

    tbody.innerHTML = "";

    if(data.length === 0){

        tbody.innerHTML = `
        <tr>
            <td colspan="5">
                Belum ada topping
            </td>
        </tr>
        `;

        return;

    }

    data.forEach(function(item,index){

        tbody.innerHTML += `

        <tr>

            <td>${index+1}</td>

            <td>

                <img
                src="../img/${item.gambar}"
                width="60"
                onerror="this.src='../img/no-image.png'">

            </td>

            <td>${item.nama}</td>

            <td>

                Rp ${item.harga.toLocaleString("id-ID")}

            </td>

            <td>

                <button
                class="btnEdit"
                onclick="editTopping(${item.id})">

                Edit

                </button>

                <button
                class="btnHapus"
                onclick="hapusTopping(${item.id})">

                Hapus

                </button>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Edit Topping
// ===============================
function editTopping(id){

    const data = getDataTopping();

    const index = data.findIndex(function(item){

        return item.id === id;

    });

    if(index === -1) return;

    const namaBaru = prompt(

        "Nama Topping",

        data[index].nama

    );

    if(namaBaru === null) return;

    const hargaBaru = prompt(

        "Harga",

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

    simpanDataTopping(data);

    tampilkanTopping();

}

// ===============================
// Hapus Topping
// ===============================
function hapusTopping(id){

    const konfirmasi = confirm("Yakin ingin menghapus topping?");

    if(!konfirmasi){

        return;

    }

    let data = getDataTopping();

    data = data.filter(function(item){

        return item.id !== id;

    });

    simpanDataTopping(data);

    tampilkanTopping();

}