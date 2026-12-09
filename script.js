/* ==========================================================================
   Resume Editor — Application Logic, Live A4 Preview & File Export
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'resume_editor_state_v1';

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
        role: 'Junior Frontend Developer & CS Graduate',
        email: 'marco.villanueva@email.com',
        phone: '+63 928 410 9932',
        location: 'Biñan, Laguna',
        link: 'github.com/marcovillanueva',
        photo: '',
        showPhoto: true
      },
      summary:
        'Detail-oriented Computer Science graduate (Cum Laude) with hands-on internship experience building responsive web applications using HTML, CSS, JavaScript, and React. Eager to contribute clean, accessible frontend code and collaborative problem-solving to an engineering team.',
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
          name: 'CampusQueue — Smart Registrar Booking Web App',
          link: 'github.com/marcovillanueva/campusqueue',
          description:
            'Capstone web application that digitized student document requests and reduced peak registrar waiting lines by 45%.'
        }
      ]
    }
  };

  const HELPER_DATA = {
    tech: {
      verbs: ['Architected', 'Engineered', 'Optimized', 'Automated', 'Refactored', 'Deployed', 'Integrated', 'Reduced'],
      bullets: [
        'Engineered responsive web interfaces using semantic HTML5, modern CSS, and vanilla JavaScript, improving mobile usability scores by 25%.',
        'Optimized client-side rendering and asset bundling, cutting initial page load times by 40% across desktop and mobile browsers.',
        'Integrated RESTful APIs with robust error handling and local caching to ensure seamless offline-ready user workflows.',
        'Collaborated with cross-functional designers and QA engineers to ship accessible, WCAG-compliant features on schedule.'
      ]
    },
    admin: {
      verbs: ['Streamlined', 'Coordinated', 'Audited', 'Standardized', 'Maintained', 'Scheduled', 'Reconciled', 'Supervised'],
      bullets: [
        'Streamlined digital filing and document tracking workflows, reducing record retrieval time by 35% for a 30-person department.',
        'Coordinated executive calendars, vendor contracts, and weekly operational reports with 100% on-time accuracy.',
        'Reconciled monthly expense logs and procurement invoices in Excel, identifying recurring cost savings of 12%.'
      ]
    },
    grad: {
      verbs: ['Assisted', 'Collaborated', 'Developed', 'Researched', 'Presented', 'Organized', 'Supported', 'Executed'],
      bullets: [
        'Collaborated with a 4-member capstone team to design, test, and present a full-featured web solution to faculty and industry panelists.',
        'Assisted senior staff during 400+ hours of internship training by documenting workflows, resolving tickets, and testing updates.',
        'Organized student workshops and digital resource guides attended by 150+ peers.'
      ]
    },
    service: {
      verbs: ['Resolved', 'Exceeded', 'Cultivated', 'Onboarded', 'Retained', 'Generated', 'Guided', 'Elevated'],
      bullets: [
        'Resolved an average of 45+ daily customer inquiries via chat and email while maintaining a 98% satisfaction rating.',
        'Exceeded quarterly client retention targets by 18% through proactive onboarding check-ins and tailored product walkthroughs.',
        'Authored 20+ self-service help center articles that reduced repetitive support tickets by 22%.'
      ]
    }
  };

  const DEFAULT_DESIGN = {
    template: 'ats',
    accent: '#2563EB',
    font: 'sans',
    density: 'standard',
    zoom: 0.85
  };

  let state = loadState();
  let activeExpIndex = 0;
  let activeHelperCategory = 'tech';
  let saveTimer = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          data: Object.assign(clone(SAMPLES.pro), parsed.data || {}),
          design: Object.assign(clone(DEFAULT_DESIGN), parsed.design || {})
        };
      }
    } catch (e) {
      // Ignore storage errors
    }
    return {
      data: clone(SAMPLES.pro),
      design: clone(DEFAULT_DESIGN)
    };
  }

  function scheduleSave() {
    const badge = document.getElementById('save-status');
    if (badge) badge.textContent = 'Saving...';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        if (badge) badge.textContent = 'Saved locally';
      } catch (e) {
        if (badge) badge.textContent = 'Local preview';
      }
    }, 250);
  }

  function escapeHtml(str) {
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

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ========================================================================
     Bind Static Form Inputs
     ======================================================================== */

  function syncFormFromState() {
    const p = state.data.personal;
    document.getElementById('f-name').value = p.name || '';
    document.getElementById('f-role').value = p.role || '';
    document.getElementById('f-email').value = p.email || '';
    document.getElementById('f-phone').value = p.phone || '';
    document.getElementById('f-location').value = p.location || '';
    document.getElementById('f-link').value = p.link || '';
    document.getElementById('toggle-show-photo').checked = p.showPhoto !== false;
    document.getElementById('f-summary').value = state.data.summary || '';

    updatePhotoThumb();
    updateSummaryCounter();
    renderExperienceEditor();
    renderEducationEditor();
    renderSkillsEditor();
    renderCertEditor();
    renderProjectEditor();
    syncDesignControls();
    renderResumeSheet();
  }

  function updatePhotoThumb() {
    const p = state.data.personal;
    const img = document.getElementById('editor-photo-img');
    const init = document.getElementById('editor-photo-initials');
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

  function updateSummaryCounter() {
    const text = (state.data.summary || '').trim();
    const words = text ? text.split(/\s+/).length : 0;
    document.getElementById('summary-counter').textContent = `${words} words • ${text.length} chars`;
  }

  function bindPersonalInputs() {
    const map = [
      ['f-name', 'name'],
      ['f-role', 'role'],
      ['f-email', 'email'],
      ['f-phone', 'phone'],
      ['f-location', 'location'],
      ['f-link', 'link']
    ];
    map.forEach(([id, key]) => {
      document.getElementById(id).addEventListener('input', (e) => {
        state.data.personal[key] = e.target.value;
        if (key === 'name') updatePhotoThumb();
        renderResumeSheet();
        scheduleSave();
      });
    });

    document.getElementById('toggle-show-photo').addEventListener('change', (e) => {
      state.data.personal.showPhoto = e.target.checked;
      renderResumeSheet();
      scheduleSave();
    });

    document.getElementById('input-photo').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.data.personal.photo = reader.result;
        state.data.personal.showPhoto = true;
        document.getElementById('toggle-show-photo').checked = true;
        updatePhotoThumb();
        renderResumeSheet();
        scheduleSave();
        showToast('Photo added to resume');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('btn-remove-photo').addEventListener('click', () => {
      state.data.personal.photo = '';
      document.getElementById('input-photo').value = '';
      updatePhotoThumb();
      renderResumeSheet();
      scheduleSave();
      showToast('Photo removed');
    });

    document.getElementById('f-summary').addEventListener('input', (e) => {
      state.data.summary = e.target.value;
      updateSummaryCounter();
      renderResumeSheet();
      scheduleSave();
    });
  }

  /* ========================================================================
     Dynamic Repeaters (Experience, Education, Certifications, Projects)
     ======================================================================== */

  function moveItem(arr, index, dir) {
    const target = index + dir;
    if (target < 0 || target >= arr.length) return;
    const temp = arr[index];
    arr[index] = arr[target];
    arr[target] = temp;
  }

  function renderExperienceEditor() {
    const container = document.getElementById('experience-list');
    container.innerHTML = '';
    state.data.experience.forEach((item, idx) => {
      const el = document.createElement('div');
      el.className = 'repeater-item';
      el.innerHTML = `
        <div class="repeater-bar">
          <span class="repeater-badge">Role #${idx + 1}</span>
          <div class="repeater-controls">
            <button type="button" class="mini-btn bullet-trigger" data-action="bullets" title="Insert Smart Bullets">+ Bullets</button>
            <button type="button" class="mini-btn" data-action="up" title="Move Up">&uarr;</button>
            <button type="button" class="mini-btn" data-action="down" title="Move Down">&darr;</button>
            <button type="button" class="mini-btn del-btn" data-action="del" title="Remove">Remove</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label>Job Title / Role</label>
            <input type="text" data-field="role" value="${escapeHtml(item.role)}" placeholder="e.g., Software Developer" />
          </div>
          <div class="field">
            <label>Company / Organization</label>
            <input type="text" data-field="company" value="${escapeHtml(item.company)}" placeholder="e.g., Acme Corp" />
          </div>
          <div class="field">
            <label>Date Range</label>
            <input type="text" data-field="date" value="${escapeHtml(item.date)}" placeholder="2023 – Present" />
          </div>
          <div class="field">
            <label>Location</label>
            <input type="text" data-field="location" value="${escapeHtml(item.location)}" placeholder="Manila, PH" />
          </div>
          <div class="field span-2">
            <label>Key Achievements (one bullet per line)</label>
            <textarea rows="3" data-field="bullets" placeholder="Action verb + task + measurable result...">${escapeHtml(item.bullets)}</textarea>
          </div>
        </div>
      `;

      el.querySelectorAll('[data-field]').forEach((input) => {
        input.addEventListener('input', (e) => {
          state.data.experience[idx][e.target.dataset.field] = e.target.value;
          activeExpIndex = idx;
          renderResumeSheet();
          scheduleSave();
        });
      });

      el.querySelectorAll('[data-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.action;
          if (act === 'bullets') {
            openHelperDrawer(idx);
          } else if (act === 'up') {
            moveItem(state.data.experience, idx, -1);
            renderExperienceEditor();
            renderResumeSheet();
            scheduleSave();
          } else if (act === 'down') {
            moveItem(state.data.experience, idx, 1);
            renderExperienceEditor();
            renderResumeSheet();
            scheduleSave();
          } else if (act === 'del') {
            state.data.experience.splice(idx, 1);
            renderExperienceEditor();
            renderResumeSheet();
            scheduleSave();
          }
        });
      });

      container.appendChild(el);
    });
  }

  function renderEducationEditor() {
    const container = document.getElementById('education-list');
    container.innerHTML = '';
    state.data.education.forEach((item, idx) => {
      const el = document.createElement('div');
      el.className = 'repeater-item';
      el.innerHTML = `
        <div class="repeater-bar">
          <span class="repeater-badge">Education #${idx + 1}</span>
          <div class="repeater-controls">
            <button type="button" class="mini-btn" data-action="up">&uarr;</button>
            <button type="button" class="mini-btn" data-action="down">&darr;</button>
            <button type="button" class="mini-btn del-btn" data-action="del">Remove</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label>Degree / Program</label>
            <input type="text" data-field="degree" value="${escapeHtml(item.degree)}" placeholder="B.S. in Information Technology" />
          </div>
          <div class="field">
            <label>School / University</label>
            <input type="text" data-field="school" value="${escapeHtml(item.school)}" placeholder="University Name" />
          </div>
          <div class="field">
            <label>Graduation Year / Dates</label>
            <input type="text" data-field="date" value="${escapeHtml(item.date)}" placeholder="2020 – 2024" />
          </div>
          <div class="field">
            <label>Location</label>
            <input type="text" data-field="location" value="${escapeHtml(item.location)}" placeholder="City, Country" />
          </div>
        </div>
      `;

      el.querySelectorAll('[data-field]').forEach((input) => {
        input.addEventListener('input', (e) => {
          state.data.education[idx][e.target.dataset.field] = e.target.value;
          renderResumeSheet();
          scheduleSave();
        });
      });

      el.querySelectorAll('[data-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.action;
          if (act === 'up') moveItem(state.data.education, idx, -1);
          if (act === 'down') moveItem(state.data.education, idx, 1);
          if (act === 'del') state.data.education.splice(idx, 1);
          renderEducationEditor();
          renderResumeSheet();
          scheduleSave();
        });
      });

      container.appendChild(el);
    });
  }

  function renderSkillsEditor() {
    const wrap = document.getElementById('skills-tags');
    wrap.innerHTML = '';
    state.data.skills.forEach((skill, idx) => {
      const chip = document.createElement('span');
      chip.className = 'skill-chip';
      chip.innerHTML = `${escapeHtml(skill)} <button type="button" aria-label="Remove ${escapeHtml(skill)}">&times;</button>`;
      chip.querySelector('button').addEventListener('click', () => {
        state.data.skills.splice(idx, 1);
        renderSkillsEditor();
        renderResumeSheet();
        scheduleSave();
      });
      wrap.appendChild(chip);
    });
  }

  function addSkill(value) {
    const clean = String(value || '').trim();
    if (!clean) return;
    if (!state.data.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      state.data.skills.push(clean);
      renderSkillsEditor();
      renderResumeSheet();
      scheduleSave();
    }
  }

  function renderCertEditor() {
    const container = document.getElementById('cert-list');
    container.innerHTML = '';
    state.data.certifications.forEach((item, idx) => {
      const el = document.createElement('div');
      el.className = 'repeater-item';
      el.innerHTML = `
        <div class="repeater-bar">
          <span class="repeater-badge">Credential #${idx + 1}</span>
          <div class="repeater-controls">
            <button type="button" class="mini-btn del-btn" data-action="del">Remove</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field span-2">
            <label>Certification or Award Title</label>
            <input type="text" data-field="name" value="${escapeHtml(item.name)}" placeholder="e.g., AWS Certified Cloud Practitioner" />
          </div>
          <div class="field">
            <label>Issuing Organization</label>
            <input type="text" data-field="issuer" value="${escapeHtml(item.issuer)}" placeholder="Amazon Web Services" />
          </div>
          <div class="field">
            <label>Year</label>
            <input type="text" data-field="date" value="${escapeHtml(item.date)}" placeholder="2025" />
          </div>
        </div>
      `;
      el.querySelectorAll('[data-field]').forEach((input) => {
        input.addEventListener('input', (e) => {
          state.data.certifications[idx][e.target.dataset.field] = e.target.value;
          renderResumeSheet();
          scheduleSave();
        });
      });
      el.querySelector('[data-action="del"]').addEventListener('click', () => {
        state.data.certifications.splice(idx, 1);
        renderCertEditor();
        renderResumeSheet();
        scheduleSave();
      });
      container.appendChild(el);
    });
  }

  function renderProjectEditor() {
    const container = document.getElementById('project-list');
    container.innerHTML = '';
    state.data.projects.forEach((item, idx) => {
      const el = document.createElement('div');
      el.className = 'repeater-item';
      el.innerHTML = `
        <div class="repeater-bar">
          <span class="repeater-badge">Project #${idx + 1}</span>
          <div class="repeater-controls">
            <button type="button" class="mini-btn del-btn" data-action="del">Remove</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label>Project Name</label>
            <input type="text" data-field="name" value="${escapeHtml(item.name)}" placeholder="Project Title" />
          </div>
          <div class="field">
            <label>Link / Tech Stack</label>
            <input type="text" data-field="link" value="${escapeHtml(item.link)}" placeholder="github.com/user/project" />
          </div>
          <div class="field span-2">
            <label>Description &amp; Impact</label>
            <textarea rows="2" data-field="description" placeholder="Brief summary of what you built and the outcome...">${escapeHtml(item.description)}</textarea>
          </div>
        </div>
      `;
      el.querySelectorAll('[data-field]').forEach((input) => {
        input.addEventListener('input', (e) => {
          state.data.projects[idx][e.target.dataset.field] = e.target.value;
          renderResumeSheet();
          scheduleSave();
        });
      });
      el.querySelector('[data-action="del"]').addEventListener('click', () => {
        state.data.projects.splice(idx, 1);
        renderProjectEditor();
        renderResumeSheet();
        scheduleSave();
      });
      container.appendChild(el);
    });
  }

  /* ========================================================================
     Live A4 Resume Sheet Renderer
     ======================================================================== */

  function renderBulletsHtml(rawText) {
    const lines = String(rawText || '')
      .split('\n')
      .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
      .filter(Boolean);
    if (!lines.length) return '';
    return `<ul class="r-bullets">${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`;
  }

  function renderAvatarHtml(p) {
    if (p.showPhoto === false) return '';
    if (p.photo) {
      return `<img class="r-avatar" src="${p.photo}" alt="${escapeHtml(p.name)}" />`;
    }
    return `<div class="r-avatar-initials">${escapeHtml(getInitials(p.name))}</div>`;
  }

  function renderResumeSheet() {
    const sheet = document.getElementById('resume-sheet');
    const { data, design } = state;
    const p = data.personal;

    sheet.className = `resume-sheet template-${design.template} font-${design.font} density-${design.density}`;
    sheet.style.setProperty('--accent', design.accent);

    const contacts = [p.email, p.phone, p.location, p.link]
      .filter((v) => v && v.trim())
      .map((v) => `<span class="r-contact-item">${escapeHtml(v.trim())}</span>`)
      .join('');

    const summarySection = data.summary && data.summary.trim()
      ? `<section class="r-section">
           <h2 class="r-sec-title">Professional Summary</h2>
           <p class="r-summary">${escapeHtml(data.summary.trim())}</p>
         </section>`
      : '';

    const expSection = data.experience.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Work Experience</h2>
           ${data.experience
             .map(
               (e) => `
             <div class="r-entry">
               <div class="r-entry-top">
                 <span class="r-entry-title">${escapeHtml(e.role || 'Role Title')}</span>
                 <span class="r-entry-date">${escapeHtml(e.date || '')}</span>
               </div>
               <div class="r-entry-sub">${escapeHtml([e.company, e.location].filter(Boolean).join(' • '))}</div>
               ${renderBulletsHtml(e.bullets)}
             </div>`
             )
             .join('')}
         </section>`
      : '';

    const eduSection = data.education.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Education</h2>
           ${data.education
             .map(
               (ed) => `
             <div class="r-entry">
               <div class="r-entry-top">
                 <span class="r-entry-title">${escapeHtml(ed.degree || 'Degree')}</span>
                 <span class="r-entry-date">${escapeHtml(ed.date || '')}</span>
               </div>
               <div class="r-entry-sub">${escapeHtml([ed.school, ed.location].filter(Boolean).join(' • '))}</div>
             </div>`
             )
             .join('')}
         </section>`
      : '';

    const skillsSection = data.skills.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Core Skills</h2>
           <div class="r-skills-list">
             ${data.skills.map((s) => `<span class="r-skill-pill">${escapeHtml(s)}</span>`).join('')}
           </div>
         </section>`
      : '';

    const certSection = data.certifications.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Certifications &amp; Awards</h2>
           ${data.certifications
             .map(
               (c) => `
             <div class="r-entry">
               <div class="r-entry-top">
                 <span class="r-entry-title">${escapeHtml(c.name)}</span>
                 <span class="r-entry-date">${escapeHtml(c.date)}</span>
               </div>
               <div class="r-entry-sub">${escapeHtml(c.issuer)}</div>
             </div>`
             )
             .join('')}
         </section>`
      : '';

    const projSection = data.projects.length
      ? `<section class="r-section">
           <h2 class="r-sec-title">Projects</h2>
           ${data.projects
             .map(
               (pr) => `
             <div class="r-entry">
               <div class="r-entry-top">
                 <span class="r-entry-title">${escapeHtml(pr.name)}</span>
                 <span class="r-entry-date">${escapeHtml(pr.link)}</span>
               </div>
               <p class="r-summary">${escapeHtml(pr.description)}</p>
             </div>`
             )
             .join('')}
         </section>`
      : '';

    if (design.template === 'executive') {
      sheet.innerHTML = `
        <aside class="exec-sidebar">
          ${renderAvatarHtml(p)}
          <div>
            <h1 class="r-name" style="font-size:18pt;">${escapeHtml(p.name || 'Your Name')}</h1>
            <div class="r-headline">${escapeHtml(p.role || 'Target Role')}</div>
          </div>
          <section class="r-section">
            <h2 class="r-sec-title">Contact</h2>
            <div class="r-contact-line">${contacts}</div>
          </section>
          ${skillsSection}
          ${certSection}
        </aside>
        <div class="exec-main">
          ${summarySection}
          ${expSection}
          ${eduSection}
          ${projSection}
        </div>
      `;
    } else {
      sheet.innerHTML = `
        <header class="r-header">
          <div class="r-header-main">
            <h1 class="r-name">${escapeHtml(p.name || 'Your Name')}</h1>
            <div class="r-headline">${escapeHtml(p.role || 'Target Role')}</div>
            <div class="r-contact-line">${contacts}</div>
          </div>
          ${renderAvatarHtml(p)}
        </header>
        ${summarySection}
        ${expSection}
        ${eduSection}
        ${skillsSection}
        ${projSection}
        ${certSection}
      `;
    }
  }

  /* ========================================================================
     Design Toolbar & Zoom Controls
     ======================================================================== */

  function syncDesignControls() {
    const d = state.design;
    document.getElementById('sel-template').value = d.template;
    document.getElementById('sel-font').value = d.font;
    document.getElementById('sel-density').value = d.density;

    document.querySelectorAll('#accent-swatches .swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.color === d.accent);
    });

    applyZoom();
  }

  function applyZoom() {
    const wrapper = document.getElementById('zoom-wrapper');
    const z = state.design.zoom || 0.85;
    wrapper.style.transform = `scale(${z})`;
    document.getElementById('zoom-label').textContent = `${Math.round(z * 100)}%`;
  }

  function bindDesignToolbar() {
    document.getElementById('sel-template').addEventListener('change', (e) => {
      state.design.template = e.target.value;
      renderResumeSheet();
      scheduleSave();
    });

    document.getElementById('sel-font').addEventListener('change', (e) => {
      state.design.font = e.target.value;
      renderResumeSheet();
      scheduleSave();
    });

    document.getElementById('sel-density').addEventListener('change', (e) => {
      state.design.density = e.target.value;
      renderResumeSheet();
      scheduleSave();
    });

    document.querySelectorAll('#accent-swatches .swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.design.accent = btn.dataset.color;
        syncDesignControls();
        renderResumeSheet();
        scheduleSave();
      });
    });

    document.getElementById('btn-zoom-in').addEventListener('click', () => {
      state.design.zoom = Math.min(1.2, +(state.design.zoom + 0.05).toFixed(2));
      applyZoom();
      scheduleSave();
    });

    document.getElementById('btn-zoom-out').addEventListener('click', () => {
      state.design.zoom = Math.max(0.5, +(state.design.zoom - 0.05).toFixed(2));
      applyZoom();
      scheduleSave();
    });
  }

  /* ========================================================================
     Smart Action-Verb & Bullet Helper Drawer
     ======================================================================== */

  function openHelperDrawer(expIdx) {
    if (typeof expIdx === 'number') {
      activeExpIndex = expIdx;
    } else if (state.data.experience.length) {
      activeExpIndex = 0;
    }

    const label = document.getElementById('helper-target-label');
    if (state.data.experience[activeExpIndex]) {
      const targetRole = state.data.experience[activeExpIndex].role || `Role #${activeExpIndex + 1}`;
      label.textContent = `Inserting into: ${targetRole}`;
    } else {
      label.textContent = 'Will create a new Experience entry automatically';
    }

    renderHelperContent();
    document.getElementById('helper-backdrop').hidden = false;
    document.getElementById('helper-drawer').classList.add('open');
    document.getElementById('helper-drawer').setAttribute('aria-hidden', 'false');
  }

  function closeHelperDrawer() {
    document.getElementById('helper-backdrop').hidden = true;
    document.getElementById('helper-drawer').classList.remove('open');
    document.getElementById('helper-drawer').setAttribute('aria-hidden', 'true');
  }

  function renderHelperContent() {
    const pack = HELPER_DATA[activeHelperCategory] || HELPER_DATA.tech;
    const verbsList = document.getElementById('verbs-list');
    const bulletsList = document.getElementById('bullets-list');

    verbsList.innerHTML = pack.verbs
      .map((v) => `<button type="button" class="verb-chip">${escapeHtml(v)}</button>`)
      .join('');

    verbsList.querySelectorAll('.verb-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        navigator.clipboard?.writeText(chip.textContent);
        showToast(`Copied action verb: "${chip.textContent}"`);
      });
    });

    bulletsList.innerHTML = pack.bullets
      .map((b) => `<button type="button" class="bullet-card">${escapeHtml(b)}<span>+ Insert Bullet</span></button>`)
      .join('');

    bulletsList.querySelectorAll('.bullet-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const text = pack.bullets[idx];
        if (!state.data.experience.length) {
          state.data.experience.push({
            role: 'Role Title',
            company: 'Company Name',
            date: '2025 – Present',
            location: '',
            bullets: text
          });
          activeExpIndex = 0;
        } else {
          const target = state.data.experience[activeExpIndex] || state.data.experience[0];
          target.bullets = target.bullets ? `${target.bullets.trim()}\n${text}` : text;
        }
        renderExperienceEditor();
        renderResumeSheet();
        scheduleSave();
        showToast('Bullet inserted into resume!');
      });
    });
  }

  /* ========================================================================
     Client-Side File Exports (PDF, Word .doc, Print)
     ======================================================================== */

  function getFileBaseName() {
    const raw = (state.data.personal.name || 'My_Resume').trim();
    return raw.replace(/[^a-zA-Z0-9_-]+/g, '_') + '_Resume';
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function buildPdfFromJpeg(jpegBytes, imgW, imgH) {
    // Standards-compliant single-page A4 (595.28 x 841.89 pt) PDF wrapping JPEG stream
    const enc = new TextEncoder();
    const parts = [];
    const offsets = [0];
    let length = 0;

    function pushStr(s) {
      const bytes = enc.encode(s);
      parts.push(bytes);
      length += bytes.length;
    }

    function pushBytes(u8) {
      parts.push(u8);
      length += u8.length;
    }

    pushStr('%PDF-1.4\n');

    offsets.push(length);
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    offsets.push(length);
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    offsets.push(length);
    pushStr(
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] ' +
        '/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n'
    );

    offsets.push(length);
    pushStr(
      `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
    );
    pushBytes(jpegBytes);
    pushStr('\nendstream\nendobj\n');

    const contentStream = 'q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';
    offsets.push(length);
    pushStr(`5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

    const xrefStart = length;
    pushStr(`xref\n0 ${offsets.length}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i < offsets.length; i++) {
      pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

    return new Blob(parts, { type: 'application/pdf' });
  }

  function buildFallbackTextPdf() {
    const p = state.data.personal;
    const lines = [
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

    const safeLines = lines
      .map((l) => l.replace(/[^\x20-\x7E]/g, ' ').replace(/[()\\]/g, '\\$&').slice(0, 92))
      .slice(0, 42);

    let stream = 'BT\n/F1 11 Tf\n48 790 Td\n15 TL\n';
    safeLines.forEach((line, idx) => {
      stream += idx === 0 ? `(${line}) Tj\n` : `T* (${line}) Tj\n`;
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

  async function exportToPdf() {
    const sheet = document.getElementById('resume-sheet');
    const filename = `${getFileBaseName()}.pdf`;
    showToast('Generating A4 PDF...');

    try {
      const width = 1240;
      const height = 1754;
      const cloneNode = sheet.cloneNode(true);
      cloneNode.style.transform = 'none';
      cloneNode.style.margin = '0';
      cloneNode.style.boxShadow = 'none';
      cloneNode.style.width = '210mm';
      cloneNode.style.minHeight = '297mm';

      let cssText = '';
      for (const styleSheet of document.styleSheets) {
        try {
          for (const rule of styleSheet.cssRules) {
            cssText += rule.cssText + '\n';
          }
        } catch (e) {
          // Skip cross-origin font stylesheet rules
        }
      }

      const xhtml = new XMLSerializer().serializeToString(cloneNode);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 794 1123">
        <foreignObject width="100%" height="100%">
          <div xmlns="http://www.w3.org/1999/xhtml">
            <style>${cssText}</style>
            ${xhtml}
          </div>
        </foreignObject>
      </svg>`;

      const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);

      const img = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = svgUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(svgUrl);

      const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
      const binStr = atob(jpegDataUrl.split(',')[1]);
      const jpegBytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) {
        jpegBytes[i] = binStr.charCodeAt(i);
      }

      const pdfBlob = buildPdfFromJpeg(jpegBytes, width, height);
      downloadBlob(pdfBlob, filename);
      showToast(`Downloaded ${filename}`);
    } catch (err) {
      const fallbackBlob = buildFallbackTextPdf();
      downloadBlob(fallbackBlob, filename);
      showToast(`Downloaded ${filename}`);
    }
  }

  function exportToWord() {
    const sheetHtml = document.getElementById('resume-sheet').innerHTML;
    const filename = `${getFileBaseName()}.doc`;
    const docHtml = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><title>${escapeHtml(filename)}</title>
      <style>
        body { font-family: Calibri, Arial, sans-serif; color: #1E242B; line-height: 1.4; }
        h1 { font-size: 20pt; margin: 0 0 4px; }
        h2 { font-size: 11pt; text-transform: uppercase; color: ${state.design.accent}; border-bottom: 1px solid #CBD5E1; padding-bottom: 2px; margin-top: 14px; }
        .r-headline { font-size: 11pt; font-weight: bold; color: ${state.design.accent}; margin-bottom: 6px; }
        .r-contact-line { font-size: 9.5pt; color: #475569; margin-bottom: 12px; }
        .r-entry-title { font-weight: bold; }
        .r-entry-sub { color: #475569; font-style: italic; }
        ul { margin: 4px 0 8px 18px; }
      </style></head>
      <body>${sheetHtml}</body></html>
    `;
    const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
    downloadBlob(blob, filename);
    showToast(`Downloaded ${filename}`);
  }

  /* ========================================================================
     Initialization & Event Wiring
     ======================================================================== */

  function init() {
    bindPersonalInputs();
    bindDesignToolbar();

    // Repeater Add Buttons
    document.getElementById('btn-add-exp').addEventListener('click', () => {
      state.data.experience.push({
        role: '',
        company: '',
        date: '',
        location: '',
        bullets: ''
      });
      activeExpIndex = state.data.experience.length - 1;
      renderExperienceEditor();
      renderResumeSheet();
      scheduleSave();
    });

    document.getElementById('btn-add-edu').addEventListener('click', () => {
      state.data.education.push({
        degree: '',
        school: '',
        date: '',
        location: ''
      });
      renderEducationEditor();
      renderResumeSheet();
      scheduleSave();
    });

    document.getElementById('btn-add-cert').addEventListener('click', () => {
      state.data.certifications.push({
        name: '',
        issuer: '',
        date: ''
      });
      renderCertEditor();
      renderResumeSheet();
      scheduleSave();
    });

    document.getElementById('btn-add-proj').addEventListener('click', () => {
      state.data.projects.push({
        name: '',
        link: '',
        description: ''
      });
      renderProjectEditor();
      renderResumeSheet();
      scheduleSave();
    });

    // Skills Input & Quick Pills
    const skillInput = document.getElementById('f-skill-input');
    document.getElementById('btn-add-skill').addEventListener('click', () => {
      addSkill(skillInput.value);
      skillInput.value = '';
      skillInput.focus();
    });

    skillInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addSkill(skillInput.value);
        skillInput.value = '';
      }
    });

    document.querySelectorAll('.pill-add').forEach((btn) => {
      btn.addEventListener('click', () => addSkill(btn.dataset.skill));
    });

    // Presets & Clear
    document.getElementById('btn-sample-pro').addEventListener('click', () => {
      state.data = clone(SAMPLES.pro);
      syncFormFromState();
      scheduleSave();
      showToast('Loaded Experienced Pro sample');
    });

    document.getElementById('btn-sample-grad').addEventListener('click', () => {
      state.data = clone(SAMPLES.grad);
      syncFormFromState();
      scheduleSave();
      showToast('Loaded Fresh Graduate sample');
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
      syncFormFromState();
      scheduleSave();
      showToast('Cleared all fields');
    });

    // Helper Drawer Controls
    document.getElementById('btn-open-helper').addEventListener('click', () => openHelperDrawer());
    document.getElementById('btn-close-helper').addEventListener('click', closeHelperDrawer);
    document.getElementById('helper-backdrop').addEventListener('click', closeHelperDrawer);

    document.querySelectorAll('#helper-categories .drawer-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeHelperCategory = tab.dataset.cat;
        document.querySelectorAll('#helper-categories .drawer-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        renderHelperContent();
      });
    });

    // Export & Print Buttons
    document.getElementById('btn-download-pdf').addEventListener('click', exportToPdf);
    document.getElementById('btn-download-doc').addEventListener('click', exportToWord);
    document.getElementById('btn-print').addEventListener('click', () => window.print());

    // Mobile Tabs
    document.querySelectorAll('.mobile-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const view = tab.dataset.view;
        document.querySelector('.workspace').dataset.activeView = view;
        document.querySelectorAll('.mobile-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });

    syncFormFromState();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
