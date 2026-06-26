document.addEventListener("DOMContentLoaded", function () {
    tampilkanStok();
});

// ===============================
// Mengambil data stok
// ===============================
function getDataStok() {
    return JSON.parse(localStorage.getItem("dataStok")) || [];
}

// ===============================
// Menyimpan data stok
// ===============================
function saveDataStok(data) {
    localStorage.setItem("dataStok", JSON.stringify(data));
}

// ===============================
// Tambah Barang
// ===============================
function tambahBarang() {
    const nama = document.getElementById("namaBarang").value.trim();
    const stok = parseInt(document.getElementById("stokBarang").value);
    if (nama === "" || isNaN(stok)) {
        alert("Lengkapi data terlebih dahulu.");
        return;
    }
    const data = getDataStok();
    data.push({
        nama: nama,
        stok: stok
    });
    saveDataStok(data);
    document.getElementById("namaBarang").value = "";
    document.getElementById("stokBarang").value = "";
    tampilkanStok();
}

// ===============================
// Tampilkan Stok
// ===============================
function tampilkanStok() {
    const data = getDataStok();
    const tbody = document.getElementById("tbodyStok");
    tbody.innerHTML = "";
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5">
                    Belum ada data stok
                </td>
            </tr>
        `;
        return;
    }
    data.forEach(function(item, index){
        let status = "";
        let classStatus = "";
        if(item.stok == 0){
            status = "🔴 Habis";
            classStatus = "statusHabis";
        }else if(item.stok <= 10){
            status = "🟠 Hampir Habis";
            classStatus = "statusSedikit";
        }else{
            status = "🟢 Aman";
            classStatus = "statusAman";
        }
        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.stok}</td>
            <td class="${classStatus}">${status}</td>
            <td>
                <button class="btnPlus"
                onclick="tambahStok(${index})">
                +1
                </button>
                <button class="btnMinus"
                onclick="kurangiStok(${index})">
                -1
                </button>
                <button class="btnEdit"
                onclick="editBarang(${index})">
                Edit
                </button>
                <button class="btnHapus"
                onclick="hapusBarang(${index})">
                Hapus
                </button>
            </td>
        </tr>
        `;
    });
}

// ===============================
// Tambah stok
// ===============================
function tambahStok(index){
    const data = getDataStok();
    data[index].stok++;
    saveDataStok(data);
    tampilkanStok();
}

// ===============================
// Kurangi stok
// ===============================
function kurangiStok(index){
    const data = getDataStok();
    if(data[index].stok > 0){
        data[index].stok--;
    }
    saveDataStok(data);
    tampilkanStok();
}

// ===============================
// Edit Barang
// ===============================
function editBarang(index){
    const data = getDataStok();
    const namaBaru = prompt(
        "Nama Barang",
        data[index].nama
    );
    if(namaBaru === null) return;
    const stokBaru = prompt(
        "Jumlah Stok",
        data[index].stok
    );
    if(stokBaru === null) return;
    data[index].nama = namaBaru;
    data[index].stok = parseInt(stokBaru);
    saveDataStok(data);
    tampilkanStok();
}

// ===============================
// Hapus Barang
// ===============================
function hapusBarang(index){
    if(confirm("Yakin ingin menghapus barang ini?")){
        const data = getDataStok();
        data.splice(index,1);
        saveDataStok(data);
        tampilkanStok();
    }
}