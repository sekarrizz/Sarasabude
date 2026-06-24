// ==============================
// LOGIN.JS - SARASABUDE
// ==============================

// Tombol Tab
const btnPembeli = document.getElementById("btnPembeli");
const btnPemilik = document.getElementById("btnPemilik");

// Form
const formPembeli = document.getElementById("formPembeli");
const formPemilik = document.getElementById("formPemilik");

// Pesan Error
const error = document.getElementById("error");

// ==============================
// TAB PEMBELI
// ==============================
btnPembeli.addEventListener("click", function () {
    btnPembeli.classList.add("active");
    btnPemilik.classList.remove("active");
    formPembeli.classList.add("active");
    formPemilik.classList.remove("active");
    error.style.display = "none";
});

// ==============================
// TAB PEMILIK
// ==============================
btnPemilik.addEventListener("click", function () {
    btnPemilik.classList.add("active");
    btnPembeli.classList.remove("active");
    formPemilik.classList.add("active");
    formPembeli.classList.remove("active");
    error.style.display = "none";
});

// ==============================
// LOGIN PEMBELI
// ==============================
formPembeli.addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = document
        .getElementById("customerName")
        .value
        .trim();
    if (nama === "") {
        alert("Nama pembeli harus diisi!");
        return;
    }

    // Simpan nama pembeli
    sessionStorage.setItem("customerName", nama);

    // Simpan role
    sessionStorage.setItem("role", "pembeli");

    // Pindah ke halaman utama
    window.location.href = "index.html";
});

// ==============================
// LOGIN PEMILIK
// ==============================
formPemilik.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document
        .getElementById("email")
        .value
        .trim();
    const password = document
        .getElementById("password")
        .value
        .trim();

    // Akun Pemilik
    const ownerEmail = "pemilik@sarasabude.com";
    const ownerPassword = "owner123";
    if (email === ownerEmail && password === ownerPassword) {
        sessionStorage.setItem("role", "pemilik");
        window.location.href = "pemilik/dashboard.html";
    } else {
        error.style.display = "block";
    }
});