const nav = document.querySelector("nav");
    const headings = document.querySelectorAll("h2, h3");
    const list = document.createElement("ul");

    let counter = 1;

    headings.forEach(h => {
        // додаємо id автоматично, якщо немає
        if (!h.id) {
            h.id = "header-" + counter++;
        }

        const item = document.createElement("li");

        if (h.tagName === "H3") {
            item.classList.add("h3");
        }

        const link = document.createElement("a");
        link.href = "#" + h.id;
        link.textContent = h.textContent;

        item.appendChild(link);
        list.appendChild(item);
    });

    nav.appendChild(list);