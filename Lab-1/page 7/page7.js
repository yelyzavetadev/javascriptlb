// ---- Варіант 1 ----
    let output1 = "";

    for (let i = 1; i <= 8; i++) {
        for (let j = 1; j <= i; j++) {
            output1 += j + " ";
        }
        output1 += "\n";
    }

    document.getElementById("v1").textContent = output1;


    // ---- Варіант 2 ----
    let output2 = "";

    for (let i = 1; i <= 8; i++) {

        for (let k = 1; k < i; k++) {
            output2 += "  ";
        }

        for (let j = i; j <= 8; j++) {
            output2 += j + " ";
        }

        output2 += "\n";
    }

    document.getElementById("v2").textContent = output2;