// --- Великий набір слів ---
const wordList = ["яблуко","банан","груша","слива","апельсин","ківі","ананас","виноград","мандарин","персик",
                  "лімон","арбуз","картопля","морква","огірок","помідор","капуста","шпинат","буряк","часник",
                  "перець","огірочок","полуниця","чорниця","малина","вишня","кабачок","баклажан","томат",
                  "горох","квасоля","цукіні","редиска","броколі","спаржа","цибуля","імбир","кориця","м’ята",
                  "базилік","розмарин","лаванда","салат","рукола","мигдаль","горіхи","фундук","кеш’ю","арахіс",
                  "печиво","шоколад","йогурт","молоко","сир","сметана","вершки"];

// --- Випадковий вибір слів ---
function getRandomWords(count){
    return wordList.sort(() => Math.random() - 0.5).slice(0, count);
}

// --- Елементи ---
const startBtn = document.getElementById("startBtn");
const wordTable = document.getElementById("wordTable");
const inputArea = document.getElementById("inputArea");
const userInput = document.getElementById("userInput");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");

let displayedWords = [];

startBtn.onclick = () => {
    const count = Number(document.getElementById("wordCount").value); 
    const time = Number(document.getElementById("displayTime").value) * 1000;

    displayedWords = getRandomWords(count);

    wordTable.innerHTML = "";
    displayedWords.forEach(word => {
        const div = document.createElement("div");
        div.textContent = word;
        wordTable.appendChild(div);
    });

    inputArea.style.display = "none";
    result.innerHTML = "";

    setTimeout(() => {
        wordTable.innerHTML = "";
        inputArea.style.display = "block";
        userInput.value = "";
        userInput.focus();
    }, time);
};

checkBtn.onclick = () => {
    const inputWords = userInput.value.toLowerCase().split(/[\s,]+/).filter(w=>w);

    let correct = 0;
    displayedWords.forEach(word=>{
        if(inputWords.includes(word.toLowerCase())) correct++;
    });

    const percent = ((correct / displayedWords.length) * 100).toFixed(2);
    result.innerHTML = `<h3>Ви запам’ятали ${correct} з ${displayedWords.length} слів (${percent}%)</h3>`;
};