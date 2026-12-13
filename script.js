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
        isSearching = true;
        searchCount++;

        try {
            const res = await fetch("/api/search", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query })
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || "Search failed.");
            }

            data.results.forEach(api => {
                const card = document.createElement("div");
                card.className = "api-card ai-card";
                const heading = document.createElement("h3");
                heading.textContent = api.name;
                const description = document.createElement("p");
                description.className = "api-desc";
                description.textContent = api.description;
                const link = document.createElement("a");
                link.href = api.link;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.className = "api-btn";
                link.textContent = "Go Get Key →";
                card.append(heading, description, link);
                container.appendChild(card);
            });
            loadingBox.style.display = "none";
        } catch (error) {
            loadingBox.textContent = error.message || "Search failed. Please try again.";
            loadingBox.style.display = "block";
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