<?php
include "koneksi.php";

// PROSES FORM
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $nama = $_POST["nama"] ?? "";
    $email = $_POST["email"] ?? "";
    $tgl = $_POST["tanggal-lahir"] ?? "";
    $jk = $_POST["jk"] ?? "";
    $minat = $_POST["minat"] ?? "";

    // VALIDASI
    if ($nama == "" || $email == "" || $tgl == "" || $jk == "") {
        echo "<script>
                alert('Semua field wajib diisi!');
                window.history.back();
              </script>";
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "<script>
                alert('Email tidak valid!');
                window.history.back();
              </script>";
        exit;
    }

    // SIMPAN KE DATABASE
    $query = "INSERT INTO anggota (nama, email, tanggal_lahir, jenis_kelamin, minat)
              VALUES ('$nama','$email','$tgl','$jk','$minat')";

    if (mysqli_query($conn, $query)) {
        echo "<script>
                alert('Data berhasil disimpan!');
                window.location='index.html';
              </script>";
    } else {
        echo "ERROR: " . mysqli_error($conn);
        echo "<script>
                alert('Gagal menyimpan data!');
                window.history.back();
              </script>";
    }
}
?>