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
          <textarea class="exp-desc" data-i18n-placeholder="phExpDesc" placeholder="Responsibilities...">${data.desc || ''}</textarea>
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

  // Handle NA Checkboxes (Not available)
  const naCheckboxes = document.querySelectorAll('.na-checkbox');
  naCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', function() {
          const targetId = this.getAttribute('data-target');
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
              if (targetId === 'languages-group' || targetId === 'edu-wrapper' || targetId === 'skill-wrapper' || targetId === 'exp-wrapper') {
                  const items = targetEl.querySelectorAll('input, textarea, button');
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
              if (arabe) arabe.checked = data.langues.includes("Arabic");
              if (francais) francais.checked = data.langues.includes("French");
              if (anglais) anglais.checked = data.langues.includes("English");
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
      if (arabe && arabe.checked && !arabe.disabled) langues.push("Arabic");
      if (francais && francais.checked && !francais.disabled) langues.push("French");
      if (anglais && anglais.checked && !anglais.disabled) langues.push("English");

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
})();
