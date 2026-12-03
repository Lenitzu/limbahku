const form = document.querySelector("form");
const jumlah = document.querySelector('input[type="number"]');
const tanggal = document.querySelector('input[type="date"]');

form.addEventListener("submit", function (event) {
    // Cegah form langsung dikirim
    event.preventDefault();

    // Cek jumlah barang
    if (jumlah.value < 1) {
        alert("Jumlah barang minimal 1!");
        jumlah.focus();
        return;
    }

    // Cek tanggal pengambilan
    const hariIni = new Date().toISOString().split("T")[0];

    if (tanggal.value < hariIni) {
        alert("Tanggal pengambilan tidak boleh sebelum hari ini!");
        tanggal.focus();
        return;
    }

    // Jika semua valid
    alert("Data pengambilan berhasil diisi!");

    // Lanjut ke halaman detail
    window.location.href = "./detail-pengambilan-barang.html";
});