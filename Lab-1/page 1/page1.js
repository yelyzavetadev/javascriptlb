function calculateCircle() {
    const r = parseFloat(document.getElementById('radius').value);

    if (isNaN(r) || r <= 0) {
        document.getElementById('result').innerHTML = 'Помилка: введіть додатній радіус!';
        return;
    }

    const perimeter = 2 * Math.PI * r;
    const area = Math.PI * r * r;

    document.getElementById('result').innerHTML = 
        `Периметр круга: ${perimeter.toFixed(2)}<br>` +
        `Площа круга: ${area.toFixed(2)}`;
}
