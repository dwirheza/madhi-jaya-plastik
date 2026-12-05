// 1. Toggle Menu Mobile
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (mobileBtn && mobileMenu) {
  mobileBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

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

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

// 4. Slider Multi-Foto pada Kartu Produk
document.querySelectorAll(".product-slider").forEach((slider) => {
  const images = slider.querySelectorAll(".slide-img");
  const prevBtn = slider.querySelector(".prev-btn");
  const nextBtn = slider.querySelector(".next-btn");
  const dotsContainer = slider.querySelector(".slide-dots");
  let currentIndex = 0;

  if (images.length <= 1) {
    if (prevBtn) prevBtn.classList.add("hidden");
    if (nextBtn) nextBtn.classList.add("hidden");
    return;
  }

  images.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.ariaLabel = `Lihat foto ${idx + 1}`;
    dot.className = `h-2 rounded-full transition-all ${idx === 0 ? "w-4 bg-white" : "w-2 bg-white/60"}`;
    dot.addEventListener("click", () => showSlide(idx));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll("button");

  function showSlide(index) {
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;
    currentIndex = index;

    images.forEach((img, i) => {
      img.classList.toggle("hidden", i !== currentIndex);
    });

    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.remove("w-2", "bg-white/60");
        dot.classList.add("w-4", "bg-white");
      } else {
        dot.classList.remove("w-4", "bg-white");
        dot.classList.add("w-2", "bg-white/60");
      }
    });
  }

  prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

  let startX = 0;
  slider.addEventListener(
    "touchstart",
    (e) => {
      startX = e.touches[0].clientX;
    },
    { passive: true },
  );

  slider.addEventListener("touchend", (e) => {
    const diffX = startX - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) showSlide(currentIndex + 1);
      else showSlide(currentIndex - 1);
    }
  });
});
