
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const recipeContainer = document.getElementById("recipeContainer");
const message = document.getElementById("message");

const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

let debounceTimer;
let activeController = null;

async function searchRecipes(query) {
    if (!query.trim()) {
        recipeContainer.innerHTML = "";
        message.textContent = "Please enter a recipe name!";
        return;
    }

    message.innerHTML = `
    <div class="loading-spinner"></div>
    <p class="loading-text">Finding delicious recipes...</p>
`;
    recipeContainer.innerHTML = "";

    try {
      // Cancel the previous request
if (activeController) {
    activeController.abort();
}

activeController = new AbortController();

const response = await fetch(
    API_URL + encodeURIComponent(query),
    { signal: activeController.signal }
);

        if (!response.ok) {
            throw new Error("Something went wrong!");
        }

        const data = await response.json();

        if (!data.meals) {
            message.textContent = "No recipes found. Try another search!";
            return;
        }

        message.textContent = `Found ${data.meals.length} recipes!`;

        data.meals.forEach(meal => {
            const card = document.createElement("div");
            card.className = "recipe-card";

card.innerHTML = `
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
    <div class="recipe-info">
        <h3>${meal.strMeal}</h3>
        <p>${meal.strCategory || "Delicious Recipe"}</p>
        <button>View Recipe →</button>
    </div>
`;

card.querySelector("button").addEventListener("click", () => {
    openRecipeModal(meal);
});


            recipeContainer.appendChild(card);
        });

    } catch (error) {
    if (error.name === "AbortError") {
        return;
    }

    message.textContent = "Unable to load recipes. Please try again!";
    console.error(error);
}
}

// Search button
searchBtn.addEventListener("click", () => {
    clearTimeout(debounceTimer);
    searchRecipes(searchInput.value);
});

// Debounced live search
searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
        searchRecipes(searchInput.value);
    }, 500);
});

// Recipe Details Popup
function openRecipeModal(meal) {
    const modal = document.getElementById("recipeModal");

    document.getElementById("modalImage").src = meal.strMealThumb;
    document.getElementById("modalTitle").textContent = meal.strMeal;
    document.getElementById("modalCategory").textContent =
        `${meal.strCategory || "Recipe"} | ${meal.strArea || "International"}`;

    const ingredientsList = document.getElementById("modalIngredients");
    ingredientsList.innerHTML = "";

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];

        if (ingredient && ingredient.trim()) {
            const item = document.createElement("li");
            item.textContent = `${measure || ""} ${ingredient}`.trim();
            ingredientsList.appendChild(item);
        }
    }

    document.getElementById("modalInstructions").textContent =
        meal.strInstructions || "No instructions available.";

    modal.style.display = "flex";
}

// Close popup
document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("recipeModal").style.display = "none";
});

// Close when clicking outside
document.getElementById("recipeModal").addEventListener("click", (event) => {
    if (event.target.id === "recipeModal") {
        event.target.style.display = "none";
    }
});

// Close with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        document.getElementById("recipeModal").style.display = "none";
    }
});

// Clear Search
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", () => {
    clearTimeout(debounceTimer);

    searchInput.value = "";
    recipeContainer.innerHTML = "";

    message.textContent = "What's cooking today? 🍴";

    document.getElementById("recipeModal").style.display = "none";
});
