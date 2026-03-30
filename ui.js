export function createUIController({
  templates,
  getCurrentTemplate,
  setCurrentTemplate,
  renderCV,
  getThumbSVG,
  getCurrentZoom,
  setCurrentZoom
}) {
  function switchTab(id, el) {
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("active"));
    document.getElementById("tab-" + id).classList.add("active");
    el.classList.add("active");
  }

  function renderTemplateGrid() {
    const grid = document.getElementById("template-grid");
    const currentTemplate = getCurrentTemplate();
    grid.innerHTML = templates.map((t, i) => `
      <div class="template-card ${i === currentTemplate ? "active" : ""}" onclick="selectTemplate(${i})">
        <svg class="t-thumb" viewBox="0 0 100 141" xmlns="http://www.w3.org/2000/svg">
          ${getThumbSVG(i)}
        </svg>
        <div class="template-name">${t.name}</div>
      </div>`).join("");
  }

  function selectTemplate(i) {
    setCurrentTemplate(i);
    renderTemplateGrid();
    renderCV();
  }

  function zoom(delta) {
    const nextZoom = Math.max(0.5, Math.min(1.4, getCurrentZoom() + delta));
    setCurrentZoom(nextZoom);
    document.getElementById("resume-wrapper").style.transform = `scale(${nextZoom})`;
    document.getElementById("zoom-label").textContent = Math.round(nextZoom * 100) + "%";
  }

  return {
    switchTab,
    renderTemplateGrid,
    selectTemplate,
    zoom
  };
}
