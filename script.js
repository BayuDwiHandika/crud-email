document.addEventListener("DOMContentLoaded", tampilData);

document.getElementById("formUser").addEventListener("submit", function (e) {
  e.preventDefault();

  let nama = document.getElementById("nama").value;
  let email = document.getElementById("email").value;

  fetch("tambah.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: `nama=${nama}&email=${email}`,
  }).then(() => {
    tampilData();
    document.getElementById("formUser").reset();
  });
});

function tampilData() {
  fetch("tampil.php")
    .then((res) => res.text())
    .then((data) => {
      document.getElementById("dataUser").innerHTML = data;
    });
}

function hapus(id) {
  fetch("hapus.php?id=" + id).then(() => tampilData());
}
