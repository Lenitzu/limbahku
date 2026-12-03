<?php

require_once "config.php";

// Ambil data dari form
$nama_lengkap = $_POST['nama_lengkap'];
$email = $_POST['email'];
$nomor_hp = $_POST['nomor_hp'];
$password = $_POST['password'];
$konfirmasi_password = $_POST['konfirmasi_password'];
$alamat = $_POST['alamat'];

// Cek konfirmasi password
if ($password !== $konfirmasi_password) {
    die("Konfirmasi password tidak sesuai.");
}

// Cek apakah email sudah terdaftar
$sql = "SELECT id FROM users WHERE email = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows > 0) {
    die("Email sudah terdaftar.");
}

$stmt->close();

// Enkripsi password
$password_hash = password_hash($password, PASSWORD_DEFAULT);

// Simpan data ke database
$sql = "INSERT INTO users 
        (nama_lengkap, email, nomor_hp, password, alamat)
        VALUES (?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "sssss",
    $nama_lengkap,
    $email,
    $nomor_hp,
    $password_hash,
    $alamat
);

// Jalankan query
if ($stmt->execute()) {

    // Kalau berhasil, pindah ke halaman login
    header("Location: ../login.html");
    exit;

} else {

    echo "Registrasi gagal: " . $stmt->error;

}

$stmt->close();
$conn->close();

?>