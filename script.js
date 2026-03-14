// 5. FUNGSI-FUNGSI JAVASCRIPT (Gambar 4.12)
// EKSTERNAL JAVASCRIPT - File script.js untuk PT. Dian Material

// Fungsi 1: Alert Eksternal
function eksternalAlert() {
    alert("Kami membangun bukan hanya proyek dan sumber daya, tetapi juga kepercayaan yang tumbuh dari waktu ke waktu. Karena sesuatu yang dikerjakan dengan hati akan berdiri kuat, sama seperti rasa yang semakin dalam seiring perjalanan PT. Dian Material - JavaScript Eksternal Berhasil!");
}

// Fungsi 2: Tampilkan Tanggal
function tampilkanTanggal() {
    const tanggal = new Date();
    const hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
                   'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const tanggalLengkap = `${hari[tanggal.getDay()]}, ${tanggal.getDate()} ${bulan[tanggal.getMonth()]} ${tanggal.getFullYear()}`;
    
    alert(`📅 TANGGAL HARI INI:\n${tanggalLengkap}\n\nPT. Dian Material - Material Bangunan Terpercaya`);
}

// Fungsi 3: Tampilkan Waktu
function tampilkanWaktu() {
    const sekarang = new Date();
    const jam = sekarang.getHours().toString().padStart(2, '0');
    const menit = sekarang.getMinutes().toString().padStart(2, '0');
    const detik = sekarang.getSeconds().toString().padStart(2, '0');
    
    alert(`🕐 WAKTU SEKARANG:\n${jam}:${menit}:${detik}\n\nWaktu Operasional PT. Dian Material: 08:00 - 17:00`);
}

// Fungsi 4: Tampilkan Nama
function tampilkanNama() {
    const nama = prompt("Masukkan nama Anda:");
    if (nama) {
        alert(`👤 Halo ${nama.toUpperCase()}!\nSelamat datang di PT. Dian Material\nMaterial Bangunan & Tambang Terbaik Papua Barat!`);
    } else {
        alert("👤 Nama tidak boleh kosong! Silakan coba lagi.");
    }
}

// Fungsi 5: Info Lengkap
function tampilkanInfoLengkap() {
    const nama = prompt("Masukkan nama Anda:");
    if (nama) {
        const tanggal = new Date();
        const jam = tanggal.getHours().toString().padStart(2, '0');
        const menit = tanggal.getMinutes().toString().padStart(2, '0');
        
        alert(`ℹ️ INFO LENGKAP PT. DIAN MATERIAL:\n\n👤 Nama: ${nama.toUpperCase()}\n📅 Tanggal: ${tanggal.toLocaleDateString('id-ID')}\n🕐 Waktu: ${jam}:${menit}\n🏢 Lokasi: Jl. Tugu Amban, Manokwari Barat\n\n✅ Praktikum JavaScript Selesai!`);
    }
}

console.log("✅ script.js PT. Dian Material berhasil dimuat!");