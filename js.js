// Notifikasi Alert pada Form
document.getElementById('rentalForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Data berhasil dikirim!");
});

// Fungsi sederhana untuk kontrol video
function playVideo() {
    alert("Video diputar"); // Contoh interaksi sederhana
}

function stopVideo() {
    alert("Video dihentikan"); // Contoh interaksi sederhana
}