/* ==========================================================================
   Resume Editor — Unified Responsive Live A4 Preview, Scaling & Complete Export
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
    zoom: null
  };

  let state = loadState();
  let activeExpIdx = 0;
  let activeHelperCat = 'tech';
  let saveDebounce = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function normalizeData(raw) {
    const base = clone(SAMPLES.pro);
    const src = raw && typeof raw === 'object' ? raw : {};
    return {
      personal: Object.assign(base.personal, src.personal && typeof src.personal === 'object' ? src.personal : {}),
      summary: typeof src.summary === 'string' ? src.summary : base.summary,
      experience: Array.isArray(src.experience) ? src.experience : base.experience,
      education: Array.isArray(src.education) ? src.education : base.education,
      skills: Array.isArray(src.skills) ? src.skills : base.skills,
      certifications: Array.isArray(src.certifications) ? src.certifications : base.certifications,
      projects: Array.isArray(src.projects) ? src.projects : base.projects
    };
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          data: normalizeData(parsed.data),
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
    }, 200);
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
    el._timer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ========================================================================
     Ensure All Form Values Are Flushed to State Before Export
     ======================================================================== */

  function flushAllInputsToState() {
    const p = state.data.personal;
    const map = [
      ['f-name', 'name'],
      ['f-role', 'role'],
      ['f-email', 'email'],
      ['f-phone', 'phone'],
      ['f-location', 'location'],
      ['f-link', 'link']
    ];
    map.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) p[key] = el.value;
    });

    const showPhotoEl = document.getElementById('toggle-show-photo');
    if (showPhotoEl) p.showPhoto = showPhotoEl.checked;

    const sumEl = document.getElementById('f-summary');
    if (sumEl) state.data.summary = sumEl.value;

    // Commit any typed skill left in the input box
    const skillInp = document.getElementById('f-skill-input');
    if (skillInp && skillInp.value.trim()) {
      addSkill(skillInp.value);
      skillInp.value = '';
    }

    // Sync repeater DOM inputs in case browser autofill skipped 'input' events
    document.querySelectorAll('#experience-list .repeater-box').forEach((box, idx) => {
      if (!state.data.experience[idx]) return;
      box.querySelectorAll('[data-key]').forEach((inp) => {
        state.data.experience[idx][inp.dataset.key] = inp.value;
      });
    });

    document.querySelectorAll('#education-list .repeater-box').forEach((box, idx) => {
      if (!state.data.education[idx]) return;
      box.querySelectorAll('[data-key]').forEach((inp) => {
        state.data.education[idx][inp.dataset.key] = inp.value;
      });
    });

    document.querySelectorAll('#cert-list .repeater-box').forEach((box, idx) => {
      if (!state.data.certifications[idx]) return;
      box.querySelectorAll('[data-key]').forEach((inp) => {
        state.data.certifications[idx][inp.dataset.key] = inp.value;
      });
    });

    document.querySelectorAll('#project-list .repeater-box').forEach((box, idx) => {
      if (!state.data.projects[idx]) return;
      box.querySelectorAll('[data-key]').forEach((inp) => {
        state.data.projects[idx][inp.dataset.key] = inp.value;
      });
    });

    renderResume();
    triggerSave();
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
      const el = document.getElementById(id);
      const handler = (e) => {
        state.data.personal[key] = e.target.value;
        if (key === 'name') updateAvatarThumb();
        renderResume();
        triggerSave();
      };
      el.addEventListener('input', handler);
      el.addEventListener('change', handler);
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

    const sumEl = document.getElementById('f-summary');
    const sumHandler = (e) => {
      state.data.summary = e.target.value;
      updateWordCount();
      renderResume();
      triggerSave();
    };
    sumEl.addEventListener('input', sumHandler);
    sumEl.addEventListener('change', sumHandler);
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
        const handler = (e) => {
          state.data.experience[idx][e.target.dataset.key] = e.target.value;
          activeExpIdx = idx;
          renderResume();
          triggerSave();
        };
        inp.addEventListener('input', handler);
        inp.addEventListener('change', handler);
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
        const handler = (e) => {
          state.data.education[idx][e.target.dataset.key] = e.target.value;
          renderResume();
          triggerSave();
        };
        inp.addEventListener('input', handler);
        inp.addEventListener('change', handler);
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
    const parts = String(val || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!parts.length) return;
    let added = false;
    parts.forEach((clean) => {
      if (!state.data.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
        state.data.skills.push(clean);
        added = true;
      }
    });
    if (added) {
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
        const handler = (e) => {
          state.data.certifications[idx][e.target.dataset.key] = e.target.value;
          renderResume();
          triggerSave();
        };
        inp.addEventListener('input', handler);
        inp.addEventListener('change', handler);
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
        const handler = (e) => {
          state.data.projects[idx][e.target.dataset.key] = e.target.value;
          renderResume();
          triggerSave();
        };
        inp.addEventListener('input', handler);
        inp.addEventListener('change', handler);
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

  function parseBullets(raw) {
    return String(raw || '')
      .split('\n')
      .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
      .filter(Boolean);
  }

  function bulletsToHtml(raw) {
    const items = parseBullets(raw);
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
     Client-Side Multi-Page PDF & Complete Word (.doc) Export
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
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function canvasToJpegBytes(canvas, quality) {
    const jpegUrl = canvas.toDataURL('image/jpeg', quality || 0.94);
    const bin = atob(jpegUrl.split(',')[1]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  // Builds a valid multi-page A4 PDF (595.28 x 841.89 pt per page) from an array of JPEG byte arrays
  function wrapJpegPagesInPdf(pagesBytes, w, h) {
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

    const pageCount = pagesBytes.length;
    const kidsRefs = [];
    for (let i = 0; i < pageCount; i++) {
      kidsRefs.push(`${3 + i * 3} 0 R`);
    }

    addText('%PDF-1.4\n');

    // 1: Catalog
    offsets.push(pos);
    addText('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    // 2: Pages
    offsets.push(pos);
    addText(`2 0 obj\n<< /Type /Pages /Kids [${kidsRefs.join(' ')}] /Count ${pageCount} >>\nendobj\n`);

    const streamCmd = 'q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';

    for (let i = 0; i < pageCount; i++) {
      const pageObj = 3 + i * 3;
      const imgObj = 4 + i * 3;
      const contentObj = 5 + i * 3;
      const jpegBytes = pagesBytes[i];

      // Page Object
      offsets.push(pos);
      addText(
        `${pageObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] ` +
          `/Resources << /XObject << /Im0 ${imgObj} 0 R >> >> /Contents ${contentObj} 0 R >>\nendobj\n`
      );

      // Image XObject
      offsets.push(pos);
      addText(
        `${imgObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} ` +
          `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
      );
      addBytes(jpegBytes);
      addText('\nendstream\nendobj\n');

      // Content Stream
      offsets.push(pos);
      addText(`${contentObj} 0 obj\n<< /Length ${streamCmd.length} >>\nstream\n${streamCmd}endstream\nendobj\n`);
    }

    const xref = pos;
    addText(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
    for (let i = 1; i < offsets.length; i++) {
      addText(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    }
    addText(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);

    return new Blob(chunks, { type: 'application/pdf' });
  }

  // Complete, Taint-Free Multi-Page Canvas Renderer (includes ALL sections, bullets, projects, certs & photos)
  async function renderStructuredPdfPages(w, h) {
    const { data, design } = state;
    const p = data.personal;
    const accent = design.accent || '#2563EB';
    const isSerif = design.font === 'serif';
    const bodyFont = isSerif ? 'Georgia, serif' : 'Arial, Helvetica, sans-serif';
    const headFont = design.font === 'hybrid' || isSerif ? 'Georgia, serif' : 'Arial, Helvetica, sans-serif';

    const marginX = 82;
    const marginTop = 84;
    const marginBottom = 84;
    const maxW = w - marginX * 2;

    const pages = [];
    let canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    let ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    let y = marginTop;

    function newPage() {
      pages.push(canvasToJpegBytes(canvas, 0.94));
      canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      y = marginTop;
    }

    function ensureSpace(neededHeight) {
      if (y + neededHeight > h - marginBottom) {
        newPage();
      }
    }

    function wrapLines(text, maxWidth, fontStr) {
      ctx.font = fontStr;
      const paragraphs = String(text || '').split('\n');
      const result = [];
      paragraphs.forEach((para) => {
        const trimmed = para.trim();
        if (!trimmed) return;
        const words = trimmed.split(/\s+/);
        let line = '';
        words.forEach((word) => {
          const test = line ? `${line} ${word}` : word;
          if (ctx.measureText(test).width > maxWidth && line) {
            result.push(line);
            line = word;
          } else {
            line = test;
          }
        });
        if (line) result.push(line);
      });
      return result;
    }

    function drawWrapped(text, x, maxWidth, lineHeight, fontStr, color) {
      const lines = wrapLines(text, maxWidth, fontStr);
      ctx.font = fontStr;
      ctx.fillStyle = color;
      lines.forEach((line) => {
        ensureSpace(lineHeight);
        ctx.fillText(line, x, y);
        y += lineHeight;
      });
    }

    function drawSectionHeader(title) {
      ensureSpace(64);
      y += 14;
      ctx.font = `bold 21px ${headFont}`;
      ctx.fillStyle = accent;
      ctx.fillText(title.toUpperCase(), marginX, y);
      y += 10;
      ctx.fillStyle = accent;
      ctx.fillRect(marginX, y, maxW, 2.5);
      y += 26;
    }

    // Optional Avatar / Photo on top right
    let headerTextMaxW = maxW;
    if (p.showPhoto !== false) {
      const avatarSize = 112;
      const avatarX = w - marginX - avatarSize;
      const avatarY = y - 10;
      headerTextMaxW = maxW - avatarSize - 24;

      let drewPhoto = false;
      if (p.photo && p.photo.startsWith('data:image/')) {
        try {
          const img = await new Promise((resolve, reject) => {
            const im = new Image();
            im.onload = () => resolve(im);
            im.onerror = reject;
            im.src = p.photo;
          });
          ctx.save();
          ctx.beginPath();
          ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(img, avatarX, avatarY, avatarSize, avatarSize);
          ctx.restore();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
          ctx.stroke();
          drewPhoto = true;
        } catch (e) {
          drewPhoto = false;
        }
      }

      if (!drewPhoto) {
        ctx.fillStyle = '#EFF6FF';
        ctx.beginPath();
        ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.font = `bold 34px ${headFont}`;
        ctx.fillStyle = accent;
        ctx.textAlign = 'center';
        ctx.fillText(getInitials(p.name), avatarX + avatarSize / 2, avatarY + avatarSize / 2 + 12);
        ctx.textAlign = 'left';
      }
    }

    // Header: Accent Bar + Name + Headline + Contacts
    ctx.fillStyle = accent;
    ctx.fillRect(marginX, y - 28, 6, 118);
    const hx = marginX + 20;
    const hMaxW = headerTextMaxW - 20;

    drawWrapped(p.name || 'Your Name', hx, hMaxW, 48, `bold 42px ${headFont}`, '#0F172A');
    if (p.role && p.role.trim()) {
      drawWrapped(p.role.trim(), hx, hMaxW, 30, `bold 23px ${bodyFont}`, accent);
    }
    const contactLine = [p.email, p.phone, p.location, p.link]
      .map((v) => String(v || '').trim())
      .filter(Boolean)
      .join('   •   ');
    if (contactLine) {
      y += 4;
      drawWrapped(contactLine, hx, hMaxW, 25, `18px ${bodyFont}`, '#475569');
    }

    y = Math.max(y + 16, marginTop + 122);

    // 02. Professional Summary
    if (data.summary && data.summary.trim()) {
      drawSectionHeader('Professional Summary');
      drawWrapped(data.summary.trim(), marginX, maxW, 28, `20px ${bodyFont}`, '#334155');
      y += 8;
    }

    // 03. Work Experience
    if (data.experience.length) {
      drawSectionHeader('Work Experience');
      data.experience.forEach((exp) => {
        ensureSpace(75);
        const title = exp.role || 'Role Title';
        const dateStr = String(exp.date || '').trim();
        const startY = y;

        ctx.font = `bold 21px ${bodyFont}`;
        const dateW = dateStr ? ctx.measureText(dateStr).width + 20 : 0;
        drawWrapped(title, marginX, maxW - dateW, 28, `bold 21px ${bodyFont}`, '#0F172A');

        if (dateStr) {
          ctx.font = `600 18px ${bodyFont}`;
          ctx.fillStyle = '#64748B';
          ctx.textAlign = 'right';
          ctx.fillText(dateStr, w - marginX, startY);
          ctx.textAlign = 'left';
        }

        const sub = [exp.company, exp.location].map((v) => String(v || '').trim()).filter(Boolean).join(' • ');
        if (sub) {
          drawWrapped(sub, marginX, maxW, 26, `italic 19px ${bodyFont}`, '#475569');
        }

        const bullets = parseBullets(exp.bullets);
        bullets.forEach((b) => {
          ensureSpace(28);
          ctx.font = `20px ${bodyFont}`;
          ctx.fillStyle = accent;
          ctx.fillText('•', marginX + 8, y);
          drawWrapped(b, marginX + 28, maxW - 28, 27, `20px ${bodyFont}`, '#334155');
        });
        y += 12;
      });
    }

    // 04. Education
    if (data.education.length) {
      drawSectionHeader('Education');
      data.education.forEach((ed) => {
        ensureSpace(60);
        const deg = ed.degree || 'Degree';
        const dateStr = String(ed.date || '').trim();
        const startY = y;

        ctx.font = `bold 21px ${bodyFont}`;
        const dateW = dateStr ? ctx.measureText(dateStr).width + 20 : 0;
        drawWrapped(deg, marginX, maxW - dateW, 28, `bold 21px ${bodyFont}`, '#0F172A');

        if (dateStr) {
          ctx.font = `600 18px ${bodyFont}`;
          ctx.fillStyle = '#64748B';
          ctx.textAlign = 'right';
          ctx.fillText(dateStr, w - marginX, startY);
          ctx.textAlign = 'left';
        }

        const sub = [ed.school, ed.location].map((v) => String(v || '').trim()).filter(Boolean).join(' • ');
        if (sub) {
          drawWrapped(sub, marginX, maxW, 26, `19px ${bodyFont}`, '#475569');
        }
        y += 10;
      });
    }

    // 05. Core Skills
    if (data.skills.length) {
      drawSectionHeader('Core Skills & Tools');
      const skillsText = data.skills.map((s) => String(s || '').trim()).filter(Boolean).join('   •   ');
      drawWrapped(skillsText, marginX, maxW, 28, `600 19.5px ${bodyFont}`, '#1E293B');
      y += 8;
    }

    // 06. Certifications & Awards
    if (data.certifications.length) {
      drawSectionHeader('Certifications & Awards');
      data.certifications.forEach((c) => {
        ensureSpace(55);
        const cName = c.name || 'Certification';
        const dateStr = String(c.date || '').trim();
        const startY = y;

        ctx.font = `bold 20.5px ${bodyFont}`;
        const dateW = dateStr ? ctx.measureText(dateStr).width + 20 : 0;
        drawWrapped(cName, marginX, maxW - dateW, 27, `bold 20.5px ${bodyFont}`, '#0F172A');

        if (dateStr) {
          ctx.font = `600 18px ${bodyFont}`;
          ctx.fillStyle = '#64748B';
          ctx.textAlign = 'right';
          ctx.fillText(dateStr, w - marginX, startY);
          ctx.textAlign = 'left';
        }

        if (c.issuer && c.issuer.trim()) {
          drawWrapped(c.issuer.trim(), marginX, maxW, 25, `19px ${bodyFont}`, '#475569');
        }
        y += 8;
      });
    }

    // 07. Projects & Portfolio
    if (data.projects.length) {
      drawSectionHeader('Projects & Portfolio');
      data.projects.forEach((pr) => {
        ensureSpace(65);
        const prName = pr.name || 'Project';
        const linkStr = String(pr.link || '').trim();
        const startY = y;

        ctx.font = `bold 20.5px ${bodyFont}`;
        const linkW = linkStr ? Math.min(280, ctx.measureText(linkStr).width + 20) : 0;
        drawWrapped(prName, marginX, maxW - linkW, 27, `bold 20.5px ${bodyFont}`, '#0F172A');

        if (linkStr) {
          ctx.font = `600 17px ${bodyFont}`;
          ctx.fillStyle = accent;
          ctx.textAlign = 'right';
          ctx.fillText(linkStr, w - marginX, startY);
          ctx.textAlign = 'left';
        }

        if (pr.description && pr.description.trim()) {
          drawWrapped(pr.description.trim(), marginX, maxW, 26, `19.5px ${bodyFont}`, '#334155');
        }
        y += 10;
      });
    }

    pages.push(canvasToJpegBytes(canvas, 0.94));
    return pages;
  }

  async function downloadPdf() {
    flushAllInputsToState();
    const sheet = document.getElementById('resume-sheet');
    const filename = `${baseFilename()}.pdf`;
    showToast('Generating complete A4 PDF...');

    const pageW = 1240;
    const pageH = 1754;

    try {
      // Measure true multi-page height of the rendered resume at exact 794px A4 width
      const measureHost = document.createElement('div');
      measureHost.style.cssText = 'position:fixed;left:-99999px;top:0;width:794px;visibility:hidden;pointer-events:none;';
      const cloneNode = sheet.cloneNode(true);
      cloneNode.style.position = 'static';
      cloneNode.style.transform = 'none';
      cloneNode.style.margin = '0';
      cloneNode.style.boxShadow = 'none';
      cloneNode.style.width = '794px';
      cloneNode.style.height = 'auto';
      cloneNode.style.minHeight = '1123px';
      measureHost.appendChild(cloneNode);
      document.body.appendChild(measureHost);

      const fullHeightPx = Math.max(A4_HEIGHT_PX, Math.ceil(cloneNode.scrollHeight));
      const pageCount = Math.max(1, Math.ceil(fullHeightPx / A4_HEIGHT_PX));
      cloneNode.style.minHeight = `${pageCount * A4_HEIGHT_PX}px`;
      measureHost.remove();

      let cssRules = '';
      for (const s of document.styleSheets) {
        try {
          for (const r of s.cssRules) {
            cssRules += r.cssText + '\n';
          }
        } catch (e) {
          // Skip cross-origin font stylesheet
        }
      }

      const xhtml = new XMLSerializer().serializeToString(cloneNode);
      const totalSvgH = pageCount * pageH;
      const totalViewH = pageCount * A4_HEIGHT_PX;

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${pageW}" height="${totalSvgH}" viewBox="0 0 ${A4_WIDTH_PX} ${totalViewH}">
        <foreignObject width="100%" height="100%">
          <div xmlns="http://www.w3.org/1999/xhtml" style="width:${A4_WIDTH_PX}px;min-height:${totalViewH}px;background:#FFFFFF;">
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

      const fullCanvas = document.createElement('canvas');
      fullCanvas.width = pageW;
      fullCanvas.height = totalSvgH;
      const fullCtx = fullCanvas.getContext('2d');
      fullCtx.fillStyle = '#FFFFFF';
      fullCtx.fillRect(0, 0, pageW, totalSvgH);
      fullCtx.drawImage(img, 0, 0, pageW, totalSvgH);
      URL.revokeObjectURL(url);

      // Slice full canvas into individual A4 pages
      const pagesBytes = [];
      for (let i = 0; i < pageCount; i++) {
        const pageCanvas = document.createElement('canvas');
        pageCanvas.width = pageW;
        pageCanvas.height = pageH;
        const pCtx = pageCanvas.getContext('2d');
        pCtx.fillStyle = '#FFFFFF';
        pCtx.fillRect(0, 0, pageW, pageH);
        pCtx.drawImage(fullCanvas, 0, i * pageH, pageW, pageH, 0, 0, pageW, pageH);
        pagesBytes.push(canvasToJpegBytes(pageCanvas, 0.94));
      }

      saveBlob(wrapJpegPagesInPdf(pagesBytes, pageW, pageH), filename);
      showToast(`Downloaded ${filename} (${pageCount} page${pageCount > 1 ? 's' : ''})`);
    } catch (err) {
      // Taint-free complete multi-page structured fallback
      const fallbackPages = await renderStructuredPdfPages(pageW, pageH);
      saveBlob(wrapJpegPagesInPdf(fallbackPages, pageW, pageH), filename);
      showToast(`Downloaded ${filename}`);
    }
  }

  function downloadWord() {
    flushAllInputsToState();
    const { data, design } = state;
    const p = data.personal;
    const accent = design.accent || '#2563EB';
    const fontStack = design.font === 'serif' ? 'Georgia, "Times New Roman", serif' : 'Calibri, Arial, sans-serif';
    const filename = `${baseFilename()}.doc`;

    const contacts = [p.email, p.phone, p.location, p.link]
      .map((v) => String(v || '').trim())
      .filter(Boolean)
      .map((v) => esc(v))
      .join(' &nbsp;&bull;&nbsp; ');

    const avatarBlock =
      p.showPhoto !== false && p.photo
        ? `<img src="${p.photo}" width="72" height="72" style="width:72px;height:72px;border-radius:36px;object-fit:cover;border:2px solid ${accent};" alt="${esc(p.name)}" />`
        : '';

    const summarySection =
      data.summary && data.summary.trim()
        ? `<h2>Professional Summary</h2>
           <p class="body-p">${esc(data.summary.trim()).replace(/\n/g, '<br/>')}</p>`
        : '';

    const expSection = data.experience.length
      ? `<h2>Work Experience</h2>
         ${data.experience
           .map((e) => {
             const bullets = parseBullets(e.bullets);
             const sub = [e.company, e.location].map((v) => String(v || '').trim()).filter(Boolean).join(' &bull; ');
             return `
               <table class="entry-table" width="100%" cellspacing="0" cellpadding="0">
                 <tr>
                   <td class="entry-title">${esc(e.role || 'Role Title')}</td>
                   <td class="entry-date" align="right">${esc(e.date || '')}</td>
                 </tr>
               </table>
               ${sub ? `<div class="entry-sub">${esc(sub)}</div>` : ''}
               ${bullets.length ? `<ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
             `;
           })
           .join('')}`
      : '';

    const eduSection = data.education.length
      ? `<h2>Education</h2>
         ${data.education
           .map((ed) => {
             const sub = [ed.school, ed.location].map((v) => String(v || '').trim()).filter(Boolean).join(' &bull; ');
             return `
               <table class="entry-table" width="100%" cellspacing="0" cellpadding="0">
                 <tr>
                   <td class="entry-title">${esc(ed.degree || 'Degree')}</td>
                   <td class="entry-date" align="right">${esc(ed.date || '')}</td>
                 </tr>
               </table>
               ${sub ? `<div class="entry-sub">${esc(sub)}</div>` : ''}
             `;
           })
           .join('')}`
      : '';

    const skillsSection = data.skills.length
      ? `<h2>Core Skills &amp; Tools</h2>
         <p class="body-p">${data.skills.map((s) => esc(s)).join(' &nbsp;&bull;&nbsp; ')}</p>`
      : '';

    const certSection = data.certifications.length
      ? `<h2>Certifications &amp; Awards</h2>
         ${data.certifications
           .map(
             (c) => `
             <table class="entry-table" width="100%" cellspacing="0" cellpadding="0">
               <tr>
                 <td class="entry-title">${esc(c.name)}</td>
                 <td class="entry-date" align="right">${esc(c.date)}</td>
               </tr>
             </table>
             ${c.issuer ? `<div class="entry-sub">${esc(c.issuer)}</div>` : ''}
           `
           )
           .join('')}`
      : '';

    const projSection = data.projects.length
      ? `<h2>Projects &amp; Portfolio</h2>
         ${data.projects
           .map(
             (pr) => `
             <table class="entry-table" width="100%" cellspacing="0" cellpadding="0">
               <tr>
                 <td class="entry-title">${esc(pr.name)}</td>
                 <td class="entry-date" align="right">${esc(pr.link)}</td>
               </tr>
             </table>
             ${pr.description ? `<p class="body-p">${esc(pr.description).replace(/\n/g, '<br/>')}</p>` : ''}
           `
           )
           .join('')}`
      : '';

    const bodyContent =
      design.template === 'executive'
        ? `<table width="100%" cellspacing="0" cellpadding="14" style="border-collapse:collapse;">
             <tr valign="top">
               <td width="33%" style="background:#F8FAFC;border-right:1px solid #CBD5E1;">
                 ${avatarBlock ? `<div style="margin-bottom:10px;">${avatarBlock}</div>` : ''}
                 <h1 style="font-size:18pt;">${esc(p.name || 'Your Name')}</h1>
                 <div class="headline">${esc(p.role || 'Target Role')}</div>
                 <h2>Contact</h2>
                 <div class="contacts">${[p.email, p.phone, p.location, p.link].filter(Boolean).map((v) => esc(v)).join('<br/>')}</div>
                 ${skillsSection}
                 ${certSection}
               </td>
               <td width="67%">
                 ${summarySection}
                 ${expSection}
                 ${eduSection}
                 ${projSection}
               </td>
             </tr>
           </table>`
        : `<table width="100%" cellspacing="0" cellpadding="0" style="border-bottom:2px solid ${accent};padding-bottom:10px;margin-bottom:12px;">
             <tr valign="middle">
               <td>
                 <h1>${esc(p.name || 'Your Name')}</h1>
                 <div class="headline">${esc(p.role || 'Target Role')}</div>
                 <div class="contacts">${contacts}</div>
               </td>
               ${avatarBlock ? `<td align="right" width="84">${avatarBlock}</td>` : ''}
             </tr>
           </table>
           ${summarySection}
           ${expSection}
           ${eduSection}
           ${skillsSection}
           ${projSection}
           ${certSection}`;

    const doc = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><title>${esc(filename)}</title>
      <style>
        @page { size: A4 portrait; margin: 14mm 16mm; }
        body { font-family: ${fontStack}; font-size: 10.5pt; color: #182026; line-height: 1.42; margin: 0; }
        h1 { font-size: 21pt; margin: 0 0 3px; color: #0F172A; }
        h2 { font-size: 10.5pt; text-transform: uppercase; letter-spacing: 0.06em; color: ${accent}; border-bottom: 1.5px solid ${accent}; padding-bottom: 2px; margin: 14px 0 6px; }
        .headline { font-size: 11.5pt; font-weight: bold; color: ${accent}; margin-bottom: 6px; }
        .contacts { font-size: 9.5pt; color: #475569; }
        .body-p { margin: 0 0 8px; color: #334155; }
        .entry-table { margin-top: 6px; border-collapse: collapse; }
        .entry-title { font-weight: bold; font-size: 10.5pt; color: #0F172A; }
        .entry-date { font-size: 9.2pt; font-weight: bold; color: #64748B; white-space: nowrap; }
        .entry-sub { color: #475569; font-style: italic; font-size: 9.8pt; margin-bottom: 3px; }
        ul { margin: 3px 0 8px 18px; padding: 0; }
        li { margin-bottom: 2.5px; color: #334155; }
      </style></head>
      <body>${bodyContent}</body></html>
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
    document.getElementById('btn-print').addEventListener('click', () => {
      flushAllInputsToState();
      window.print();
    });

    syncAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
