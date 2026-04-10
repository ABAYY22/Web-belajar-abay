// Fungsi untuk scroll mulus ke bagian pelajaran
function scrollToLessons() {
    document.getElementById('lessons').scrollIntoView({ behavior: 'smooth' });
}

// Logika Pintu Rahasia Admin
// Pengunjung tidak akan tahu ada login admin kecuali mereka mengklik
// teks hak cipta (copyright) di bagian bawah web sebanyak 5 kali berturut-turut.
let clickCount = 0;
let clickTimer;

document.getElementById('secret-door').addEventListener('click', function() {
    clickCount++;
    
    // Reset hitungan jika jeda klik terlalu lama
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => {
        clickCount = 0;
    }, 1500); // 1.5 detik waktu untuk 5 kali klik

    if (clickCount === 5) {
        // Memicu prompt password tersembunyi
        let password = prompt("Identitas tidak dikenal. Masukkan kunci akses:");
        
        // CATATAN: Ini hanya simulasi frontend. Keamanan asli HARUS di backend.
        if (password === "abay123456") {
            alert("Akses Diterima. Mengalihkan ke Panel Admin...");
            // window.location.href = "/admin-dashboard"; 
        } else {
            alert("Akses Ditolak.");
            clickCount = 0; // Reset
        }
    }
});
