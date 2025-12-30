function replaceText() {
            let text = document.getElementById("textInput").value;

            // а) Дефіси між словами з пробілами => тире
            text = text.replace(/(\w)\s+-\s+(\w)/g, '$1–$2');

            // а) Дефіси на початку рядка => тире
            text = text.replace(/(^|\n)-+/g, '$1–');

            // б) Пробіли перед px => прибираємо
            text = text.replace(/(\d+)\s+px/g, '$1px');

            document.getElementById("result").value = text;
        }