export function createFormController({ getData, renderCV }) {
  let nextId = 100;

  function readForm() {
    const data = getData();
    data.name = document.getElementById("f-name").value;
    data.title = document.getElementById("f-title").value;
    data.email = document.getElementById("f-email").value;
    data.phone = document.getElementById("f-phone").value;
    data.location = document.getElementById("f-location").value;
    data.linkedin = document.getElementById("f-linkedin").value;
    data.summary = document.getElementById("f-summary").value;
  }

  function update() {
    readForm();
    renderCV();
  }

  function addItem(type) {
    const data = getData();
    const id = ++nextId;
    if (type === "exp") {
      data.experience.push({ id, company: "Company Name", role: "Job Title", period: "2022 - Present", desc: "Describe your responsibilities and achievements." });
      renderExpList();
    } else {
      data.education.push({ id, school: "University Name", degree: "Degree / Major", period: "2020 - 2024" });
      renderEduList();
    }
    renderCV();
  }

  function removeItem(type, id) {
    const data = getData();
    if (type === "exp") {
      data.experience = data.experience.filter((x) => x.id !== id);
    } else {
      data.education = data.education.filter((x) => x.id !== id);
    }
    renderExpList();
    renderEduList();
    renderCV();
  }

  function addSkill() {
    const data = getData();
    data.skills.push("New Skill");
    renderSkillsList();
    renderCV();
  }

  function addLang() {
    const data = getData();
    data.languages.push("Language (Level)");
    renderLangList();
    renderCV();
  }

  function renderExpList() {
    const data = getData();
    document.getElementById("exp-list").innerHTML = data.experience.map((e) => `
      <div class="item-card">
        <div class="item-card-header">
          <span class="item-card-title">${e.company}</span>
          <button class="btn-remove" onclick="removeItem('exp',${e.id})">x</button>
        </div>
        <div class="field-group">
          <label class="field-label">Company</label>
          <input class="field-input" value="${e.company}" oninput="data.experience.find(x=>x.id===${e.id}).company=this.value;renderCV()">
        </div>
        <div class="field-group">
          <label class="field-label">Role</label>
          <input class="field-input" value="${e.role}" oninput="data.experience.find(x=>x.id===${e.id}).role=this.value;renderCV()">
        </div>
        <div class="field-group">
          <label class="field-label">Period</label>
          <input class="field-input" value="${e.period}" oninput="data.experience.find(x=>x.id===${e.id}).period=this.value;renderCV()">
        </div>
        <div class="field-group">
          <label class="field-label">Description</label>
          <textarea class="field-input" oninput="data.experience.find(x=>x.id===${e.id}).desc=this.value;renderCV()">${e.desc}</textarea>
        </div>
      </div>`).join("");
  }

  function renderEduList() {
    const data = getData();
    document.getElementById("edu-list").innerHTML = data.education.map((e) => `
      <div class="item-card">
        <div class="item-card-header">
          <span class="item-card-title">${e.school}</span>
          <button class="btn-remove" onclick="removeItem('edu',${e.id})">x</button>
        </div>
        <div class="field-group">
          <label class="field-label">Institution</label>
          <input class="field-input" value="${e.school}" oninput="data.education.find(x=>x.id===${e.id}).school=this.value;renderCV()">
        </div>
        <div class="field-group">
          <label class="field-label">Degree</label>
          <input class="field-input" value="${e.degree}" oninput="data.education.find(x=>x.id===${e.id}).degree=this.value;renderCV()">
        </div>
        <div class="field-group">
          <label class="field-label">Period</label>
          <input class="field-input" value="${e.period}" oninput="data.education.find(x=>x.id===${e.id}).period=this.value;renderCV()">
        </div>
      </div>`).join("");
  }

  function renderSkillsList() {
    const data = getData();
    document.getElementById("skills-list").innerHTML = data.skills.map((s, i) => `
      <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center">
        <input class="field-input" style="flex:1" value="${s}" oninput="data.skills[${i}]=this.value;renderCV()">
        <button class="btn-remove" onclick="data.skills.splice(${i},1);renderSkillsList();renderCV()" style="font-size:1.1rem">x</button>
      </div>`).join("");
  }

  function renderLangList() {
    const data = getData();
    document.getElementById("lang-list").innerHTML = data.languages.map((l, i) => `
      <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center">
        <input class="field-input" style="flex:1" value="${l}" oninput="data.languages[${i}]=this.value;renderCV()">
        <button class="btn-remove" onclick="data.languages.splice(${i},1);renderLangList();renderCV()" style="font-size:1.1rem">x</button>
      </div>`).join("");
  }

  return {
    update,
    addItem,
    removeItem,
    addSkill,
    addLang,
    renderExpList,
    renderEduList,
    renderSkillsList,
    renderLangList
  };
}
