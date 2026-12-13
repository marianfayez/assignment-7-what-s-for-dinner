var recipes = [
  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "./images/chicken stir-fry.avif",
    ingredients: [
      "500g chicken breast",
      "2 bell peppers",
      "1 broccoli head",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots,broccoli). Cook for 3-4 minutes.",
    ],
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
    rating: [4.5, "(324 reviews)"],
    spanImgGreen: "Easy",
    spanImgBlue: "Asian",
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "./images/French Onion Soup.avif",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
    ],
    rating: [4.7, "(267 reviews)"],
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning",
    ],
    spanImgGreen: "Intermediate",
    spanImgBlue: "Mediterranean",
    extendedPreparation: true,
  },
  {
    name: "Creamy Tuscan Chicken",
    description:
      "Tender chicken in a creamy sauce with spinach and sun-dried tomatoes",
    image: "./images/creamy-tuscan-chicken.jpg",
    ingredients: [
      "4 chicken breasts",
      "2 tablespoons olive oil",
      "3 garlic cloves, minced",
      "1/2 cup sun-dried tomatoes",
      "1 cup heavy cream",
      "2 cups fresh spinach",
      "1/2 cup grated Parmesan",
    ],
    instructions: [
      "Season the chicken with salt and pepper.",
      "Heat olive oil in a pan and cook the chicken until golden and cooked through.",
      "Remove the chicken and sauté the garlic and sun-dried tomatoes.",
      "Add the cream and Parmesan, then stir until the sauce thickens.",
      "Add spinach and return the chicken to the pan. Simmer for a few minutes.",
    ],
    rating: [4.8, "(412 reviews)"],
    tips: [
      "Use a meat thermometer to check that the chicken is cooked.",
      "Add a splash of broth if the sauce becomes too thick.",
      "Serve with pasta, rice, or crusty bread.",
    ],
    spanImgGreen: "Easy",
    spanImgBlue: "Italian",
  },
  {
    name: "Vegetable Fried Rice",
    description:
      "A quick fried rice packed with colorful vegetables and savory flavor",
    image: "./images/vegetable-fried-rice.jpg",
    ingredients: [
      "3 cups cooked rice, chilled",
      "1 cup mixed vegetables",
      "2 eggs, lightly beaten",
      "2 tablespoons soy sauce",
      "2 green onions, sliced",
      "1 tablespoon sesame oil",
    ],
    instructions: [
      "Heat sesame oil in a large pan or wok.",
      "Add the vegetables and cook until tender.",
      "Push the vegetables to one side and scramble the eggs in the pan.",
      "Add the chilled rice and soy sauce, then stir-fry until heated through.",
      "Top with sliced green onions and serve.",
    ],
    rating: [4.6, "(305 reviews)"],
    tips: [
      "Cold rice works best because it is less sticky.",
      "Add the soy sauce gradually and taste as you go.",
      "You can add chicken or tofu for extra protein.",
    ],
    spanImgGreen: "Easy",
    spanImgBlue: "Asian",
    extendedPreparation: true,
  },
  {
    name: "Baked Salmon with Lemon",
    description: "Flaky oven-baked salmon with lemon, garlic, and fresh herbs",
    image: "./images/baked-salmon-lemon.jpg",
    ingredients: [
      "4 salmon fillets",
      "1 lemon, sliced",
      "2 garlic cloves, minced",
      "2 tablespoons olive oil",
      "1 teaspoon dried oregano",
      "Fresh parsley",
    ],
    instructions: [
      "Preheat the oven to 200°C (400°F).",
      "Place the salmon fillets on a lined baking tray.",
      "Mix olive oil, garlic, and oregano, then brush over the salmon.",
      "Top with lemon slices and bake for 12–15 minutes.",
      "Garnish with fresh parsley and serve.",
    ],
    rating: [4.9, "(528 reviews)"],
    tips: [
      "Avoid overcooking so the salmon stays tender.",
      "Check the thickest part of the fillet for doneness.",
      "Serve with roasted vegetables or rice.",
    ],
    spanImgGreen: "Easy",
    spanImgBlue: "Mediterranean",
  },
  {
    name: "Mushroom Risotto",
    description: "Creamy Italian rice with sautéed mushrooms and Parmesan",
    image: "./images/mushroom-risotto.jpg",
    ingredients: [
      "1 1/2 cups Arborio rice",
      "250g mushrooms, sliced",
      "1 small onion, finely chopped",
      "4 cups warm vegetable broth",
      "1/2 cup grated Parmesan",
      "2 tablespoons butter",
      "1 tablespoon olive oil",
    ],
    instructions: [
      "Heat the olive oil in a pan and cook the mushrooms until browned.",
      "In a pot, sauté the onion with butter until soft.",
      "Add the rice and stir for one minute.",
      "Add warm broth a ladle at a time, stirring until absorbed before adding more.",
      "Stir in the mushrooms and Parmesan, then serve warm.",
    ],
    rating: [4.7, "(361 reviews)"],
    tips: [
      "Keep the broth warm while cooking the risotto.",
      "Stir often to help the rice become creamy.",
      "Add the broth gradually rather than all at once.",
    ],
    spanImgGreen: "Intermediate",
    spanImgBlue: "Italian",
    extendedPreparation: true,
  },
];

var currentIndex = 0;

function showRecipe(index) {
  var recipe = recipes[index];

  document.getElementById("recipeImage").src = recipe.image;
  document.getElementById("recipeScore").textContent = recipe.rating[0];
  document.getElementById("recipeReviews").textContent = recipe.rating[1];
  document.getElementById("recipeName").textContent = recipe.name;
  document.getElementById("recipeDescription").textContent = recipe.description;
  document.getElementById("spanImgGreen").textContent = recipe.spanImgGreen;
  document.getElementById("spanImgBlue").textContent = recipe.spanImgBlue;

  ingredientsList.innerHTML = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsList.innerHTML += `
     <div class="d-flex gap-2 align-items-center">
        <span class="badge rounded-circle background-main text-white p-2">${i + 1}</span>
        <p class="text-muted mb-0">${recipe.ingredients[i]}</p>
    </div>
    `;
  }
  instructionsList.innerHTML = "";
  for (var i = 0; i < recipe.instructions.length; i++) {
    instructionsList.innerHTML += `
    <div class="d-flex gap-2 align-items-center">
        <div class="d-flex rounded-4 background-main text-white py-2 px-3 align-items-center justify-content-center">
            <p class="mb-0">${i + 1}</p>
        </div>
        <p class="text-muted mb-0"> ${recipe.instructions[i]}</p>
    </div>
     
    `;
  }
  tipsList.innerHTML = "";
  for (var i = 0; i < recipe.tips.length; i++) {
    tipsList.innerHTML += `
    <div class="item-tip rounded-3 p-3 d-flex gap-2 align-items-center">
        <div class="check-icon p-2 d-flex align-items-center justify-content-center rounded-circle">
             <i class="fa-solid fa-check text-white"></i>
        </div>
        <p class="mb-0">${recipe.tips[i]}</p>
    </div>
     
    `;
  }
  var prepWarning = document.getElementById("prepWarning");

  if (recipe.extendedPreparation) {
    prepWarning.classList.remove("d-none");
  } else {
    prepWarning.classList.add("d-none");
  }
}
showRecipe(currentIndex);

document
  .getElementById("anotherRecipeBtn")
  .addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % recipes.length;
    showRecipe(currentIndex);
  });
