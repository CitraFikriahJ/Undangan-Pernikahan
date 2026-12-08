
// ========================================
// PENGATURAN UNDANGAN
// ========================================

// GANTI dengan nomor WhatsApp aktif.
// Gunakan kode negara 62, tanpa tanda + atau angka 0 di depan.
const whatsappNumber = "6282119224205";

// Tanggal pernikahan: 20 Desember 2026
// Zona waktu WITA (UTC+8)
const weddingDate = new Date("2026-12-20T00:00:00+08:00");

// ========================================
// NAMA TAMU DARI LINK
// ========================================

// Contoh link:
// index.html?to=Keluarga%20Bapak%20Andi

const urlParams = new URLSearchParams(window.location.search);
const guestName = urlParams.get("to");

const guestNameElement = document.getElementById("guestName");

if (guestName && guestName.trim() !== "") {
  guestNameElement.textContent = guestName.trim();
}

// ========================================
// BUKA UNDANGAN
// ========================================

const opening = document.getElementById("opening");
const openButton = document.getElementById("openInvitation");
const musicButton = document.getElementById("musicButton");
const weddingMusic = document.getElementById("weddingMusic");

openButton.addEventListener("click", async function () {
  opening.classList.add("hidden");
  musicButton.classList.add("visible");

  try {
    await weddingMusic.play();
    musicButton.classList.add("playing");
  } catch (error) {
    console.log("Musik belum dapat diputar:", error);
  }
});

// ========================================
// TOMBOL MUSIK
// ========================================

musicButton.addEventListener("click", async function () {
  if (weddingMusic.paused) {
    try {
      await weddingMusic.play();
      musicButton.classList.add("playing");
    } catch (error) {
      console.log("Musik tidak dapat diputar:", error);
    }
  } else {
    weddingMusic.pause();
    musicButton.classList.remove("playing");
  }
});

// ========================================
// COUNTDOWN PERNIKAHAN
// ========================================

function updateCountdown() {
  const now = Date.now();
  const distance = weddingDate.getTime() - now;

  if (distance <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    document.getElementById("countdown").innerHTML =
      "<p>Hari bahagia kami telah tiba. Terima kasih atas doa Anda!</p>";

    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance / (1000 * 60 * 60)) % 24
  );
  const minutes = Math.floor(
    (distance / (1000 * 60)) % 60
  );
  const seconds = Math.floor(
    (distance / 1000) % 60
  );

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ========================================
// FORM RSVP WHATSAPP
// ========================================

const rsvpForm = document.getElementById("rsvpForm");

rsvpForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const attendance = document.getElementById("attendance").value;
    const message = document.getElementById("message").value.trim();

    // Validasi nomor WhatsApp
    if (!whatsappNumber || !/^62\d{8,15}$/.test(whatsappNumber)) {
        alert("Nomor WhatsApp tidak valid. Periksa pengaturan di script.js.");
        return;
    }

    // Validasi formulir
    if (!name || !attendance) {
        alert("Mohon lengkapi nama dan konfirmasi kehadiran.");
        return;
    }

    // Membuat pesan WhatsApp
    const whatsappMessage =
        `Assalamu'alaikum.\n\n` +
        `Konfirmasi Undangan Pernikahan Hafiz & Auliana\n\n` +
        `Nama: ${name}\n` +
        `Konfirmasi: ${attendance}\n` +
        `Ucapan dan doa: ${message || "-"}\n\n` +
        `Terima kasih.`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Membuka WhatsApp
    window.open(whatsappURL, "_blank");
});
```
