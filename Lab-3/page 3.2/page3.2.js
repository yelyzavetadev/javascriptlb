function generateAbbrList() {
        // перевірка — якщо уже є список, не створюємо другий
        if (document.getElementById("abbrList")) return;

        const abbrElements = document.querySelectorAll('abbr[title]');
        if (abbrElements.length === 0) return;

        const dl = document.createElement('dl');
        dl.id = "abbrList"; // задаємо ID для контролю дублювання
        const added = new Set();

        abbrElements.forEach(abbr => {
            const key = abbr.textContent.trim();
            const value = abbr.getAttribute('title').trim();

            if (!added.has(key)) {
                const dt = document.createElement('dt');
                dt.textContent = key;

                const dd = document.createElement('dd');
                dd.textContent = value;

                dl.appendChild(dt);
                dl.appendChild(dd);

                added.add(key);
            }
        });

        const button = document.getElementById("makeListBtn");
        button.before(dl);
    }