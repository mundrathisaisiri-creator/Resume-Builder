export function getThumbSVG(i) {
  const svgs = [
    /* Editorial */ `<rect width="100" height="141" fill="#fff"/>
      <rect y="0" width="100" height="28" fill="#0f0e0c"/>
      <rect x="8" y="7" width="50" height="5" rx="1" fill="#c9a84c"/>
      <rect x="8" y="15" width="30" height="3" rx="1" fill="#555"/>
      <rect x="8" y="30" width="60" height="1" fill="#0f0e0c"/>
      <rect x="8" y="36" width="56" height="2" rx="1" fill="#ddd"/>
      <rect x="8" y="42" width="56" height="2" rx="1" fill="#ddd"/>
      <rect x="8" y="52" width="20" height="2" rx="1" fill="#c9a84c"/>
      <rect x="8" y="57" width="56" height="2" rx="1" fill="#eee"/>
      <rect x="8" y="62" width="56" height="2" rx="1" fill="#eee"/>
      <rect x="8" y="74" width="20" height="2" rx="1" fill="#c9a84c"/>
      <rect x="8" y="79" width="56" height="2" rx="1" fill="#eee"/>
      <rect x="72" y="30" width="1" height="100" fill="#ddd"/>
      <rect x="76" y="36" width="20" height="2" rx="1" fill="#ddd"/>
      <rect x="76" y="42" width="16" height="2" rx="1" fill="#ddd"/>`,
    /* Minimal */ `<rect width="100" height="141" fill="#fff"/>
      <rect x="10" y="10" width="40" height="6" rx="1" fill="#111"/>
      <rect x="10" y="19" width="24" height="2" rx="1" fill="#aaa"/>
      <rect x="10" y="25" width="80" height="1" fill="#111"/>
      <rect x="10" y="28" width="80" height="1" fill="#ddd"/>
      <rect x="10" y="38" width="16" height="2" rx="1" fill="#aaa"/>
      <rect x="30" y="38" width="56" height="2" rx="1" fill="#eee"/>
      <rect x="30" y="43" width="56" height="2" rx="1" fill="#eee"/>
      <rect x="10" y="52" width="16" height="2" rx="1" fill="#aaa"/>
      <rect x="30" y="52" width="56" height="2" rx="1" fill="#eee"/>
      <rect x="30" y="57" width="56" height="2" rx="1" fill="#eee"/>
      <rect x="10" y="68" width="16" height="2" rx="1" fill="#aaa"/>
      <rect x="30" y="68" width="40" height="2" rx="1" fill="#eee"/>`,
    /* Executive */ `<rect width="100" height="141" fill="#fff"/>
      <rect width="100" height="36" fill="#1a1a1a"/>
      <rect x="8" y="8" width="44" height="6" rx="1" fill="#fff"/>
      <rect x="8" y="18" width="28" height="2" rx="1" fill="#c9a84c"/>
      <rect x="8" y="24" width="20" height="2" rx="1" fill="#777"/>
      <rect x="0" y="36" width="28" height="105" fill="#f5f2ed"/>
      <rect x="4" y="42" width="18" height="2" rx="1" fill="#555"/>
      <rect x="4" y="47" width="16" height="1.5" rx="1" fill="#bbb"/>
      <rect x="4" y="52" width="16" height="1.5" rx="1" fill="#bbb"/>
      <rect x="4" y="60" width="18" height="2" rx="1" fill="#555"/>
      <rect x="4" y="65" width="16" height="1.5" rx="1" fill="#bbb"/>
      <rect x="32" y="42" width="28" height="2" rx="1" fill="#c9a84c"/>
      <rect x="32" y="48" width="56" height="1.5" rx="1" fill="#eee"/>
      <rect x="32" y="53" width="56" height="1.5" rx="1" fill="#eee"/>
      <rect x="32" y="64" width="28" height="2" rx="1" fill="#c9a84c"/>
      <rect x="32" y="70" width="56" height="1.5" rx="1" fill="#eee"/>`,
    /* Modern */ `<rect width="100" height="141" fill="#fff"/>
      <rect width="28" height="141" fill="#1e3a5f"/>
      <circle cx="14" cy="22" r="9" fill="#2a4f80"/>
      <rect x="4" y="35" width="20" height="3" rx="1" fill="#fff"/>
      <rect x="4" y="41" width="16" height="2" rx="1" fill="#94b8e0"/>
      <rect x="4" y="52" width="14" height="1.5" rx="1" fill="#94b8e0"/>
      <rect x="4" y="57" width="18" height="1.5" rx="1" fill="#4a7bb5"/>
      <rect x="4" y="62" width="14" height="1.5" rx="1" fill="#4a7bb5"/>
      <rect x="32" y="14" width="28" height="2" rx="1" fill="#1e3a5f"/>
      <rect x="32" y="19" width="56" height="1.5" rx="1" fill="#eee"/>
      <rect x="32" y="23" width="56" height="1.5" rx="1" fill="#eee"/>
      <rect x="32" y="33" width="28" height="2" rx="1" fill="#1e3a5f"/>
      <rect x="32" y="38" width="56" height="1.5" rx="1" fill="#eee"/>
      <rect x="32" y="43" width="56" height="1.5" rx="1" fill="#eee"/>`,
    /* Creative */ `<rect width="100" height="141" fill="#fff"/>
      <rect width="100" height="36" fill="url(#cg)"/>
      <defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d1b69"/><stop offset="1" stop-color="#8b1a6b"/></linearGradient></defs>
      <circle cx="85" cy="8" r="14" fill="rgba(255,255,255,.06)"/>
      <rect x="8" y="8" width="44" height="6" rx="1" fill="#fff"/>
      <rect x="8" y="18" width="28" height="2" rx="1" fill="#d4b8f0"/>
      <rect x="8" y="23" width="20" height="2" rx="1" fill="#aaa"/>
      <rect x="72" y="36" width="1" height="100" fill="#e8d0ff" opacity="0.7"/>
      <rect x="8" y="42" width="24" height="2" rx="1" fill="#8b1a6b"/>
      <rect x="8" y="48" width="56" height="1.5" rx="1" fill="#eee"/>
      <rect x="8" y="53" width="56" height="1.5" rx="1" fill="#eee"/>
      <rect x="76" y="42" width="18" height="2" rx="1" fill="#2d1b69"/>
      <rect x="76" y="47" width="14" height="1.5" rx="1" fill="#ddd"/>
      <rect x="76" y="52" width="16" height="1.5" rx="1" fill="#ddd"/>`
  ];
  return svgs[i] || svgs[0];
}

export function renderEditorial(d) {
  return `<div class="tpl-editorial">
    <div class="cv-head">
      <div class="cv-name">${d.name}</div>
      <div class="cv-title">${d.title}</div>
      <div class="cv-contact">
        ${d.email ? `<span>${d.email}</span>` : ""}
        ${d.phone ? `<span>${d.phone}</span>` : ""}
        ${d.location ? `<span>${d.location}</span>` : ""}
        ${d.linkedin ? `<span>${d.linkedin}</span>` : ""}
      </div>
    </div>
    <div class="cv-body">
      <div class="cv-main">
        ${d.summary ? `<div class="cv-section"><div class="cv-section-title">Profile</div><div class="cv-summary">${d.summary}</div></div>` : ""}
        ${d.experience.length ? `<div class="cv-section"><div class="cv-section-title">Experience</div>${d.experience.map(e => `
          <div class="cv-item">
            <div class="cv-item-title">${e.role}</div>
            <div class="cv-item-sub">${e.company} · ${e.period}</div>
            <div class="cv-item-desc">${e.desc}</div>
          </div>`).join("")}</div>` : ""}
        ${d.education.length ? `<div class="cv-section"><div class="cv-section-title">Education</div>${d.education.map(e => `
          <div class="cv-item">
            <div class="cv-item-title">${e.degree}</div>
            <div class="cv-item-sub">${e.school} · ${e.period}</div>
          </div>`).join("")}</div>` : ""}
      </div>
      <div class="cv-aside">
        ${d.skills.length ? `<div class="cv-section"><div class="cv-section-title">Skills</div><div>${d.skills.map(s => `<span class="skill-tag">${s}</span>`).join("")}</div></div>` : ""}
        ${d.languages.length ? `<div class="cv-section"><div class="cv-section-title">Languages</div>${d.languages.map(l => `<div style="font-size:.8rem;padding:4px 0;border-bottom:1px solid var(--line)">${l}</div>`).join("")}</div>` : ""}
      </div>
    </div>
  </div>`;
}

export function renderMinimal(d) {
  return `<div class="tpl-minimal">
    <div class="cv-head">
      <div class="cv-name">${d.name}</div>
      <div class="cv-title">${d.title}</div>
      <div class="cv-contact">
        ${[d.email, d.phone, d.location, d.linkedin].filter(Boolean).map(x => `<span>${x}</span>`).join("")}
      </div>
    </div>
    <div class="cv-body">
      ${d.summary ? `<div class="cv-section"><div class="cv-section-title">About</div><div><div class="cv-item-desc" style="padding-top:2px">${d.summary}</div></div></div>` : ""}
      ${d.experience.length ? `<div class="cv-section"><div class="cv-section-title">Experience</div><div>${d.experience.map(e => `
        <div class="cv-item">
          <div class="cv-item-title">${e.role} · <span style="font-weight:400">${e.company}</span></div>
          <div class="cv-item-sub">${e.period}</div>
          <div class="cv-item-desc">${e.desc}</div>
        </div>`).join("")}</div></div>` : ""}
      ${d.education.length ? `<div class="cv-section"><div class="cv-section-title">Education</div><div>${d.education.map(e => `
        <div class="cv-item">
          <div class="cv-item-title">${e.degree}</div>
          <div class="cv-item-sub">${e.school} · ${e.period}</div>
        </div>`).join("")}</div></div>` : ""}
      ${d.skills.length ? `<div class="cv-section"><div class="cv-section-title">Skills</div><div><div class="skills-list">${d.skills.map(s => `<span class="skill-tag">${s}</span>`).join("")}</div></div></div>` : ""}
      ${d.languages.length ? `<div class="cv-section"><div class="cv-section-title">Languages</div><div>${d.languages.map(l => `<div class="cv-item-sub" style="padding:2px 0">${l}</div>`).join("")}</div></div>` : ""}
    </div>
  </div>`;
}

export function renderExecutive(d) {
  return `<div class="tpl-executive">
    <div class="cv-head">
      <div class="cv-name">${d.name}</div>
      <div class="cv-title">${d.title}</div>
      <div class="cv-contact">
        ${[d.email, d.phone, d.location, d.linkedin].filter(Boolean).map(x => `<span>${x}</span>`).join("")}
      </div>
    </div>
    <div class="cv-body">
      <div class="cv-aside">
        ${d.skills.length ? `<div class="cv-section"><div class="aside-section-title">Skills</div>${d.skills.map(s => `<div class="aside-skill">${s}</div>`).join("")}</div>` : ""}
        ${d.languages.length ? `<div class="cv-section"><div class="aside-section-title">Languages</div>${d.languages.map(l => `<div class="aside-skill">${l}</div>`).join("")}</div>` : ""}
      </div>
      <div class="cv-main">
        ${d.summary ? `<div class="cv-section"><div class="cv-section-title">Executive Summary</div><div class="cv-item-desc" style="line-height:1.7">${d.summary}</div></div>` : ""}
        ${d.experience.length ? `<div class="cv-section"><div class="cv-section-title">Professional Experience</div>${d.experience.map(e => `
          <div class="cv-item">
            <div class="cv-item-title">${e.role}</div>
            <div class="cv-item-sub">${e.company} | ${e.period}</div>
            <div class="cv-item-desc">${e.desc}</div>
          </div>`).join("")}</div>` : ""}
        ${d.education.length ? `<div class="cv-section"><div class="cv-section-title">Education</div>${d.education.map(e => `
          <div class="cv-item">
            <div class="cv-item-title">${e.degree}</div>
            <div class="cv-item-sub">${e.school} | ${e.period}</div>
          </div>`).join("")}</div>` : ""}
      </div>
    </div>
  </div>`;
}

export function renderModern(d) {
  const initials = d.name.split(" ").map(x => x[0]).join("").slice(0, 2);
  return `<div class="tpl-modern">
    <div class="cv-sidebar-left">
      <div class="cv-avatar">${initials}</div>
      <div class="cv-name">${d.name}</div>
      <div class="cv-title">${d.title}</div>
      <div class="aside-section-title">Contact</div>
      ${d.email ? `<div class="aside-item">✉ ${d.email}</div>` : ""}
      ${d.phone ? `<div class="aside-item">📞 ${d.phone}</div>` : ""}
      ${d.location ? `<div class="aside-item">📍 ${d.location}</div>` : ""}
      ${d.linkedin ? `<div class="aside-item">🔗 ${d.linkedin}</div>` : ""}
      ${d.skills.length ? `<div class="aside-section-title">Skills</div>${d.skills.map(s => `<div class="aside-skill"><div class="aside-skill-label">${s}</div></div>`).join("")}` : ""}
      ${d.languages.length ? `<div class="aside-section-title">Languages</div>${d.languages.map(l => `<div class="aside-item" style="margin-bottom:4px">${l}</div>`).join("")}` : ""}
    </div>
    <div class="cv-main">
      ${d.summary ? `<div class="cv-section"><div class="cv-section-title">About Me</div><div class="cv-item-desc" style="line-height:1.7">${d.summary}</div></div>` : ""}
      ${d.experience.length ? `<div class="cv-section"><div class="cv-section-title">Work Experience</div>${d.experience.map(e => `
        <div class="cv-item">
          <div class="cv-item-title">${e.role}</div>
          <div class="cv-item-sub">${e.company} · ${e.period}</div>
          <div class="cv-item-desc">${e.desc}</div>
        </div>`).join("")}</div>` : ""}
      ${d.education.length ? `<div class="cv-section"><div class="cv-section-title">Education</div>${d.education.map(e => `
        <div class="cv-item">
          <div class="cv-item-title">${e.degree}</div>
          <div class="cv-item-sub">${e.school} · ${e.period}</div>
        </div>`).join("")}</div>` : ""}
    </div>
  </div>`;
}

export function renderCreative(d) {
  return `<div class="tpl-creative">
    <div class="cv-head">
      <div class="cv-name">${d.name}</div>
      <div class="cv-title">${d.title}</div>
      <div class="cv-contact">
        ${[d.email, d.phone, d.location, d.linkedin].filter(Boolean).map(x => `<span>${x}</span>`).join("")}
      </div>
    </div>
    <div class="cv-body">
      <div class="cv-main">
        ${d.summary ? `<div class="cv-section"><div class="cv-section-title">Profile</div><div class="cv-item-desc" style="line-height:1.7;padding-left:14px">${d.summary}</div></div>` : ""}
        ${d.experience.length ? `<div class="cv-section"><div class="cv-section-title">Experience</div>${d.experience.map(e => `
          <div class="cv-item">
            <div class="cv-item-title">${e.role}</div>
            <div class="cv-item-sub">${e.company} · ${e.period}</div>
            <div class="cv-item-desc">${e.desc}</div>
          </div>`).join("")}</div>` : ""}
        ${d.education.length ? `<div class="cv-section"><div class="cv-section-title">Education</div>${d.education.map(e => `
          <div class="cv-item">
            <div class="cv-item-title">${e.degree}</div>
            <div class="cv-item-sub">${e.school} · ${e.period}</div>
          </div>`).join("")}</div>` : ""}
      </div>
      <div class="cv-aside">
        ${d.skills.length ? `<div><div class="aside-section-title">Skills</div><div>${d.skills.map(s => `<span class="skill-tag">${s}</span>`).join("")}</div></div>` : ""}
        ${d.languages.length ? `<div style="margin-top:20px"><div class="aside-section-title">Languages</div>${d.languages.map(l => `<div style="font-size:.8rem;padding:4px 0;border-bottom:1px solid #e8d0ff;color:#444">${l}</div>`).join("")}</div>` : ""}
      </div>
    </div>
  </div>`;
}
