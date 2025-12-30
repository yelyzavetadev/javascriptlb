function addLanguageSuperscript() {
            const links = document.querySelectorAll('a[hreflang]');
            links.forEach(link => {
                // Перевіряємо, чи індекс уже доданий
                if (!link.querySelector('sup')) {
                    const hreflang = link.getAttribute('hreflang');
                    const langCode = hreflang.split('-')[0];
                    const sup = document.createElement('sup');
                    sup.textContent = langCode;
                    link.appendChild(sup);
                }
            });
        }

        function removeLanguageSuperscript() {
            const links = document.querySelectorAll('a sup');
            links.forEach(sup => sup.remove());
        }