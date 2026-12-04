var mealImage = document.getElementById("mealImage");
var mealRate = document.getElementById("mealRate");
var mealReview = document.getElementById("mealReview");
var prepTime = document.getElementById("prepTime");
var cookTime = document.getElementById("cookTime");
var servings = document.getElementById("servings");
var feature = document.getElementById("feature");
var features = document.getElementById("features");
var mealName = document.getElementById("mealName");
var mealDescription = document.getElementById("mealDescription");
var nextMeal = document.getElementById("nextMeal");
var calories =document.getElementById("calories") ;
var protein =document.getElementById("protein") ;
var carb =document.getElementById("carb") ;
var fat =document.getElementById("fat") ;
var fiber =document.getElementById("fiber") ;
var sodium =document.getElementById("sodium") ;




var meals = [
{
    name: "Chicken Alfredo",
    description: "Creamy fettuccine pasta with tender grilled chicken and parmesan cheese",
    feature: "Intermediate",
    features: "Italian",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600",
    rating: "4.8",
    reviews: "198 reviews",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "3 people",
    ingredients: [
        "300g fettuccine pasta",
        "250g chicken breast",
        "1 cup heavy cream",
        "1/2 cup parmesan cheese",
        "2 tablespoons butter",
        "3 cloves garlic, minced",
        "Salt and black pepper",
        "Fresh parsley"
    ],
    instructions: [
        "Cook pasta in salted boiling water until al dente.",
        "Season chicken with salt and pepper, then cook in a pan until golden and fully cooked.",
        "Melt butter in the same pan and add minced garlic.",
        "Pour in heavy cream and add parmesan cheese. Stir until creamy.",
        "Add cooked pasta and chicken to the sauce and mix well.",
        "Garnish with fresh parsley and extra parmesan before serving."
    ],
    nutrition: {
        calories: "580 kcal",
        protein: "35g",
        carbohydrates: "52g",
        fat: "25g",
        fiber: "3g",
        sodium: "620mg"
    },
    chefTips: [
        "Use freshly grated parmesan for a smoother sauce.",
        "Save some pasta water to adjust the sauce consistency.",
        "Avoid boiling the cream sauce too strongly."
    ]
},

{
    name: "Classic Beef Burger",
    description: "Juicy homemade beef burger topped with melted cheese and fresh vegetables",
    feature: "Easy",
    features: "American",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    rating: "4.7",
    reviews: "276 reviews",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: [
        "300g ground beef",
        "2 burger buns",
        "2 slices cheddar cheese",
        "1 tomato, sliced",
        "Lettuce leaves",
        "1 small onion, sliced",
        "2 tablespoons mayonnaise",
        "Salt and black pepper"
    ],
    instructions: [
        "Season ground beef with salt and black pepper.",
        "Shape the beef into two burger patties.",
        "Heat a pan over medium-high heat and cook the patties until fully cooked.",
        "Add cheddar cheese during the last minute of cooking.",
        "Toast the burger buns lightly.",
        "Spread mayonnaise on the buns and add lettuce, tomato, onion and beef patties."
    ],
    nutrition: {
        calories: "620 kcal",
        protein: "38g",
        carbohydrates: "42g",
        fat: "32g",
        fiber: "3g",
        sodium: "750mg"
    },
    chefTips: [
        "Do not press the burger while cooking.",
        "Let the burger rest briefly before assembling.",
        "Toast the buns for extra flavor and texture."
    ]
},

{
    name: "Greek Salad",
    description: "Fresh Mediterranean salad with cucumber, tomatoes, olives and feta cheese",
    feature: "Easy",
    features: "Healthy",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600",
    rating: "4.5",
    reviews: "145 reviews",
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "2 people",
    ingredients: [
        "2 tomatoes, chopped",
        "1 cucumber, sliced",
        "1/2 red onion, sliced",
        "100g feta cheese",
        "1/3 cup Kalamata olives",
        "2 tablespoons olive oil",
        "1 tablespoon lemon juice",
        "1 teaspoon dried oregano"
    ],
    instructions: [
        "Wash and prepare all vegetables.",
        "Cut tomatoes and cucumber into bite-sized pieces.",
        "Slice the red onion thinly.",
        "Combine vegetables and olives in a large bowl.",
        "Add feta cheese and drizzle with olive oil and lemon juice.",
        "Sprinkle oregano and gently toss before serving."
    ],
    nutrition: {
        calories: "290 kcal",
        protein: "10g",
        carbohydrates: "16g",
        fat: "21g",
        fiber: "4g",
        sodium: "580mg"
    },
    chefTips: [
        "Use ripe tomatoes for the best flavor.",
        "Add feta just before serving.",
        "Use good quality olive oil."
    ]
},

{
    name: "Margherita Pizza",
    description: "Classic Italian pizza topped with fresh mozzarella, tomato sauce and basil",
    feature: "Intermediate",
    features: "Italian",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    rating: "4.9",
    reviews: "342 reviews",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "4 people",
    ingredients: [
        "300g pizza dough",
        "200g tomato sauce",
        "250g fresh mozzarella",
        "Fresh basil leaves",
        "2 tablespoons olive oil",
        "2 cloves garlic, minced",
        "1 teaspoon dried oregano",
        "Salt and black pepper"
    ],
    instructions: [
        "Preheat the oven to 220°C.",
        "Roll out the pizza dough on a floured surface.",
        "Spread tomato sauce evenly over the dough.",
        "Add mozzarella cheese and sprinkle with oregano.",
        "Bake for 12-15 minutes until the crust is golden.",
        "Add fresh basil leaves and olive oil before serving."
    ],
    nutrition: {
        calories: "420 kcal",
        protein: "19g",
        carbohydrates: "48g",
        fat: "17g",
        fiber: "3g",
        sodium: "680mg"
    },
    chefTips: [
        "Preheat your oven properly for a crispy crust.",
        "Use fresh mozzarella for authentic flavor.",
        "Add basil after baking to keep it fresh."
    ]
},

{
    name: "Chicken Shawarma",
    description: "Middle Eastern marinated chicken served with garlic sauce and fresh vegetables",
    feature: "Intermediate",
    features: "Middle Eastern",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600",
    rating: "4.9",
    reviews: "289 reviews",
    prepTime: "20 min",
    cookTime: "25 min",
    servings: "4 people",
    ingredients: [
        "500g chicken breast",
        "3 tablespoons yogurt",
        "2 tablespoons olive oil",
        "2 cloves garlic, minced",
        "1 teaspoon paprika",
        "1 teaspoon cumin",
        "1/2 teaspoon turmeric",
        "Pita bread and garlic sauce"
    ],
    instructions: [
        "Slice chicken into thin strips.",
        "Mix yogurt, olive oil, garlic and spices in a bowl.",
        "Add chicken and coat well with the marinade.",
        "Let the chicken rest for at least 30 minutes.",
        "Cook chicken in a hot pan until golden and fully cooked.",
        "Serve in pita bread with garlic sauce and fresh vegetables."
    ],
    nutrition: {
        calories: "390 kcal",
        protein: "34g",
        carbohydrates: "32g",
        fat: "14g",
        fiber: "3g",
        sodium: "590mg"
    },
    chefTips: [
        "Marinate chicken overnight for deeper flavor.",
        "Cut chicken into similar-sized strips.",
        "Add pickles for an authentic shawarma taste."
    ]
},

{
    name: "Beef Tacos",
    description: "Mexican-style tacos filled with seasoned beef, fresh salsa and creamy avocado",
    feature: "Easy",
    features: "Mexican",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600",
    rating: "4.7",
    reviews: "210 reviews",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "3 people",
    ingredients: [
        "300g ground beef",
        "6 small tortillas",
        "1 teaspoon cumin",
        "1 teaspoon paprika",
        "1/2 teaspoon chili powder",
        "1 tomato, diced",
        "1 avocado, sliced",
        "Lettuce and lime juice"
    ],
    instructions: [
        "Heat a skillet over medium heat.",
        "Add ground beef and cook until browned.",
        "Add cumin, paprika and chili powder.",
        "Stir well and cook until the beef is fully done.",
        "Warm tortillas in a separate pan.",
        "Fill tortillas with beef, tomato, lettuce and avocado. Finish with lime juice."
    ],
    nutrition: {
        calories: "450 kcal",
        protein: "27g",
        carbohydrates: "38g",
        fat: "21g",
        fiber: "5g",
        sodium: "610mg"
    },
    chefTips: [
        "Warm tortillas before serving.",
        "Use fresh lime juice for extra flavor.",
        "Prepare toppings before cooking the beef."
    ]
},

{
    name: "Creamy Mushroom Soup",
    description: "Warm and comforting soup made with fresh mushrooms and aromatic herbs",
    feature: "Easy",
    features: "Healthy",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    rating: "4.5",
    reviews: "98 reviews",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: "4 people",
    ingredients: [
        "400g fresh mushrooms",
        "1 small onion, chopped",
        "2 cloves garlic",
        "2 tablespoons butter",
        "3 cups vegetable broth",
        "1/2 cup heavy cream",
        "1 teaspoon thyme",
        "Salt and black pepper"
    ],
    instructions: [
        "Clean and slice the mushrooms.",
        "Melt butter in a large pot.",
        "Add onion and garlic and cook until soft.",
        "Add mushrooms and cook until tender.",
        "Pour in vegetable broth and simmer for 15 minutes.",
        "Blend until smooth, add cream and season before serving."
    ],
    nutrition: {
        calories: "210 kcal",
        protein: "6g",
        carbohydrates: "14g",
        fat: "15g",
        fiber: "3g",
        sodium: "480mg"
    },
    chefTips: [
        "Use a mixture of mushroom varieties for deeper flavor.",
        "Reserve a few cooked mushrooms for garnish.",
        "Add cream at the end of cooking."
    ]
},

{
    name: "Chicken Biryani",
    description: "Fragrant basmati rice cooked with spiced chicken and aromatic Indian herbs",
    feature: "Advanced",
    features: "Indian",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
    rating: "4.9",
    reviews: "305 reviews",
    prepTime: "25 min",
    cookTime: "40 min",
    servings: "5 people",
    ingredients: [
        "500g chicken pieces",
        "2 cups basmati rice",
        "1 large onion, sliced",
        "1/2 cup yogurt",
        "2 tomatoes, chopped",
        "2 tablespoons biryani spices",
        "Fresh coriander and mint",
        "3 tablespoons cooking oil"
    ],
    instructions: [
        "Wash and soak basmati rice for 20 minutes.",
        "Mix chicken with yogurt and biryani spices.",
        "Heat oil and fry onions until golden.",
        "Add chicken and tomatoes and cook until tender.",
        "Boil rice separately until partially cooked.",
        "Layer rice over chicken, cover and cook on low heat until everything is fully cooked."
    ],
    nutrition: {
        calories: "560 kcal",
        protein: "32g",
        carbohydrates: "68g",
        fat: "17g",
        fiber: "3g",
        sodium: "690mg"
    },
    chefTips: [
        "Soak rice before cooking for better texture.",
        "Use fresh mint and coriander for aroma.",
        "Cook on low heat during the final steaming stage."
    ]
},

{
    name: "Caesar Salad",
    description: "Crispy romaine lettuce tossed with parmesan cheese and creamy Caesar dressing",
    feature: "Easy",
    features: "Healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    rating: "4.5",
    reviews: "132 reviews",
    prepTime: "10 min",
    cookTime: "5 min",
    servings: "2 people",
    ingredients: [
        "1 large romaine lettuce",
        "1/2 cup parmesan cheese",
        "1 cup croutons",
        "3 tablespoons Caesar dressing",
        "1 tablespoon lemon juice",
        "1 teaspoon olive oil",
        "Black pepper",
        "Grilled chicken (optional)"
    ],
    instructions: [
        "Wash and dry the lettuce leaves.",
        "Cut lettuce into bite-sized pieces.",
        "Place lettuce in a large salad bowl.",
        "Add Caesar dressing and lemon juice.",
        "Toss gently until the leaves are coated.",
        "Add croutons, parmesan and black pepper before serving."
    ],
    nutrition: {
        calories: "280 kcal",
        protein: "9g",
        carbohydrates: "19g",
        fat: "19g",
        fiber: "4g",
        sodium: "540mg"
    },
    chefTips: [
        "Dry lettuce thoroughly to help dressing stick.",
        "Add croutons just before serving.",
        "Use freshly shaved parmesan."
    ]
},

{
    name: "Chocolate Brownies",
    description: "Rich chocolate brownies with a soft fudgy center and a delicate crispy top",
    feature: "Easy",
    features: "Dessert",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    rating: "4.9",
    reviews: "267 reviews",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "6 people",
    ingredients: [
        "200g dark chocolate",
        "150g butter",
        "1 cup sugar",
        "2 large eggs",
        "3/4 cup all-purpose flour",
        "2 tablespoons cocoa powder",
        "1 teaspoon vanilla extract",
        "1/4 teaspoon salt"
    ],
    instructions: [
        "Preheat the oven to 180°C.",
        "Melt chocolate and butter together.",
        "Whisk eggs and sugar until combined.",
        "Add melted chocolate and vanilla extract.",
        "Fold in flour, cocoa powder and salt.",
        "Pour into a lined baking pan and bake for 20-25 minutes."
    ],
    nutrition: {
        calories: "320 kcal",
        protein: "5g",
        carbohydrates: "38g",
        fat: "18g",
        fiber: "2g",
        sodium: "120mg"
    },
    chefTips: [
        "Do not overmix the brownie batter.",
        "Let brownies cool before slicing.",
        "Avoid overbaking to keep the center fudgy."
    ]
},

{
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with tender chicken, vegetables and coconut milk",
    feature: "Intermediate",
    features: "Asian",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    rating: "4.7",
    reviews: "234 reviews",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    ingredients: [
        "400g chicken breast",
        "2 tablespoons green curry paste",
        "1 can coconut milk",
        "1 red bell pepper",
        "1 cup broccoli florets",
        "1 tablespoon fish sauce",
        "Fresh basil leaves",
        "Cooked jasmine rice"
    ],
    instructions: [
        "Cut chicken into bite-sized pieces.",
        "Heat a pan and cook green curry paste briefly.",
        "Add coconut milk and stir until combined.",
        "Add chicken and simmer until fully cooked.",
        "Add vegetables and cook until tender.",
        "Season with fish sauce and garnish with basil. Serve with rice."
    ],
    nutrition: {
        calories: "430 kcal",
        protein: "31g",
        carbohydrates: "22g",
        fat: "24g",
        fiber: "4g",
        sodium: "720mg"
    },
    chefTips: [
        "Adjust curry paste according to your spice preference.",
        "Use full-fat coconut milk for a richer sauce.",
        "Add fresh basil just before serving."
    ]
},

{
    name: "Grilled Salmon",
    description: "Perfectly grilled salmon served with lemon butter and aromatic herbs",
    feature: "Intermediate",
    features: "Healthy",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600",
    rating: "4.8",
    reviews: "221 reviews",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: "2 people",
    ingredients: [
        "2 salmon fillets",
        "2 tablespoons olive oil",
        "2 tablespoons butter",
        "1 lemon",
        "2 cloves garlic, minced",
        "Fresh parsley",
        "1 teaspoon paprika",
        "Salt and black pepper"
    ],
    instructions: [
        "Pat salmon fillets dry with paper towels.",
        "Season with salt, pepper and paprika.",
        "Heat olive oil in a skillet over medium heat.",
        "Cook salmon until golden and cooked through.",
        "Melt butter with garlic and lemon juice in a small pan.",
        "Pour lemon butter over salmon and garnish with parsley."
    ],
    nutrition: {
        calories: "410 kcal",
        protein: "36g",
        carbohydrates: "4g",
        fat: "28g",
        fiber: "1g",
        sodium: "390mg"
    },
    chefTips: [
        "Do not move salmon too early while searing.",
        "Use fresh lemon juice for brightness.",
        "Avoid overcooking to keep salmon moist."
    ]
},

{
    name: "Sushi Rolls",
    description: "Fresh Japanese sushi rolls filled with seasoned rice, cucumber and salmon",
    feature: "Advanced",
    features: "Japanese",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600",
    rating: "4.8",
    reviews: "167 reviews",
    prepTime: "30 min",
    cookTime: "20 min",
    servings: "2 people",
    ingredients: [
        "2 cups sushi rice",
        "3 tablespoons rice vinegar",
        "2 nori seaweed sheets",
        "150g sushi-grade salmon",
        "1 cucumber",
        "1 avocado",
        "Soy sauce",
        "Wasabi and pickled ginger"
    ],
    instructions: [
        "Rinse sushi rice several times until the water runs clear.",
        "Cook rice according to package instructions.",
        "Mix rice vinegar into the warm rice and let it cool.",
        "Place a nori sheet on a bamboo rolling mat.",
        "Spread rice evenly and add salmon, cucumber and avocado.",
        "Roll tightly, slice into pieces and serve with soy sauce."
    ],
    nutrition: {
        calories: "390 kcal",
        protein: "18g",
        carbohydrates: "58g",
        fat: "10g",
        fiber: "4g",
        sodium: "510mg"
    },
    chefTips: [
        "Keep your hands slightly wet when handling sushi rice.",
        "Use a sharp wet knife for clean slices.",
        "Use fish specifically suitable for raw consumption."
    ]
},

{
    name: "Vegetable Stir Fry",
    description: "Colorful fresh vegetables tossed in a delicious savory Asian sauce",
    feature: "Easy",
    features: "Asian",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
    rating: "4.4",
    reviews: "120 reviews",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: [
        "1 red bell pepper",
        "1 broccoli head",
        "1 carrot",
        "1 zucchini",
        "2 cloves garlic",
        "2 tablespoons soy sauce",
        "1 tablespoon sesame oil",
        "1 teaspoon sesame seeds"
    ],
    instructions: [
        "Wash and cut all vegetables into similar-sized pieces.",
        "Heat sesame oil in a large wok.",
        "Add garlic and stir for 30 seconds.",
        "Add carrots and broccoli and cook for a few minutes.",
        "Add bell pepper and zucchini and stir-fry until tender-crisp.",
        "Add soy sauce, toss well and finish with sesame seeds."
    ],
    nutrition: {
        calories: "190 kcal",
        protein: "6g",
        carbohydrates: "25g",
        fat: "8g",
        fiber: "7g",
        sodium: "490mg"
    },
    chefTips: [
        "Cut vegetables evenly for consistent cooking.",
        "Cook over high heat to keep vegetables crisp.",
        "Do not overcrowd the pan."
    ]
},

{
    name: "Shrimp Fried Rice",
    description: "Delicious Asian fried rice with juicy shrimp, eggs and mixed vegetables",
    feature: "Intermediate",
    features: "Asian",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
    rating: "4.7",
    reviews: "176 reviews",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "3 people",
    ingredients: [
        "2 cups cooked rice",
        "250g peeled shrimp",
        "2 eggs",
        "1/2 cup peas and carrots",
        "2 tablespoons soy sauce",
        "2 cloves garlic",
        "2 green onions",
        "1 tablespoon sesame oil"
    ],
    instructions: [
        "Heat sesame oil in a large skillet or wok.",
        "Add garlic and shrimp and cook until shrimp turn pink and opaque.",
        "Move shrimp to one side and scramble the eggs.",
        "Add cooked rice and mixed vegetables.",
        "Pour soy sauce over the rice and stir everything together.",
        "Return shrimp to the pan and garnish with green onions."
    ],
    nutrition: {
        calories: "420 kcal",
        protein: "27g",
        carbohydrates: "53g",
        fat: "11g",
        fiber: "3g",
        sodium: "690mg"
    },
    chefTips: [
        "Use chilled cooked rice for better texture.",
        "Do not overcook the shrimp.",
        "Use a hot wok for better flavor."
    ]
},

{
    name: "Pancakes",
    description: "Fluffy golden pancakes served with honey, butter and fresh fruits",
    feature: "Easy",
    features: "Breakfast",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600",
    rating: "4.6",
    reviews: "154 reviews",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "3 people",
    ingredients: [
        "1 cup all-purpose flour",
        "1 tablespoon sugar",
        "1 teaspoon baking powder",
        "1 egg",
        "3/4 cup milk",
        "2 tablespoons melted butter",
        "1 teaspoon vanilla extract",
        "Honey and fresh fruits"
    ],
    instructions: [
        "Mix flour, sugar and baking powder in a bowl.",
        "In another bowl whisk egg, milk, melted butter and vanilla.",
        "Combine wet and dry ingredients gently.",
        "Heat a lightly buttered pan over medium heat.",
        "Pour batter into the pan and cook until bubbles appear.",
        "Flip and cook the other side until golden. Serve with honey and fruit."
    ],
    nutrition: {
        calories: "310 kcal",
        protein: "8g",
        carbohydrates: "46g",
        fat: "11g",
        fiber: "2g",
        sodium: "340mg"
    },
    chefTips: [
        "Do not overmix the batter.",
        "Let the batter rest for five minutes.",
        "Cook pancakes over medium heat for an even golden color."
    ]
},

{
    name: "Falafel Wrap",
    description: "Crispy homemade falafel wrapped with fresh vegetables and creamy tahini sauce",
    feature: "Intermediate",
    features: "Middle Eastern",
    image: "https://images.unsplash.com/photo-1530469912745-a215c6b256ea?w=600",
    rating: "4.6",
    reviews: "143 reviews",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: [
        "1 cup dried chickpeas, soaked",
        "1 small onion",
        "2 cloves garlic",
        "1/2 cup fresh parsley",
        "1 teaspoon cumin",
        "2 tablespoons flour",
        "2 pita breads",
        "Tahini sauce and fresh vegetables"
    ],
    instructions: [
        "Drain soaked chickpeas thoroughly.",
        "Blend chickpeas with onion, garlic, parsley and cumin.",
        "Add flour and mix until the mixture holds together.",
        "Shape mixture into small balls or patties.",
        "Fry until golden and crispy, making sure they cook through.",
        "Fill pita bread with falafel, vegetables and tahini sauce."
    ],
    nutrition: {
        calories: "390 kcal",
        protein: "14g",
        carbohydrates: "48g",
        fat: "16g",
        fiber: "9g",
        sodium: "520mg"
    },
    chefTips: [
        "Use dried soaked chickpeas rather than canned chickpeas for traditional texture.",
        "Chill the mixture before shaping.",
        "Serve falafel immediately for maximum crispiness."
    ]
},

{
    name: "Beef Lasagna",
    description: "Traditional baked pasta layered with rich beef sauce and melted cheese",
    feature: "Advanced",
    features: "Italian",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600",
    rating: "4.9",
    reviews: "318 reviews",
    prepTime: "25 min",
    cookTime: "45 min",
    servings: "6 people",
    ingredients: [
        "250g lasagna sheets",
        "400g ground beef",
        "2 cups tomato sauce",
        "1 onion, chopped",
        "2 cloves garlic",
        "2 cups mozzarella cheese",
        "1 cup ricotta cheese",
        "1/2 cup parmesan cheese"
    ],
    instructions: [
        "Preheat oven to 180°C.",
        "Cook onion and garlic in a pan until soft.",
        "Add ground beef and cook until browned.",
        "Pour in tomato sauce and simmer for 10 minutes.",
        "Layer pasta sheets, beef sauce and cheeses in a baking dish.",
        "Repeat layers and finish with mozzarella and parmesan. Bake until golden and bubbling."
    ],
    nutrition: {
        calories: "540 kcal",
        protein: "32g",
        carbohydrates: "48g",
        fat: "24g",
        fiber: "4g",
        sodium: "720mg"
    },
    chefTips: [
        "Let lasagna rest before cutting.",
        "Spread sauce evenly between layers.",
        "Cover with foil during the first part of baking if the top browns too quickly."
    ]
},

{
    name: "Avocado Toast",
    description: "Crispy toasted bread topped with creamy avocado, fresh eggs and herbs",
    feature: "Easy",
    features: "Breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600",
    rating: "4.7",
    reviews: "205 reviews",
    prepTime: "10 min",
    cookTime: "5 min",
    servings: "2 people",
    ingredients: [
        "2 slices wholegrain bread",
        "1 ripe avocado",
        "2 eggs",
        "1 tablespoon lemon juice",
        "1 teaspoon olive oil",
        "Chili flakes",
        "Salt and black pepper",
        "Fresh parsley"
    ],
    instructions: [
        "Toast bread slices until golden and crispy.",
        "Cut avocado in half and remove the pit.",
        "Mash avocado with lemon juice, salt and pepper.",
        "Cook eggs to your preferred doneness.",
        "Spread avocado mixture over toasted bread.",
        "Top with eggs, chili flakes and fresh parsley."
    ],
    nutrition: {
        calories: "350 kcal",
        protein: "15g",
        carbohydrates: "29g",
        fat: "21g",
        fiber: "9g",
        sodium: "310mg"
    },
    chefTips: [
        "Choose a ripe avocado for a creamy texture.",
        "Add lemon juice to prevent avocado from browning.",
        "Use freshly toasted bread."
    ]
},

{
    name: "Chicken Teriyaki",
    description: "Tender Japanese-style chicken glazed with a sweet and savory teriyaki sauce",
    feature: "Intermediate",
    features: "Japanese",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    rating: "4.8",
    reviews: "186 reviews",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "3 people",
    ingredients: [
        "400g boneless chicken thighs",
        "1/4 cup soy sauce",
        "2 tablespoons honey",
        "1 tablespoon brown sugar",
        "1 tablespoon rice vinegar",
        "2 cloves garlic",
        "1 teaspoon fresh ginger",
        "Cooked rice and sesame seeds"
    ],
    instructions: [
        "Cut chicken into bite-sized pieces.",
        "Mix soy sauce, honey, brown sugar and rice vinegar.",
        "Heat a skillet and cook chicken until golden and fully cooked.",
        "Add garlic and ginger and stir briefly.",
        "Pour teriyaki sauce into the skillet and simmer until thick and glossy.",
        "Serve over rice and garnish with sesame seeds."
    ],
    nutrition: {
        calories: "460 kcal",
        protein: "34g",
        carbohydrates: "49g",
        fat: "13g",
        fiber: "2g",
        sodium: "780mg"
    },
    chefTips: [
        "Use chicken thighs for extra tenderness.",
        "Keep stirring the sauce to prevent burning.",
        "Add sesame seeds just before serving."
    ]
},

{
    name: "Egg Fried Rice",
    description: "Quick and flavorful fried rice with scrambled eggs, vegetables and soy sauce",
    feature: "Easy",
    features: "Asian",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
    rating: "4.6",
    reviews: "164 reviews",
    prepTime: "10 min",
    cookTime: "10 min",
    servings: "2 people",
    ingredients: [
        "2 cups cooked rice",
        "2 eggs",
        "1/2 cup mixed vegetables",
        "2 green onions",
        "2 tablespoons soy sauce",
        "1 tablespoon sesame oil",
        "1 clove garlic",
        "Black pepper"
    ],
    instructions: [
        "Heat sesame oil in a large skillet.",
        "Add garlic and mixed vegetables and stir-fry briefly.",
        "Push vegetables to one side and scramble the eggs.",
        "Add cooked rice and break up any large clumps.",
        "Pour soy sauce over rice and mix well.",
        "Add green onions and black pepper before serving."
    ],
    nutrition: {
        calories: "360 kcal",
        protein: "12g",
        carbohydrates: "55g",
        fat: "10g",
        fiber: "3g",
        sodium: "640mg"
    },
    chefTips: [
        "Cold leftover rice works best.",
        "Use high heat for a better fried rice texture.",
        "Add soy sauce gradually to control saltiness."
    ]
},

{
    name: "Chicken Fajitas",
    description: "Colorful Mexican chicken fajitas with peppers, onions and warm tortillas",
    feature: "Easy",
    features: "Mexican",
    image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=600",
    rating: "4.8",
    reviews: "192 reviews",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "3 people",
    ingredients: [
        "400g chicken breast",
        "1 red bell pepper",
        "1 green bell pepper",
        "1 onion",
        "1 teaspoon paprika",
        "1 teaspoon cumin",
        "2 tablespoons olive oil",
        "6 flour tortillas"
    ],
    instructions: [
        "Slice chicken and vegetables into thin strips.",
        "Season chicken with paprika, cumin, salt and pepper.",
        "Heat olive oil in a large skillet.",
        "Cook chicken until fully cooked and golden.",
        "Add peppers and onions and stir-fry until tender.",
        "Serve the mixture in warm tortillas."
    ],
    nutrition: {
        calories: "410 kcal",
        protein: "32g",
        carbohydrates: "39g",
        fat: "13g",
        fiber: "4g",
        sodium: "570mg"
    },
    chefTips: [
        "Cut chicken and vegetables into similar-sized strips.",
        "Avoid overcrowding the skillet.",
        "Serve with fresh lime wedges."
    ]
},

{
    name: "Tomato Basil Pasta",
    description: "Simple Italian pasta with fresh tomatoes, garlic, basil and olive oil",
    feature: "Easy",
    features: "Italian",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    rating: "4.7",
    reviews: "189 reviews",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: "2 people",
    ingredients: [
        "250g spaghetti",
        "3 ripe tomatoes",
        "3 cloves garlic",
        "2 tablespoons olive oil",
        "Fresh basil leaves",
        "1/4 cup parmesan cheese",
        "1 teaspoon dried oregano",
        "Salt and black pepper"
    ],
    instructions: [
        "Cook spaghetti in salted boiling water until al dente.",
        "Chop tomatoes and mince garlic.",
        "Heat olive oil in a skillet and add garlic.",
        "Add tomatoes and oregano and cook until softened.",
        "Add drained pasta and a little pasta water to the sauce.",
        "Toss with fresh basil and parmesan before serving."
    ],
    nutrition: {
        calories: "390 kcal",
        protein: "14g",
        carbohydrates: "61g",
        fat: "11g",
        fiber: "5g",
        sodium: "430mg"
    },
    chefTips: [
        "Use ripe tomatoes for a naturally sweet sauce.",
        "Reserve pasta water to help the sauce coat the spaghetti.",
        "Add fresh basil at the end."
    ]
}
];


var currentMeal=0;


function displayMeal() {
    mealImage.src = meals[currentMeal].image;
    mealRate.innerHTML = meals[currentMeal].rating;
    mealReview.innerHTML = meals[currentMeal].reviews;
    prepTime.innerHTML = meals[currentMeal].prepTime;
    cookTime.innerHTML = meals[currentMeal].cookTime;
    servings.innerHTML = meals[currentMeal].servings;
    feature.innerHTML = meals[currentMeal].feature;
    features.innerHTML = meals[currentMeal].features;
    mealName.innerHTML = meals[currentMeal].name;
    mealDescription.innerHTML = meals[currentMeal].description;
    calories.innerHTML = meals[currentMeal].nutrition.calories;
    protein.innerHTML = meals[currentMeal].nutrition.protein;
    carb.innerHTML = meals[currentMeal].nutrition.carbohydrates;
    fat.innerHTML = meals[currentMeal].nutrition.fat;
    fiber.innerHTML = meals[currentMeal].nutrition.fiber;
    sodium.innerHTML = meals[currentMeal].nutrition.sodium;
    var ingredientsList = document.getElementById("ingredientsList");
var instructionsList = document.getElementById("instructionsList");
var chefTipsList = document.getElementById("chefTipsList");


ingredientsList.innerHTML = "";

for (var i = 0; i < meals[currentMeal].ingredients.length; i++) {

    ingredientsList.innerHTML += `
        <li class="d-flex flex-wrap gap-2 align-items-center">
            <p class="number p-2 fw-bold text-white d-flex align-items-center justify-content-center mb-0">
                ${i + 1}
            </p>

            <p class="mb-0">
                ${meals[currentMeal].ingredients[i]}
            </p>
        </li>
    `;
}


// Instructions
instructionsList.innerHTML = "";

for (var i = 0; i < meals[currentMeal].instructions.length; i++) {

    instructionsList.innerHTML += `
        <li class="instructions d-flex gap-3 align-items-start">
            <p class="number p-2 fw-bold text-white d-flex align-items-center justify-content-center mb-0">
                ${i + 1}
            </p>

            <p class="instruction-text mb-0">
                ${meals[currentMeal].instructions[i]}
            </p>
        </li>
    `;
}
// Chef Tips
chefTipsList.innerHTML = "";

for (var i = 0; i < meals[currentMeal].chefTips.length; i++) {

    chefTipsList.innerHTML += `
        <div class="chef d-flex flex-wrap gap-2 align-items-center p-4 rounded-3 my-2">
            <i class="fa-solid fa-check d-flex align-items-center justify-content-center"></i>

            <p class="m-0">
                ${meals[currentMeal].chefTips[i]}
            </p>
        </div>
    `;
}

}
nextMeal.onclick = function() {

    currentMeal++;

    if (currentMeal >= meals.length) {
        currentMeal = 0;
    }

    displayMeal();

};

displayMeal();

