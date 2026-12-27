const favoritesList = document.getElementById("favoritesList");
const emptyMessage = document.getElementById("emptyMessage");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const animals = [
    { name: "Кавказский тур", image: "images/tur.jpg", link: "tur.html" },
    { name: "Бурый медведь", image: "images/bear.jpg", link: "bear.html" },
    { name: "Рысь", image: "images/lynx.jpg", link: "lynx.html" },
    { name: "Волк", image: "images/wolf.jpg", link: "wolf.html" },
    { name: "Серна", image: "images/chamois.jpg", link: "chamois.html" },
    { name: "Беркут", image: "images/eagle.jpg", link: "eagle.html" },
    { name: "Благородный олень", image: "images/deer.jpg", link: "deer.html" },
    { name: "Косуля", image: "images/roe.jpg", link: "roe.html" },
    { name: "Кабан", image: "images/boar.jpg", link: "boar.html" },
    { name: "Кавказский леопард", image: "images/leopard.jpg", link: "leopard.html" },
    { name: "Лисица", image: "images/fox.jpg", link: "fox.html" },
    { name: "Кавказский улар", image: "images/snowcock.jpg", link: "snowcock.html" }
];

function showFavorites() {
    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    favorites.forEach(function(favoriteName) {
        const animal = animals.find(function(item) {
            return item.name === favoriteName;
        });

        if (!animal) return;

        const card = document.createElement("div");
        card.classList.add("animal-card");

        card.innerHTML = `
            <img src="${animal.image}" alt="${animal.name}">
            <h3>${animal.name}</h3>
            <a href="${animal.link}" class="details-button">Подробнее</a>
        `;

        const removeButton = document.createElement("button");
        removeButton.classList.add("favorite-button", "active");
        removeButton.textContent = "★ Убрать из избранного";

        removeButton.addEventListener("click", function() {
            favorites = favorites.filter(function(name) {
                return name !== favoriteName;
            });

            localStorage.setItem("favorites", JSON.stringify(favorites));

            showFavorites();
        });

        card.appendChild(removeButton);
        favoritesList.appendChild(card);
    });
}

showFavorites();