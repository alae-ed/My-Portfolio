// JavaScript لإضافة تأخير في الاختفاء وعرض Portfolios
        const dropdown = document.querySelector('.dropdown');
        const dropdownContent = document.getElementById('portfolioList');
        let timeoutId;

        // عرض Portfolios من localStorage
        Object.keys(localStorage).forEach((key) => {
            if (key.startsWith('portfolio_')) {
                try {
                    const portfolio = JSON.parse(localStorage.getItem(key));

                    if (portfolio && portfolio.nom && portfolio.prenom) {
                        const itemWrapper = document.createElement('div');
                        itemWrapper.className = 'portfolio-item';

                        const listItem = document.createElement('a');
                        listItem.textContent = `${portfolio.nom} ${portfolio.prenom}`;
                        listItem.href = `cv.html?portfolioKey=${encodeURIComponent(key)}`;
                        listItem.classList.add('portfolio-link');

                        // Actions wrap
                        const actionsDiv = document.createElement('div');
                        actionsDiv.className = 'portfolio-actions';

                        // Edit Button
                        const editBtn = document.createElement('button');
                        editBtn.className = 'edit-btn';
                        editBtn.title = 'Edit Portfolio';
                        // Pencil icon
                        editBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>';
                        editBtn.onclick = (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.location.href = `create.html?edit=true&portfolioKey=${encodeURIComponent(key)}`;
                        };

                        // Delete Button
                        const delBtn = document.createElement('button');
                        delBtn.className = 'del-btn';
                        delBtn.title = 'Delete Portfolio';
                        // Trash icon
                        delBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>';
                        delBtn.onclick = (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const currentLang = localStorage.getItem('preferredLang') || 'en';
                            const confMsg = (window.globalTranslations && window.globalTranslations[currentLang] && window.globalTranslations[currentLang].msgDeleteConfirm) 
                                ? window.globalTranslations[currentLang].msgDeleteConfirm 
                                : 'Are you sure you want to delete this portfolio?';
                                
                            if(confirm(confMsg)) {
                                localStorage.removeItem(key);
                                itemWrapper.remove();
                                if(dropdownContent.children.length === 0) {
                                    const noPortfolios = document.createElement('p');
                                    noPortfolios.textContent = 'No portfolios found.';
                                    noPortfolios.classList.add('no-portfolios');
                                    noPortfolios.style.padding = '15px';
                                    noPortfolios.style.color = '#94a3b8';
                                    noPortfolios.style.textAlign = 'center';
                                    dropdownContent.appendChild(noPortfolios);
                                    
                                    const msgDel = (window.globalTranslations && window.globalTranslations[currentLang] && window.globalTranslations[currentLang].msgDeleted) 
                                        ? window.globalTranslations[currentLang].msgDeleted 
                                        : 'Portfolio deleted successfully!';
                                    alert(msgDel);
                                }
                            }
                        };

                        actionsDiv.appendChild(editBtn);
                        actionsDiv.appendChild(delBtn);

                        itemWrapper.appendChild(listItem);
                        itemWrapper.appendChild(actionsDiv);
                        
                        dropdownContent.appendChild(itemWrapper);
                    } else {
                        console.warn(`Invalid portfolio data for key: ${key}`);
                    }
                } catch (error) {
                    console.error(`Error parsing portfolio data for key: ${key}`, error);
                }
            }
        });

        // إذا لم يتم العثور على أي Portfolios
        if (dropdownContent.children.length === 0) {
            const noPortfolios = document.createElement('p');
            noPortfolios.textContent = 'No portfolios found.';
            noPortfolios.classList.add('no-portfolios');
            dropdownContent.appendChild(noPortfolios);
        }

        // تأخير ظهور القائمة
        dropdown.addEventListener('mouseenter', () => {
            clearTimeout(timeoutId); // إلغاء أي تأخير سابق
            dropdownContent.style.display = 'block';
            dropdownContent.style.opacity = '1';
            dropdownContent.style.visibility = 'visible';
        });

        dropdown.addEventListener('mouseleave', () => {
            // تأخير اختفاء القائمة لمدة 500ms
            timeoutId = setTimeout(() => {
                dropdownContent.style.display = 'none';
                dropdownContent.style.opacity = '0';
                dropdownContent.style.visibility = 'hidden';
            }, 500); // 500ms تأخير
        });

        dropdownContent.addEventListener('mouseenter', () => {
            clearTimeout(timeoutId); // إلغاء التأخير إذا كان الماوس فوق القائمة
        });

        dropdownContent.addEventListener('mouseleave', () => {
            // تأخير اختفاء القائمة لمدة 500ms
            timeoutId = setTimeout(() => {
                dropdownContent.style.display = 'none';
                dropdownContent.style.opacity = '0';
                dropdownContent.style.visibility = 'hidden';
            }, 500); // 500ms تأخير
        });
    
