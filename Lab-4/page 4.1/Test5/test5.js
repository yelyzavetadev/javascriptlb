// ====== ВОПРОСЫ ======
const survey = [
    {
        id: 1,
        question: "Як часто ви подорожуєте?",
        options: ["Раз на рік", "2–3 рази на рік", "Частіше ніж 3 рази"]
    },
    {
        id: 2,
        question: "Який тип подорожей вам подобається?",
        options: ["Пляжний відпочинок", "Екскурсійний тур", "Активний туризм"]
    },
    {
        id: 3,
        question: "Яку країну ви хочете відвідати?",
        options: ["Італія", "Іспанія", "Туреччина"]
    },
    {
        id: 4,
        question: "На який термін ви подорожуєте?",
        options: ["3–5 днів", "7–10 днів", "Більше 10 днів"]
    },
    {
        id: 5,
        question: "Який бюджет подорожі?",
        options: ["До 500$", "500–1000$", "Понад 1000$"]
    },
    {
        id: 6,
        question: "Тип проживання?",
        options: ["Готель", "Апартаменти", "Хостел"]
    }
];

// ====== ТУРЫ ======
const tours = [
    {
        name: "Пляжний відпочинок у Туреччині",
        type: "Пляжний відпочинок",
        country: "Туреччина",
        duration: "7–10 днів",
        budget: "500–1000$",
        housing: "Готель"
    },
    {
        name: "Екскурсійний тур Італією",
        type: "Екскурсійний тур",
        country: "Італія",
        duration: "7–10 днів",
        budget: "Понад 1000$",
        housing: "Готель"
    },
    {
        name: "Активний тур в Іспанії",
        type: "Активний туризм",
        country: "Іспанія",
        duration: "3–5 днів",
        budget: "До 500$",
        housing: "Хостел"
    }
];

// ====== DOM ======
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const saveBtn = document.getElementById("saveBtn");
const restartBtn = document.getElementById("restartBtn");

// ====== СОСТОЯНИЕ ======
let currentIndex = 0;
let answers = {};

// ====== ПОКАЗ ВОПРОСА ======
function renderQuestion() {
    const q = survey[currentIndex];
    questionEl.textContent = q.question;
    answersEl.innerHTML = "";

    q.options.forEach(opt => {
        const label = document.createElement("label");
        label.style.display = "block";

        label.innerHTML = `
            <input type="radio" name="answer" value="${opt}">
            ${opt}
        `;
        answersEl.appendChild(label);
    });

    saveBtn.style.display = "none";
}

// ====== КНОПКА ДАЛІ ======
nextBtn.onclick = () => {
    const selected = document.querySelector("input[name='answer']:checked");
    if (!selected) {
        alert("Оберіть варіант відповіді!");
        return;
    }

    answers[survey[currentIndex].id] = selected.value;
    currentIndex++;

    if (currentIndex < survey.length) {
        renderQuestion();
    } else {
        nextBtn.style.display = "none";
        saveBtn.style.display = "inline-block";
        questionEl.textContent = "Натисніть «Зберегти», щоб побачити результат";
        answersEl.innerHTML = "";
    }
};

// ====== КНОПКА ЗБЕРЕГТИ ======
saveBtn.onclick = () => {
    showResult();
};

// ====== РЕЗУЛЬТАТ ======
function showResult() {
    questionEl.textContent = "Рекомендовані тури для вас";
    answersEl.innerHTML = "";

    const ratedTours = tours.map(tour => {
        let score = 0;
        if (tour.type === answers[2]) score++;
        if (tour.country === answers[3]) score++;
        if (tour.duration === answers[4]) score++;
        if (tour.budget === answers[5]) score++;
        if (tour.housing === answers[6]) score++;
        return { ...tour, score };
    }).sort((a, b) => b.score - a.score);

    ratedTours.forEach(tour => {
        if (tour.score > 0) {
            answersEl.innerHTML += `
                <div>
                    <h3>${tour.name}</h3>
                    <p>Країна: ${tour.country}</p>
                    <p>Тип: ${tour.type}</p>
                    <p>Бюджет: ${tour.budget}</p>
                    <p>Проживання: ${tour.housing}</p>
                    <b>Відповідність: ${tour.score}/5</b>
                </div>
                <hr>
            `;
        }
    });

    saveBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
}

// ====== ПОЧАТИ ЗАНОВО ======
restartBtn.onclick = () => {
    currentIndex = 0;
    answers = {};
    nextBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
    renderQuestion();
};

// ====== СТАРТ ======
renderQuestion();
