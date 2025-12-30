const survey = [
    {id:1, question:"2 + 2 = ?", type:"radio", options:["3","4","5"], correct:"4", next:2},
    {id:2, question:"5 - 3 = ?", type:"radio", options:["1","2","3"], correct:"2", next:3},
    {id:3, question:"3 * 3 = ?", type:"radio", options:["6","9","12"], correct:"9", next:4},
    {id:4, question:"10 / 2 = ?", type:"radio", options:["2","5","8"], correct:"5", next:5},
    {id:5, question:"Яка буква після 'А'?", type:"radio", options:["Б","В","Г"], correct:"Б", next:6},
    {id:6, question:"Яка буква перед 'Г'?", type:"radio", options:["А","Б","В"], correct:"В", next:7},
    {id:7, question:"Скільки днів у тижні?", type:"radio", options:["5","6","7"], correct:"7", next:8},
    {id:8, question:"Який місяць іде після лютого?", type:"radio", options:["Січень","Березень","Квітень"], correct:"Березень", next:9},
    {id:9, question:"Який колір суміші синього та жовтого?", type:"radio", options:["Зелений","Фіолетовий","Помаранчевий"], correct:"Зелений", next:10},
    {id:10, question:"Що важче: 1 кг заліза чи 1 кг пір'я?", type:"radio", options:["Залізо","Пір'я","Рівно"], correct:"Рівно", next:11},
    {id:11, question:"5 + 7 = ?", type:"radio", options:["11","12","13"], correct:"12", next:12},
    {id:12, question:"9 - 4 = ?", type:"radio", options:["5","6","7"], correct:"5", next:13},
    {id:13, question:"10 * 0 = ?", type:"radio", options:["0","1","10"], correct:"0", next:14},
    {id:14, question:"20 / 5 = ?", type:"radio", options:["4","5","6"], correct:"4", next:15},
    {id:15, question:"Яка буква після 'Д'?", type:"radio", options:["Е","Ж","З"], correct:"Е", next:16},
    {id:16, question:"Яка буква перед 'Ж'?", type:"radio", options:["Е","Д","З"], correct:"Е", next:17},
    {id:17, question:"Скільки місяців у році?", type:"radio", options:["10","11","12"], correct:"12", next:18},
    {id:18, question:"Який день після понеділка?", type:"radio", options:["Вівторок","Середа","Неділя"], correct:"Вівторок", next:19},
    {id:19, question:"Що легше: 500 г води чи 500 г піску?", type:"radio", options:["Вода","Пісок","Рівно"], correct:"Рівно", next:20},
    {id:20, question:"Який колір змішується із червоним, щоб отримати фіолетовий?", type:"radio", options:["Синій","Жовтий","Зелений"], correct:"Синій", next:null}
];

let history = [];
let currentId = 1;
let answers = {};

// --- Завантаження прогресу ---
if(localStorage.getItem("surveyProgress20")){
    const data = JSON.parse(localStorage.getItem("surveyProgress20"));
    currentId = data.currentId;
    answers = data.answers;
    history = data.history;
}

const qElem = document.getElementById("question");
const aElem = document.getElementById("answers");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const saveBtn = document.getElementById("saveBtn");
const restartBtn = document.getElementById("restartBtn");

function renderQuestion(){
    const q = survey.find(s=>s.id===currentId);
    qElem.textContent = q.question;
    aElem.innerHTML = "";

    q.options.forEach(opt=>{
        aElem.innerHTML += `<label style="display:block; margin:3px 0;">
            <input type="radio" name="answer" value="${opt}" 
            ${answers[currentId]===opt?"checked":""}> ${opt}
        </label>`;
    });

    backBtn.style.display = history.length > 0 ? "inline-block" : "none";
    nextBtn.style.display = "inline-block";
    saveBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
}

nextBtn.onclick = ()=>{
    const sel = document.querySelector("input[name='answer']:checked");
    if(!sel) return alert("Оберіть відповідь!");
    answers[currentId] = sel.value;
    history.push(currentId);

    const next = survey.find(s=>s.id===currentId).next;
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

saveBtn.onclick = ()=>{
    localStorage.setItem("surveyProgress20", JSON.stringify({
        currentId,
        answers,
        history
    }));
    alert("Прогрес збережено! Можете продовжити пізніше.");
};

function showResult(){
    qElem.textContent = "Результат опитування";
    aElem.innerHTML = "";

    let score = 0;
    survey.forEach(q=>{
        let mark = answers[q.id]===q.correct?"✔":"✖";
        if(mark==="✔") score++;
        aElem.innerHTML += `<p>${q.question}<br>Ваша відповідь: ${answers[q.id]} <b style="color:${mark==="✔"?"green":"red"}">${mark}</b> Правильна: ${q.correct}</p>`;
    });

    aElem.innerHTML += `<h3>Ваш рахунок: ${score} / ${survey.length}</h3>`;

    nextBtn.style.display = "none";
    backBtn.style.display = "none";
    saveBtn.style.display = "none";
    restartBtn.style.display = "inline-block";

    localStorage.removeItem("surveyProgress20");
}

restartBtn.onclick = ()=>{
    currentId = 1;
    answers = {};
    history = [];
    renderQuestion();
};

renderQuestion();