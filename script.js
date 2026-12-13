const API_KEY = window.API_CONFIG && window.API_CONFIG.apiKey;
const searchForm = document.querySelector(".search-form");

const searchInput = document.querySelector(".search-form input");
const cards = document.querySelectorAll(".api-card");
const container = document.getElementById("resultsContainer");

const loadingBox = document.createElement("div");
loadingBox.className = "loading-box";
loadingBox.style.display = "none";
loadingBox.innerHTML = `<div class="spinner"></div><p>Searching...</p>`;
container.appendChild(loadingBox);

let typingTimer;
let searchCount = 0;
let isSearching = false;
const MAX_SEARCHES = 5;

async function runSearch() {
    if (isSearching) return;

    const query = searchInput.value.trim();
    document.querySelectorAll(".ai-card").forEach(el => el.remove());

    if (query === "") {
        cards.forEach(card => card.style.display = "none");
        loadingBox.style.display = "block";
        setTimeout(() => {
            loadingBox.style.display = "none";
            cards.forEach(card => card.style.display = "");
        }, 2000);
        return;
    }

    if (searchCount >= MAX_SEARCHES) {
        loadingBox.innerHTML = `<p>Search limit reached (max 5 searches by one user).</p>`;
        loadingBox.style.display = "block";
        return;
    }

    if (loadingBox.style.display === "block") {
        if (!API_KEY) {
            loadingBox.textContent = "API key is not configured.";
            return;
        }

        isSearching = true;
        searchCount++;

        try {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: `Find 3 best developer APIs for: "${query}". Return JSON array with keys: name, description, link.` }] }],
                    generationConfig: { responseMimeType: "application/json" }
                })
            });

            const data = await res.json();
            const list = JSON.parse(data.candidates[0].content.parts[0].text);
            loadingBox.style.display = "none";

            list.forEach(api => {
                const card = document.createElement("div");
                card.className = "api-card ai-card";
                card.innerHTML = `<h3>${api.name}</h3><p class="api-desc">${api.description}</p><a href="${api.link}" target="_blank" class="api-btn">Go Get Key &rarr;</a>`;
                container.appendChild(card);
            });
        } finally {
            isSearching = false;
        }
    }
}

searchInput.addEventListener("input", () => {
    clearTimeout(typingTimer);

    const query = searchInput.value.toLowerCase().trim();
    document.querySelectorAll(".ai-card").forEach(el => el.remove());
    let found = 0;

    cards.forEach(card => {
        const match = card.textContent.toLowerCase().includes(query);
        card.style.display = match ? "" : "none";
        if (match) found++;
    });

    loadingBox.style.display = found === 0 && query !== "" ? "block" : "none";

    if (found === 0 && query !== "") {
        typingTimer = setTimeout(() => {
            runSearch();
        }, 1000);
    }
});

searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearTimeout(typingTimer);
    runSearch();
});