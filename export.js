export function createExportController({ getData }) {
  let selectedExport = "pdf";

  function openExportModal() {
    document.getElementById("export-modal").classList.add("open");
  }

  function closeExportModal() {
    document.getElementById("export-modal").classList.remove("open");
  }

  function selectExport(type) {
    selectedExport = type;
    document.querySelectorAll(".export-card").forEach((c) => c.classList.remove("selected"));
    document.getElementById("exp-" + type).classList.add("selected");
    document.getElementById("export-note").textContent = type === "pdf"
      ? "PDF preserves exact formatting. Recommended for job applications."
      : "Word format allows further editing in Microsoft Word or Google Docs.";
  }

  function doExport() {
    if (selectedExport === "pdf") {
      exportPDF();
    } else {
      exportWord();
    }
    closeExportModal();
  }

  function exportPDF() {
    const data = getData();
    const wrapper = document.getElementById("resume-wrapper");
    const prevTransform = wrapper.style.transform;
    wrapper.style.transform = "scale(1)";

    const element = document.getElementById("resume-paper");
    const opt = {
      margin: 0,
      filename: (data.name.replace(/\s+/g, "_") || "resume") + "_CV.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
      jsPDF: { unit: "px", format: [794, 1123], orientation: "portrait" }
    };
    html2pdf().set(opt).from(element).save().then(() => {
      wrapper.style.transform = prevTransform;
    });
  }

  function exportWord() {
    const d = getData();
    const styles = `
      body { font-family: Calibri, Arial, sans-serif; margin: 72pt; font-size: 11pt; color: #111; }
      h1 { font-size: 26pt; margin: 0 0 4pt; }
      .title { font-size: 11pt; color: #666; margin-bottom: 10pt; letter-spacing: 1.5pt; text-transform: uppercase; }
      .contact { font-size: 9pt; color: #888; margin-bottom: 16pt; }
      h2 { font-size: 9pt; text-transform: uppercase; letter-spacing: 2pt; color: #c9a84c; border-bottom: 1pt solid #eee; padding-bottom: 4pt; margin: 18pt 0 8pt; }
      .item { margin-bottom: 10pt; }
      .item-title { font-weight: bold; font-size: 10.5pt; }
      .item-sub { font-size: 9pt; color: #888; margin-bottom: 3pt; }
      .item-desc { font-size: 9.5pt; line-height: 1.5; }
      .skills { font-size: 9.5pt; }
    `;
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${styles}</style></head><body>
      <h1>${d.name}</h1>
      <div class="title">${d.title}</div>
      <div class="contact">${[d.email, d.phone, d.location, d.linkedin].filter(Boolean).join(" · ")}</div>
      ${d.summary ? `<h2>Profile</h2><p class="item-desc">${d.summary}</p>` : ""}
      ${d.experience.length ? `<h2>Experience</h2>${d.experience.map((e) => `<div class="item"><div class="item-title">${e.role}</div><div class="item-sub">${e.company} · ${e.period}</div><div class="item-desc">${e.desc}</div></div>`).join("")}` : ""}
      ${d.education.length ? `<h2>Education</h2>${d.education.map((e) => `<div class="item"><div class="item-title">${e.degree}</div><div class="item-sub">${e.school} · ${e.period}</div></div>`).join("")}` : ""}
      ${d.skills.length ? `<h2>Skills</h2><div class="skills">${d.skills.join(" · ")}</div>` : ""}
      ${d.languages.length ? `<h2>Languages</h2><div class="skills">${d.languages.join(" · ")}</div>` : ""}
    </body></html>`;

    const wordHtml = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset="utf-8"><title>Resume</title><!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>90</w:Zoom></w:WordDocument></xml><![endif]--><style>${styles}</style></head><body>${html}</body></html>`;
    const blob = new Blob(["\ufeff", wordHtml], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (d.name.replace(/\s+/g, "_") || "resume") + "_CV.doc";
    a.click();
    URL.revokeObjectURL(url);
  }

  function printCV() {
    const content = document.getElementById("resume-paper").outerHTML;
    const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
      .map((l) => `<link rel="stylesheet" href="${l.href}">`)
      .join("");
    const win = window.open("", "_blank");
    win.document.write(`<!DOCTYPE html><html><head>${links}<style>body{margin:0;background:#fff} .resume-paper{box-shadow:none!important}</style></head><body>${content}</body></html>`);
    win.document.close();
    win.onload = () => {
      win.print();
      win.close();
    };
  }

  return {
    openExportModal,
    closeExportModal,
    selectExport,
    doExport,
    printCV
  };
}
