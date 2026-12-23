// ============================================================
// KONFIGURASI KONEKSI REALTIME GOOGLE SHEETS
// ============================================================
const CONFIG = {
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbz6C57Iio55YSEPDWr0huaEkWTQu1RZ-MTabp18RyU4T83VwGQ-1TbwmtjyfZmC37NQeg/exec",
  REFRESH_INTERVAL_MS: 20000 // Auto-refresh data live setiap 20 detik
};

// Navbar & Footer Otomatis di Semua Halaman
function renderLayout(activePage) {
  if (document.querySelector("header.navbar")) return;

  const navHTML = `
    <header class="navbar">
      <div class="nav-container">
        <a href="index.html" class="brand">
          <span class="brand-badge">DINKES HST</span>
          <span>Sistem Pengaduan Dinkes HST</span>
        </a>
        <nav class="nav-links">
          <a href="index.html" class="${activePage === 'beranda' ? 'active' : ''}">Beranda</a>
          <a href="buat-pengaduan.html" class="${activePage === 'buat' ? 'active' : ''}">Buat Pengaduan</a>
          <a href="cek-status.html" class="${activePage === 'cek' ? 'active' : ''}">Cek Status</a>
          <a href="statistik.html" class="${activePage === 'statistik' ? 'active' : ''}">Statistik</a>
          <a href="faq.html" class="${activePage === 'faq' ? 'active' : ''}">FAQ & Tutorial</a>
          <a href="laporan-monev.html" class="${activePage === 'monev' ? 'active' : ''}">Laporan Monev</a>
          <a href="https://dinkes.hstkab.go.id/" class="btn-web-utama" target="_blank" rel="noopener noreferrer">
            &larr; Kembali ke Web Utama
          </a>
        </nav>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer>
      <p><strong>Sistem Pengaduan Dinas Kesehatan Kabupaten Hulu Sungai Tengah</strong></p>
      <p>Kanal Layanan Aspirasi & Pengaduan Masyarakat Terintegrasi | 
         <a href="https://dinkes.hstkab.go.id/" target="_blank" rel="noopener noreferrer">dinkes.hstkab.go.id</a> | 
         <a href="admin.html">Akses Petugas</a>
      </p>
    </footer>
  `;

  document.body.insertAdjacentHTML("afterbegin", navHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);
}

// Ambil Statistik Live dari Google Sheets
async function fetchLiveStats() {
  try {
    const res = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=stats&t=${Date.now()}`);
    if (!res.ok) throw new Error("Gagal mengambil data statistik.");
    return await res.json();
  } catch (err) {
    console.error("fetchLiveStats error:", err);
    return { success: false, message: "Gagal terhubung ke server database." };
  }
}
