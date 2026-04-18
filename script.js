let wordsData = {};

async function loadData() {
    const res = await fetch("data.json");
    wordsData = await res.json()
}

function getFilteredWords() {
    const length = document.getElementById("lengthFilter").value;
    const minFreq = document.getElementById("minFreq").value;
    
    return Object.entries(wordsData).filter(([word, [freq, len]]) => {
        if (length && len != length) return false;
        if (minFreq && freq < minFreq) return false;
        return true;
    });
}

function generate(){
    const container = document.getElementById("words");
    container.innerHTML = "";

    const filtered = getFilteredWords();

    const shuffled = filtered.sort(() => 0.5 - Math.random());

    const selected = shuffled.slice(0,10);

    selected.forEach(([word, [freq, len]]) => {
        const div = document.createElement("div");
        div.className = "word";
        div.textContent = `${word} (freq: ${freq}, len: ${len})`;
        container.appendChild(div);
    })
}

loadData();