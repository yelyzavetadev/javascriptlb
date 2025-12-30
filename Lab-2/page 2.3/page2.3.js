function findClosestElement(array, startIndex, targetValue) {
            if (!array || array.length === 0) return null;

            if (startIndex < 0) startIndex = 0;
            if (startIndex >= array.length) startIndex = array.length - 1;

            let closestIndex = startIndex;
            let minDiff = Math.abs(array[startIndex] - targetValue);

            for (let i = startIndex; i < array.length; i++) {
                const diff = Math.abs(array[i] - targetValue);
                if (diff < minDiff) {
                    minDiff = diff;
                    closestIndex = i;
                }
            }

            return {
                index: closestIndex,
                value: array[closestIndex],
                difference: targetValue - array[closestIndex]
            };
        }

        function runSearch() {
            const array = document.getElementById("arrayInput").value.split(',').map(Number);
            const startIndex = Number(document.getElementById("startIndex").value);
            const targetValue = Number(document.getElementById("targetValue").value);

            const result = findClosestElement(array, startIndex, targetValue);

            const resultDiv = document.getElementById("result");
            if (!result) {
                resultDiv.textContent = "Масив порожній!";
                return;
            }

            resultDiv.innerHTML = `
                <p>Близький елемент: <span style="color: green;">${result.value}</span></p>
                <p>Індекс елемента: <span style="color: blue;">${result.index}</span></p>
                <p>Різниця від потрібного значення: <span style="red;">${result.difference}</span></p>
            `;
        }