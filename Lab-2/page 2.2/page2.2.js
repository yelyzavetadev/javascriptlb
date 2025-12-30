        function processArray() {
            const input = document.getElementById("arrayInput").value;
            const array = input.split(',').map(Number);

            // Обробка: заміна непарних чисел на квадратний корінь
            const processedArray = array.map(num => (num % 2 !== 0 ? Math.sqrt(num) : num));

            // Вивід результатів
            document.getElementById("originalArray").textContent = "Початковий масив: " + array.join(', ');
            document.getElementById("processedArray").textContent = "Після обробки: " + processedArray.join(', ');
        }