document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const portfolioKey = urlParams.get('portfolioKey');

    if (!portfolioKey) {
        alert('No portfolio key provided in the URL.');
        window.location.href = 'portfolios.html';
        return;
    }

    const rawData = localStorage.getItem(portfolioKey);
    if (!rawData) {
        alert('Portfolio data not found in browser storage!');
        window.location.href = 'portfolios.html';
        return;
    }

    const data = JSON.parse(rawData);
    
    // Initial CV-specific language setup (non-persistent)
    if (data.cvLang && typeof window.setGlobalLanguage === 'function') {
        window.setGlobalLanguage(data.cvLang, false);
    }

    // ── Template Engine ──────────────────────────────────────
    const TEMPLATES = ['classic', 'modern', 'executive'];

    window.applyTemplate = function(name) {
        if (!TEMPLATES.includes(name)) name = 'classic';
        const rc = document.getElementById('resume-content');
        // remove any existing template classes
        TEMPLATES.filter(t => t !== 'classic').forEach(t => rc.classList.remove('template-' + t));
        if (name !== 'classic') rc.classList.add('template-' + name);
        // update active card
        document.querySelectorAll('.tpl-card').forEach(c => {
            c.classList.toggle('tpl-active', c.dataset.tpl === name);
        });
        // persist to localStorage
        data.selectedTemplate = name;
        try { localStorage.setItem(portfolioKey, JSON.stringify(data)); } catch(e) {}
        // close panel
        document.getElementById('tplPanel')?.classList.remove('open');
    };

    // Apply saved template on load
    applyTemplate(data.selectedTemplate || 'classic');

    // Toggle panel open/close
    document.getElementById('tplToggleBtn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('tplPanel').classList.toggle('open');
    });
    // Close when clicking outside
    document.addEventListener('click', () => {
        document.getElementById('tplPanel')?.classList.remove('open');
    });
    // ─────────────────────────────────────────────────────────
    
    // Header Info
    document.getElementById('portfolioName').textContent = `${data.nom || ''} ${data.prenom || ''}`.trim() || 'Unnamed';
    
    // Job Title
    const titleEl = document.getElementById('jobTitleDisplay');
    if (data.jobTitle && data.jobTitle.trim() !== "") {
        titleEl.textContent = data.jobTitle;
    } else {
        titleEl.style.display = 'none';
        // Backward compatibility: If no title but has short res, use res as title
        if (!data.jobTitle && data.res && data.res.length < 60) {
            titleEl.textContent = data.res;
            titleEl.style.display = 'block';
        }
    }

    // Professional Summary (res)
    const summarySection = document.getElementById('summary-section');
    const resEl = document.getElementById('resDisplay');
    if (data.res && data.res.trim() !== "") {
        // Prevent showing short res twice if it was used as fallback title
        if (!data.jobTitle && data.res.length < 60) {
            summarySection.style.display = 'none';
        } else {
            resEl.textContent = data.res;
            summarySection.style.display = 'block';
        }
    } else {
        summarySection.style.display = 'none';
    }

    // Contact Info (Hides if empty)
    function setContact(id, value) {
        const wrapper = document.getElementById(id + '-wrapper');
        const el = document.getElementById(id);
        if (value && value.trim() !== "" && value !== "N/A") {
            el.textContent = value;
            wrapper.style.display = 'flex';
        }
    }
    setContact('tel', data.tel);
    setContact('email', data.email);
    setContact('linkedin', data.linkedin);
    setContact('address', data.address);

    // Profile Pic (Hides if empty)
    const imgEl = document.getElementById('profilePicture');
    if (data.profilePicture && data.profilePicture.trim() !== "") {
        imgEl.src = data.profilePicture;
        imgEl.style.display = 'block';
    }

    // Render Arrays (Hides whole section if empty)
    function renderArray(sectionId, displayId, list, isSkill) {
        const sectionEl = document.getElementById(sectionId);
        const displayEl = document.getElementById(displayId);
        
        if (!list || list.length === 0 || list === 'N/A') {
            sectionEl.style.display = 'none';
            return;
        }
        
        sectionEl.style.display = 'block';
        
        if (typeof list === 'string') { // Support legacy string format
            if(isSkill) {
                displayEl.innerHTML = `<li>${list}</li>`;
            } else {
                displayEl.innerHTML = `<div class="item-block"><div class="item-header"><div class="item-title">${list}</div></div></div>`;
            }
            return;
        }

        let html = '';
        if (isSkill) {
            list.forEach(item => {
                const val = typeof item === 'string' ? item : (item.name || '');
                if(val) html += `<li>${val}</li>`;
            });
        } else {
            list.forEach(item => {
                let dates = '';
                if(item.start && item.end) dates = `${item.start} - ${item.end}`;
                else if (item.start) dates = `${item.start} - Present`;
                else if (item.end) dates = `Until ${item.end}`;

                const descHtml = item.desc ? `<div class="item-desc">${item.desc}</div>` : '';
                html += `
                    <div class="item-block">
                        <div class="item-header">
                            <h3 class="item-title">${item.title || 'Untitled'}</h3>
                            <div class="item-date">${dates}</div>
                        </div>
                        ${descHtml}
                    </div>
                `;
            });
        }
        displayEl.innerHTML = html;
    }

    renderArray('exp-section', 'exp-display', data.exp, false);
    renderArray('edu-section', 'edu-display', data.edu, false);
    renderArray('skills-section', 'competence-display', data.competence, true);
    // Proficiency level translation map (stored as English keys → displayed in CV language)
    const proficiencyMap = {
        en: {
            Beginner:     'Beginner',
            Intermediate: 'Intermediate',
            Advanced:     'Advanced',
            Fluent:       'Fluent',
            Native:       'Native'
        },
        fr: {
            Beginner:     'Débutant',
            Intermediate: 'Intermédiaire',
            Advanced:     'Avancé',
            Fluent:       'Courant',
            Native:       'Langue maternelle'
        },
        ar: {
            Beginner:     'مبتدئ',
            Intermediate: 'متوسط',
            Advanced:     'متقدم',
            Fluent:       'طليق',
            Native:       'لغة الأم'
        }
    };

    // Translate a stored English level key to the CV display language
    function translateLevel(levelKey, cvLang) {
        const map = proficiencyMap[cvLang] || proficiencyMap['en'];
        return map[levelKey] || levelKey;
    }

    // Dedicated language renderer with proficiency badges
    function renderLanguages(sectionId, displayId, list) {
        const sectionEl = document.getElementById(sectionId);
        const displayEl = document.getElementById(displayId);
        if (!list || list.length === 0) { sectionEl.style.display = 'none'; return; }
        sectionEl.style.display = 'block';
        const cvLang = data.cvLang || 'en';
        let html = '';
        list.forEach(item => {
            const name = (typeof item === 'string') ? item : (item.name || '');
            const rawLevel = (typeof item === 'object' && item.level) ? item.level : '';
            const displayLevel = rawLevel ? translateLevel(rawLevel, cvLang) : '';
            if (!name) return;
            html += `<li class="lang-item">
                <span class="lang-item-name">${name}</span>
                ${displayLevel ? `<span class="lang-item-level">${displayLevel}</span>` : ''}
            </li>`;
        });
        displayEl.innerHTML = html;
    }
    renderLanguages('lang-section', 'langues-display', data.langues);

    // Button Events
    const printBtn = document.getElementById('downloadPdfBtn');
    if(printBtn) {
        printBtn.addEventListener('click', function () {
            const element = document.getElementById('resume-content');
            
            // Force container width exactly as A4 so html2pdf doesn't squash it
            element.style.width = '800px';
            element.style.maxWidth = '800px';
            element.style.margin = '0';
            element.style.boxShadow = 'none';

            const opt = {
                margin:       [0, 0, 0, 0], // zero margin, handled by our padding
                filename:     `${data.nom}_${data.prenom}_CV.pdf`,
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2, useCORS: true },
                jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
            };

            // Generate the PDF
            html2pdf().set(opt).from(element).save().then(() => {
                // Reset styles back to responsive default after snapshot
                element.style.width = '800px';
                element.style.maxWidth = '100%';
                element.style.margin = '0 auto';
                element.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            });
        });
    }

    // =====================================
    // i18n Managed Globally via i18n.js
    // =====================================
    
    document.getElementById('editBtn').addEventListener('click', () => {
        window.location.href = `create.html?edit=true&portfolioKey=${portfolioKey}`;
    });

    function getT(key) {
        const lang = localStorage.getItem('preferredLang') || 'en';
        return (globalTranslations[lang] && globalTranslations[lang][key]) ? globalTranslations[lang][key] : key;
    }

    document.getElementById('deleteBtn').addEventListener('click', () => {
        if (confirm(getT("msgDeleteConfirm"))) {
            localStorage.removeItem(portfolioKey);
            alert(getT("msgDeleted"));
            window.location.href = 'portfolios.html';
        }
    });
});
