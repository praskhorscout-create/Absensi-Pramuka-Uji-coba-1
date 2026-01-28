/**
 * PRASKHOR DIGITAL - Logic Script
 * Menangani login role-based, interaksi UI, dan notifikasi absensi.
 */

// Inisialisasi Ikon Lucide saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
});

const app = {
    /**
     * Menangani proses login dan perpindahan tampilan berdasarkan Role
     */
    login: function() {
        const roleSelect = document.getElementById('role-select');
        const roleValue = roleSelect.value;
        const usernameInput = document.getElementById('username');
        const username = usernameInput.value.trim() || "User";

        // Validasi input sederhana
        if (username === "") {
            alert("Harap masukkan ID atau Nama Pengguna!");
            usernameInput.focus();
            return;
        }

        // 1. Sembunyikan Halaman Login & Tampilkan Dashboard
        document.getElementById('login-page').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');

        // 2. Set Informasi User di Header
        const roleLabel = roleSelect.options[roleSelect.selectedIndex].text;
        document.getElementById('user-name').innerText = username;
        document.getElementById('user-role').innerText = roleLabel;

        // 3. Reset Semua View Role
        document.querySelectorAll('.role-view').forEach(view => {
            view.classList.add('hidden');
        });

        // 4. Logika Penampilan Berdasarkan Role
        // Jika value mengandung 'siswa', tampilkan view siswa
        if (roleValue.includes('siswa')) {
            document.getElementById('view-siswa').classList.remove('hidden');
        } 
        else if (roleValue === 'guru') {
            document.getElementById('view-guru').classList.remove('hidden');
        } 
        else if (roleValue === 'admin') {
            document.getElementById('view-admin').classList.remove('hidden');
        }

        // Re-render ikon untuk elemen yang baru muncul
        lucide.createIcons();
        
        // Scroll ke atas otomatis
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    /**
     * Menangani fungsi logout
     */
    logout: function() {
        if (confirm('Apakah Anda yakin ingin keluar dari sistem?')) {
            // Sederhananya kita reload halaman untuk reset state aplikasi
            location.reload();
        }
    },

    /**
     * Simulasi Proses Absensi Siswa
     * @param {string} tipe - 'Masuk' atau 'Pulang'
     */
    doAbsen: function(tipe) {
        const waktu = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        const tanggal = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
        
        alert(`⚜️ Salam Pramuka!\n\nBerhasil melakukan Absen ${tipe} pada:\n🗓 ${tanggal}\n⏰ Pukul ${waktu}\n\nData telah tersimpan di sistem Praskhor.`);
    },

    /**
     * Fungsi dummy untuk tombol ekspor laporan
     * @param {string} format - 'PDF' atau 'Excel'
     */
    exportData: function(format) {
        alert(`Menyiapkan dokumen ${format}...\nMohon tunggu sebentar, data sedang direkap oleh sistem.`);
    },

    /**
     * Fungsi dummy untuk upload data siswa (Admin)
     */
    handleUpload: function() {
        const fileInput = document.getElementById('file-upload');
        if (fileInput) {
            fileInput.click();
            fileInput.onchange = () => {
                if (fileInput.files.length > 0) {
                    alert(`Berhasil mengunggah: ${fileInput.files[0].name}\nData siswa sedang diproses.`);
                }
            };
        }
    }
};

// Pasang event listener ke window agar fungsi bisa dipanggil dari HTML atribut onclick
window.handleLogin = app.login;
window.logout = app.logout;
window.confirmAbsen = app.doAbsen;
window.triggerUpload = app.handleUpload;
window.exportLaporan = app.exportData;