/* ==========================================================================
   Resume Editor — Unified Responsive Live A4 Preview, Scaling & Export
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'resume_editor_responsive_v3';
  const A4_WIDTH_PX = 794; // 210mm at 96dpi
  const A4_HEIGHT_PX = 1123; // 297mm at 96dpi

  const SAMPLES = {
    pro: {
      personal: {
        name: 'Andrea Mendoza',
        role: 'Senior Product Designer',
        email: 'andrea.mendoza@email.com',
        phone: '+63 917 555 0148',
        location: 'Makati, Metro Manila',
        link: 'linkedin.com/in/andreamendoza',
        photo: '',
        showPhoto: true
      },
      summary:
        'User-focused Senior Product Designer with 6+ years of experience crafting scalable SaaS platforms and mobile fintech experiences. Proven track record of leading cross-functional design sprints, building accessible design systems, and lifting checkout conversion rates by 24%.',
      experience: [
        {
          role: 'Lead Product Designer',
          company: 'Katha Digital Financial',
          date: '2023 – Present',
          location: 'Taguig, PH',
          bullets:
            'Spearheaded the redesign of the merchant onboarding flow, reducing drop-off by 28% across 120K+ active users.\nBuilt and documented a multi-brand Figma component library adopted by 14 product designers and 40 frontend engineers.\nConducted bi-weekly usability testing sessions and translated qualitative findings into quarterly product roadmaps.'
        },
        {
          role: 'UI/UX Designer',
          company: 'Solstice Commerce Labs',
          date: '2020 – 2023',
          location: 'Makati, PH',
          bullets:
            'Designed responsive web checkout and inventory dashboards that increased repeat merchant retention by 19%.\nPartnered with product managers and data analysts to run A/B experiments on pricing and subscription tiers.'
        }
      ],
      education: [
        {
          degree: 'B.F.A. in Information Design',
          school: 'Ateneo de Manila University',
          date: '2016 – 2020',
          location: 'Quezon City, PH'
        }
      ],
      skills: [
        'Product Strategy',
        'Figma & Design Systems',
        'User Research',
        'Prototyping',
        'HTML / CSS',
        'WCAG Accessibility',
        'A/B Testing',
        'Agile / Scrum'
      ],
      certifications: [
        {
          name: 'Google UX Design Professional Certificate',
          issuer: 'Coursera / Google',
          date: '2022'
        }
      ],
      projects: [
        {
          name: 'BayadFlow Merchant Portal',
          link: 'behance.net/andreamendoza/bayadflow',
          description:
            'End-to-end payment reconciliation dashboard featuring real-time settlement tracking and automated receipt exports.'
        }
      ]
    },
    grad: {
      personal: {
        name: 'Marco Villanueva',
        role: 'Junior Web Developer & CS Graduate',
        email: 'marco.villanueva@email.com',
        phone: '+63 928 410 9932',
        location: 'Biñan, Laguna',
        link: 'github.com/marcovillanueva',
        photo: '',
        showPhoto: true
      },
      summary:
        'Detail-oriented Computer Science graduate (Cum Laude) with hands-on internship experience building responsive web applications using HTML, CSS, and JavaScript. Eager to contribute clean, accessible frontend code and collaborative problem-solving to an engineering team.',
      experience: [
        {
          role: 'Frontend Web Developer Intern (OJT)',
          company: 'NexaCloud Solutions Inc.',
          date: 'Jan 2026 – May 2026',
          location: 'Santa Rosa, Laguna',
          bullets:
            'Developed reusable UI components and responsive landing pages using semantic HTML5, CSS Grid, and vanilla JavaScript.\nImproved mobile Lighthouse accessibility and performance scores from 76 to 95 across 6 client pages.\nCollaborated with senior developers via Git pull requests and daily Agile stand-ups.'
        }
      ],
      education: [
        {
          degree: 'B.S. in Computer Science (Cum Laude)',
          school: 'University of Perpetual Help System Laguna',
          date: '2022 – 2026',
          location: 'Biñan, Laguna'
        }
      ],
      skills: [
        'HTML5 & CSS3',
        'JavaScript (ES6+)',
        'Responsive Web Design',
        'Git & GitHub',
        'REST APIs',
        'UI Prototyping',
        'SQL Basics'
      ],
      certifications: [
        {
          name: 'Responsive Web Design Certification',
          issuer: 'freeCodeCamp',
          date: '2025'
        }
      ],
      projects: [
        {
          name: 'CampusQueue — Smart Registrar Booking App',
          link: 'github.com/marcovillanueva/campusqueue',
          description:
            'Capstone web application that digitized student document requests and reduced peak registrar waiting lines by 45%.'
        }
      ]
    }
  };

  const HELPER_LIBRARY = {
    tech: {
      verbs: ['Architected', 'Engineered', 'Optimized', 'Automated', 'Deployed', 'Integrated', 'Refactored', 'Reduced'],
      bullets: [
        'Engineered responsive web interfaces using semantic HTML5, CSS Grid, and vanilla JavaScript, lifting mobile usability scores by 25%.',
        'Optimized client-side rendering and asset loading, cutting initial page load times by 40% across mobile and desktop browsers.',
        'Integrated RESTful APIs with graceful error handling and local caching for uninterrupted offline-ready workflows.',
        'Collaborated with designers and QA engineers to ship accessible, WCAG-compliant features ahead of sprint deadlines.'
      ]
    },
    admin: {
      verbs: ['Streamlined', 'Coordinated', 'Audited', 'Standardized', 'Maintained', 'Scheduled', 'Reconciled', 'Supervised'],
      bullets: [
        'Streamlined digital filing and document tracking workflows, cutting record retrieval time by 35% for a 30-person team.',
        'Coordinated executive schedules, vendor contracts, and weekly operational reports with 100% on-time accuracy.',
        'Reconciled monthly expense logs and procurement invoices in Excel, uncovering recurring cost savings of 12%.'
      ]
    },
    grad: {
      verbs: ['Collaborated', 'Developed', 'Assisted', 'Researched', 'Presented', 'Organized', 'Supported', 'Executed'],
      bullets: [
        'Collaborated with a 4-member capstone team to design, build, and present a full-featured web application to industry panelists.',
        'Assisted senior staff during 400+ hours of internship training by documenting workflows, resolving tickets, and testing features.',
        'Organized student tech workshops and digital study guides attended by 150+ peers.'
      ]
    },
    service: {
      verbs: ['Resolved', 'Exceeded', 'Cultivated', 'Onboarded', 'Retained', 'Generated', 'Guided', 'Elevated'],
      bullets: [
        'Resolved 45+ daily customer inquiries via chat and email while maintaining a 98% satisfaction score.',
        'Exceeded quarterly client retention goals by 18% through proactive onboarding check-ins and tailored product demos.',
        'Authored 20+ self-service help articles that reduced repetitive support tickets by 22%.'
      ]
    }
  };

  const DEFAULT_DESIGN = {
    template: 'modern',
    accent: '#2563EB',
    font: 'sans',
    density: 'standard',
    zoom: null // null = auto-fit to container width
  };

  let state = loadState();
  let activeExpIdx = 0;
  let activeHelperCat = 'tech';
  let saveDebounce = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          data: Object.assign(clone(SAMPLES.pro), parsed.data || {}),
          design: Object.assign(clone(DEFAULT_DESIGN), parsed.design || {})
        };
      }
    } catch (e) {
      // Fallback to default sample
    }
    return {
      data: clone(SAMPLES.pro),
      design: clone(DEFAULT_DESIGN)
    };
  }

  function triggerSave() {
    const status = document.getElementById('save-status');
    if (status) status.textContent = 'Saving...';
    clearTimeout(saveDebounce);
    saveDebounce = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        if (status) status.textContent = 'Auto-saved locally';
      } catch (e) {
        if (status) status.textContent = 'Preview mode';
      }
    }, 250);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitials(name) {
    const parts = String(name || 'YN').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'YN';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function showToast(text) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  /* ========================================================================
     Responsive A4 Zoom Calculation (Mobile, Tablet & Desktop)
     ======================================================================== */

  function computeFitZoom() {
    const stage = document.getElementById('canvas-stage');
    const stageW = stage && stage.clientWidth ? stage.clientWidth : document.documentElement.clientWidth;
    const availableW = Math.max(260, stageW - 24);
    const ratio = availableW / A4_WIDTH_PX;
    return Math.max(0.32, Math.min(0.92, +ratio.toFixed(3)));
  }

  function applyZoom() {
    const scaler = document.getElementById('sheet-scaler');
    const sheet = document.getElementById('resume-sheet');
    if (!scaler || !sheet) return;

    const z = typeof state.design.zoom === 'number' ? state.design.zoom : computeFitZoom();
    const naturalH = sheet.offsetHeight || A4_HEIGHT_PX;
    scaler.style.width = `${Math.round(A4_WIDTH_PX * z)}px`;
    scaler.style.height = `${Math.round(naturalH * z)}px`;
    sheet.style.transform = `scale(${z})`;

    const label = document.getElementById('zoom-label');
    if (label) label.textContent = `${Math.round(z * 100)}%`;
  }

  /* ========================================================================
     Sync & Bind Editor Form
     ======================================================================== */

  function syncAll() {
    const p = state.data.personal;
    document.getElementById('f-name').value = p.name || '';
    document.getElementById('f-role').value = p.role || '';
    document.getElementById('f-email').value = p.email || '';
    document.getElementById('f-phone').value = p.phone || '';
    document.getElementById('f-location').value = p.location || '';
    document.getElementById('f-link').value = p.link || '';
    document.getElementById('toggle-show-photo').checked = p.showPhoto !== false;
    document.getElementById('f-summary').value = state.data.summary || '';

    updateAvatarThumb();
    updateWordCount();
    renderExpList();
    renderEduList();
    renderSkillsList();
    renderCertList();
    renderProjectList();
    syncToolbarUI();
    renderResume();
  }

  function updateAvatarThumb() {
    const p = state.data.personal;
    const img = document.getElementById('editor-photo-img');
    const init = document.getElementById('editor-initials');
    init.textContent = getInitials(p.name);
    if (p.photo) {
      img.src = p.photo;
      img.hidden = false;
      init.hidden = true;
    } else {
      img.hidden = true;
      init.hidden = false;
    }
  }

  function updateWordCount() {
    const txt = (state.data.summary || '').trim();
    const count = txt ? txt.split(/\s+/).length : 0;
    document.getElementById('summary-counter').textContent = `${count} words`;
  }

  function bindStaticInputs() {
    const fields = [
      ['f-name', 'name'],
      ['f-role', 'role'],
      ['f-email', 'email'],
      ['f-phone', 'phone'],
      ['f-location', 'location'],
      ['f-link', 'link']
    ];

    fields.forEach(([id, key]) => {
      document.getElementById(id).addEventListener('input', (e) => {
        state.data.personal[key] = e.target.value;
        if (key === 'name') updateAvatarThumb();
        renderResume();
        triggerSave();
      });
    });

    document.getElementById('toggle-show-photo').addEventListener('change', (e) => {
      state.data.personal.showPhoto = e.target.checked;
      renderResume();
      triggerSave();
    });

    document.getElementById('input-photo').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.data.personal.photo = reader.result;
        state.data.personal.showPhoto = true;
        document.getElementById('toggle-show-photo').checked = true;
        updateAvatarThumb();
        renderResume();
        triggerSave();
        showToast('Profile photo updated');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('btn-remove-photo').addEventListener('click', () => {
      state.data.personal.photo = '';
      document.getElementById('input-photo').value = '';
      updateAvatarThumb();
      renderResume();
      triggerSave();
      showToast('Photo removed');
    });

    document.getElementById('f-summary').addEventListener('input', (e) => {
      state.data.summary = e.target.value;
      updateWordCount();
      renderResume();
      triggerSave();
    });
  }

  /* ========================================================================
     Repeaters (Experience, Education, Skills, Certifications, Projects)
     ======================================================================== */

  function swap(arr, i, dir) {
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  function renderExpList() {
    const wrap = document.getElementById('experience-list');
    wrap.innerHTML = '';
    state.data.experience.forEach((item, idx) => {
      const box = document.createElement('div');
      box.className = 'repeater-box';
      box.innerHTML = `
        <div class="repeater-head">
          <span class="repeater-title">Experience #${idx + 1}</span>
          <div class="repeater-actions">
            <button type="button" class="mini-action accent" data-act="bullets">+ Bullets</button>
            <button type="button" class="mini-action" data-act="up" title="Move Up">&uarr;</button>
            <button type="button" class="mini-action" data-act="down" title="Move Down">&darr;</button>
            <button type="button" class="mini-action danger" data-act="del">Remove</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label>Job Title / Role</label>
            <input type="text" data-key="role" value="${esc(item.role)}" placeholder="e.g., Web Developer" />
          </div>
          <div class="field">
            <label>Company / Organization</label>
            <input type="text" data-key="company" value="${esc(item.company)}" placeholder="e.g., Acme Corp" />
          </div>
          <div class="field">
            <label>Dates</label>
            <input type="text" data-key="date" value="${esc(item.date)}" placeholder="2023 – Present" />
          </div>
          <div class="field">
            <label>Location</label>
            <input type="text" data-key="location" value="${esc(item.location)}" placeholder="Manila, PH" />
          </div>
          <div class="field span-2">
            <label>Achievements (one bullet per line)</label>
            <textarea rows="3" data-key="bullets" placeholder="Action verb + task + measurable result...">${esc(item.bullets)}</textarea>
          </div>
        </div>
      `;

      box.querySelectorAll('[data-key]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          state.data.experience[idx][e.target.dataset.key] = e.target.value;
          activeExpIdx = idx;
          renderResume();
          triggerSave();
        });
      });

      box.querySelectorAll('[data-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.act;
          if (act === 'bullets') {
            openDrawer(idx);
            return;
          }
          if (act === 'up') swap(state.data.experience, idx, -1);
          if (act === 'down') swap(state.data.experience, idx, 1);
          if (act === 'del') state.data.experience.splice(idx, 1);
          renderExpList();
          renderResume();
          triggerSave();
        });
      });

      wrap.appendChild(box);
    });
  }

  function renderEduList() {
    const wrap = document.getElementById('education-list');
    wrap.innerHTML = '';
    state.data.education.forEach((item, idx) => {
      const box = document.createElement('div');
      box.className = 'repeater-box';
      box.innerHTML = `
        <div class="repeater-head">
          <span class="repeater-title">Education #${idx + 1}</span>
          <div class="repeater-actions">
            <button type="button" class="mini-action" data-act="up">&uarr;</button>
            <button type="button" class="mini-action" data-act="down">&darr;</button>
            <button type="button" class="mini-action danger" data-act="del">Remove</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label>Degree / Program</label>
            <input type="text" data-key="degree" value="${esc(item.degree)}" placeholder="B.S. in Information Technology" />
          </div>
          <div class="field">
            <label>School / University</label>
            <input type="text" data-key="school" value="${esc(item.school)}" placeholder="University Name" />
          </div>
          <div class="field">
            <label>Years / Graduation</label>
            <input type="text" data-key="date" value="${esc(item.date)}" placeholder="2022 – 2026" />
          </div>
          <div class="field">
            <label>Location</label>
            <input type="text" data-key="location" value="${esc(item.location)}" placeholder="City, Country" />
          </div>
        </div>
      `;

      box.querySelectorAll('[data-key]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          state.data.education[idx][e.target.dataset.key] = e.target.value;
          renderResume();
          triggerSave();
        });
      });

      box.querySelectorAll('[data-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.act;
          if (act === 'up') swap(state.data.education, idx, -1);
          if (act === 'down') swap(state.data.education, idx, 1);
          if (act === 'del') state.data.education.splice(idx, 1);
          renderEduList();
          renderResume();
          triggerSave();
        });
      });

      wrap.appendChild(box);
    });
  }

  function renderSkillsList() {
    const wrap = document.getElementById('skills-tags');
    wrap.innerHTML = '';
    state.data.skills.forEach((skill, idx) => {
      const tag = document.createElement('span');
      tag.className = 'skill-tag';
      tag.innerHTML = `${esc(skill)} <button type="button" aria-label="Remove ${esc(skill)}">&times;</button>`;
      tag.querySelector('button').addEventListener('click', () => {
        state.data.skills.splice(idx, 1);
        renderSkillsList();
        renderResume();
        triggerSave();
      });
      wrap.appendChild(tag);
    });
  }

  function addSkill(val) {
    const clean = String(val || '').trim();
    if (!clean) return;
    if (!state.data.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      state.data.skills.push(clean);
      renderSkillsList();
      renderResume();
      triggerSave();
    }
  }

  function renderCertList() {
    const wrap = document.getElementById('cert-list');
    wrap.innerHTML = '';
    state.data.certifications.forEach((item, idx) => {
      const box = document.createElement('div');
      box.className = 'repeater-box';
      box.innerHTML = `
        <div class="repeater-head">
          <span class="repeater-title">Credential #${idx + 1}</span>
          <div class="repeater-actions">
            <button type="button" class="mini-action danger" data-act="del">Remove</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field span-2">
            <label>Certification or Award Title</label>
            <input type="text" data-key="name" value="${esc(item.name)}" placeholder="e.g., Google Data Analytics Certificate" />
          </div>
          <div class="field">
            <label>Issuer</label>
            <input type="text" data-key="issuer" value="${esc(item.issuer)}" placeholder="Coursera / Google" />
          </div>
          <div class="field">
            <label>Year</label>
            <input type="text" data-key="date" value="${esc(item.date)}" placeholder="2025" />
          </div>
        </div>
      `;
      box.querySelectorAll('[data-key]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          state.data.certifications[idx][e.target.dataset.key] = e.target.value;
          renderResume();
          triggerSave();
        });
      });
      box.querySelector('[data-act="del"]').addEventListener('click', () => {
        state.data.certifications.splice(idx, 1);
        renderCertList();
        renderResume();
        triggerSave();
      });
      wrap.appendChild(box);
    });
  }

  function renderProjectList() {
    const wrap = document.getElementById('project-list');
    wrap.innerHTML = '';
    state.data.projects.forEach((item, idx) => {
      const box = document.createElement('div');
      box.className = 'repeater-box';
      box.innerHTML = `
        <div class="repeater-head">
          <span class="repeater-title">Project #${idx + 1}</span>
          <div class="repeater-actions">
            <button type="button" class="mini-action danger" data-act="del">Remove</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label>Project Name</label>
            <input type="text" data-key="name" value="${esc(item.name)}" placeholder="Project Title" />
          </div>
          <div class="field">
            <label>URL / Tech Stack</label>
            <input type="text" data-key="link" value="${esc(item.link)}" placeholder="github.com/user/repo" />
          </div>
          <div class="field span-2">
            <label>Description</label>
            <textarea rows="2" data-key="description" placeholder="What you built and the measurable impact...">${esc(item.description)}</textarea>
          </div>
        </div>
      `;
      box.querySelectorAll('[data-key]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          state.data.projects[idx][e.target.dataset.key] = e.target.value;
          renderResume();
          triggerSave();
        });
      });
      box.querySelector('[data-act="del"]').addEventListener('click', () => {
        state.data.projects.splice(idx, 1);
        renderProjectList();
        renderResume();
        triggerSave();
      });
      wrap.appendChild(box);
    });
  }

  /* ========================================================================
     Live A4 Resume Sheet Renderer
     ======================================================================== */

  function bulletsToHtml(raw) {
    const items = String(raw || '')
      .split('\n')
      .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
      .filter(Boolean);
    if (!items.length) return '';
    return `<ul class="r-bullets">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  }

  function avatarToHtml(p) {
    if (p.showPhoto === false) return '';
    if (p.photo) {
      return `<img class="r-avatar" src="${p.photo}" alt="${esc(p.name)}" />`;
    }
    return `<div class="r-initials">${esc(getInitials(p.name))}</div>`;
  }

  function renderResume() {
    const sheet = document.getElementById('resume-sheet');
    const { data, design } = state;
    const p = data.personal;

    sheet.className = `resume-sheet template-${design.template} font-${design.font} density-${design.density}`;
    sheet.style.setProperty('--accent', design.accent);

    const contactHtml = [p.email, p.phone, p.location, p.link]
      .filter((v) => v && v.trim())
      .map((v) => `<span>${esc(v.trim())}</span>`)
      .join('');

    const summaryHtml = data.summary && data.summary.trim()
      ? `<section class="r-section">
           <h2 class="r-sec-title">Professional Summary</h2>
           <p class="r-summary">${esc(data.summary.trim())}</p>
         </section>`
      : '';

    const expHtml = data.experience.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Work Experience</h2>
           ${data.experience
             .map(
               (e) => `
             <div class="r-entry">
               <div class="r-entry-top">
                 <span class="r-entry-title">${esc(e.role || 'Role Title')}</span>
                 <span class="r-entry-date">${esc(e.date || '')}</span>
               </div>
               <div class="r-entry-sub">${esc([e.company, e.location].filter(Boolean).join(' • '))}</div>
               ${bulletsToHtml(e.bullets)}
             </div>`
             )
             .join('')}
         </section>`
      : '';

    const eduHtml = data.education.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Education</h2>
           ${data.education
             .map(
               (ed) => `
             <div class="r-entry">
               <div class="r-entry-top">
                 <span class="r-entry-title">${esc(ed.degree || 'Degree')}</span>
                 <span class="r-entry-date">${esc(ed.date || '')}</span>
               </div>
               <div class="r-entry-sub">${esc([ed.school, ed.location].filter(Boolean).join(' • '))}</div>
             </div>`
             )
             .join('')}
         </section>`
      : '';

    const skillsHtml = data.skills.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Core Skills</h2>
           <div class="r-skills">
             ${data.skills.map((s) => `<span class="r-skill">${esc(s)}</span>`).join('')}
           </div>
         </section>`
      : '';

    const certHtml = data.certifications.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Certifications &amp; Awards</h2>
           ${data.certifications
             .map(
               (c) => `
             <div class="r-entry">
               <div class="r-entry-top">
                 <span class="r-entry-title">${esc(c.name)}</span>
                 <span class="r-entry-date">${esc(c.date)}</span>
               </div>
               <div class="r-entry-sub">${esc(c.issuer)}</div>
             </div>`
             )
             .join('')}
         </section>`
      : '';

    const projHtml = data.projects.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Projects</h2>
           ${data.projects
             .map(
               (pr) => `
             <div class="r-entry">
               <div class="r-entry-top">
                 <span class="r-entry-title">${esc(pr.name)}</span>
                 <span class="r-entry-date">${esc(pr.link)}</span>
               </div>
               <p class="r-summary">${esc(pr.description)}</p>
             </div>`
             )
             .join('')}
         </section>`
      : '';

    if (design.template === 'executive') {
      sheet.innerHTML = `
        <aside class="exec-side">
          ${avatarToHtml(p)}
          <div>
            <h1 class="r-name" style="font-size:18pt;">${esc(p.name || 'Your Name')}</h1>
            <div class="r-headline">${esc(p.role || 'Target Role')}</div>
          </div>
          <section class="r-section">
            <h2 class="r-sec-title">Contact</h2>
            <div class="r-contacts">${contactHtml}</div>
          </section>
          ${skillsHtml}
          ${certHtml}
        </aside>
        <div class="exec-main">
          ${summaryHtml}
          ${expHtml}
          ${eduHtml}
          ${projHtml}
        </div>
      `;
    } else {
      sheet.innerHTML = `
        <header class="r-header">
          <div class="r-header-info">
            <h1 class="r-name">${esc(p.name || 'Your Name')}</h1>
            <div class="r-headline">${esc(p.role || 'Target Role')}</div>
            <div class="r-contacts">${contactHtml}</div>
          </div>
          ${avatarToHtml(p)}
        </header>
        ${summaryHtml}
        ${expHtml}
        ${eduHtml}
        ${skillsHtml}
        ${projHtml}
        ${certHtml}
      `;
    }

    requestAnimationFrame(applyZoom);
  }

  /* ========================================================================
     Style Toolbar & Responsive Observer
     ======================================================================== */

  function syncToolbarUI() {
    const d = state.design;
    document.getElementById('sel-template').value = d.template;
    document.getElementById('sel-font').value = d.font;
    document.getElementById('sel-density').value = d.density;

    document.querySelectorAll('#accent-swatches .swatch').forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.color === d.accent);
    });
  }

  function bindToolbar() {
    document.getElementById('sel-template').addEventListener('change', (e) => {
      state.design.template = e.target.value;
      renderResume();
      triggerSave();
    });

    document.getElementById('sel-font').addEventListener('change', (e) => {
      state.design.font = e.target.value;
      renderResume();
      triggerSave();
    });

    document.getElementById('sel-density').addEventListener('change', (e) => {
      state.design.density = e.target.value;
      renderResume();
      triggerSave();
    });

    document.querySelectorAll('#accent-swatches .swatch').forEach((sw) => {
      sw.addEventListener('click', () => {
        state.design.accent = sw.dataset.color;
        syncToolbarUI();
        renderResume();
        triggerSave();
      });
    });

    document.getElementById('btn-zoom-in').addEventListener('click', () => {
      const cur = typeof state.design.zoom === 'number' ? state.design.zoom : computeFitZoom();
      state.design.zoom = Math.min(1.25, +(cur + 0.06).toFixed(2));
      applyZoom();
    });

    document.getElementById('btn-zoom-out').addEventListener('click', () => {
      const cur = typeof state.design.zoom === 'number' ? state.design.zoom : computeFitZoom();
      state.design.zoom = Math.max(0.32, +(cur - 0.06).toFixed(2));
      applyZoom();
    });

    document.getElementById('btn-zoom-fit').addEventListener('click', () => {
      state.design.zoom = null;
      applyZoom();
      showToast('Fitted A4 page to screen');
    });

    window.addEventListener('resize', () => {
      if (state.design.zoom === null) applyZoom();
    });

    const stage = document.getElementById('canvas-stage');
    if (window.ResizeObserver && stage) {
      new ResizeObserver(() => {
        if (state.design.zoom === null) applyZoom();
      }).observe(stage);
    }
  }

  /* ========================================================================
     Smart Bullet Helper Drawer
     ======================================================================== */

  function openDrawer(expIdx) {
    if (typeof expIdx === 'number') {
      activeExpIdx = expIdx;
    } else if (state.data.experience.length) {
      activeExpIdx = 0;
    }

    const info = document.getElementById('helper-target-info');
    if (state.data.experience[activeExpIdx]) {
      const title = state.data.experience[activeExpIdx].role || `Experience #${activeExpIdx + 1}`;
      info.textContent = `Inserting into: ${title}`;
    } else {
      info.textContent = 'Will create a new Experience entry automatically';
    }

    renderDrawerItems();
    document.getElementById('helper-backdrop').hidden = false;
    document.getElementById('helper-drawer').classList.add('open');
    document.getElementById('helper-drawer').setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    document.getElementById('helper-backdrop').hidden = true;
    document.getElementById('helper-drawer').classList.remove('open');
    document.getElementById('helper-drawer').setAttribute('aria-hidden', 'true');
  }

  function renderDrawerItems() {
    const pack = HELPER_LIBRARY[activeHelperCat] || HELPER_LIBRARY.tech;
    const verbsEl = document.getElementById('verbs-list');
    const bulletsEl = document.getElementById('bullets-list');

    verbsEl.innerHTML = pack.verbs
      .map((v) => `<button type="button" class="verb-btn">${esc(v)}</button>`)
      .join('');

    verbsEl.querySelectorAll('.verb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.textContent);
        showToast(`Copied verb: "${btn.textContent}"`);
      });
    });

    bulletsEl.innerHTML = pack.bullets
      .map((b) => `<button type="button" class="bullet-item">${esc(b)}<span>+ Tap to Insert Bullet</span></button>`)
      .join('');

    bulletsEl.querySelectorAll('.bullet-item').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const line = pack.bullets[idx];
        if (!state.data.experience.length) {
          state.data.experience.push({
            role: 'Role Title',
            company: 'Company Name',
            date: '2025 – Present',
            location: '',
            bullets: line
          });
          activeExpIdx = 0;
        } else {
          const target = state.data.experience[activeExpIdx] || state.data.experience[0];
          target.bullets = target.bullets ? `${target.bullets.trim()}\n${line}` : line;
        }
        renderExpList();
        renderResume();
        triggerSave();
        showToast('Bullet added to resume!');
      });
    });
  }

  /* ========================================================================
     Client-Side PDF & Word (.doc) Export
     ======================================================================== */

  function baseFilename() {
    const name = (state.data.personal.name || 'My_Resume').trim();
    return name.replace(/[^a-zA-Z0-9_-]+/g, '_') + '_Resume';
  }

  function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function wrapJpegInPdf(jpegBytes, w, h) {
    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let pos = 0;

    function addText(t) {
      const b = enc.encode(t);
      chunks.push(b);
      pos += b.length;
    }

    function addBytes(u8) {
      chunks.push(u8);
      pos += u8.length;
    }

    addText('%PDF-1.4\n');
    offsets.push(pos);
    addText('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    offsets.push(pos);
    addText('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
    offsets.push(pos);
    addText(
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] ' +
        '/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n'
    );
    offsets.push(pos);
    addText(
      `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
    );
    addBytes(jpegBytes);
    addText('\nendstream\nendobj\n');

    const streamCmd = 'q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';
    offsets.push(pos);
    addText(`5 0 obj\n<< /Length ${streamCmd.length} >>\nstream\n${streamCmd}endstream\nendobj\n`);

    const xref = pos;
    addText(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
    for (let i = 1; i < offsets.length; i++) {
      addText(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    }
    addText(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);

    return new Blob(chunks, { type: 'application/pdf' });
  }

  function fallbackTextPdf() {
    const p = state.data.personal;
    const rawLines = [
      p.name || 'Resume',
      p.role || '',
      [p.email, p.phone, p.location, p.link].filter(Boolean).join(' | '),
      '',
      'SUMMARY',
      state.data.summary || '',
      '',
      'EXPERIENCE',
      ...state.data.experience.map((e) => `${e.role} - ${e.company} (${e.date})`),
      '',
      'EDUCATION',
      ...state.data.education.map((ed) => `${ed.degree} - ${ed.school} (${ed.date})`),
      '',
      'SKILLS',
      state.data.skills.join(', ')
    ];

    const cleanLines = rawLines
      .map((l) => l.replace(/[^\x20-\x7E]/g, ' ').replace(/[()\\]/g, '\\$&').slice(0, 90))
      .slice(0, 42);

    let stream = 'BT\n/F1 11 Tf\n48 790 Td\n15 TL\n';
    cleanLines.forEach((l, idx) => {
      stream += idx === 0 ? `(${l}) Tj\n` : `T* (${l}) Tj\n`;
    });
    stream += 'ET';

    const pdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj
4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
5 0 obj << /Length ${stream.length} >> stream
${stream}
endstream endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000229 00000 n 
0000000297 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
${350 + stream.length}
%%EOF`;
    return new Blob([pdf], { type: 'application/pdf' });
  }

  async function downloadPdf() {
    const sheet = document.getElementById('resume-sheet');
    const filename = `${baseFilename()}.pdf`;
    showToast('Creating A4 PDF...');

    try {
      const w = 1240;
      const h = 1754;
      const cloneNode = sheet.cloneNode(true);
      cloneNode.style.position = 'static';
      cloneNode.style.transform = 'none';
      cloneNode.style.margin = '0';
      cloneNode.style.boxShadow = 'none';
      cloneNode.style.width = '210mm';
      cloneNode.style.minHeight = '297mm';

      let cssRules = '';
      for (const s of document.styleSheets) {
        try {
          for (const r of s.cssRules) {
            cssRules += r.cssText + '\n';
          }
        } catch (e) {
          // Ignore cross-origin font stylesheets
        }
      }

      const xhtml = new XMLSerializer().serializeToString(cloneNode);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 794 1123">
        <foreignObject width="100%" height="100%">
          <div xmlns="http://www.w3.org/1999/xhtml">
            <style>${cssRules}</style>
            ${xhtml}
          </div>
        </foreignObject>
      </svg>`;

      const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = url;
      });

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);

      const jpegUrl = canvas.toDataURL('image/jpeg', 0.94);
      const bin = atob(jpegUrl.split(',')[1]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

      saveBlob(wrapJpegInPdf(bytes, w, h), filename);
      showToast(`Downloaded ${filename}`);
    } catch (err) {
      saveBlob(fallbackTextPdf(), filename);
      showToast(`Downloaded ${filename}`);
    }
  }

  function downloadWord() {
    const html = document.getElementById('resume-sheet').innerHTML;
    const filename = `${baseFilename()}.doc`;
    const doc = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><title>${esc(filename)}</title>
      <style>
        body { font-family: Calibri, Arial, sans-serif; color: #182026; line-height: 1.4; }
        h1 { font-size: 20pt; margin: 0 0 4px; }
        h2 { font-size: 11pt; text-transform: uppercase; color: ${state.design.accent}; border-bottom: 1px solid #CBD5E1; padding-bottom: 2px; margin-top: 14px; }
        .r-headline { font-size: 11pt; font-weight: bold; color: ${state.design.accent}; margin-bottom: 6px; }
        .r-contacts { font-size: 9.5pt; color: #475569; margin-bottom: 12px; }
        .r-entry-title { font-weight: bold; }
        .r-entry-sub { color: #475569; font-style: italic; }
        ul { margin: 4px 0 8px 18px; }
      </style></head>
      <body>${html}</body></html>
    `;
    saveBlob(new Blob(['\ufeff', doc], { type: 'application/msword' }), filename);
    showToast(`Downloaded ${filename}`);
  }

  /* ========================================================================
     Boot & Event Listeners
     ======================================================================== */

  function forceCloseAllSections() {
    document.querySelectorAll('details.editor-card').forEach((el) => {
      el.open = false;
      el.removeAttribute('open');
    });
  }

  function init() {
    forceCloseAllSections();
    window.addEventListener('pageshow', forceCloseAllSections);
    bindStaticInputs();
    bindToolbar();

    // Repeater add buttons
    document.getElementById('btn-add-exp').addEventListener('click', () => {
      state.data.experience.push({ role: '', company: '', date: '', location: '', bullets: '' });
      activeExpIdx = state.data.experience.length - 1;
      renderExpList();
      renderResume();
      triggerSave();
    });

    document.getElementById('btn-add-edu').addEventListener('click', () => {
      state.data.education.push({ degree: '', school: '', date: '', location: '' });
      renderEduList();
      renderResume();
      triggerSave();
    });

    document.getElementById('btn-add-cert').addEventListener('click', () => {
      state.data.certifications.push({ name: '', issuer: '', date: '' });
      renderCertList();
      renderResume();
      triggerSave();
    });

    document.getElementById('btn-add-proj').addEventListener('click', () => {
      state.data.projects.push({ name: '', link: '', description: '' });
      renderProjectList();
      renderResume();
      triggerSave();
    });

    // Skills input & suggested pills
    const skillInp = document.getElementById('f-skill-input');
    document.getElementById('btn-add-skill').addEventListener('click', () => {
      addSkill(skillInp.value);
      skillInp.value = '';
      skillInp.focus();
    });

    skillInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addSkill(skillInp.value);
        skillInp.value = '';
      }
    });

    document.querySelectorAll('.suggest-pill').forEach((btn) => {
      btn.addEventListener('click', () => addSkill(btn.dataset.skill));
    });

    // Presets & Clear
    document.getElementById('btn-sample-pro').addEventListener('click', () => {
      state.data = clone(SAMPLES.pro);
      syncAll();
      triggerSave();
      showToast('Loaded Sample: Pro');
    });

    document.getElementById('btn-sample-grad').addEventListener('click', () => {
      state.data = clone(SAMPLES.grad);
      syncAll();
      triggerSave();
      showToast('Loaded Sample: Fresh Grad');
    });

    document.getElementById('btn-clear-all').addEventListener('click', () => {
      state.data = {
        personal: { name: '', role: '', email: '', phone: '', location: '', link: '', photo: '', showPhoto: false },
        summary: '',
        experience: [],
        education: [],
        skills: [],
        certifications: [],
        projects: []
      };
      syncAll();
      triggerSave();
      showToast('All fields cleared');
    });

    // Drawer controls
    document.getElementById('btn-open-helper').addEventListener('click', () => openDrawer());
    document.getElementById('btn-close-helper').addEventListener('click', closeDrawer);
    document.getElementById('helper-backdrop').addEventListener('click', closeDrawer);

    document.querySelectorAll('#helper-cats .cat-pill').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeHelperCat = tab.dataset.cat;
        document.querySelectorAll('#helper-cats .cat-pill').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        renderDrawerItems();
      });
    });

    // Exports & Print
    document.getElementById('btn-download-pdf').addEventListener('click', downloadPdf);
    document.getElementById('btn-download-doc').addEventListener('click', downloadWord);
    document.getElementById('btn-print').addEventListener('click', () => window.print());

    syncAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
