// Execute immediately since the script is at the bottom of the body
(function () {
  const urlParams = new URLSearchParams(window.location.search);
  const editMode = urlParams.get("edit") === "true";
  let portfolioKey = urlParams.get("portfolioKey");

  // Get form elements
  const nom = document.getElementById("nom");
  const prenom = document.getElementById("prenom");
  const jobTitle = document.getElementById("jobTitle");
  const res = document.getElementById("res");
  const tel = document.getElementById("tel");
  const email = document.getElementById("email");
  const linkedin = document.getElementById("linkedin");
  const address = document.getElementById("address");
  
  const arabe = document.getElementById("arabe");
  const francais = document.getElementById("francais");
  const anglais = document.getElementById("anglais");
  const cvLang = document.getElementById("cvLang");

  // Proficiency level translations per lang
  const proficiencyLevels = ["Beginner", "Intermediate", "Advanced", "Fluent", "Native"];

  // ---- Template Picker Logic ----
  document.querySelectorAll('.tpl-pick-card').forEach(card => {
      card.addEventListener('click', () => {
          document.querySelectorAll('.tpl-pick-card').forEach(c => c.classList.remove('tpl-pick-active'));
          card.classList.add('tpl-pick-active');
          const radio = card.querySelector('input[type="radio"]');
          if (radio) radio.checked = true;
      });
  });

  const imageInput = document.getElementById("profilePicture");
  const saveBtn = document.getElementById("saveBtn");
  
  let profilePictureBase64 = "";

  // Dynamic Builders
  function addEduRow(data = {}) {
      const container = document.getElementById('edu-group');
      if(!container) return;
      const index = container.children.length;
      
      let startTextVal = '', startDateVal = '';
      if (data.start && /^\d{4}-\d{2}-\d{2}$/.test(data.start)) {
          startDateVal = data.start;
      } else {
          startTextVal = data.start || '';
      }
      
      let endTextVal = '', endDateVal = '';
      if (data.end && /^\d{4}-\d{2}-\d{2}$/.test(data.end)) {
          endDateVal = data.end;
      } else {
          endTextVal = data.end || '';
      }

      const html = `
          <input type="text" class="edu-title" data-i18n-placeholder="phEduTitle" placeholder="Degree / Institution" value="${data.title || ''}">
          <div class="date-row" style="align-items: flex-start; gap: 15px; background: #fff; padding: 10px; border-radius: 5px; border: 1px solid #eee;">
              <div style="flex: 1;">
                  <span style="font-size: 0.85em; color: #555; display:block; margin-bottom:5px; font-weight:bold;" data-i18n="lblFrom">From:</span>
                  <div style="display: flex; gap: 5px; align-items: center;">
                      <input type="text" class="edu-start-text" placeholder="Year (e.g. 2018)" value="${startTextVal}" style="flex: 1; margin:0;" title="Type year manually">
                      <span style="font-size: 0.8em; color: #aaa;" data-i18n="lblOr">OR</span>
                      <input type="date" class="edu-start-date" value="${startDateVal}" style="flex: 1; margin:0;" title="Pick full date">
                  </div>
              </div>
              <div style="flex: 1;">
                  <span style="font-size: 0.85em; color: #555; display:block; margin-bottom:5px; font-weight:bold;" data-i18n="lblTo">To:</span>
                  <div style="display: flex; gap: 5px; align-items: center;">
                      <input type="text" class="edu-end-text" placeholder="Year/Present" value="${endTextVal}" style="flex: 1; margin:0;" title="Type year manually">
                      <span style="font-size: 0.8em; color: #aaa;" data-i18n="lblOr">OR</span>
                      <input type="date" class="edu-end-date" value="${endDateVal}" style="flex: 1; margin:0;" title="Pick full date">
                  </div>
              </div>
          </div>
          <textarea class="edu-desc" data-i18n-placeholder="phEduDesc" placeholder="Details...">${data.desc || ''}</textarea>
          ${index > 0 ? '<button type="button" class="remove-btn" onclick="this.parentElement.remove()">Remove</button>' : ''}
      `;
      const div = document.createElement('div');
      div.className = 'dynamic-item';
      div.innerHTML = html;
      container.appendChild(div);
      if(window.setGlobalLanguage && localStorage.getItem('preferredLang')) {
          window.setGlobalLanguage(localStorage.getItem('preferredLang'));
      }
  }

  function addExpRow(data = {}) {
      const container = document.getElementById('exp-group');
      if(!container) return;
      const index = container.children.length;
      
      let startTextVal = '', startDateVal = '';
      if (data.start && /^\d{4}-\d{2}-\d{2}$/.test(data.start)) {
          startDateVal = data.start;
      } else {
          startTextVal = data.start || '';
      }
      
      let endTextVal = '', endDateVal = '';
      if (data.end && /^\d{4}-\d{2}-\d{2}$/.test(data.end)) {
          endDateVal = data.end;
      } else {
          endTextVal = data.end || '';
      }
      
      const html = `
          <input type="text" class="exp-title" data-i18n-placeholder="phExpTitle" placeholder="Job Title / Company" value="${data.title || ''}">
          <div class="date-row" style="align-items: flex-start; gap: 15px; background: #fff; padding: 10px; border-radius: 5px; border: 1px solid #eee;">
              <div style="flex: 1;">
                  <span style="font-size: 0.85em; color: #555; display:block; margin-bottom:5px; font-weight:bold;" data-i18n="lblFrom">From:</span>
                  <div style="display: flex; gap: 5px; align-items: center;">
                      <input type="text" class="exp-start-text" placeholder="Year (e.g. 2018)" value="${startTextVal}" style="flex: 1; margin:0;" title="Type year manually">
                      <span style="font-size: 0.8em; color: #aaa;" data-i18n="lblOr">OR</span>
                      <input type="date" class="exp-start-date" value="${startDateVal}" style="flex: 1; margin:0;" title="Pick full date">
                  </div>
              </div>
              <div style="flex: 1;">
                  <span style="font-size: 0.85em; color: #555; display:block; margin-bottom:5px; font-weight:bold;" data-i18n="lblTo">To:</span>
                  <div style="display: flex; gap: 5px; align-items: center;">
                      <input type="text" class="exp-end-text" placeholder="Year/Present" value="${endTextVal}" style="flex: 1; margin:0;" title="Type year manually">
                      <span style="font-size: 0.8em; color: #aaa;" data-i18n="lblOr">OR</span>
                      <input type="date" class="exp-end-date" value="${endDateVal}" style="flex: 1; margin:0;" title="Pick full date">
                  </div>
              </div>
          </div>
          <div style="position: relative; width: 100%; margin-top: 10px;">
              <textarea class="exp-desc" data-i18n-placeholder="phExpDesc" placeholder="Responsibilities..." style="width:100%; padding-right: 40px; box-sizing: border-box;">${data.desc || ''}</textarea>
              <button type="button" class="ai-btn ai-exp-btn" title="Write with AI" style="position: absolute; right: 5px; top: 5px; background: linear-gradient(135deg, #a855f7, #ec4899); color: white; border: none; padding: 4px; border-radius: 4px; cursor: pointer; display: flex; align-items: center; justify-content: center;"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5 4 4"/><path d="M13 14l6-6a2 2 0 0 0-3-3l-6 6"/><path d="m9 22 9-9"/><path d="m2 22 3-3"/><path d="m4 16 3-3"/><path d="m16 4 3-3"/><path d="m20 8 3-3"/></svg></button>
          </div>
          ${index > 0 ? '<button type="button" class="remove-btn" onclick="this.parentElement.remove()">Remove</button>' : ''}
      `;
      const div = document.createElement('div');
      div.className = 'dynamic-item';
      div.innerHTML = html;
      container.appendChild(div);
      if(window.setGlobalLanguage && localStorage.getItem('preferredLang')) {
          window.setGlobalLanguage(localStorage.getItem('preferredLang'));
      }
  }

  function addSkillRow(data = {}) {
      const container = document.getElementById('skill-group');
      if(!container) return;
      const index = container.children.length;
      const html = `
          <input type="text" class="skill-name" data-i18n-placeholder="phSkillName" placeholder="Skill (e.g. HTML, JavaScript)" value="${data.name || ''}" style="flex:1;">
          ${index > 0 ? '<button type="button" class="remove-btn" onclick="this.parentElement.remove()" style="margin-top:0;">X</button>' : ''}
      `;
      const div = document.createElement('div');
      div.className = 'dynamic-item flex-row';
      div.innerHTML = html;
      container.appendChild(div);
      if(window.setGlobalLanguage && localStorage.getItem('preferredLang')) {
          window.setGlobalLanguage(localStorage.getItem('preferredLang'));
      }
  }

  const addEduBtn = document.getElementById('add-edu-btn');
  if(addEduBtn) addEduBtn.addEventListener('click', () => addEduRow());
  const addExpBtn = document.getElementById('add-exp-btn');
  if(addExpBtn) addExpBtn.addEventListener('click', () => addExpRow());
  const addSkillBtn = document.getElementById('add-skill-btn');
  if(addSkillBtn) addSkillBtn.addEventListener('click', () => addSkillRow());

  // ---- Language Cards: show/hide proficiency on toggle ----
  function initPresetLangToggle(id) {
      const cb = document.getElementById(id);
      const profBox = document.getElementById('prof-' + id);
      const card = document.getElementById('lang-card-' + id);
      if (!cb || !profBox || !card) return;
      cb.addEventListener('change', function() {
          profBox.style.display = this.checked ? 'block' : 'none';
          card.classList.toggle('lang-card-active', this.checked);
      });
  }
  initPresetLangToggle('arabe');
  initPresetLangToggle('francais');
  initPresetLangToggle('anglais');

  // ---- Add custom language row ----
  function buildProficiencyOptions(selectedValue) {
      const lang = localStorage.getItem('preferredLang') || 'en';
      const dict = (typeof globalTranslations !== 'undefined') ? (globalTranslations[lang] || {}) : {};
      const labels = {
          Beginner: dict.profBeginner || 'Beginner',
          Intermediate: dict.profIntermediate || 'Intermediate',
          Advanced: dict.profAdvanced || 'Advanced',
          Fluent: dict.profFluent || 'Fluent',
          Native: dict.profNative || 'Native'
      };
      return proficiencyLevels.map(v =>
          `<option value="${v}"${v === (selectedValue || 'Fluent') ? ' selected' : ''}>${labels[v]}</option>`
      ).join('');
  }

  function addCustomLangRow(data = {}) {
      const container = document.getElementById('custom-langs-group');
      if (!container) return;
      const dict = (typeof globalTranslations !== 'undefined') ?
          (globalTranslations[localStorage.getItem('preferredLang') || 'en'] || {}) : {};
      const phLangName = dict.phCustomLang || 'Language name (e.g. Spanish)';

      const div = document.createElement('div');
      div.className = 'custom-lang-row';
      div.innerHTML = `
          <input type="text" class="custom-lang-name" placeholder="${phLangName}" value="${data.name || ''}">
          <select class="proficiency-select custom-lang-level">
              ${buildProficiencyOptions(data.level)}
          </select>
          <button type="button" class="remove-btn" onclick="this.parentElement.remove()" style="margin-top:0;">✕</button>
      `;
      container.appendChild(div);
  }

  const addLangBtn = document.getElementById('add-lang-btn');
  if (addLangBtn) addLangBtn.addEventListener('click', () => addCustomLangRow());

  // Handle NA Checkboxes (Not available)
  const naCheckboxes = document.querySelectorAll('.na-checkbox');
  naCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', function() {
          const targetId = this.getAttribute('data-target');
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
              if (targetId === 'languages-section-wrapper' || targetId === 'edu-wrapper' || targetId === 'skill-wrapper' || targetId === 'exp-wrapper') {
                  const items = targetEl.querySelectorAll('input, textarea, button, select');
                  items.forEach(el => {
                      el.disabled = this.checked;
                      if(this.checked && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.type !== 'checkbox' && el.type !== 'button') {
                          el.value = "";
                      }
                  });
              } else {
                  targetEl.disabled = this.checked;
                  if (this.checked) {
                      targetEl.value = "";
                      if (targetEl.type === 'file') {
                          profilePictureBase64 = "";
                      }
                  }
              }
          }
      });
  });

  // Init default rows if not in edit mode
  if (!editMode) {
      addEduRow();
      addSkillRow();
      addExpRow();
  }

  // If edit mode is true, load data
  if (editMode && portfolioKey) {
    try {
        const rawData = localStorage.getItem(portfolioKey);
        if (rawData) {
          const data = JSON.parse(rawData);
          if (nom) nom.value = data.nom || "";
          if (prenom) prenom.value = data.prenom || "";
          if (jobTitle) jobTitle.value = data.jobTitle || "";
          if (res) res.value = data.res || "";
          if (tel) tel.value = data.tel || "";
          if (email) email.value = data.email || "";
          if (linkedin) linkedin.value = data.linkedin || "";
          if (address) address.value = data.address || "";
          
          if (data.langues && Array.isArray(data.langues)) {
              data.langues.forEach(entry => {
                  // Support both old string format and new {name, level} format
                  const langName = (typeof entry === 'string') ? entry : entry.name;
                  const langLevel = (typeof entry === 'string') ? 'Fluent' : (entry.level || 'Fluent');
                  if (langName === 'Arabic' || langName === 'العربية' || langName === 'Arabe') {
                      if (arabe) { arabe.checked = true; const p = document.getElementById('prof-arabe'); if(p) p.style.display='block'; document.getElementById('lang-card-arabe')?.classList.add('lang-card-active'); const sel = document.getElementById('prof-select-arabe'); if(sel) sel.value = langLevel; }
                  } else if (langName === 'French' || langName === 'Français' || langName === 'Francais') {
                      if (francais) { francais.checked = true; const p = document.getElementById('prof-francais'); if(p) p.style.display='block'; document.getElementById('lang-card-francais')?.classList.add('lang-card-active'); const sel = document.getElementById('prof-select-francais'); if(sel) sel.value = langLevel; }
                  } else if (langName === 'English' || langName === 'Anglais' || langName === 'الإنجليزية') {
                      if (anglais) { anglais.checked = true; const p = document.getElementById('prof-anglais'); if(p) p.style.display='block'; document.getElementById('lang-card-anglais')?.classList.add('lang-card-active'); const sel = document.getElementById('prof-select-anglais'); if(sel) sel.value = langLevel; }
                  } else {
                      // Custom language
                      addCustomLangRow({ name: langName, level: langLevel });
                  }
              });
          }
          
          if (cvLang) cvLang.value = data.cvLang || "en";
          
          profilePictureBase64 = data.profilePicture || "";
          
          // Legacy array or single string restore
          if (data.edu) {
              if (Array.isArray(data.edu)) {
                  data.edu.forEach(e => addEduRow(e));
              } else { addEduRow({desc: data.edu}); }
          } else { addEduRow(); }

          if (data.competence) {
              if (Array.isArray(data.competence)) {
                  data.competence.forEach(c => addSkillRow(c));
              } else { addSkillRow({name: data.competence}); }
          } else { addSkillRow(); }

          if (data.exp) {
              if (Array.isArray(data.exp)) {
                  data.exp.forEach(e => addExpRow(e));
              } else { addExpRow({desc: data.exp}); }
          } else { addExpRow(); }

          // Update button text to indicate editing
          if (saveBtn) saveBtn.textContent = "Update Portfolio";
        }
    } catch (e) {
        console.error("Error loading portfolio data:", e);
    }
  }

  function getT(key) {
      const lang = localStorage.getItem('preferredLang') || 'en';
      return (globalTranslations[lang] && globalTranslations[lang][key]) ? globalTranslations[lang][key] : key;
  }

  // Handle image conversion to Base64
  if (imageInput) {
    imageInput.addEventListener("change", function () {
      const file = imageInput.files[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
            alert(getT("msgLargeImg"));
            imageInput.value = ""; 
            profilePictureBase64 = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = function (e) {
          profilePictureBase64 = e.target.result;
        };
        reader.onerror = function() {
            alert("Failed to read the image file.");
        };
        reader.readAsDataURL(file);
      } else {
        profilePictureBase64 = "";
      }
    });
  }

  // Handle Save (Create/Update)
  if (saveBtn) {
    saveBtn.addEventListener("click", function (event) {
      event.preventDefault();

      if (!nom.value.trim() || !prenom.value.trim() || !jobTitle.value.trim() || !res.value.trim() || !email.value.trim()) {
          alert(getT("msgFillRequired"));
          return; 
      }

      let langues = [];
      const langsNA = document.querySelector('.na-checkbox[data-target="languages-section-wrapper"]')?.checked;
      if (!langsNA) {
          if (arabe && arabe.checked) {
              langues.push({ name: "Arabic", level: document.getElementById('prof-select-arabe')?.value || 'Fluent' });
          }
          if (francais && francais.checked) {
              langues.push({ name: "French", level: document.getElementById('prof-select-francais')?.value || 'Fluent' });
          }
          if (anglais && anglais.checked) {
              langues.push({ name: "English", level: document.getElementById('prof-select-anglais')?.value || 'Fluent' });
          }
          document.querySelectorAll('#custom-langs-group .custom-lang-row').forEach(row => {
              const name = row.querySelector('.custom-lang-name')?.value.trim();
              const level = row.querySelector('.custom-lang-level')?.value || 'Fluent';
              if (name) langues.push({ name, level });
          });
      }

      let eduList = [];
      const eduWrapper = document.getElementById('edu-wrapper');
      if (eduWrapper && !document.querySelector('.na-checkbox[data-target="edu-wrapper"]').checked) {
          document.querySelectorAll('#edu-group .dynamic-item').forEach(item => {
              const title = item.querySelector('.edu-title').value.trim();
              
              const startTxt = item.querySelector('.edu-start-text').value.trim();
              const startDt = item.querySelector('.edu-start-date').value;
              const start = startTxt || startDt; // Text has priority, fallback to Date
              
              const endTxt = item.querySelector('.edu-end-text').value.trim();
              const endDt = item.querySelector('.edu-end-date').value;
              const end = endTxt || endDt;
              
              const desc = item.querySelector('.edu-desc').value.trim();
              
              if (title || start || end || desc) {
                  eduList.push({ title, start, end, desc });
              }
          });
      }
      
      let expList = [];
      const expWrapper = document.getElementById('exp-wrapper');
      if (expWrapper && !document.querySelector('.na-checkbox[data-target="exp-wrapper"]').checked) {
          document.querySelectorAll('#exp-group .dynamic-item').forEach(item => {
              const title = item.querySelector('.exp-title').value.trim();
              
              const startTxt = item.querySelector('.exp-start-text').value.trim();
              const startDt = item.querySelector('.exp-start-date').value;
              const start = startTxt || startDt;
              
              const endTxt = item.querySelector('.exp-end-text').value.trim();
              const endDt = item.querySelector('.exp-end-date').value;
              const end = endTxt || endDt;
              
              const desc = item.querySelector('.exp-desc').value.trim();
              
              if (title || start || end || desc) {
                  expList.push({ title, start, end, desc });
              }
          });
      }

      let skillList = [];
      const skillWrapper = document.getElementById('skill-wrapper');
      if (skillWrapper && !document.querySelector('.na-checkbox[data-target="skill-wrapper"]').checked) {
          document.querySelectorAll('#skill-group .dynamic-item').forEach(item => {
              const name = item.querySelector('.skill-name').value.trim();
              if (name) skillList.push({ name });
          });
      }

      const portfolioData = {
        nom: nom ? nom.value.trim() : "",
        prenom: prenom ? prenom.value.trim() : "",
        jobTitle: jobTitle ? jobTitle.value.trim() : "",
        res: res ? res.value.trim() : "",
        tel: (tel && !tel.disabled) ? tel.value.trim() : "",
        email: email ? email.value.trim() : "",
        linkedin: (linkedin && !linkedin.disabled) ? linkedin.value.trim() : "",
        address: (address && !address.disabled) ? address.value.trim() : "",
        edu: eduList,
        competence: skillList,
        exp: expList,
        langues: langues,
        cvLang: cvLang ? cvLang.value : "en",
        profilePicture: (!imageInput.disabled) ? profilePictureBase64 : "",
      };

      if (!editMode || !portfolioKey) {
        portfolioKey = "portfolio_" + Date.now();
      }

      try {
          localStorage.setItem(portfolioKey, JSON.stringify(portfolioData));
          
          if (editMode) {
              alert(getT("msgUpdateSuccess"));
          } else {
              alert(getT("msgSaveSuccess"));
          }

          window.location.href = "portfolios.html";
      } catch (err) {
          console.error("Storage error:", err);
          if (err.name === 'QuotaExceededError' || err.code === 22) {
              alert("Storage limit exceeded! The image you uploaded is too large.");
          } else {
              alert("An error occurred while saving the data: " + err.message);
          }
      }
    });
  }

  // --- AI Modal Logic ---
  const aiModal = document.getElementById("aiModal");
  const aiInputText = document.getElementById("aiInputText");
  const closeAiModalBtn = document.getElementById("closeAiModalBtn");
  const generateAiBtn = document.getElementById("generateAiBtn");
  const aiLoader = document.getElementById("aiLoader");
  const aiBtnText = document.getElementById("aiBtnText");
  
  let currentAiContext = { mode: "text", target: null };

  const aiModalTitle = document.getElementById("aiModalTitle");
  const aiModalHint = document.getElementById("aiModalHint");

  function openAIModal(targetTextarea, mode = "text") {
      currentAiContext = { mode: mode, target: targetTextarea };

      let titleKey = "aiModalTitleText";
      let hintKey = "aiModalHintText";

      if (mode === "personal") { titleKey = "aiModalTitlePersonal"; hintKey = "aiModalHintPersonal"; }
      else if (mode === "contact") { titleKey = "aiModalTitleContact"; hintKey = "aiModalHintContact"; }
      else if (mode === "background") { titleKey = "aiModalTitleBackground"; hintKey = "aiModalHintBackground"; }

      if (aiModalTitle) aiModalTitle.setAttribute('data-i18n', titleKey);
      if (aiModalHint) aiModalHint.setAttribute('data-i18n', hintKey);
      
      if (typeof setGlobalLanguage === "function") {
          setGlobalLanguage(localStorage.getItem('preferredLang') || 'en', false);
      }

      aiInputText.value = "";
      aiModal.style.display = "flex";
      aiInputText.focus();
  }

  function closeAIModal() {
      aiModal.style.display = "none";
      currentAiContext = { mode: "text", target: null };
  }

  if (closeAiModalBtn) {
      closeAiModalBtn.addEventListener("click", closeAIModal);
  }

  // Handle Summary AI button (Text Mode)
  const aiSummaryBtn = document.getElementById("ai-summary-btn");
  if (aiSummaryBtn) {
      aiSummaryBtn.addEventListener("click", function() {
          openAIModal(document.getElementById("res"), "text");
      });
  }

  // Handle dynamic buttons (Experience AI and Section Auto-fill)
  document.addEventListener("click", function(e) {
      if (e.target.closest(".ai-exp-btn")) {
          const btn = e.target.closest(".ai-exp-btn");
          const wrapper = btn.closest("div");
          const textarea = wrapper.querySelector(".exp-desc");
          openAIModal(textarea, "text");
      } else if (e.target.closest(".ai-section-btn")) {
          const btn = e.target.closest(".ai-section-btn");
          const section = btn.getAttribute("data-section");
          openAIModal(null, section);
      }
  });

  if (generateAiBtn) {
      generateAiBtn.addEventListener("click", async function() {
          const promptText = aiInputText.value.trim();
          if (!promptText) return;

          generateAiBtn.disabled = true;
          generateAiBtn.style.opacity = "0.7";
          aiLoader.style.display = "inline-block";
          aiBtnText.style.display = "none";

          let targetLangStr = "English";
          const cvLangSelector = document.getElementById("cvLang");
          if (cvLangSelector) {
              if (cvLangSelector.value === "fr") targetLangStr = "French";
              if (cvLangSelector.value === "ar") targetLangStr = "Arabic";
              if (cvLangSelector.value === "en") targetLangStr = "English";
          }
          
          const perspectiveRule = "IMPORTANT RULES: 1) Write all descriptions from a FIRST-PERSON perspective using action verbs (e.g. 'Developed', 'Managed', 'طورت', 'صممت'). NEVER speak in the third person.";
          const languageRule = `2) STRICT LANGUAGE COMPLIANCE: EVERY SINGLE TEXT VALUE in your JSON response (except system keys) MUST be strictly translated into [ ${targetLangStr.toUpperCase()} ]. Do NOT write in any other language.`;

          switch(currentAiContext.mode) {
              case "personal":
                  isJson = true;
                  systemInstruction = `You are a data extractor. Extract the following information from the user's input into a flat JSON object.
Keys required:
- "nom" (first name in ${targetLangStr})
- "prenom" (last name in ${targetLangStr})
- "jobTitle" (translated to ${targetLangStr})
- "res" (professional summary - enhance this to be an ATS-friendly paragraph strictly translated to ${targetLangStr})
${perspectiveRule}
${languageRule}
Return ONLY valid JSON.`;
                  break;
              case "contact":
                  isJson = true;
                  systemInstruction = `You are a data extractor. Extract the following from the user's input into a flat JSON object.
Keys required: "tel" (phone), "email", "linkedin" (URL format), "address" (translated to ${targetLangStr} if applicable).
${languageRule}
Return ONLY valid JSON.`;
                  break;
              case "background":
                  isJson = true;
                  systemInstruction = `You are a strict JSON data extractor for a CV builder.
Your ONLY output must be a single raw JSON object — no markdown, no explanation, no code fences, no text before or after.

Extract education, professional experience, and inferred skills from the user input.

Required JSON structure (no extra keys):
{
  "edu": [
    { "title": "Degree name / Institution name", "start": "YYYY", "end": "YYYY", "desc": "Brief description" }
  ],
  "exp": [
    { "title": "Job Title / Company Name", "start": "YYYY-MM", "end": "YYYY-MM", "desc": "ATS-friendly paragraph of responsibilities" }
  ],
  "skills": [
    { "name": "Skill" }
  ]
}

RULES:
- Use "YYYY" for year-only dates (e.g. "2020"), "YYYY-MM" when month is known (e.g. "2024-05").
- ALL text values must be in ${targetLangStr.toUpperCase()}.
- Write exp descriptions in first person with action verbs.
- Infer relevant technical and soft skills from context.
- If a field is unknown, use an empty string "".
- Output raw JSON only. Absolutely NO text outside the JSON object.`;
                  break;
              case "text":
              default:
                  systemInstruction = `You are an expert resume writer. Rewrite the user's input into a professional, ATS-friendly paragraph or bullet points suitable for a CV.
CRITICAL RULES:
1. Output ONLY the final resume text.
2. DO NOT include any conversational filler.
${perspectiveRule}
${languageRule}`;
                  isJson = false;
                  break;
          }

          try {
              const WORKER_URL = "https://gentle-surf-c6e9.alae-redmanist.workers.dev/"; 
              
              if(WORKER_URL === "YOUR_WORKER_URL_HERE") {
                  alert("يرجى إعداد Cloudflare Worker أولاً ووضع الرابط الخاص به في ملف create.js (سطر: 440 تقريبا).");
                  generateAiBtn.disabled = false;
                  generateAiBtn.style.opacity = "1";
                  aiLoader.style.display = "none";
                  aiBtnText.style.display = "inline";
                  return;
              }

              // Robustly extract the outermost { ... } JSON block from any AI response
              function extractJSON(raw) {
                  let s = raw.replace(/```json\s*/gi, '').replace(/```\s*/gi, '').trim();
                  const start = s.indexOf('{');
                  const end = s.lastIndexOf('}');
                  if (start !== -1 && end !== -1 && end > start) {
                      return s.slice(start, end + 1);
                  }
                  return s;
              }

              const MAX_RETRIES = isJson ? 3 : 1;
              let lastError = null;
              let succeeded = false;

              for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
                  try {
                      const res = await fetch(WORKER_URL, {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ prompt: promptText, systemInstruction: systemInstruction, isJson: isJson })
                      });

                      const data = await res.json();

                      if (!res.ok || !data.result) {
                          lastError = data.error || "خطأ غير معروف";
                          continue; // retry
                      }

                      const output = data.result;
                      const cleanOutput = extractJSON(output);

                      if (currentAiContext.mode === "text") {
                          if (currentAiContext.target) currentAiContext.target.value = output.trim();
                          succeeded = true;
                          break;
                      }

                      // JSON mode: try to parse
                      const parsed = JSON.parse(cleanOutput); // throws if invalid

                      if (currentAiContext.mode === "personal") {
                          if (parsed.nom) document.getElementById("nom").value = parsed.nom;
                          if (parsed.prenom) document.getElementById("prenom").value = parsed.prenom;
                          if (parsed.jobTitle) document.getElementById("jobTitle").value = parsed.jobTitle;
                          if (parsed.res) document.getElementById("res").value = parsed.res;
                      } else if (currentAiContext.mode === "contact") {
                          if (parsed.tel) document.getElementById("tel").value = parsed.tel;
                          if (parsed.email) document.getElementById("email").value = parsed.email;
                          if (parsed.linkedin) document.getElementById("linkedin").value = parsed.linkedin;
                          if (parsed.address) document.getElementById("address").value = parsed.address;
                      } else if (currentAiContext.mode === "background") {
                          const eduGroup = document.getElementById("edu-group");
                          if(eduGroup) eduGroup.innerHTML = '';
                          if (parsed.edu && Array.isArray(parsed.edu)) {
                              parsed.edu.forEach(e => addEduRow(e));
                          }
                          if (eduGroup && eduGroup.children.length === 0) addEduRow();

                          const expGroup = document.getElementById("exp-group");
                          if(expGroup) expGroup.innerHTML = '';
                          if (parsed.exp && Array.isArray(parsed.exp)) {
                              parsed.exp.forEach(e => addExpRow(e));
                          }
                          if (expGroup && expGroup.children.length === 0) addExpRow();
                          
                          const skillGroup = document.getElementById("skill-group");
                          if(skillGroup) skillGroup.innerHTML = '';
                          if (parsed.skills && Array.isArray(parsed.skills)) {
                              parsed.skills.forEach(s => addSkillRow(s));
                          }
                          if (skillGroup && skillGroup.children.length === 0) addSkillRow();
                      }

                      succeeded = true;
                      break; // success — exit retry loop

                  } catch (retryErr) {
                      lastError = retryErr;
                      console.warn(`AI attempt ${attempt}/${MAX_RETRIES} failed:`, retryErr);
                      // Continue to next retry
                  }
              }

              if (succeeded) {
                  closeAIModal();
              } else {
                  alert("فشل الذكاء الاصطناعي بعد " + MAX_RETRIES + " محاولات. يرجى المحاولة مرة أخرى أو تبسيط النص.");
                  console.error("All AI retries failed. Last error:", lastError);
              }

          } catch (error) {
              alert("تعذر الاتصال بالذكاء الاصطناعي. تأكد من إعداد رابط Cloudflare Worker بشكل صحيح.");
              console.error(error);
          } finally {
              generateAiBtn.disabled = false;
              generateAiBtn.style.opacity = "1";
              aiLoader.style.display = "none";
              aiBtnText.style.display = "inline";
          }
      });
  }
})();
