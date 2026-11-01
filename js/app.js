
const recipes = [
    {
        name: "Mediterranean Bowl",
        category: "HEALTHY",
        time: "25 min",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
    },
    {
        name: "Creamy Pasta",
        category: "ITALIAN",
        time: "30 min",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
    },
    {
        name: "Fresh Avocado Toast",
        category: "BREAKFAST",
        time: "10 min",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700"
    }
];

// Screen navigation
function showScreen(screenId) {
    const target = document.getElementById(screenId);

    if (!target || !target.classList.contains("app-screen")) {
        return;
    }

    document.querySelectorAll(".app-screen").forEach(screen => {
        screen.classList.remove("active");
    });

    target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.screen === screenId
        );
    });

    history.replaceState(null, "", `#${screenId}`);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Handle navigation clicks
document.addEventListener("click", event => {
    const button = event.target.closest("[data-screen]");

    if (!button) return;

    event.preventDefault();
    showScreen(button.dataset.screen);
});

// Create recipe cards
function createRecipeCard(recipe) {
    const card = document.createElement("article");

    card.className = "recipe-card";

    const image = document.createElement("img");
    image.src = recipe.image;
    image.alt = recipe.name;
    image.loading = "lazy";

    const info = document.createElement("div");
    info.className = "recipe-info";

    const category = document.createElement("span");
    category.className = "recipe-category";
    category.textContent = recipe.category;

    const title = document.createElement("h3");
    title.textContent = recipe.name;

    const time = document.createElement("p");
    time.textContent = `⏱ ${recipe.time}`;

    info.append(category, title, time);
    card.append(image, info);

    return card;
}

// Display recipes
function displayRecipes(list, containerId) {
    const container = document.getElementById(containerId);

    container.innerHTML = "";

    list.forEach(recipe => {
        container.appendChild(createRecipeCard(recipe));
    });
}

displayRecipes(recipes, "home-recipe-grid");
displayRecipes(recipes, "all-recipe-grid");

// Recipe search
const searchInput = document.getElementById("recipe-search");

searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase();

    const filteredRecipes = recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(searchTerm) ||
        recipe.category.toLowerCase().includes(searchTerm)
    );

    displayRecipes(filteredRecipes, "all-recipe-grid");
});

// Open the requested screen when the app loads
const initialScreen = window.location.hash.slice(1);

if (initialScreen && document.getElementById(initialScreen)?.classList.contains("app-screen")) {
    showScreen(initialScreen);
} else {
    showScreen("home");
}

// Register the Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => console.log("CookSmart Service Worker registered."))
            .catch(error => console.error("Service Worker registration failed:", error));
    });
}
