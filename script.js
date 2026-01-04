const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const gameCards = document.querySelectorAll(".game-card");

function filterGames() {
    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;

    gameCards.forEach(card => {
        const title = card.dataset.title.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = title.includes(searchValue);
        const matchesCategory = categoryValue === "all" || category === categoryValue;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

searchInput.addEventListener("input", filterGames);
categoryFilter.addEventListener("change", filterGames);
