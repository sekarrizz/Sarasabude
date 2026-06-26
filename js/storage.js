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
function getMenuSementara() {
    return JSON.parse(localStorage.getItem("menuSementara")) || [];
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
function updateStatus(id, status) {
    let daftar = getDaftarPesanan();
    const index = daftar.findIndex(item => item.id === id);
    if (index !== -1) {
        daftar[index].status = status;
        saveDaftarPesanan(daftar);
    }
}

// Hapus pesanan
function hapusPesanan(id) {
    let daftar = getDaftarPesanan();
    daftar = daftar.filter(item => item.id !== id);
    saveDaftarPesanan(daftar);
}

// ==========================================
// NOMOR PESANAN
// =========================================

function generateNomorPesanan() {
    return "SBD-" + Date.now();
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

// ==========================================
// FORMAT MENU
// ==========================================
function getDataMenu() {
    return JSON.parse(localStorage.getItem("dataMenu")) || [];
}
function saveDataMenu(data) {
    localStorage.setItem("dataMenu", JSON.stringify(data));
}

// ==========================================
// FORMAT TOPPING
// ==========================================
function getDataTopping() {
    return JSON.parse(localStorage.getItem("dataTopping")) || [];
}
function saveDataTopping(data) {
    localStorage.setItem("dataTopping", JSON.stringify(data));
}