/*
==========================================
SARASABUDE
storage.js
Pusat Penyimpanan Data
==========================================
*/

// ==========================================
// MENU SEMENTARA (Sebelum Checkout)
// ==========================================

// Simpan menu sementara
function simpanMenuSementara(data) {
    localStorage.setItem(
        "menuSementara",
        JSON.stringify(data)
    );
}

// Ambil menu sementara
function getMenuSementara() {
    return JSON.parse(
        localStorage.getItem("menuSementara")
    );
}

// Hapus menu sementara
function hapusMenuSementara() {
    localStorage.removeItem("menuSementara");
}

// ==========================================
// DAFTAR PESANAN
// ==========================================

// Ambil semua pesanan
function getDaftarPesanan() {
    return JSON.parse(
        localStorage.getItem("daftarPesanan")
    ) || [];
}

// Simpan semua pesanan
function saveDaftarPesanan(data) {
    localStorage.setItem(
        "daftarPesanan",
        JSON.stringify(data)
    );
}

// Tambah pesanan baru
function tambahPesanan(pesanan) {
    let daftar = getDaftarPesanan();
    daftar.push(pesanan);
    saveDaftarPesanan(daftar);
}

// Update status pesanan
function updateStatus(index, status) {
    let daftar = getDaftarPesanan();
    if (daftar[index]) {
        daftar[index].status = status;
        saveDaftarPesanan(daftar);
    }
}

// Hapus pesanan
function hapusPesanan(index) {
    let daftar = getDaftarPesanan();
    daftar.splice(index,1);
    saveDaftarPesanan(daftar);
}

// ==========================================
// NOMOR PESANAN
// =========================================

function generateNomorPesanan() {
    const daftar = getDaftarPesanan();
    const nomor = daftar.length + 1;
    return "SBD-" + nomor.toString().padStart(3, "0");
}

// ==========================================
// LOGIN
// ==========================================

// Simpan data user login
function setUserLogin(user){
    sessionStorage.setItem(
        "userLogin",
        JSON.stringify(user)
    );
}

// Ambil data user login
function getUserLogin(){
    return JSON.parse(
        sessionStorage.getItem("userLogin")
    );
}

// Logout
function logout(){
    sessionStorage.clear();
}

// ==========================================
// FORMAT RUPIAH
// ==========================================

function formatRupiah(angka){
    return "Rp" + Number(angka).toLocaleString("id-ID");
}