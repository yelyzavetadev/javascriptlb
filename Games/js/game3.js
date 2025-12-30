let level = 1;
let score = 0;

document.getElementById("startBtn").onclick = startGame;

function startGame() {

    let size = 2 + level;
    let grid = size * size;

    document.getElementById("board").style.gridTemplateColumns = `repeat(${size}, 70px)`;

    let targetColor = randomColor();

    document.getElementById("info").innerHTML = 
        `Рівень: ${level} — знайди цей колір →`;

    document.getElementById("targetBox").style.background = targetColor;
    document.getElementById("board").innerHTML = "";

    let correctIndex = Math.floor(Math.random() * grid);

    for (let i = 0; i < grid; i++) {

        let cell = document.createElement("div");
        cell.className = "cell";

        cell.style.background = (i === correctIndex) 
            ? targetColor 
            : randomColor();

        cell.onclick = () => checkAnswer(i === correctIndex);

        document.getElementById("board").appendChild(cell);
    }
}

function checkAnswer(correct) {
    if (correct) {
        score++;
        level++;
        startGame();
    } else {
        alert("❌ Неправильно! Гра завершена.\nТвій рахунок: " + score);
        location.reload();
    }
}

function randomColor() {
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    return `rgb(${r},${g},${b})`;
}