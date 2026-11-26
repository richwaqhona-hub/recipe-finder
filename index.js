const apiURL = "https://www.themealdb.com/api/json/v1/1";

// Mengambil elemen HTML
const recipeList = document.getElementById("recipeList");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const randomButton = document.getElementById("randomButton");

// Fungsi mencari resep
async function searchRecipes(keyword) {
    if (!keyword.trim()) {
        alert("Masukkan nama makanan terlebih dahulu!");
        return;
    }

    recipeList.innerHTML = "<p>Memuat resep...</p>";

    try {
        const response = await fetch(
            `${apiURL}/search.php?s=${encodeURIComponent(keyword)}`
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil data");
        }

        const data = await response.json();

        displayRecipes(data.meals);

    } catch (error) {
        recipeList.innerHTML =
            "<p class='text-red-600'>Gagal mengambil data resep.</p>";

        console.error(error);
    }
}

// Fungsi menampilkan resep
function displayRecipes(recipes) {
    recipeList.innerHTML = "";

    if (!recipes || recipes.length === 0) {
        recipeList.innerHTML =
            "<p class='text-gray-600'>Resep tidak ditemukan.</p>";
        return;
    }

    recipes.forEach(recipe => {
        const card = document.createElement("div");

        card.className =
            "bg-white rounded-xl shadow overflow-hidden";

        card.innerHTML = `
            <img
                src="${recipe.strMealThumb}"
                alt="${recipe.strMeal}"
                class="w-full h-52 object-cover"
            >

            <div class="p-5">
                <h3 class="text-xl font-bold text-orange-800 mb-2">
                    ${recipe.strMeal}
                </h3>

                <p class="text-gray-600 mb-1">
                    Kategori: ${recipe.strCategory || "-"}
                </p>

                <p class="text-gray-600 mb-4">
                    Asal: ${recipe.strArea || "-"}
                </p>

                <button
                    bg-[#722F37] text-white px-4 py-2 rounded-lg hover:bg-[#57232A] transition
                    onclick="showDetail('${recipe.idMeal}')"
                >
                    Lihat Resep
                </button>
            </div>
        `;

        recipeList.appendChild(card);
    });
}

// Fungsi melihat detail resep

async function showDetail(id) {
    const modal = document.getElementById("detailModal");
    const detailContent = document.getElementById("detailContent");

    modal.classList.remove("hidden");
    detailContent.innerHTML = "<p>Memuat detail resep...</p>";

    try {
        const response = await fetch(
            `${apiURL}/lookup.php?i=${id}`
        );

        const data = await response.json();
        const recipe = data.meals[0];

        let ingredients = "";

        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];
            const measure = recipe[`strMeasure${i}`];

            if (ingredient && ingredient.trim()) {
                ingredients += `
                    <li class="mb-2">
                        ${measure} ${ingredient}
                    </li>
                `;
            }
        }

        detailContent.innerHTML = `
            <img
                src="${recipe.strMealThumb}"
                class="w-full h-64 object-cover rounded-lg mb-4"
            >

            <h2 class="text-2xl font-bold text-orange-700 mb-2">
                ${recipe.strMeal}
            </h2>

            <p class="text-gray-600 mb-4">
                Kategori: ${recipe.strCategory || "-"} |
                Asal: ${recipe.strArea || "-"}
            </p>

            <h3 class="text-xl font-bold mb-3">
                Bahan-bahan
            </h3>

            <ul class="list-disc pl-6 mb-6">
                ${ingredients}
            </ul>

            <h3 class="text-xl font-bold mb-3">
                Cara Membuat
            </h3>

            <p class="text-gray-700 leading-relaxed whitespace-pre-line">
                ${recipe.strInstructions || "Tidak tersedia"}
            </p>
        `;

    } catch (error) {
        detailContent.innerHTML =
            "<p class='text-red-600'>Gagal memuat detail resep.</p>";

        console.error(error);
    }
}

// Tombol menutup pop-up
document.getElementById("closeModal").addEventListener("click", function() {
    document.getElementById("detailModal").classList.add("hidden");
});


// Fungsi mengambil resep acak
async function randomRecipe() {
    recipeList.innerHTML = "<p>Memuat resep acak...</p>";

    try {
        const response = await fetch(`${apiURL}/random.php`);
        const data = await response.json();

        displayRecipes(data.meals);

    } catch (error) {
        recipeList.innerHTML =
            "<p class='text-red-600'>Gagal mengambil resep.</p>";
    }
}

// Tombol pencarian
searchButton.addEventListener("click", function() {
    searchRecipes(searchInput.value);
});

// Pencarian menggunakan Enter
searchInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        searchRecipes(searchInput.value);
    }
});

// Tombol resep acak
randomButton.addEventListener("click", randomRecipe);
