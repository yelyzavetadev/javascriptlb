const survey = [
    {
        id: 1,
        question: "Який твій улюблений жанр: Анімація чи Ігри?",
        type: "radio",
        options: ["Анімація", "Ігри"],
        next: answer => answer === "Анімація" ? 2 : 3
    },
    {
        id: 2,
        question: "Яка студія створила мультфільм 'У пошуках Немо'?",
        type: "radio",
        options: ["Pixar", "Disney", "DreamWorks", "Studio Ghibli"],
        correct: "Pixar",
        next: 4
    },
    {
        id: 3,
        question: "Яка гра відома як 'The Legend of Zelda'?",
        type: "radio",
        options: ["Nintendo", "Sony", "Microsoft", "EA"],
        correct: "Nintendo",
        next: 4
    },
    {
        id: 4,
        question: "Скільки персонажів головної групи у 'Avengers' на старті фільму?",
        type: "radio",
        options: ["4", "5", "6", "7"],
        correct: "6",
        next: null
    }
];

let history = [];
let currentId = 1;
let answers = {};

const qElem = document.getElementById("question");
const aElem = document.getElementById("answers");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

function renderQuestion(){
    const q = survey.find(s => s.id === currentId);
    qElem.textContent = q.question;
    aElem.innerHTML = "";

    if(q.type === "radio"){
        q.options.forEach(opt => {
            aElem.innerHTML += `
                <label style="display:block; margin:3px 0;">
                    <input type="radio" name="answer" value="${opt}" 
                    ${answers[currentId] === opt ? "checked":""}>
                    ${opt}
                </label>
            `;
        });
    }
    if(q.type === "checkbox"){
        q.options.forEach(opt => {
            let checked = answers[currentId] && answers[currentId].includes(opt) ? "checked" : "";
            aElem.innerHTML += `
                <label style="display:block; margin:3px 0;">
                    <input type="checkbox" name="answer" value="${opt}" ${checked}>
                    ${opt}
                </label>
            `;
        });
    }

    backBtn.style.display = history.length > 0 ? "inline-block" : "none";
    nextBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
}

nextBtn.onclick = ()=>{
    const q = survey.find(s => s.id === currentId);
    let selected;
    if(q.type === "radio"){
        const sel = document.querySelector("input[name='answer']:checked");
        if(!sel) return alert("Оберіть відповідь!");
        selected = sel.value;
    } else if(q.type === "checkbox"){
        const sel = Array.from(document.querySelectorAll("input[name='answer']:checked")).map(e=>e.value);
        if(sel.length === 0) return alert("Оберіть хоча б один варіант!");
        selected = sel;
    }

    answers[currentId] = selected;
    history.push(currentId);

    let next = typeof q.next === "function" ? q.next(selected) : q.next;
    if(next){
        currentId = next;
        renderQuestion();
    } else {
        showResult();
    }
};

backBtn.onclick = ()=>{
    if(history.length === 0) return;
    currentId = history.pop();
    renderQuestion();
};

function showResult(){
    qElem.textContent = "Результат";
    aElem.innerHTML = "";

    let score = 0;
    survey.forEach(q=>{
        if(q.correct && answers[q.id] === q.correct) score++;
    });

    survey.forEach(q=>{
        if(q.correct){
            let mark = answers[q.id] === q.correct ? "✔" : "✖";
            aElem.innerHTML += `<p>${q.question}<br>Ваша відповідь: ${answers[q.id]} <b style="color:${mark==="✔"?"green":"red"}">${mark}</b> Правильна: ${q.correct}</p>`;
        }
    });

    aElem.innerHTML += `<h3>Ваш рахунок: ${score} / ${survey.filter(q=>q.correct).length}</h3>`;

    nextBtn.style.display = "none";
    backBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
}

// Кнопка "Почати заново"
restartBtn.onclick = () => {
    currentId = 1;
    answers = {};
    history = [];
    renderQuestion();
};

renderQuestion();