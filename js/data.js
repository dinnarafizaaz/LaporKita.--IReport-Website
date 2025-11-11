const CATEGORY_TEXT = {
    jalan: "Jalan & Infastruktur",
    kebersihan: "kebersihan",
    lampu: "Lampu",
    drainase: "Drainase",
    facilitas: "Fasilitas",
    lainnya: "Lainnya",
}

const STATUS_TEXT = {
    pending: "Menunggu",
    progress: "Diproses",
    resolved: "Selesai",
}

let reports = JSON.parse(localStorage.getItem("reports")) || [];
