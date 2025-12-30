function calculateNumbers() {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const n3 = parseFloat(document.getElementById('num3').value);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        document.getElementById('result').innerHTML = "Помилка: введіть усі три числа!";
        return;
    }

    const product = n1 * n2 * n3;
    const average = (n1 + n2 + n3) / 3;
    const maximum = Math.max(n1, n2, n3);
    const minimum = Math.min(n1, n2, n3);

    document.getElementById('result').innerHTML = 
        `Добуток: ${product}<br>` +
        `Середнє арифметичне: ${average.toFixed(2)}<br>` +
        `Максимальне: ${maximum}<br>` +
        `Мінімальне: ${minimum}`;
}