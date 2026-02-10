<?php
include "koneksi.php";

$data = mysqli_query($koneksi, "SELECT * FROM users");

while ($row = mysqli_fetch_assoc($data)) {
    echo "<tr>
        <td>{$row['nama']}</td>
        <td>{$row['email']}</td>
        <td>
            <button onclick='hapus({$row['id']})'>Hapus</button>
        </td>
    </tr>";
}
?>
