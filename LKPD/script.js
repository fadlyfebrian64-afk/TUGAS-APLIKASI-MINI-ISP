// ============================================================
// ISI DATA DI BAWAH INI (hanya bisa diubah lewat kode)
// ============================================================

// 1. Identitas
const nama    = "MOCH FADLY FEBRIAN";
const kelas   = "X PPLG-1";
const tanggal = "18-11-2026";

// 2. Lokasi foto screenshot.
//    Simpan gambar di folder "foto", lalu tulis nama filenya.
//    Biarkan "" (kosong) jika belum ada gambar.
const foto = {
  app:     "foto/tampilan-aplikasi.png",
  console: "foto/console.png",
  kasusA:  "foto/kasus-a.png",
  kasusB:  "foto/kasus-b.png",
  kasusC:  "foto/kasus-c.png",
  kasusD:  "foto/kasus-d.png"
};

// ============================================================
// BAGIAN DI BAWAH INI TIDAK PERLU DIUBAH
// ============================================================
document.getElementById("outNama").textContent = nama;
document.getElementById("outKelas").textContent = kelas;
document.getElementById("outTanggal").textContent = tanggal;

const idFoto = {
  fotoApp: foto.app,
  fotoConsole: foto.console,
  fotoKasusA: foto.kasusA,
  fotoKasusB: foto.kasusB,
  fotoKasusC: foto.kasusC,
  fotoKasusD: foto.kasusD
};

Object.keys(idFoto).forEach(function (id) {
  const img = document.getElementById(id);
  const path = idFoto[id];
  const kosong = document.createElement("div");
  kosong.className = "kosong";
  kosong.textContent = "Gambar belum ditambahkan (" + (path || "path kosong") + ")";

  if (path === "") {
    img.replaceWith(kosong);
    return;
  }
  img.src = path;
  img.onerror = function () { img.replaceWith(kosong); };
});