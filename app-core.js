import {
  getThumbSVG,
  renderEditorial,
  renderMinimal,
  renderExecutive,
  renderModern,
  renderCreative
} from "./template-renderers.js";
import { createFormController } from "./form.js";
import { createUIController } from "./ui.js";
import { createExportController } from "./export.js";

let data = {
  name: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  summary: "",
  experience: [],
  education: [],
  skills: [],
  languages: [],
  template: 0
};

let currentTemplate = 0;
let currentZoom = 1;

const TEMPLATES = [
  { name: "Editorial", render: renderEditorial },
  { name: "Minimal", render: renderMinimal },
  { name: "Executive", render: renderExecutive },
  { name: "Modern", render: renderModern },
  { name: "Creative", render: renderCreative }
];

function renderCV() {
  const paper = document.getElementById("resume-paper");
  paper.className = "resume-paper";
  paper.innerHTML = TEMPLATES[currentTemplate].render(data);
}

const formController = createFormController({
  getData: () => data,
  renderCV
});

const uiController = createUIController({
  templates: TEMPLATES,
  getCurrentTemplate: () => currentTemplate,
  setCurrentTemplate: (value) => {
    currentTemplate = value;
  },
  renderCV,
  getThumbSVG,
  getCurrentZoom: () => currentZoom,
  setCurrentZoom: (value) => {
    currentZoom = value;
  }
});

const exportController = createExportController({
  getData: () => data
});

window.data = data;
window.renderCV = renderCV;
window.update = formController.update;
window.addItem = formController.addItem;
window.removeItem = formController.removeItem;
window.addSkill = formController.addSkill;
window.addLang = formController.addLang;
window.renderSkillsList = formController.renderSkillsList;
window.renderLangList = formController.renderLangList;

window.switchTab = uiController.switchTab;
window.selectTemplate = uiController.selectTemplate;
window.zoom = uiController.zoom;

window.openExportModal = exportController.openExportModal;
window.closeExportModal = exportController.closeExportModal;
window.selectExport = exportController.selectExport;
window.doExport = exportController.doExport;
window.printCV = exportController.printCV;

function init() {
  formController.renderExpList();
  formController.renderEduList();
  formController.renderSkillsList();
  formController.renderLangList();
  uiController.renderTemplateGrid();
  renderCV();
}

init();
