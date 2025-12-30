const questions = document.querySelectorAll('.question');
    let currentIndex = parseInt(localStorage.getItem('currentIndex')) || 0;

    function showQuestion(index) {
        questions.forEach(q => q.classList.remove('active'));
        questions[index].classList.add('active');
        localStorage.setItem('currentIndex', index);
    }

    // Відображаємо додаткове поле для претензій
    document.querySelectorAll('input[name="q2"]').forEach(radio => {
        radio.addEventListener('change', () => {
            document.getElementById('complaint-details').style.display = radio.value === 'Так' ? 'block' : 'none';
        });
    });

    // Встановлюємо збережені відповіді
    questions.forEach((q, i) => {
        const inputs = q.querySelectorAll('input[type="radio"]');
        inputs.forEach(input => {
            if(localStorage.getItem('q'+i) === input.value) input.checked = true;
        });
        if(i === 2 && localStorage.getItem('q2-detail')) {
            document.getElementById('q2-detail').value = localStorage.getItem('q2-detail');
            if(localStorage.getItem('q2') === 'Так') document.getElementById('complaint-details').style.display = 'block';
        }
    });

    showQuestion(currentIndex);

    document.getElementById('nextBtn').addEventListener('click', () => {
        saveAnswers();
        if(currentIndex < questions.length - 1) {
            currentIndex++;
            showQuestion(currentIndex);
        } else {
            showSummary();
        }
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
        saveAnswers();
        if(currentIndex > 0) {
            currentIndex--;
            showQuestion(currentIndex);
        }
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
        localStorage.clear();
        location.reload();
    });

    function saveAnswers() {
        questions.forEach((q, i) => {
            const selected = q.querySelector('input[type="radio"]:checked');
            if(selected) localStorage.setItem('q'+i, selected.value);
        });
        const detail = document.getElementById('q2-detail').value;
        if(detail) localStorage.setItem('q2-detail', detail);
    }

    function showSummary() {
        saveAnswers();
        const summary = document.getElementById('summary');
        summary.innerHTML = "<h3>Ваші відповіді:</h3>";
        questions.forEach((q, i) => {
            const answer = localStorage.getItem('q'+i);
            let text = answer;
            if(i === 2 && answer === 'Так') {
                const detail = localStorage.getItem('q2-detail') || '';
                text += ` (деталі: ${detail})`;
            }
            summary.innerHTML += `<p>${i+1}. ${text || 'Не обрано'}</p>`;
        });
        summary.style.display = 'block';
    }