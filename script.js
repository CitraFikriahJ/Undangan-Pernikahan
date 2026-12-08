const rsvpForm = document.getElementById("rsvpForm");

if (rsvpForm) {
  rsvpForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name")?.value.trim() || "";
    const attendance = document.getElementById("attendance")?.value || "";
    const message = document.getElementById("message")?.value.trim() || "";

    if (!whatsappNumber || !/^62\d{8,15}$/.test(whatsappNumber)) {
      alert("Nomor WhatsApp tidak valid. Periksa pengaturan di script.js.");
      return;
    }

    if (!name || !attendance) {
      alert("Mohon lengkapi nama dan konfirmasi kehadiran.");
      return;
    }

    const whatsappMessage =
      `Assalamu'alaikum.\n\n` +
      `Konfirmasi Undangan Pernikahan Hafiz & Auliana\n\n` +
      `Nama: ${name}\n` +
      `Konfirmasi: ${attendance}\n` +
      `Ucapan dan doa: ${message || "-"}\n\n` +
      `Terima kasih.`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}