 const terms = document.querySelectorAll("dfn");
    if (terms.length > 0) {

        let termList = [];
        terms.forEach((dfn, i) => {
            let text = dfn.textContent.trim();
            if (!dfn.id) dfn.id = "term-" + (i + 1);
            termList.push({ word: text, id: dfn.id });
        });

        termList.sort((a, b) => a.word.localeCompare(b.word, "uk"));

        const container = document.createElement("div");
        container.className = "term-index";

        const title = document.createElement("h2");
        title.textContent = "Пошуковий індекс термінів";
        container.appendChild(title);

        const grid = document.createElement("div");
        grid.className = "index-columns";

        let currentGroup = null;
        let currentLetter = "";

        termList.forEach(item => {
            let firstLetter = item.word[0].toUpperCase();

            if (firstLetter !== currentLetter) {
                currentLetter = firstLetter;
                currentGroup = document.createElement("div");
                currentGroup.className = "group";

                const groupTitle = document.createElement("div");
                groupTitle.className = "group-letter";
                groupTitle.textContent = currentLetter;

                currentGroup.appendChild(groupTitle);
                grid.appendChild(currentGroup);
            }

            const link = document.createElement("a");
            link.href = "#" + item.id;
            link.textContent = item.word;

            currentGroup.appendChild(link);
        });

        container.appendChild(grid);
        document.body.appendChild(container);
    }