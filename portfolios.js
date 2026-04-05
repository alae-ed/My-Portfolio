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
                        const listItem = document.createElement('a');
                        listItem.textContent = `${portfolio.nom} ${portfolio.prenom}`;
                        listItem.href = `cv.html?portfolioKey=${encodeURIComponent(key)}`;
                        listItem.classList.add('portfolio-link');
                        dropdownContent.appendChild(listItem);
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
    
