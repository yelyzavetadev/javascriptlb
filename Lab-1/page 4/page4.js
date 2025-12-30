let counters = [0, 0, 0, 0, 0, 0];

function checkRange() {
    const x = parseFloat(document.getElementById("numberInput").value);

    if (isNaN(x)) {
        document.getElementById("currentResult").innerHTML =
            "Помилка: введіть число!";
        return;
    }

    let rangeText = "";

    if (x < -70) {
        counters[0]++;
        rangeText = "x < -70";
    } else if (x < -15) {
        counters[1]++;
        rangeText = "-70 ≤ x < -15";
    } else if (x < 5) {
        counters[2]++;
        rangeText = "-15 ≤ x < 5";
    } else if (x < 15) {
        counters[3]++;
        rangeText = "5 ≤ x < 15";
    } else if (x <= 50) {
        counters[4]++;
        rangeText = "15 ≤ x ≤ 50";
    } else {
        counters[5]++;
        rangeText = "x > 50";
    }

    document.getElementById("currentResult").innerHTML =
        `Введене число належить до діапазону: <b>${rangeText}</b>`;

    document.getElementById("c1").innerText = counters[0];
    document.getElementById("c2").innerText = counters[1];
    document.getElementById("c3").innerText = counters[2];
    document.getElementById("c4").innerText = counters[3];
    document.getElementById("c5").innerText = counters[4];
    document.getElementById("c6").innerText = counters[5];
}