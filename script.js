const wadah = document.getElementById("daftar-karya");
const el = (tag, teks) => Object.assign(document.createElement(tag), { textContent: teks });

KARYA.forEach(k => {
  const kartu = el("article", ""), isi = el("div", "");
  kartu.className = "kartu";
  const img = Object.assign(el("img", ""), { src: k.gambar, alt: "Tangkapan layar " + k.judul, loading: "lazy" });
  isi.append(el("h3", k.judul), el("p", k.deskripsi), el("p", "Peran: " + k.peran));
  if (k.tautan) isi.append(Object.assign(el("a", "Lihat karya"), { href: k.tautan }));
  kartu.append(img, isi);
  wadah.append(kartu);
});

// Tandai menu sesuai bagian yang sedang dilihat
const menu = document.querySelectorAll("nav a");
const pengamat = new IntersectionObserver(daftar => daftar.forEach(d => {
  if (d.isIntersecting) menu.forEach(a => a.classList.toggle("aktif", a.hash === "#" + d.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("header, section").forEach(s => pengamat.observe(s));
