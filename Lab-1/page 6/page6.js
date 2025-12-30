function showProgression() {
    const s = parseFloat(document.getElementById("startValue").value);
    const k = parseFloat(document.getElementById("ratioValue").value);

    if (isNaN(s) || isNaN(k)) {
        document.getElementById("result").innerHTML =
            "Помилка: введіть значення s та k!";
        return;
    }

    let resultText = "Перші 10 членів прогресії:<br>";
    let current = s;

    for (let i = 1; i <= 10; i++) {
        resultText += `a${i} = ${current}<br>`;
        current *= k;
    }

    document.getElementById("result").innerHTML = resultText;
}