var ingredients = [];

var meals = [
  {
    name: "Chicken Rice",
    items: ["chicken", "rice"],
    image: "images/chicken-rice.jpg",
    ingredients: ["1 chicken breast", "1 cup rice", "1 tablespoon oil", "salt", "pepper"],
    steps: [
      "Cook the rice according to the package instructions.",
      "Season the chicken with salt and pepper.",
      "Heat oil in a pan over medium heat.",
      "Cook the chicken until browned and fully cooked.",
      "Serve the chicken over the rice."
    ]
  },
  {
    name: "Egg Toast",
    items: ["egg", "bread"],
    image: "images/egg-toast.jpg",
    ingredients: ["2 eggs", "2 slices bread", "1 tablespoon butter", "salt"],
    steps: [
      "Toast the bread until golden.",
      "Heat butter in a pan.",
      "Crack the eggs into the pan and cook to your liking.",
      "Season with salt.",
      "Place the eggs on the toast and serve."
    ]
  },
  {
    name: "Pasta",
    items: ["pasta", "sauce"],
    image: "images/pasta.jpg",
    ingredients: ["8 ounces pasta", "1 cup pasta sauce", "water", "salt"],
    steps: [
      "Bring salted water to a boil.",
      "Add pasta and cook until tender.",
      "Drain the pasta.",
      "Warm the sauce in a separate pan.",
      "Mix pasta with sauce and serve."
    ]
  },
  {
    name: "Quesadilla",
    items: ["tortilla", "cheese"],
    image: "images/quesadilla.jpg",
    ingredients: ["1 tortilla", "1 cup shredded cheese", "1 teaspoon butter"],
    steps: [
      "Heat a pan over medium heat.",
      "Lightly butter the pan.",
      "Place tortilla in the pan and add cheese to one side.",
      "Fold tortilla in half.",
      "Cook until golden and the cheese is melted.",
      "Slice and serve."
    ]
  },
  {
    name: "Grilled Cheese",
    items: ["bread", "cheese", "butter"],
    image: "images/grilled-cheese.jpg",
    ingredients: ["2 slices bread", "2 slices cheese", "1 tablespoon butter"],
    steps: [
      "Butter one side of each slice of bread.",
      "Place one slice butter-side down in a pan.",
      "Add cheese, then top with the second slice of bread.",
      "Cook until golden on both sides.",
      "Serve warm."
    ]
  },
  {
    name: "Turkey Sandwich",
    items: ["bread", "turkey", "cheese"],
    image: "images/turkey-sandwich.jpg",
    ingredients: ["2 slices bread", "3 slices turkey", "1 slice cheese", "lettuce", "mustard"],
    steps: [
      "Lay out the bread slices.",
      "Add turkey, cheese, and lettuce.",
      "Spread mustard if desired.",
      "Close the sandwich and slice in half.",
      "Serve immediately."
    ]
  },
  {
    name: "Peanut Butter Toast",
    items: ["bread", "peanut butter"],
    image: "images/peanut-butter-toast.jpg",
    ingredients: ["2 slices bread", "2 tablespoons peanut butter"],
    steps: [
      "Toast the bread.",
      "Spread peanut butter over each slice.",
      "Serve while warm."
    ]
  },
  {
    name: "Banana Peanut Butter Toast",
    items: ["bread", "peanut butter", "banana"],
    image: "images/banana-toast.jpg",
    ingredients: ["2 slices bread", "2 tablespoons peanut butter", "1 banana"],
    steps: [
      "Toast the bread.",
      "Spread peanut butter on the toast.",
      "Slice the banana and place it on top.",
      "Serve immediately."
    ]
  },
  {
    name: "Oatmeal",
    items: ["oats", "milk"],
    image: "images/oatmeal.jpg",
    ingredients: ["1 cup oats", "2 cups milk", "pinch of salt"],
    steps: [
      "Heat the milk in a pot over medium heat.",
      "Stir in the oats and salt.",
      "Cook until thickened, stirring often.",
      "Serve warm."
    ]
  },
  {
    name: "Yogurt Parfait",
    items: ["yogurt", "granola", "banana"],
    image: "images/yogurt-parfait.jpg",
    ingredients: ["1 cup yogurt", "1/2 cup granola", "1 banana"],
    steps: [
      "Spoon yogurt into a bowl or cup.",
      "Add granola on top.",
      "Slice banana and add it.",
      "Serve immediately."
    ]
  },
  {
    name: "Chicken Wrap",
    items: ["chicken", "tortilla", "lettuce"],
    image: "images/chicken-wrap.jpg",
    ingredients: ["1 tortilla", "1 cooked chicken breast", "1 cup lettuce", "dressing"],
    steps: [
      "Warm the tortilla slightly.",
      "Slice the cooked chicken.",
      "Add chicken and lettuce to the tortilla.",
      "Drizzle dressing if desired.",
      "Roll the wrap and serve."
    ]
  },
  {
    name: "Cheese Omelet",
    items: ["egg", "cheese"],
    image: "images/cheese-omelet.jpg",
    ingredients: ["2 eggs", "1/4 cup shredded cheese", "1 teaspoon butter", "salt", "pepper"],
    steps: [
      "Beat the eggs in a bowl.",
      "Heat butter in a pan.",
      "Pour in the eggs and cook gently.",
      "Add cheese before folding.",
      "Cook until set and serve."
    ]
  },
  {
    name: "Scrambled Eggs",
    items: ["egg", "butter"],
    image: "images/scrambled-eggs.jpg",
    ingredients: ["2 eggs", "1 tablespoon butter", "salt", "pepper"],
    steps: [
      "Crack eggs into a bowl and whisk.",
      "Heat butter in a pan over low to medium heat.",
      "Add eggs and stir gently.",
      "Cook until soft and fluffy.",
      "Season and serve."
    ]
  },
  {
    name: "Fried Rice",
    items: ["rice", "egg", "soy sauce"],
    image: "images/fried-rice.jpg",
    ingredients: ["2 cups cooked rice", "1 egg", "1 tablespoon soy sauce", "1 tablespoon oil"],
    steps: [
      "Heat oil in a pan.",
      "Cook the egg and scramble it.",
      "Add the rice and stir.",
      "Pour in soy sauce and mix well.",
      "Cook until heated through and serve."
    ]
  },
  {
    name: "Bean Rice Bowl",
    items: ["beans", "rice", "cheese"],
    image: "images/bean-rice-bowl.jpg",
    ingredients: ["1 cup cooked rice", "1 cup beans", "1/2 cup shredded cheese"],
    steps: [
      "Warm the rice and beans.",
      "Add them to a bowl.",
      "Top with cheese.",
      "Serve warm."
    ]
  },
  {
    name: "Mac and Cheese",
    items: ["pasta", "cheese", "milk"],
    image: "images/mac-cheese.jpg",
    ingredients: ["8 ounces pasta", "1 cup shredded cheese", "1/2 cup milk", "salt"],
    steps: [
      "Cook the pasta and drain it.",
      "Warm milk in a pot over low heat.",
      "Stir in cheese until melted.",
      "Add pasta and mix well.",
      "Serve warm."
    ]
  },
  {
    name: "Chicken Pasta",
    items: ["chicken", "pasta", "sauce"],
    image: "images/chicken-pasta.jpg",
    ingredients: ["1 chicken breast", "8 ounces pasta", "1 cup sauce", "salt", "pepper"],
    steps: [
      "Cook the pasta and drain it.",
      "Season and cook the chicken in a pan.",
      "Warm the sauce in a separate pan.",
      "Slice the chicken.",
      "Combine pasta, sauce, and chicken before serving."
    ]
  },
  {
    name: "Tuna Sandwich",
    items: ["bread", "tuna", "mayonnaise"],
    image: "images/tuna-sandwich.jpg",
    ingredients: ["2 slices bread", "1 can tuna", "1 tablespoon mayonnaise"],
    steps: [
      "Drain the tuna.",
      "Mix tuna with mayonnaise.",
      "Spread the mixture on bread.",
      "Top with the second slice and serve."
    ]
  },
  {
    name: "Ham and Cheese Sandwich",
    items: ["bread", "ham", "cheese"],
    image: "images/ham-cheese.jpg",
    ingredients: ["2 slices bread", "2 slices ham", "1 slice cheese"],
    steps: [
      "Lay out the bread.",
      "Add ham and cheese.",
      "Close the sandwich.",
      "Slice and serve."
    ]
  },
  {
    name: "Breakfast Burrito",
    items: ["egg", "tortilla", "cheese"],
    image: "images/breakfast-burrito.jpg",
    ingredients: ["2 eggs", "1 tortilla", "1/4 cup cheese", "1 teaspoon butter"],
    steps: [
      "Scramble the eggs in a pan.",
      "Warm the tortilla slightly.",
      "Add eggs and cheese to the tortilla.",
      "Roll it up and serve."
    ]
  },
  {
    name: "Cheese Toast",
    items: ["bread", "cheese"],
    image: "images/cheese-toast.jpg",
    ingredients: ["2 slices bread", "2 slices cheese"],
    steps: [
      "Place cheese on top of bread.",
      "Toast in an oven or toaster oven until cheese melts.",
      "Serve warm."
    ]
  },
  {
    name: "Chicken Salad Bowl",
    items: ["chicken", "lettuce"],
    image: "images/chicken-salad.jpg",
    ingredients: ["1 cooked chicken breast", "2 cups lettuce", "dressing"],
    steps: [
      "Slice the cooked chicken.",
      "Place lettuce in a bowl.",
      "Add the chicken on top.",
      "Drizzle with dressing and serve."
    ]
  },
  {
    name: "Rice and Eggs",
    items: ["rice", "egg"],
    image: "images/rice-eggs.jpg",
    ingredients: ["1 cup cooked rice", "2 eggs", "1 teaspoon butter", "salt"],
    steps: [
      "Warm the rice.",
      "Cook the eggs in a pan.",
      "Serve the eggs over the rice.",
      "Season lightly and serve."
    ]
  },
  {
    name: "Pasta Bake",
    items: ["pasta", "sauce", "cheese"],
    image: "images/pasta-bake.jpg",
    ingredients: ["8 ounces pasta", "1 cup sauce", "1 cup cheese"],
    steps: [
      "Cook the pasta and drain it.",
      "Mix pasta with sauce in a baking dish.",
      "Top with cheese.",
      "Bake until hot and melted.",
      "Serve warm."
    ]
  },
  {
    name: "Bean Quesadilla",
    items: ["beans", "tortilla", "cheese"],
    image: "images/bean-quesadilla.jpg",
    ingredients: ["1 tortilla", "1/2 cup beans", "1/2 cup cheese"],
    steps: [
      "Heat a pan over medium heat.",
      "Place tortilla in the pan.",
      "Add beans and cheese to one side.",
      "Fold the tortilla.",
      "Cook until golden and heated through.",
      "Slice and serve."
    ]
  },
  {
    name: "Banana Oatmeal",
    items: ["oats", "banana", "milk"],
    image: "images/banana-oatmeal.jpg",
    ingredients: ["1 cup oats", "2 cups milk", "1 banana"],
    steps: [
      "Heat the milk in a pot.",
      "Add oats and cook until thickened.",
      "Slice banana on top.",
      "Serve warm."
    ]
  },
  {
    name: "Yogurt Bowl",
    items: ["yogurt", "banana"],
    image: "images/yogurt-bowl.jpg",
    ingredients: ["1 cup yogurt", "1 banana"],
    steps: [
      "Add yogurt to a bowl.",
      "Slice banana on top.",
      "Serve immediately."
    ]
  },
  {
    name: "Cheesy Rice",
    items: ["rice", "cheese"],
    image: "images/cheesy-rice.jpg",
    ingredients: ["1 cup cooked rice", "1/2 cup shredded cheese"],
    steps: [
      "Warm the rice.",
      "Stir in the cheese until melted.",
      "Serve warm."
    ]
  },
  {
    name: "Chicken Quesadilla",
    items: ["chicken", "tortilla", "cheese"],
    image: "images/chicken-quesadilla.jpg",
    ingredients: ["1 tortilla", "1/2 cup cooked chicken", "1/2 cup cheese"],
    steps: [
      "Heat a pan over medium heat.",
      "Place tortilla in the pan.",
      "Add chicken and cheese.",
      "Fold the tortilla.",
      "Cook until golden and the cheese is melted.",
      "Slice and serve."
    ]
  },
  {
    name: "Toast with Butter",
    items: ["bread", "butter"],
    image: "images/butter-toast.jpg",
    ingredients: ["2 slices bread", "1 tablespoon butter"],
    steps: [
      "Toast the bread.",
      "Spread butter on top.",
      "Serve warm."
    ]
  }
];

var plannerMeals = [
  {
    name: "Chicken Rice",
    ingredients: ["1 chicken breast", "1 cup rice", "1 tablespoon oil", "salt", "pepper"]
  },
  {
    name: "Egg Toast",
    ingredients: ["2 eggs", "2 slices bread", "1 tablespoon butter", "salt"]
  },
  {
    name: "Pasta",
    ingredients: ["8 ounces pasta", "1 cup pasta sauce", "water", "salt"]
  },
  {
    name: "Quesadilla",
    ingredients: ["1 tortilla", "1 cup shredded cheese", "1 teaspoon butter"]
  },
  {
    name: "Grilled Cheese",
    ingredients: ["2 slices bread", "2 slices cheese", "1 tablespoon butter"]
  },
  {
    name: "Turkey Sandwich",
    ingredients: ["2 slices bread", "3 slices turkey", "1 slice cheese", "lettuce", "mustard"]
  },
  {
    name: "Peanut Butter Toast",
    ingredients: ["2 slices bread", "2 tablespoons peanut butter"]
  },
  {
    name: "Banana Peanut Butter Toast",
    ingredients: ["2 slices bread", "2 tablespoons peanut butter", "1 banana"]
  },
  {
    name: "Oatmeal",
    ingredients: ["1 cup oats", "2 cups milk", "pinch of salt"]
  },
  {
    name: "Yogurt Parfait",
    ingredients: ["1 cup yogurt", "1/2 cup granola", "1 banana"]
  },
  {
    name: "Chicken Wrap",
    ingredients: ["1 tortilla", "1 cooked chicken breast", "1 cup lettuce", "dressing"]
  },
  {
    name: "Cheese Omelet",
    ingredients: ["2 eggs", "1/4 cup shredded cheese", "1 teaspoon butter", "salt", "pepper"]
  },
  {
    name: "Scrambled Eggs",
    ingredients: ["2 eggs", "1 tablespoon butter", "salt", "pepper"]
  },
  {
    name: "Fried Rice",
    ingredients: ["2 cups cooked rice", "1 egg", "1 tablespoon soy sauce", "1 tablespoon oil"]
  },
  {
    name: "Bean Rice Bowl",
    ingredients: ["1 cup cooked rice", "1 cup beans", "1/2 cup shredded cheese"]
  },
  {
    name: "Mac and Cheese",
    ingredients: ["8 ounces pasta", "1 cup shredded cheese", "1/2 cup milk", "salt"]
  },
  {
    name: "Chicken Pasta",
    ingredients: ["1 chicken breast", "8 ounces pasta", "1 cup sauce", "salt", "pepper"]
  },
  {
    name: "Tuna Sandwich",
    ingredients: ["2 slices bread", "1 can tuna", "1 tablespoon mayonnaise"]
  },
  {
    name: "Ham and Cheese Sandwich",
    ingredients: ["2 slices bread", "2 slices ham", "1 slice cheese"]
  },
  {
    name: "Breakfast Burrito",
    ingredients: ["2 eggs", "1 tortilla", "1/4 cup cheese", "1 teaspoon butter"]
  },
  {
    name: "Cheese Toast",
    ingredients: ["2 slices bread", "2 slices cheese"]
  },
  {
    name: "Chicken Salad Bowl",
    ingredients: ["1 cooked chicken breast", "2 cups lettuce", "dressing"]
  },
  {
    name: "Rice and Eggs",
    ingredients: ["1 cup cooked rice", "2 eggs", "1 teaspoon butter", "salt"]
  },
  {
    name: "Pasta Bake",
    ingredients: ["8 ounces pasta", "1 cup sauce", "1 cup cheese"]
  },
  {
    name: "Bean Quesadilla",
    ingredients: ["1 tortilla", "1/2 cup beans", "1/2 cup cheese"]
  },
  {
    name: "Banana Oatmeal",
    ingredients: ["1 cup oats", "2 cups milk", "1 banana"]
  },
  {
    name: "Yogurt Bowl",
    ingredients: ["1 cup yogurt", "1 banana"]
  },
  {
    name: "Cheesy Rice",
    ingredients: ["1 cup cooked rice", "1/2 cup shredded cheese"]
  },
  {
    name: "Chicken Quesadilla",
    ingredients: ["1 tortilla", "1/2 cup cooked chicken", "1/2 cup cheese"]
  },
  {
    name: "Toast with Butter",
    ingredients: ["2 slices bread", "1 tablespoon butter"]
  }
];

window.addEventListener("load", function () {
  var form = document.querySelector("#ingredient-form");
  var input = document.querySelector("#ingredient-input");
  var list = document.querySelector("#ingredient-list");
  var message = document.querySelector("#message");
  var button = document.querySelector("#show-meals");
  var results = document.querySelector("#results");
  var recipeBox = document.querySelector("#recipe-box");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var value = input.value.toLowerCase().trim();

      if (value === "") {
        message.textContent = "Enter something";
        return;
      }

      if (ingredients.includes(value)) {
        message.textContent = "Already added";
        return;
      }

      ingredients.push(value);
      input.value = "";
      message.textContent = "Added";

      showList();
    });
  }

  function showList() {
    if (!list) {
      return;
    }

    list.innerHTML = "";

    for (var i = 0; i < ingredients.length; i++) {
      var li = document.createElement("li");
      li.textContent = ingredients[i];
      list.appendChild(li);
    }
  }

  if (button) {
    button.addEventListener("click", function () {
      results.innerHTML = "";
      recipeBox.innerHTML = "";

      if (ingredients.length === 0) {
        results.textContent = "Add ingredients first";
        return;
      }

      var foundMeal = false;

      for (var i = 0; i < meals.length; i++) {
        for (var j = 0; j < ingredients.length; j++) {
          if (meals[i].items.includes(ingredients[j])) {
            foundMeal = true;

            var mealButton = document.createElement("button");
            mealButton.textContent = meals[i].name;
            mealButton.classList.add("meal-button");
            mealButton.setAttribute("type", "button");
            mealButton.setAttribute("data-index", i);

            mealButton.addEventListener("click", function () {
              var index = this.getAttribute("data-index");

              recipeBox.innerHTML = "";

              var img = document.createElement("img");
              img.src = meals[index].image;
              img.alt = meals[index].name;

              var title = document.createElement("h3");
              title.textContent = meals[index].name;

              var ingredientTitle = document.createElement("h4");
              ingredientTitle.textContent = "Ingredients";

              var ingredientList = document.createElement("ul");

              for (var a = 0; a < meals[index].ingredients.length; a++) {
                var ingredientItem = document.createElement("li");
                ingredientItem.textContent = meals[index].ingredients[a];
                ingredientList.appendChild(ingredientItem);
              }

              var stepsTitle = document.createElement("h4");
              stepsTitle.textContent = "Steps";

              var stepsList = document.createElement("ol");

              for (var b = 0; b < meals[index].steps.length; b++) {
                var stepItem = document.createElement("li");
                stepItem.textContent = meals[index].steps[b];
                stepsList.appendChild(stepItem);
              }

              recipeBox.appendChild(img);
              recipeBox.appendChild(title);
              recipeBox.appendChild(ingredientTitle);
              recipeBox.appendChild(ingredientList);
              recipeBox.appendChild(stepsTitle);
              recipeBox.appendChild(stepsList);
            });

            results.appendChild(mealButton);
            break;
          }
        }
      }

      if (foundMeal === false) {
        results.textContent = "No meals found";
      }
    });
  }

  var generateButton = document.querySelector("#generate-list");
  var planSummary = document.querySelector("#plan-summary");
  var groceryList = document.querySelector("#grocery-list");

  if (generateButton) {
    generateButton.addEventListener("click", function () {
      var dayIds = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
      var dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

      var selectedMeals = [];
      var allIngredients = [];

      planSummary.innerHTML = "";
      groceryList.innerHTML = "";

      for (var i = 0; i < dayIds.length; i++) {
        var select = document.querySelector("#" + dayIds[i]);

        if (select && select.value !== "") {
          selectedMeals.push({
            day: dayNames[i],
            meal: select.value
          });

          for (var j = 0; j < plannerMeals.length; j++) {
            if (plannerMeals[j].name === select.value) {
              for (var k = 0; k < plannerMeals[j].ingredients.length; k++) {
                if (!allIngredients.includes(plannerMeals[j].ingredients[k])) {
                  allIngredients.push(plannerMeals[j].ingredients[k]);
                }
              }
            }
          }
        }
      }

      if (selectedMeals.length === 0) {
        planSummary.textContent = "Please choose at least one meal first.";
        return;
      }

      var summaryTitle = document.createElement("h3");
      summaryTitle.textContent = "Weekly Plan Summary";

      var summaryList = document.createElement("ul");

      for (var c = 0; c < selectedMeals.length; c++) {
        var summaryItem = document.createElement("li");
        summaryItem.textContent = selectedMeals[c].day + ": " + selectedMeals[c].meal;
        summaryList.appendChild(summaryItem);
      }

      var groceryTitle = document.createElement("h3");
      groceryTitle.textContent = "Grocery List";

      var groceryItems = document.createElement("ul");

      for (var d = 0; d < allIngredients.length; d++) {
        var groceryItem = document.createElement("li");
        groceryItem.textContent = allIngredients[d];
        groceryItems.appendChild(groceryItem);
      }

      planSummary.appendChild(summaryTitle);
      planSummary.appendChild(summaryList);

      groceryList.appendChild(groceryTitle);
      groceryList.appendChild(groceryItems);
    });
  }
});