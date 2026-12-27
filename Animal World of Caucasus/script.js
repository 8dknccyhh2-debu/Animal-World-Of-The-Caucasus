const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const animalCards = document.querySelectorAll(".animal-card");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function filterAnimals() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;

    animalCards.forEach(function(card) {
        const animalName = card.querySelector("h3").textContent.toLowerCase();
        const animalCategory = card.dataset.category;

        const matchesSearch = animalName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            animalCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

animalCards.forEach(function(card) {
    const animalName = card.querySelector("h3").textContent;

    const button = document.createElement("button");
    button.classList.add("favorite-button");

    if (favorites.includes(animalName)) {
        button.textContent = "★ В избранном";
        button.classList.add("active");
    } else {
        button.textContent = "☆ В избранное";
    }

    card.appendChild(button);

    button.addEventListener("click", function() {
        if (favorites.includes(animalName)) {
            favorites = favorites.filter(function(name) {
                return name !== animalName;
            });

            button.textContent = "☆ В избранное";
            button.classList.remove("active");
        } else {
            favorites.push(animalName);

            button.textContent = "★ В избранном";
            button.classList.add("active");
        }

        saveFavorites();
    });
});

searchInput.addEventListener("input", filterAnimals);
categorySelect.addEventListener("change", filterAnimals);