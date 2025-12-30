document.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector(".container");
    container.innerHTML = ""; // очистка контейнера

    const canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 400;
    canvas.style.background = "#333";
    canvas.style.border = "2px solid white";
    canvas.style.borderRadius = "10px";
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const box = 20; // размер клетки
    let snake = [{x: 9*box, y: 9*box}];
    let direction;
    let food = {x: Math.floor(Math.random()*20)*box, y: Math.floor(Math.random()*20)*box};
    let score = 0;
    let game;

    // счет
    let scoreDiv = document.createElement("div");
    scoreDiv.textContent = "Рахунок: 0";
    container.appendChild(scoreDiv);

    // кнопка заново
    let restartBtn = document.createElement("button");
    restartBtn.textContent = "Заново";
    restartBtn.classList.add("btnback"); // присваиваем твой класс
    container.appendChild(restartBtn);

    restartBtn.addEventListener("click", () => {
        clearInterval(game);
        initGame();
    });

    function changeDirection(event) {
        if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(event.key)) {
            event.preventDefault(); // отключаем прокрутку страницы
        }
        if(event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
        if(event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
        if(event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
        if(event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    }

    document.addEventListener("keydown", changeDirection);

    function collision(head, array){
        for(let i=0; i<array.length; i++){
            if(head.x === array[i].x && head.y === array[i].y) return true;
        }
        return false;
    }

    function draw() {
        ctx.fillStyle = "#222";
        ctx.fillRect(0,0,canvas.width,canvas.height);

        // еда
        ctx.fillStyle = "red";
        ctx.fillRect(food.x, food.y, box, box);

        // змейка
        for(let i=0; i<snake.length; i++){
            ctx.fillStyle = i===0 ? "lime" : "green";
            ctx.fillRect(snake[i].x, snake[i].y, box, box);
        }

        let snakeX = snake[0].x;
        let snakeY = snake[0].y;

        if(direction === "LEFT") snakeX -= box;
        if(direction === "RIGHT") snakeX += box;
        if(direction === "UP") snakeY -= box;
        if(direction === "DOWN") snakeY += box;

        // поедание еды
        if(snakeX === food.x && snakeY === food.y){
            score++;
            scoreDiv.textContent = "Рахунок: " + score;
            food = {x: Math.floor(Math.random()*20)*box, y: Math.floor(Math.random()*20)*box};
        } else {
            snake.pop();
        }

        let newHead = {x: snakeX, y: snakeY};

        if(snakeX < 0 || snakeY < 0 || snakeX >= canvas.width || snakeY >= canvas.height || collision(newHead, snake)){
            clearInterval(game);
            alert("💥 Гра завершена! Твій рахунок: " + score);
            return;
        }

        snake.unshift(newHead);
    }

    function initGame(){
        snake = [{x: 9*box, y: 9*box}];
        direction = undefined;
        score = 0;
        scoreDiv.textContent = "Рахунок: 0";
        food = {x: Math.floor(Math.random()*20)*box, y: Math.floor(Math.random()*20)*box};
        clearInterval(game);
        game = setInterval(draw, 150);
    }

    initGame(); // старт игры
});
