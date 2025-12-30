const keeper = document.getElementById("keeper");
const ball = document.getElementById("ball");
const zones = document.querySelectorAll(".zone");

let locked = false;

// аудио
const soundKick = new Audio("./sounds/kick.mp3");   // удар по мячу
const soundSave = new Audio("./sounds/save.mp3");   // сейв вратаря
const soundGoal = new Audio("./sounds/goal.mp3");   // гол

// спрайты с мячом и без
const sprites = {
  center_idle: "img/start.png",
  center_save: "img/center_ball.png",
  center_no: "img/center_no_ball.png",

  top_left_save: "img/top_left_ball.png",
  top_left_no: "img/top_left_no_ball.png",

  bottom_left_save: "img/bottom_left_ball.png",
  bottom_left_no: "img/bottom_left_no_ball.png",

  top_right_save: "img/top_right_ball.png",
  top_right_no: "img/top_right_no_ball.png",

  bottom_right_save: "img/bottom_right_ball.png",
  bottom_right_no: "img/bottom_right_no_ball.png",
};

// размеры для каждого движения
const keeperSizes = {
  center_idle: "110px",    // стоячий центр
  center_jump: "65px",    // прыжок в центр
  top_left: "220px",       // прыжок верх-влево
  bottom_left: "270px",    // прыжок низ-влево
  top_right: "220px",      // прыжок верх-вправо
  bottom_right: "270px"    // прыжок низ-вправо
};

// позиции вратаря
const keeperPositions = {
  top_left: { left: "25%", bottom: "110px" },       // верх-влево
  bottom_left: { left: "25%", bottom: "-20px" },     // низ-влево, ниже
  center: { left: "50%", bottom: "55px" },          // центр
  top_right: { left: "75%", bottom: "110px" },      // верх-вправо
  bottom_right: { left: "75%", bottom: "-20px" }     // низ-вправо, ниже
};



// старт
reset();

zones.forEach(zone => {
  zone.addEventListener("click", () => {
    if (locked) return;
    locked = true;

    const shot = zone.dataset.shot;
    shoot(shot);
  });
});

function shoot(playerShot) {
  const keeperMove = randomMove();

  moveBall(playerShot);

  // звук удара по мячу
  soundKick.play();

  setTimeout(() => {
    keeper.style.left = keeperPositions[keeperMove].left;
    keeper.style.bottom = keeperPositions[keeperMove].bottom;

    // задаём размер для каждой позиции
    if (keeperMove === "center") {
      keeper.style.width = keeperSizes.center_jump;
    } else {
      keeper.style.width = keeperSizes[keeperMove];
    }

    // спрайт с мячом или без
    if (playerShot === keeperMove) {
      keeper.src = sprites[keeperMove + "_save"];
      ball.style.opacity = "0";  // мяч в руках
      soundSave.play();          // звук сейва
    } else {
      keeper.src = sprites[keeperMove + "_no"];
      ball.style.opacity = "1";  // мяч остаётся
      soundGoal.play();          // звук гола
    }
  }, 200);

  setTimeout(reset, 1200);
}

function moveBall(shot) {
  const positions = {
    top_left: { left: "16.5%", bottom: "185px" },
    bottom_left: { left: "16.5%", bottom: "75px" },
    center: { left: "50%", bottom: "130px" },
    top_right: { left: "83.5%", bottom: "185px" },
    bottom_right: { left: "83.5%", bottom: "75px" }
  };

  ball.style.left = positions[shot].left;
  ball.style.bottom = positions[shot].bottom;
}

function randomMove() {
  const moves = [
    "top_left",
    "bottom_left",
    "center",
    "top_right",
    "bottom_right"
  ];
  return moves[Math.floor(Math.random() * moves.length)];
}

function reset() {
  keeper.style.left = keeperPositions.center.left;
  keeper.style.bottom = keeperPositions.center.bottom;
  keeper.style.width = keeperSizes.center_idle; // стоячий
  keeper.src = sprites.center_idle;
  ball.style.left = "50%";
  ball.style.bottom = "-120px";
  ball.style.opacity = "1";
  locked = false;
}