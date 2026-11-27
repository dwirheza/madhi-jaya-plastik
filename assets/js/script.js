// 1. Toggle Menu Mobile
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (mobileBtn && mobileMenu) {
  mobileBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // Tutup menu mobile saat link navigasi diklik
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });
}

// 2. Filter Kategori Katalog Produk
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Reset gaya tombol aktif
    filterButtons.forEach((b) => {
      b.classList.remove("bg-brand-800", "text-white", "shadow-sm");
      b.classList.add(
        "bg-white",
        "text-stone-600",
        "border",
        "border-stone-200",
      );
    });
    btn.classList.add("bg-brand-800", "text-white", "shadow-sm");
    btn.classList.remove(
      "bg-white",
      "text-stone-600",
      "border",
      "border-stone-200",
    );

    const filter = btn.getAttribute("data-filter");
    productCards.forEach((card) => {
      if (filter === "semua" || card.getAttribute("data-category") === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 3. Modal Detail Spesifikasi Produk
const modal = document.getElementById("spec-modal");

function openModal(title, category, material, size, bird, price, desc) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-category").textContent = category;
  document.getElementById("modal-material").textContent = material;
  document.getElementById("modal-size").textContent = size;
  document.getElementById("modal-bird").textContent = bird;
  document.getElementById("modal-price").textContent = price;
  document.getElementById("modal-desc").textContent = desc;

  const waText = encodeURIComponent(
    `Halo Madhi Jaya Plastik, saya ingin memesan produk *${title}* (${size}). Apakah stoknya tersedia?`,
  );
  document.getElementById("modal-wa-link").href =
    `https://wa.me/6281234567890?text=${waText}`;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// Tutup modal jika area gelap di luar kotak diklik
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// Tutup modal menggunakan tombol Escape pada keyboard
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
    closeModal();
  }
});
