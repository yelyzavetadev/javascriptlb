
    // --- Початкові товари ---
    let products = [
        { name: "Чашка", price: 120, qty: 1 },
        { name: "Футболка", price: 350, qty: 2 },
        { name: "Книга", price: 280, qty: 1 }
    ];

    let deletedProducts = [];

    // --- Стан ---
    let step = 0;
    let payment = "";
    let delivery = "";
    let address = "";
    let comment = "";

    const title = document.getElementById("title");
    const screen = document.getElementById("screen");
    const nextBtn = document.getElementById("nextBtn");
    const backBtn = document.getElementById("backBtn");

    function showCart() {
        title.textContent = "Кошик";
        screen.innerHTML = "";

        // Товари в кошику
        products.forEach((p, i) => {
            screen.innerHTML += `
                <p>
                    ${p.name} — ${p.price} грн × 
                    <input type="number" min="1" value="${p.qty}" data-id="${i}">
                    <button class="x" data-del="${i}">X</button>
                </p>
            `;
        });

        // Видалені товари
        if(deletedProducts.length > 0){
            screen.innerHTML += `<h3>Видалені товари:</h3>`;
            deletedProducts.forEach((p, i) => {
                screen.innerHTML += `
                    <p>
                        ${p.name} — ${p.price} грн × ${p.qty} 
                        <button class="x" data-restore="${i}">Відновити</button>
                    </p>
                `;
            });
        }

        // Обробка кліків на видалення/відновлення
        screen.onclick = e => {
            if (e.target.dataset.del) {
                deletedProducts.push(products[e.target.dataset.del]);
                products.splice(e.target.dataset.del, 1);
                showCart();
            }
            if (e.target.dataset.restore) {
                products.push(deletedProducts[e.target.dataset.restore]);
                deletedProducts.splice(e.target.dataset.restore,1);
                showCart();
            }
        };

        // Обробка зміни кількості
        screen.oninput = e => {
            if (e.target.dataset.id) {
                products[e.target.dataset.id].qty = +e.target.value;
            }
        };
    }

    function showPayment() {
        title.textContent = "Спосіб оплати";
        screen.innerHTML = `
            <label><input type="radio" name="pay" value="Картка" ${payment==="Картка"?"checked":""}> Картка</label><br>
            <label><input type="radio" name="pay" value="Готівка" ${payment==="Готівка"?"checked":""}> Готівка</label><br>
            <label><input type="radio" name="pay" value="Google Pay" ${payment==="Google Pay"?"checked":""}> Google Pay</label>
        `;
    }

    function showDelivery() {
        title.textContent = "Доставка";
        screen.innerHTML = `
            <label><input type="radio" name="del" value="Кур'єр" ${delivery==="Кур'єр"?"checked":""}> Кур'єр</label><br>
            <label><input type="radio" name="del" value="Пошта" ${delivery==="Пошта"?"checked":""}> Пошта</label><br>
            <label><input type="radio" name="del" value="Самовивіз" ${delivery==="Самовивіз"?"checked":""}> Самовивіз</label>
        `;
    }

    function showAddress() {
        title.textContent = "Адреса доставки";
        screen.innerHTML = `
            <input type="text" id="addr" placeholder="Введіть адресу" value="${address}">
        `;
    }

    function showComment() {
        title.textContent = "Коментар";
        screen.innerHTML = `
            <textarea id="comm" placeholder="Коментар...">${comment}</textarea>
        `;
    }

    function showPaymentScreen() {
        title.textContent = "Оплата";
        screen.innerHTML = `
            <p>Метод оплати: ${payment}</p>
            <p>Натисніть далі для завершення</p>
        `;
    }

    function showSummary() {
        title.textContent = "Замовлення оформлено!";
        let total = products.reduce((s,p)=> s + p.price * p.qty, 0);

        screen.innerHTML = `<h3>Ваше замовлення:</h3>`;

        products.forEach(p => {
            screen.innerHTML += `<p>${p.name} × ${p.qty} = ${p.price*p.qty} грн</p>`;
        });

        screen.innerHTML += `
            <p><b>Сума:</b> ${total} грн</p>
            <p><b>Оплата:</b> ${payment}</p>
            <p><b>Доставка:</b> ${delivery}</p>
            <p><b>Адреса:</b> ${address}</p>
            <p><b>Коментар:</b> ${comment || "-"}</p>
        `;

        nextBtn.style.display = "none";
        backBtn.style.display = "none";
    }

    function render() {
        backBtn.style.display = step > 0 ? "inline-block" : "none";

        if (step === 0) showCart();
        if (step === 1) showPayment();
        if (step === 2) showDelivery();
        if (step === 3) showAddress();
        if (step === 4) showComment();
        if (step === 5) showPaymentScreen();
        if (step === 6) showSummary();
    }

    nextBtn.onclick = () => {
        if (step === 1) {
            const p = document.querySelector("input[name='pay']:checked");
            if (!p) return alert("Оберіть спосіб оплати!");
            payment = p.value;
        }

        if (step === 2) {
            const d = document.querySelector("input[name='del']:checked");
            if (!d) return alert("Оберіть спосіб доставки!");
            delivery = d.value;
        }

        if (step === 3) {
            address = document.getElementById("addr").value;
            if (!address) return alert("Вкажіть адресу!");
        }

        if (step === 4) {
            comment = document.getElementById("comm").value;
        }

        step++;
        render();
    };

    backBtn.onclick = () => {
        if (step > 0) step--;
        render();
    };

    render();