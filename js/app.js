document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "siajOrmawaSubmissions";
  const getSubmissions = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  };

  const dateNode = document.getElementById("currentDate");
  if (dateNode) {
    dateNode.textContent = new Date().toLocaleDateString("id-ID", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
  }

  // Render the submission table on Dashboard, Ringkasan, and Status pages.
  const tableBody = document.querySelector("#submissionTable tbody");
  if (tableBody) {
    const submissions = getSubmissions();
    if (submissions.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="4" class="empty">Belum ada pengajuan. Silakan ajukan kegiatan terlebih dahulu.</td></tr>';
    } else {
      tableBody.replaceChildren();
      submissions.slice().reverse().forEach(item => {
        const tr = document.createElement("tr");
        const values = [
          item.eventName || "-",
          item.organization || "-",
          item.startDate || "-",
          item.status || "Menunggu pemeriksaan"
        ];
        values.forEach((value, index) => {
          const td = document.createElement("td");
          if (index === 3) {
            const badge = document.createElement("span");
            badge.className = "status pending";
            badge.textContent = value;
            td.appendChild(badge);
          } else {
            td.textContent = value;
          }
          tr.appendChild(td);
        });
        tableBody.appendChild(tr);
      });
    }
  }

  const totalCount = document.getElementById("totalCount");
  const pendingCount = document.getElementById("pendingCount");
  const submissions = getSubmissions();
  if (totalCount) totalCount.textContent = submissions.length;
  if (pendingCount) {
    pendingCount.textContent = submissions.filter(
      item => (item.status || "Menunggu pemeriksaan") === "Menunggu pemeriksaan"
    ).length;
  }

  const form = document.getElementById("proposalForm");
  if (!form) return;

  const start = form.elements.startDate;
  const end = form.elements.endDate;
  const today = new Date();
  const todayLocal = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().slice(0, 10);
  if (start) start.min = todayLocal;
  if (end) end.min = todayLocal;

  if (start && end) {
    start.addEventListener("change", () => {
      end.min = start.value || todayLocal;
      if (end.value && end.value < start.value) end.value = start.value;
    });
  }

  function validFile(input, required) {
    const file = input?.files?.[0];
    if (!file) return !required;
    const isProposal = input.id === "proposal";
    const allowed = isProposal
      ? file.name.toLowerCase().endsWith(".pdf")
      : /\.(pdf|jpg|jpeg|png)$/i.test(file.name);
    if (!allowed) {
      alert("Format file tidak sesuai.");
      input.value = "";
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Ukuran file maksimal 5 MB.");
      input.value = "";
      return false;
    }
    return true;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (start && end && end.value < start.value) {
      alert("Tanggal selesai tidak boleh sebelum tanggal kegiatan.");
      return;
    }
    if (!validFile(form.elements.proposal, true) ||
        !validFile(form.elements.supporting, false)) return;

    const data = Object.fromEntries(new FormData(form).entries());
    data.proposalName = form.elements.proposal.files[0]?.name || "";
    data.supportingName = form.elements.supporting.files[0]?.name || "";
    data.status = "Menunggu pemeriksaan";
    data.submittedAt = new Date().toISOString();

    const list = getSubmissions();
    list.push(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    localStorage.setItem("siajOrmawaLatestSubmission", JSON.stringify(data));

    const result = document.getElementById("result");
    const summary = document.getElementById("summary");
    if (summary) {
      const rows = [
        ["Nama kegiatan", data.eventName],
        ["Organisasi", data.organization],
        ["Tanggal", `${data.startDate} s.d. ${data.endDate}`],
        ["Status", data.status],
        ["Proposal", data.proposalName]
      ];
      summary.replaceChildren();
      rows.forEach(([label, value]) => {
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value || "-";
        summary.append(dt, dd);
      });
    }
    if (result) {
      result.style.display = "block";
      result.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
});
