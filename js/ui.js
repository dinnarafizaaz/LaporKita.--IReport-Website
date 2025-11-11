//render data
function renderReports(list = reports) {
    const container = document.getElementById("reportsList");
    container.innerHTML = "";

    list.forEach((report) => {
        const card = document.createElement("div");
        card.className = "report-card";
        card.innerHTML = `
        <div class="report-header">
            <h3 class="report-title">${report.title}</h3>
            <span class="report-status status">
            ${STATUS_TEXT[report.status]}
            </span>
        </div>

        <span class="report-category">${CATEGORY_TEXT[report.category]}</span>
        <p class="report-desc">${report.description}</p>

        <div class="report-meta">
            <div class="report-location">
                <i class="ri-map-pin-line"></i>
                <span>${report.location}</span>
            </div>
            <span>${new Date(report.createdAt).toLocaleDateString()}</span>
        </div>

        <div class="report-actions">
            <button class="btn-action btn-detail">Detail</button>
            <button class="btn-action btn-delete" onclick="deleteReport('${report.id}')">Hapus</button>
         </div>
        `;

        const detailButton = card.querySelector(".btn-detail");
        detailButton.addEventListener("click", () => openDetailModal(report));

        container.appendChild(card);
    });
}


document.addEventListener("DOMContentLoaded", () => {
    renderReports();
    updateStatus();
})

function updateStatus() {
    document.getElementById("all").textContent = reports.length;
    document.getElementById("pending").textContent = reports.filter(report => report.status === "pending").length;
    document.getElementById("progress").textContent = reports.filter(report => report.status === "progress").length;
    document.getElementById("resolved").textContent = reports.filter(report => report.status === "resolved").length;
}

function openDetailModal(report) {
    document.getElementById("detail-judul").textContent = report.title;
    document.getElementById("detail-kategori").textContent = CATEGORY_TEXT[report.category];
    document.getElementById("detail-deskripsi").textContent = report.description;
    document.getElementById("detail-lokasi").textContent = report.location;
    document.getElementById("detail-kecamatan").textContent = report.kecamatan || "-";
    document.getElementById("detail-kelurahan").textContent = report.kelurahan || "-";
    document.getElementById("detail-status").textContent = STATUS_TEXT[report.status];
    document.getElementById("detail-nama").textContent = report.name;
    document.getElementById("detail-email").textContent = report.email;
    document.getElementById("detail-telepon").textContent = report.phone;
    document.getElementById("detail-tanggal").textContent = new Date(report.createdAt).toLocaleDateString();

    detailModal.style.display = "flex";
}

const detailModal = document.getElementById("modalDetail");
const modal = document.getElementById("modalTambah");
const form = document.getElementById("addForm");

function openModal() {
    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

function closeDetailModal() {
    detailModal.style.display = "none";
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    addReport();
    closeModal()
})

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase().trim();

    const filteredReports = reports.filter(report =>
        report.title.toLowerCase().includes(keyword) || 
        report.description.toLowerCase().includes(keyword) ||
        report.location.toLowerCase().includes(keyword)
    );
    renderReports(filteredReports);
});

function applyFilters(status = "all") {
  const reports = JSON.parse(localStorage.getItem("reports")) || [];

  // Filter laporan
  const filteredReports =
    status === "all" ? reports : reports.filter((r) => r.status === status);

  const container = document.getElementById("reportsList");
  container.innerHTML = "";

  if (filteredReports.length === 0) {
    container.innerHTML = "<p>Tidak ada laporan untuk kategori ini.</p>";
    return;
  }

  filteredReports.forEach((report) => {
    const card = document.createElement("div");
    card.className = "report-card";
    card.innerHTML = `
      <div class="report-header">
        <h3 class="report-title">${report.title}</h3>
        <span class="report-status status">${STATUS_TEXT[report.status]}</span>
      </div>
      <span class="report-category">${CATEGORY_TEXT[report.category]}</span>
      <p class="report-desc">${report.description}</p>
      <div class="report-meta">
        <div class="report-location">
          <i class="ri-map-pin-line"></i>
          <span>${report.location}</span>
        </div>
        <span>${new Date(report.createdAt).toLocaleDateString()}</span>
      </div>
      <div class="report-actions">
        <button class="btn-action btn-detail">Detail</button>
        <button class="btn-action btn-delete" onclick="deleteReport('${report.id}')">Hapus</button>
      </div>
    `;

    const detailButton = card.querySelector(".btn-detail");
    detailButton.addEventListener("click", () => openDetailModal(report));

    container.appendChild(card);
  });
}