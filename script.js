// Recipe Database
const recipeDB = {
"tomato": "Tomato Soup: Cook tomatoes with onion, garlic, and herbs. Blend and serve warm.",
  "bread": "French Toast: Dip bread in egg mixture, fry lightly, and add syrup.",
  "milk": "Milkshake: Blend milk with fruits or chocolate syrup for a quick shake.",
  "spinach": "Spinach Stir Fry: Sauté spinach with garlic and olive oil, add seasoning.",
  "egg": "Omelette: Beat eggs, add veggies or cheese, cook lightly in a pan.",
  "banana": "Banana Pancakes: Mash banana, mix with flour & egg, cook lightly.",
  "rice": "Fried Rice: Cook rice with veggies, soy sauce, and egg.",
  "chocolate": "Chocolate Mug Cake: Mix chocolate with flour, egg, milk, and microwave for 1 min.",
  "carrot": "Carrot Soup: Boil carrots with onions, blend, and season.",
  "potato": "Mashed Potatoes: Boil potatoes, mash with butter and milk.",
  "onion": "Caramelized Onions: Sauté onions slowly until golden and sweet.",
  "garlic": "Garlic Bread: Mix butter with minced garlic, spread on bread, and toast.",
  "apple": "Apple Pie: Bake apples with sugar and cinnamon in a pastry crust.",
  "tomato paste": "Tomato Sauce: Cook tomato paste with herbs and olive oil.",
  "lemon": "Lemonade: Mix lemon juice with water and sugar.",
  "cucumber": "Cucumber Salad: Slice cucumbers, mix with vinegar and dill.",
  "bell pepper": "Stuffed Peppers: Fill peppers with rice, meat, and spices, then bake.",
  "cheese": "Grilled Cheese Sandwich: Melt cheese between slices of bread and grill.",
  "yogurt": "Smoothie: Blend yogurt with fruits and honey.",
  "chicken": "Grilled Chicken: Season chicken and grill until cooked.",
  "beef": "Beef Stir Fry: Cook beef with vegetables and soy sauce.",
  "pasta": "Pasta Salad: Mix cooked pasta with veggies and dressing.",
  "olive oil": "Vinaigrette: Combine olive oil with vinegar and mustard.",
  "butter": "Butter Chicken: Cook chicken in a creamy tomato sauce.",
  "cheddar cheese": "Mac and Cheese: Cook pasta, mix with cheese sauce.",
  "lettuce": "Lettuce Wraps: Use lettuce leaves to wrap fillings.",
  "zucchini": "Zucchini Fritters: Grate zucchini, mix with flour and egg, fry.",
  "eggplant": "Eggplant Parmesan: Layer fried eggplant with marinara sauce and cheese, bake.",
  "mushroom": "Mushroom Risotto: Cook mushrooms with rice and broth.",
  "corn": "Corn Salad: Mix cooked corn with beans and dressing.",
  "peas": "Pea Soup: Cook peas with onions and broth, blend.",
  "cabbage": "Coleslaw: Shred cabbage, mix with mayo and vinegar.",
  "cauliflower": "Cauliflower Rice: Pulse cauliflower in a food processor, sauté.",
  "broccoli": "Broccoli Salad: Mix raw broccoli with cheese and dressing.",
  "sweet potato": "Sweet Potato Fries: Slice sweet potatoes, toss with oil, bake.",
  "pumpkin": "Pumpkin Soup: Cook pumpkin with onions and broth, blend.",
  "chickpeas": "Hummus: Blend chickpeas with tahini, lemon juice, and garlic.",
  "lentils": "Lentil Soup: Cook lentils with vegetables and spices.",
  "tofu": "Tofu Stir Fry: Sauté tofu with vegetables and soy sauce.",
  "quinoa": "Quinoa Salad: Mix cooked quinoa with veggies and dressing.",
  "oats": "Overnight Oats: Combine oats with milk and fruit, refrigerate overnight.",
  "almonds": "Almond Butter: Blend almonds until smooth.",
  "peanut butter": "Peanut Butter Cookies: Mix peanut butter with sugar and egg, bake.",
  "honey": "Honey Glazed Carrots: Cook carrots with honey and butter.",
  "maple syrup": "Pancakes: Mix flour, eggs, and milk, cook on griddle, serve with syrup.",
  "coconut milk": "Curry: Cook meat or vegetables with curry paste and coconut milk.",
  "soy sauce": "Teriyaki Chicken: Marinate chicken in soy sauce, ginger, and garlic, then grill.",
  "vinegar": "Pickles: Soak cucumbers in vinegar with spices.",
  "mustard": "Mustard Sauce: Mix mustard with cream and herbs.",
  "hot sauce": "Spicy Wings: Toss chicken wings in hot sauce and bake.",
  "worcestershire sauce": "Steak Marinade: Combine Worcestershire sauce with garlic and herbs.",
  "salsa": "Tacos: Fill tortillas with meat, cheese, and salsa.",
  "tortilla": "Quesadilla: Fill tortilla with cheese and fillings, cook until crispy.",
  "pita": "Pita Pockets: Fill pita bread with salad and meat.",
  "bagel": "Bagel Sandwich: Fill bagel with cream cheese and toppings.",
  "croissant": "Ham and Cheese Croissant: Fill croissant with ham and cheese, bake.",
  "muffin": "Blueberry Muffins: Mix blueberries into muffin batter, bake.",
  "cake mix": "Cake: Prepare cake mix according to package instructions, bake.",
  "ice cream": "Sundae: Top ice cream with chocolate syrup and nuts.",
  "cream cheese": "Cheesecake: Mix cream cheese with sugar and eggs, bake.",
  "whipped cream": "Topping: Whip cream with sugar, serve on desserts.",
  "chocolate chips": "Cookies: Mix chocolate chips into cookie dough, bake.",
  "marshmallows": "S'mores: Roast marshmallows and sandwich between graham crackers and chocolate.",
  "graham crackers": "Crust: Crush graham crackers, mix with butter, press into pan.",
  "jelly": "PB&J Sandwich: Spread peanut butter and jelly on bread.",
  "jam": "Toast: Spread jam on toasted bread.",
  "nutella": "Nutella Toast: Spread Nutella on toast, add banana slices.",
  "coconut": "Coconut Macaroons: Mix shredded coconut with egg whites and sugar, bake.",
  "chia seeds": "Chia Pudding: Mix chia seeds with milk and sweetener, refrigerate overnight.",
  "flax seeds": "Smoothie: Blend flax seeds with fruits and yogurt.",
  "sunflower seeds": "Trail Mix: Combine sunflower seeds with nuts and dried fruit.",
  "pumpkin seeds": "Roasted Seeds: Toss pumpkin seeds with oil and salt, bake.",
  "sesame seeds": "Tahini: Blend sesame seeds with oil and lemon juice.",
  "poppy seeds": "Muffins: Add poppy seeds to muffin batter, bake.",
  "caraway seeds": "Rye Bread: Incorporate caraway seeds into rye bread dough.",
  "cumin seeds": "Curry: Add cumin seeds to curry dishes for flavor.",
  "coriander seeds": "Spice Mix: Grind coriander seeds with other spices for seasoning.",
  "fennel seeds": "Italian Sausage: Include fennel seeds in sausage recipes.",
  "mustard seeds": "Pickles: Use mustard seeds in pickling brine.",
 "cardamom pods": "Chai Tea: Brew cardamom pods with tea and spices.",
 "cloves": "Baked Ham: Use cloves in baking ham."
};

// Recipe Database


let foodItems = [];

document.getElementById('addBtn').addEventListener('click', addIngredient);

function addIngredient() {
  const nameInput = document.getElementById('ingredient');
  const expiryInput = document.getElementById('expiry');

  const name = nameInput.value.trim().toLowerCase();
  const expiry = expiryInput.value;

  if (!name || !expiry) {
    alert("Enter ingredient and expiry date");
    return;
  }

  foodItems.push({ name, expiry });
  nameInput.value = '';
  expiryInput.value = '';

  renderTable();
  showRecipes();

  // Confetti
  confetti({
    particleCount: 70,
    spread: 100,
    origin: { y: 0.6 },
    colors: ['#ff7e5f', '#ffecd2', '#fcb69f', '#ffd1dc']
  });
}

function renderTable() {
  const table = document.getElementById('foodTable');
  table.innerHTML = "<tr><th>Ingredient</th><th>Expiry Date</th></tr>";
  const today = new Date();

  foodItems.forEach(item => {
    const row = table.insertRow();
    const cell1 = row.insertCell(0);
    const cell2 = row.insertCell(1);
    cell1.innerText = item.name;
    cell2.innerText = item.expiry;

    const expiryDate = new Date(item.expiry);
    if ((expiryDate - today) / (1000 * 60 * 60 * 24) <= 2) {
      row.classList.add('expiring');
    }
  });
}

function showRecipes() {
  const recipesDiv = document.getElementById('recipes');
  recipesDiv.innerHTML = "";

  if (foodItems.length === 0) {
    recipesDiv.innerHTML = "Add ingredients to see recipes!";
    return;
  }

  foodItems.forEach(item => {
    const mealDiv = document.createElement('div');
    mealDiv.classList.add('recipe');

    if (recipeDB[item.name]) {
      mealDiv.innerHTML = `<strong>${recipeDB[item.name]}</strong>`;
    } else {
      mealDiv.innerHTML = `<strong>No recipe found for "${item.name}". Be creative!</strong>`;
    }

    recipesDiv.appendChild(mealDiv);
  });
}
