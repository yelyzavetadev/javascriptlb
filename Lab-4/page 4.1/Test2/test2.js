const survey = [
    {
        question: "Скільки буде 3 + 5?",
        type: "radio",
        options: ["6", "7", "8", "9"],
        correct: "8"
    },
    {
        question: "Яка літера йде перед 'Д'?",
        type: "radio",
        options: ["Г", "Е", "В", "Б"],
        correct: "Г"
    },
    {
        question: "Якого кольору сонце?",
        type: "radio",
        options: ["Червоне", "Жовте", "Синє", "Чорне"],
        correct: "Жовте"
    },
    {
        question: "Скільки буде 9 − 4?",
        type: "radio",
        options: ["3", "4", "5", "6"],
        correct: "5"
    },
    {
        question: "Яка перша літера алфавіту?",
        type: "radio",
        options: ["Г", "А", "Д", "Б"],
        correct: "А"
    },
    {
        question: "Яка геометрична фігура має 3 кути?",
        type: "radio",
        options: ["Квадрат", "Трикутник", "Коло", "Ромб"],
        correct: "Трикутник"
    },
    {
        question: "Який сьогодні день після понеділка?",
        type: "radio",
        options: ["Четвер", "Неділя", "Вівторок", "П'ятниця"],
        correct: "Вівторок"
    },
    {
        question: "Який колір утворюється, якщо змішати синій і жовтий?",
        type: "radio",
        options: ["Зелений", "Помаранчевий", "Фіолетовий", "Чорний"],
        correct: "Зелений"
    },
    {
        question: "Який місяць іде після квітня?",
        type: "radio",
        options: ["Липень", "Грудень", "Травень", "Листопад"],
        correct: "Травень"
    },
    {
        question: "Скільки сторін у квадрата?",
        type: "radio",
        options: ["2", "3", "4", "5"],
        correct: "4"
    }
];
    let currentIndex = parseInt(localStorage.getItem("currentIndex")) || 0;
    let answers = JSON.parse(localStorage.getItem("answers")) || {};

    const qElem = document.getElementById("question");
    const aElem = document.getElementById("answers");
    const restartBtn = document.getElementById("restartBtn");

    function renderQuestion() {
        const q = survey[currentIndex];
        qElem.textContent = q.question;
        aElem.innerHTML = "";

        q.options.forEach(opt => {
            aElem.innerHTML += `
                <label style="display:block; margin:3px 0;">
                    <input type="radio" name="answer" value="${opt}"
                    ${answers[currentIndex] === opt ? "checked" : ""}>
                    ${opt}
                </label>
            `;
        });
    }

    function saveProgress() {
        localStorage.setItem("answers", JSON.stringify(answers));
        localStorage.setItem("currentIndex", currentIndex);
    }

    document.getElementById("nextBtn").onclick = () => {
        const selected = document.querySelector("input[name='answer']:checked");
        if (!selected) {
            alert("Оберіть відповідь!");
            return;
        }

        answers[currentIndex] = selected.value;
        saveProgress();

        if (currentIndex < survey.length - 1) {
            currentIndex++;
            renderQuestion();
        } else {
            showResult();
        }
    };

    document.getElementById("backBtn").onclick = () => {
        if (currentIndex > 0) {
            currentIndex--;
            renderQuestion();
        }
    };

    function showResult() {
        qElem.textContent = "Результат:";

        let html = "";
        let score = 0;

        survey.forEach((q, i) => {
            let user = answers[i] || "—";
            let isCorrect = user === q.correct;
            let mark = isCorrect ? "✔" : "✖";

            if (isCorrect) score++;

            html += `
                <p>
                    <b>${q.question}</b><br>
                    Ваша відповідь: ${user} 
                    <span style="font-size:20px; font-weight:bold; color:${isCorrect ? "green" : "red"};">
                        ${mark}
                    </span>
                    <br>
                    Правильно: ${q.correct}
                </p>
            `;
        });

        html += `<h3>Ваш результат: ${score} / ${survey.length}</h3>`;

        aElem.innerHTML = html;

        document.getElementById("nextBtn").style.display = "none";
        document.getElementById("backBtn").style.display = "none";

        restartBtn.style.display = "inline-block";
        localStorage.clear();
    }

    restartBtn.onclick = () => {
        currentIndex = 0;
        answers = {};
        renderQuestion();
        restartBtn.style.display = "none";
        document.getElementById("nextBtn").style.display = "inline-block";
        document.getElementById("backBtn").style.display = "inline-block";
    };

    renderQuestion();