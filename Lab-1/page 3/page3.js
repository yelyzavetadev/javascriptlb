function solveQuadratic() {
    const a = parseFloat(document.getElementById('a').value);
    const b = parseFloat(document.getElementById('b').value);
    const c = parseFloat(document.getElementById('c').value);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        document.getElementById('result').innerHTML = 'Помилка: введіть всі коефіцієнти!';
        return;
    }

    if (a === 0) {
        document.getElementById('result').innerHTML = 'Коефіцієнт a не може бути 0 (це не квадратне рівняння)';
        return;
    }

    const discriminant = b*b - 4*a*c;

    if (discriminant < 0) {
        document.getElementById('result').innerHTML = 'Рівняння немає дійсних коренів';
    } else if (discriminant === 0) {
        const root = -b / (2*a);
        document.getElementById('result').innerHTML = `Рівняння має один корінь: x = ${root.toFixed(3)}`;
    } else {
        const sqrtD = Math.sqrt(discriminant);
        const root1 = (-b + sqrtD) / (2*a);
        const root2 = (-b - sqrtD) / (2*a);
        document.getElementById('result').innerHTML = 
            `Рівняння має два корені:<br>x₁ = ${root1.toFixed(3)}<br>x₂ = ${root2.toFixed(3)}`;
    }
}
