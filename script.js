let wordsData = {};
let currentLang = "hy";

const translations = {
    hy: {
        title: "Բառեր",
        length: "Երկարություն:",
        freq: "Նվազագույն հաճախականություն:",
        refresh: "Թարմացնել",
        button: "Eng"
    },
    en: {
        title: "Words",
        length: "Length:",
        freq: "Min Frequency",
        refresh: "Refresh",
        button: "Arm"
    }
}

async function loadData() {
    try {
        const res = await fetch("data.json");
        wordsData = await res.json();
    } catch (error) {
        console.error("Error loading data:", error);
    }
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

function changeLanguage(){
    currentLang = currentLang === "hy" ? "en" : "hy";
    const language = translations[currentLang];
    document.getElementById("title").textContent = language.title;
    document.getElementById("lengthFilterLabel").textContent = language.length;
    document.getElementById("minFreqLabel").textContent = language.freq;
    document.getElementById("refreshButton").textContent = language.refresh;
    document.getElementById("languageButton").textContent = language.button;
}

loadData();