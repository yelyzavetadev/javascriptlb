   // отримуємо всі <dfn> з data-search
    const terms = document.querySelectorAll('dfn[data-search]');
    const paragraphs = document.querySelectorAll('p');

    terms.forEach(term => {
        const id = term.id;
        const regexStr = term.dataset.search;
        const regex = new RegExp(regexStr, 'gi'); // регістронезалежно
        const termText = term.textContent;

        paragraphs.forEach(p => {
            // пропускаємо абзаци, де вже є тег dfn
            if (p.querySelector('dfn')) return;

            p.innerHTML = p.textContent.replace(regex, match => {
                return `<a class="term-link" href="#${id}">${match}</a>`;
            });
        });
    });