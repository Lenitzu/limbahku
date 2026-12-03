<?php

session_start();

require_once "config.php";

$email = $_POST['email'];
$password = $_POST['password'];

// Cari user berdasarkan email
$sql = "SELECT * FROM users WHERE email = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows === 1) {

    $user = $result->fetch_assoc();

    // Cek password
    if (password_verify($password, $user['password'])) {

        // Simpan data user ke session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['nama_lengkap'] = $user['nama_lengkap'];
        $_SESSION['email'] = $user['email'];

        // Login berhasil
        header("Location: ../home.html");
        exit;

    } else {

        echo "Password salah.";

    }

} else {

    echo "Email tidak ditemukan.";

}

$stmt->close();
$conn->close();

?>