function findLexemes() {
            const text = document.getElementById("textInput").value;

            // а) Дробові числа (роздільник може бути '.' або ',')
            const floatRegex = /\b\d+[.,]\d+\b/g;
            const floats = text.match(floatRegex) || [];

            // б) Фрагменти тексту без пропусків, що містять '@'
            const emailRegex = /\b\S+@\S+\b/g;
            const emails = text.match(emailRegex) || [];

            // Вивід результатів
            const floatList = document.getElementById("floatResults");
            floatList.innerHTML = floats.length ? floats.map(f => `<li>${f}</li>`).join('') : '<li>Не знайдено</li>';

            const emailList = document.getElementById("emailResults");
            emailList.innerHTML = emails.length ? emails.map(e => `<li>${e}</li>`).join('') : '<li>Не знайдено</li>';
        }