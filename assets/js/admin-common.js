// Utilitas bersama halaman Admin (gaya sidebar + Bootstrap)
let mapelListCache = [];

document.addEventListener("DOMContentLoaded", function () {
    const session = requireAdmin();
    if (!session) return;

    const initials = String(session.username || "AD").trim().substring(0, 2).toUpperCase();
    const sidebarAvatar = document.getElementById("sidebarAvatar");
    const headerAvatar = document.getElementById("headerAvatar");
    const sidebarUserName = document.getElementById("sidebarUserName");
    const headerUserName = document.getElementById("headerUserName");

    if (sidebarAvatar) sidebarAvatar.textContent = initials;
    if (headerAvatar) headerAvatar.textContent = initials;
    if (sidebarUserName) sidebarUserName.textContent = session.username || "Admin";
    if (headerUserName) headerUserName.textContent = session.username || "admin";

    const wrapper = document.getElementById("adminWrapper");
    const btnToggle = document.getElementById("btnSidebarToggle");
    const backdrop = document.getElementById("sidebarBackdrop");

    function toggleSidebar() {
        if (!wrapper) return;
        if (window.innerWidth < 992) {
            wrapper.classList.toggle("sidebar-open");
        } else {
            wrapper.classList.toggle("sidebar-collapsed");
        }
    }

    if (btnToggle) btnToggle.addEventListener("click", toggleSidebar);
    if (backdrop) backdrop.addEventListener("click", () => wrapper?.classList.remove("sidebar-open"));

    const sidebarSearch = document.getElementById("sidebarMenuSearch");
    if (sidebarSearch) {
        sidebarSearch.addEventListener("input", function () {
            const q = this.value.trim().toLowerCase();
            document.querySelectorAll("#sidebarMenu li").forEach((li) => {
                const txt = li.textContent.toLowerCase();
                li.style.display = !q || txt.includes(q) ? "" : "none";
            });
        });
    }

    const btnLogout = document.getElementById("btnLogoutAdmin");
    if (btnLogout) {
        btnLogout.addEventListener("click", logoutUser);
    }
});

function showAlert(type, message) {
    const box = document.getElementById("adminAlertBox");
    if (!box) return;
    const bsType = type === "error" ? "danger" : "success";
    box.innerHTML = `
        <div class="alert alert-${bsType} alert-dismissible fade show py-2 px-3 small" role="alert">
            ${escapeHtml(message)}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Tutup"></button>
        </div>
    `;
}

function escapeHtml(val) {
    return String(val ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

async function fetchMapelOptions() {
    const { data, error } = await supabaseClient
        .from("m_mapel")
        .select("*")
        .order("id_mapel", { ascending: true });
    if (error) throw error;
    mapelListCache = data || [];
    return mapelListCache;
}

function getMapelText(idMapel) {
    const found = mapelListCache.find((m) => String(m.id_mapel) === String(idMapel));
    if (!found) return `Mapel #${idMapel ?? "-"}`;
    const kode = found.kode_mapel ? `[${found.kode_mapel}] ` : "";
    return `${kode}${found.mapel} - ${found.materi}`;
}
