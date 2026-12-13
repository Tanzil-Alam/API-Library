const searchInput = document.querySelector(".search-form input");
const cards = document.querySelectorAll(".api-card");
const container = document.getElementById("resultsContainer");

const loadingBox = document.createElement("div");
loadingBox.className = "loading-box";
loadingBox.style.display = "none";
loadingBox.innerHTML = `<div class="spinner"></div><p>Searching...</p>`;
container.appendChild(loadingBox);

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    let found = 0;

    cards.forEach(card => {
        const match = card.textContent.toLowerCase().includes(query);
        card.style.display = match ? "" : "none";
        if (match) found++;
    });

    loadingBox.style.display = found === 0 && query !== "" ? "block" : "none";
});