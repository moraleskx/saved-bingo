function generateCard() {
    const columns = {
        S: generateRange(1, 15),
        A: generateRange(16, 30),
        V: generateRange(31, 45),
        E: generateRange(46, 60),
        D: generateRange(61, 75)
    };

    const card = document.getElementById("card");
    card.innerHTML = "";

    const table = document.createElement("table");

    // Header row
    const headerRow = document.createElement("tr");
    ["S", "A", "V", "E", "D"].forEach(letter => {
        const th = document.createElement("th");
        th.innerText = letter;
        headerRow.appendChild(th);
    });
    table.appendChild(headerRow);

    // Number rows
    for (let row = 0; row < 5; row++) {
        const tr = document.createElement("tr");
        ["S", "A", "V", "E", "D"].forEach((col, colIndex) => {
            const td = document.createElement("td");

            // Free space center
            if (row === 2 && colIndex === 2) {
                td.innerText = "FREE";
            } else {
                td.innerText = columns[col][row];
            }

            tr.appendChild(td);
        });
        table.appendChild(tr);
    }

    card.appendChild(table);
}

function generateRange(min, max) {
    let numbers = [];
    for (let i = min; i <= max; i++) numbers.push(i);
    return shuffle(numbers).slice(0, 5).sort((a, b) => a - b);
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Generate first card when page loads
window.onload = generateCard;
