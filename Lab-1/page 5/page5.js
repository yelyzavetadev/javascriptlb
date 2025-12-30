function calculateFactorial() {
    const n = parseInt(document.getElementById("nValue").value);

    if (isNaN(n)) {
        document.getElementById("result").innerHTML =
            "Помилка: введіть значення N!";
        return;
    }

    let factorial = 1;

    for (let i = 1; i <= n; i++) {
        factorial *= i;
    }

    document.getElementById("result").innerHTML =
        `Факторіал числа ${n} = ${factorial}`;
}
