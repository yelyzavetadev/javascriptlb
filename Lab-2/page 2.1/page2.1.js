        function processArray() {
            // Отримуємо рядок з input і перетворюємо в масив чисел
            const input = document.getElementById("numbers").value;
            const array = input.split(',').map(Number);

            // Від’ємні числа
            const negativeArray = array.filter(num => num < 0);

            // Сортуємо за спаданням
            negativeArray.sort((a, b) => b - a);

            // Виводимо результат
            document.getElementById("originalArray").textContent = "Початковий масив: " + array.join(', ');
            document.getElementById("negativeArray").textContent = "Від’ємні елементи за спаданням: " + negativeArray.join(', ')};