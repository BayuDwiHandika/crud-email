<?php
include "koneksi.php";

$nama = $_POST['nama'];
$email = $_POST['email'];

mysqli_query($koneksi, "INSERT INTO users VALUES('', '$nama', '$email')");
?>
