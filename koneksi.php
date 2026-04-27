<?php
// KONEKSI DATABASE
    $conn = mysqli_connect("localhost", "root", "", "teater_db");

    if (!$conn) {
        die("Koneksi gagal: " . mysqli_connect_error());
    } else {
        echo "Berhasil";
    }
?>