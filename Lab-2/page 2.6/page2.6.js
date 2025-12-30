function groupScript() {
            const roles = document.getElementById("rolesInput").value.split(',').map(r => r.trim());
            const scriptLines = document.getElementById("scriptInput").value.split('\n');

            // Об'єкт для зберігання рядків по ролях
            const grouped = {};
            roles.forEach(role => grouped[role] = []);

            // Проходимо по кожному рядку сценарію
            scriptLines.forEach((line, index) => {
                const parts = line.split(':');
                if (parts.length >= 2) {
                    const role = parts[0].trim();
                    const text = parts.slice(1).join(':').trim(); // у випадку, якщо текст містить ':'
                    if (grouped.hasOwnProperty(role)) {
                        grouped[role].push(`${index + 1}) ${text}`);
                    }
                }
            });

            // Формуємо готовий текст
            let resultText = '';
            roles.forEach(role => {
                resultText += `${role}:\n`;
                if (grouped[role].length > 0) {
                    resultText += grouped[role].join('\n') + '\n';
                }
                resultText += '\n';
            });

            document.getElementById("result").value = resultText.trim();
        }