// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Cart data
let cart = [];

// Favorites data
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Food details data
const foodDetails = {
    1: {
        ingredients: "Premium fish, sushi rice, nori, wasabi, ginger, soy sauce",
        calories: "320 kcal",
        prepTime: "30 mins",
        spicyLevel: 2,
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    2: {
        ingredients: "Chicken breast, flour, spices, rice, garlic, chili, herbs",
        calories: "450 kcal",
        prepTime: "25 mins",
        spicyLevel: 3,
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    3: {
        ingredients: "Rice, lentils, vegetables, yogurt, spices, herbs, ghee",
        calories: "650 kcal",
        prepTime: "40 mins",
        spicyLevel: 4,
        image: "https://i.pinimg.com/1200x/38/9c/d5/389cd582824fc68b0cd0d9832aa0efa9.jpg"
    },
    4: {
        ingredients: "Chocolate, eggs, flour, sugar, cherries, cream, cocoa powder",
        calories: "380 kcal",
        prepTime: "45 mins",
        spicyLevel: 0,
        image: "https://i.pinimg.com/1200x/3d/4f/54/3d4f547e4d0155f1f372e59d3bc36777.jpg"
    },
    101: {
        ingredients: "Chicken, flour, spices, herbs, oil",
        calories: "520 kcal",
        prepTime: "35 mins",
        spicyLevel: 3,
        carbohydrates: "20.0g",
        proteins: "30.0g",
        mineralFats: "26.0g",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    102: {
        ingredients: "Flour, yeast, tomato sauce, cheese, toppings",
        calories: "280 kcal per slice",
        prepTime: "45 mins",
        spicyLevel: 2,
        carbohydrates: "35.0g",
        proteins: "12.0g",
        mineralFats: "10.0g",
        image: "https://i.pinimg.com/736x/ab/e6/57/abe65721a6d06545c99230151aab0177.jpg"
    },
    103: {
        ingredients: "Bread, garlic, butter, parsley, cheese",
        calories: "180 kcal",
        prepTime: "15 mins",
        spicyLevel: 1,
        carbohydrates: "25.0g",
        proteins: "5.0g",
        mineralFats: "8.0g",
        image: "https://i.pinimg.com/1200x/6d/e5/54/6de55411132a8b77efb52d7439d4dcd9.jpg"
    },
    104: {
        ingredients: "Pasta, tomato sauce, vegetables, herbs, cheese",
        calories: "320 kcal",
        prepTime: "25 mins",
        spicyLevel: 2,
        carbohydrates: "45.0g",
        proteins: "12.0g",
        mineralFats: "8.0g",
        image: "https://i.pinimg.com/1200x/e6/f1/bb/e6f1bbef1a65c187f23cc9322342b264.jpg"
    },
    105: {
        ingredients: "Carbonated water, sugar, flavorings",
        calories: "140 kcal per serving",
        prepTime: "0 mins",
        spicyLevel: 0,
        carbohydrates: "35.0g",
        proteins: "0g",
        mineralFats: "0g",
        image: "https://i.pinimg.com/736x/81/65/c1/8165c1376bf92d194e06a63122c1c8f8.jpg"
    },
    106: {
        ingredients: "Various dessert ingredients",
        calories: "250-400 kcal",
        prepTime: "20 mins",
        spicyLevel: 0,
        carbohydrates: "40.0g",
        proteins: "5.0g",
        mineralFats: "12.0g",
        image: "https://i.pinimg.com/736x/5c/e2/8d/5ce28d09477b5eae5f7618e2e72820b9.jpg"
    },
    201: {
        ingredients: "Bread, meat patties, vegetables, sauces",
        calories: "450-600 kcal",
        prepTime: "15 mins",
        spicyLevel: 2,
        carbohydrates: "30.0g",
        proteins: "25.0g",
        mineralFats: "20.0g",
        image: "https://as2.ftcdn.net/v2/jpg/15/67/79/81/1000_F_1567798129_N81CInxBhlbUy7Plgo01LcaYxNFLrpo0.jpg"
    },
    202: {
        ingredients: "Potatoes, oil, salt, seasonings",
        calories: "320 kcal",
        prepTime: "10 mins",
        spicyLevel: 1,
        carbohydrates: "40.0g",
        proteins: "4.0g",
        mineralFats: "15.0g",
        image: "https://i.pinimg.com/736x/7b/7a/4a/7b7a4ad672b6146c6c278cf6c596e3da.jpg"
    },
    203: {
        ingredients: "Chicken wings, flour, spices, sauce",
        calories: "380 kcal",
        prepTime: "20 mins",
        spicyLevel: 4,
        carbohydrates: "15.0g",
        proteins: "28.0g",
        mineralFats: "22.0g",
        image: "https://as1.ftcdn.net/v2/jpg/06/02/33/22/1000_F_602332218_NxhhJarOhSl05LsjGTYUMQy8oo1PoP4o.jpg"
    },
    204: {
        ingredients: "Tortilla, fillings, vegetables, sauces",
        calories: "350-500 kcal",
        prepTime: "12 mins",
        spicyLevel: 3,
        carbohydrates: "35.0g",
        proteins: "15.0g",
        mineralFats: "18.0g",
        image: "https://as1.ftcdn.net/v2/jpg/15/73/36/14/1000_F_1573361436_InR3BYmXXFjEFuTe3Qior1HAfSXYDOSv.jpg"
    },
    205: {
        ingredients: "Milk, ice cream, flavorings, toppings",
        calories: "280-450 kcal",
        prepTime: "5 mins",
        spicyLevel: 0,
        carbohydrates: "45.0g",
        proteins: "8.0g",
        mineralFats: "12.0g",
        image: "https://as1.ftcdn.net/v2/jpg/05/51/88/38/1000_F_551883880_9QOSUuGop0RUTVFYkJSdpvjP6O9lqr89.jpg"
    },
    206: {
        ingredients: "Ice cream, milk, flavorings",
        calories: "200-300 kcal",
        prepTime: "5 mins",
        spicyLevel: 0,
        carbohydrates: "30.0g",
        proteins: "5.0g",
        mineralFats: "10.0g",
        image: "https://as2.ftcdn.net/v2/jpg/14/61/75/49/1000_F_1461754980_OFLtLpbX2tRjzecKrXvVXUCki4Td7KM0.jpg"
    },
    301: {
        ingredients: "Premium fish, sushi rice, nori, wasabi, ginger, soy sauce",
        calories: "320 kcal",
        prepTime: "30 mins",
        spicyLevel: 2,
        carbohydrates: "45.0g",
        proteins: "20.0g",
        mineralFats: "10.0g",
        image: "https://i.pinimg.com/1200x/4e/d1/22/4ed1226591a1e0b8efa723a94d1d1986.jpg"
    },
    302: {
        ingredients: "Rice, lentils, vegetables, yogurt, spices, herbs, ghee",
        calories: "650 kcal",
        prepTime: "40 mins",
        spicyLevel: 4,
        carbohydrates: "80.0g",
        proteins: "18.0g",
        mineralFats: "20.0g",
        image: "https://i.pinimg.com/1200x/38/9c/d5/389cd582824fc68b0cd0d9832aa0efa9.jpg"
    },
    303: {
        ingredients: "Chocolate, eggs, flour, sugar, cherries, cream, cocoa powder",
        calories: "380 kcal",
        prepTime: "45 mins",
        spicyLevel: 0,
        carbohydrates: "55.0g",
        proteins: "5.0g",
        mineralFats: "18.0g",
        image: "https://i.pinimg.com/1200x/3d/4f/54/3d4f547e4d0155f1f372e59d3bc36777.jpg"
    },
    304: {
        ingredients: "Chicken breast, flour, spices, rice, garlic, chili, herbs",
        calories: "450 kcal",
        prepTime: "25 mins",
        spicyLevel: 3,
        carbohydrates: "20.0g",
        proteins: "30.0g",
        mineralFats: "26.0g",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    305: {
        ingredients: "Rice, meat, vegetables, spices, herbs",
        calories: "550 kcal",
        prepTime: "50 mins",
        spicyLevel: 3,
        carbohydrates: "60.0g",
        proteins: "25.0g",
        mineralFats: "15.0g",
        image: "https://i.pinimg.com/736x/b0/ad/4b/b0ad4b6ef5fc0f91a914bf54322ed5c4.jpg"
    },
    306: {
        ingredients: "Fresh vegetables, dressings, toppings",
        calories: "150-250 kcal",
        prepTime: "10 mins",
        spicyLevel: 1,
        carbohydrates: "20.0g",
        proteins: "5.0g",
        mineralFats: "8.0g",
        image: "https://i.pinimg.com/736x/8c/24/3c/8c243cc8e49925b96f1cac71cd39de6d.jpg"
    }
};

// Offer items data
const offerItems = {
    'weekend-feast': [
        {
            id: 101,
            name: "Crispy Fried Chicken (Full)",
            price: "249",
            description: "Spicy crispy fried chicken with rice and flavorful garlic chili sauce.",
            image: "https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            carbohydrates: "20.0g",
            proteins: "30.0g",
            mineralFats: "26.0g",
            spicyLevel: 3
        },
        {
            id: 102,
            name: "Family Size Pizza",
            price: "499",
            description: "Large pizza with your choice of toppings, perfect for sharing.",
            image: "https://i.pinimg.com/736x/ab/e6/57/abe65721a6d06545c99230151aab0177.jpg",
            carbohydrates: "35.0g",
            proteins: "12.0g",
            mineralFats: "10.0g",
            spicyLevel: 2
        },
        {
            id: 103,
            name: "Garlic Bread",
            price: "129",
            description: "Toasted bread with garlic butter and herbs.",
            image: "https://i.pinimg.com/1200x/6d/e5/54/6de55411132a8b77efb52d7439d4dcd9.jpg",
            carbohydrates: "25.0g",
            proteins: "5.0g",
            mineralFats: "8.0g",
            spicyLevel: 1
        },
        {
            id: 104,
            name: "Pasta Dish",
            price: "229",
            description: "Italian pasta with your choice of sauce.",
            image: "https://i.pinimg.com/1200x/e6/f1/bb/e6f1bbef1a65c187f23cc9322342b264.jpg",
            carbohydrates: "45.0g",
            proteins: "12.0g",
            mineralFats: "8.0g",
            spicyLevel: 2
        },
        {
            id: 105,
            name: "1.5L Soft Drink",
            price: "99",
            description: "Refreshing soft drink of your choice.",
            image: "https://i.pinimg.com/736x/81/65/c1/8165c1376bf92d194e06a63122c1c8f8.jpg",
            carbohydrates: "35.0g",
            proteins: "0g",
            mineralFats: "0g",
            spicyLevel: 0
        },
        {
            id: 106,
            name: "Dessert of Choice",
            price: "149",
            description: "Choose from our selection of delicious desserts.",
            image: "https://i.pinimg.com/736x/5c/e2/8d/5ce28d09477b5eae5f7618e2e72820b9.jpg",
            carbohydrates: "40.0g",
            proteins: "5.0g",
            mineralFats: "12.0g",
            spicyLevel: 0
        }
    ],
    'midnight-cravings': [
        {
            id: 201,
            name: "Burgers & Sandwiches",
            price: "199",
            description: "Juicy burgers and fresh sandwiches with your choice of fillings.",
            image: "https://as2.ftcdn.net/v2/jpg/15/67/79/81/1000_F_1567798129_N81CInxBhlbUy7Plgo01LcaYxNFLrpo0.jpg",
            carbohydrates: "30.0g",
            proteins: "25.0g",
            mineralFats: "20.0g",
            spicyLevel: 2
        },
        {
            id: 202,
            name: "French Fries",
            price: "99",
            description: "Crispy golden potato fries with seasoning.",
            image: "https://i.pinimg.com/736x/7b/7a/4a/7b7a4ad672b6146c6c278cf6c596e3da.jpg",
            carbohydrates: "40.0g",
            proteins: "4.0g",
            mineralFats: "15.0g",
            spicyLevel: 1
        },
        {
            id: 203,
            name: "Chicken Wings",
            price: "249",
            description: "Spicy chicken wings with dipping sauce.",
            image: "https://as1.ftcdn.net/v2/jpg/06/02/33/22/1000_F_602332218_NxhhJarOhSl05LsjGTYUMQy8oo1PoP4o.jpg",
            carbohydrates: "15.0g",
            proteins: "28.0g",
            mineralFats: "22.0g",
            spicyLevel: 4
        },
        {
            id: 204,
            name: "Wraps & Rolls",
            price: "179",
            description: "Fresh wraps and rolls with your choice of fillings.",
            image: "https://as1.ftcdn.net/v2/jpg/15/73/36/14/1000_F_1573361436_InR3BYmXXFjEFuTe3Qior1HAfSXYDOSv.jpg",
            carbohydrates: "35.0g",
            proteins: "15.0g",
            mineralFats: "18.0g",
            spicyLevel: 3
        },
        {
            id: 205,
            name: "Milkshakes",
            price: "149",
            description: "Creamy milkshakes in various flavors.",
            image: "https://as1.ftcdn.net/v2/jpg/05/51/88/38/1000_F_551883880_9QOSUuGop0RUTVFYkJSdpvjP6O9lqr89.jpg",
            carbohydrates: "45.0g",
            proteins: "8.0g",
            mineralFats: "12.0g",
            spicyLevel: 0
        },
        {
            id: 206,
            name: "Ice Cream",
            price: "129",
            description: "Delicious ice cream in various flavors.",
            image: "https://as2.ftcdn.net/v2/jpg/14/61/75/49/1000_F_1461754980_OFLtLpbX2tRjzecKrXvVXUCki4Td7KM0.jpg",
            carbohydrates: "30.0g",
            proteins: "5.0g",
            mineralFats: "10.0g",
            spicyLevel: 0
        }
    ],
    'first-order': [
        {
            id: 301,
            name: "Sushi Platter",
            price: "349",
            description: "Freshly prepared sushi with premium fish, served with wasabi, ginger and soy sauce.",
            image: "https://i.pinimg.com/1200x/4e/d1/22/4ed1226591a1e0b8efa723a94d1d1986.jpg",
            carbohydrates: "45.0g",
            proteins: "20.0g",
            mineralFats: "10.0g",
            spicyLevel: 2
        },
        {
            id: 302,
            name: "South Indian Thali",
            price: "349",
            description: "A complete meal with rice, sambar, rasam, vegetables, curd, papad, and traditional desserts.",
            image: "https://i.pinimg.com/1200x/38/9c/d5/389cd582824fc68b0cd0d9832aa0efa9.jpg",
            carbohydrates: "80.0g",
            proteins: "18.0g",
            mineralFats: "20.0g",
            spicyLevel: 4
        },
        {
            id: 303,
            name: "Black Forest Cake",
            price: "299",
            description: "Layers of chocolate sponge cake with whipped cream and cherries, topped with chocolate shavings.",
            image: "https://i.pinimg.com/1200x/3d/4f/54/3d4f547e4d0155f1f372e59d3bc36777.jpg",
            carbohydrates: "55.0g",
            proteins: "5.0g",
            mineralFats: "18.0g",
            spicyLevel: 0
        },
        {
            id: 304,
            name: "Crispy Fried Chicken",
            price: "249",
            description: "Spicy crispy fried chicken with rice and flavorful garlic chili sauce.",
            image: "https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            carbohydrates: "20.0g",
            proteins: "30.0g",
            mineralFats: "26.0g",
            spicyLevel: 3
        },
        {
            id: 305,
            name: "Special Biryani",
            price: "349",
            description: "Fragrant basmati rice cooked with aromatic spices and tender meat.",
            image: "https://i.pinimg.com/736x/b0/ad/4b/b0ad4b6ef5fc0f91a914bf54322ed5c4.jpg",
            carbohydrates: "60.0g",
            proteins: "25.0g",
            mineralFats: "15.0g",
            spicyLevel: 3
        },
        {
            id: 306,
            name: "Fresh Salads",
            price: "199",
            description: "Fresh and healthy salads with your choice of dressing.",
            image: "https://i.pinimg.com/736x/8c/24/3c/8c243cc8e49925b96f1cac71cd39de6d.jpg",
            carbohydrates: "20.0g",
            proteins: "5.0g",
            mineralFats: "8.0g",
            spicyLevel: 1
        }
    ]
};

// Enhanced AI Chat responses
const chatResponses = {
    "hello": "Hello! Welcome to Grill N Chill. How can I assist you today?",
    "hi": "Hi there! What can I help you with at Grill N Chill?",
    "menu": "Our menu features a variety of delicious dishes including Sushi Platter, Crispy Fried Chicken, South Indian Thali, and Black Forest Cake. Would you like more details about any specific dish?",
    "offers": "We currently have three special offers: Weekend Feast (30% off), Midnight Cravings (25% off), and First Order (20% off for new customers). Check our Offers section for more details!",
    "delivery": "We offer lightning fast delivery to ensure your food arrives hot and fresh. Delivery time is typically 30-45 minutes depending on your location.",
    "hours": "We're open 24/7 to satisfy your cravings anytime!",
    "location": "We're located at 123 Food Street, Amaravathi, India.",
    "contact": "You can reach us at +91 9550143924 or email us at info@grillnchill.com.",
    "payment": "We accept all major credit/debit cards, UPI, and digital wallets for your convenience.",
    "vegetarian": "Yes, we have a variety of vegetarian options including our South Indian Thali and fresh salads.",
    "spicy": "We offer dishes with different spice levels. You can specify your preference when ordering.",
    "allergy": "Please inform us about any food allergies when placing your order. We take allergen information seriously.",
    "party": "We offer special packages for parties and events. Contact us for customized catering options.",
    "feedback": "We value your feedback! You can share your experience through our website or social media channels.",
    "job": "We're always looking for passionate people to join our team. Check our website for current job openings.",
    "franchise": "We're expanding! For franchise opportunities, please contact our business development team.",
    "joke": "Why did the tomato turn red? Because it saw the salad dressing! 😄",
    "weather": "I'm a food bot, not a weather app! But I can tell you that our hot dishes will warm you up on any day!",
    "love": "I love helping customers find delicious food! What would you like to order today?",
    "thank you": "You're welcome! Is there anything else I can help you with?",
    "bye": "Goodbye! Enjoy your meal from Grill N Chill! 😋",
    "how are you": "I'm doing great! Ready to help you find the perfect meal. What are you in the mood for?",
    "who are you": "I'm the Grill N Chill assistant, your personal food guide! I can help you with menu information, orders, and more.",
    "what can you do": "I can help you with menu information, current offers, delivery details, restaurant hours, location, contact information, payment methods, vegetarian options, spice levels, allergies, party orders, feedback, jobs, or franchise opportunities.",
    "help": "I'm here to help! You can ask me about our menu, offers, delivery, hours, location, contact information, payment methods, vegetarian options, spice levels, allergies, party orders, feedback, jobs, or franchise opportunities.",
    "best dish": "That's a tough one! Our Crispy Fried Chicken and South Indian Thali are customer favorites. But we have many delicious options to suit every taste!",
    "recommend": "I'd recommend trying our signature dishes! The Sushi Platter is fresh and flavorful, while the Crispy Fried Chicken is perfect if you're in the mood for something spicy.",
    "healthy": "We have several healthy options including fresh salads and our South Indian Thali which includes nutritious vegetables and lentils.",
    "kids": "We have kid-friendly options like mild chicken dishes, pasta, and of course, our delicious desserts!",
    "dessert": "Our Black Forest Cake is a customer favorite! We also have other delicious desserts to satisfy your sweet tooth.",
    "drink": "We offer a variety of beverages including soft drinks, milkshakes, and traditional Indian drinks.",
    "special": "We always have special offers! Currently, we have Weekend Feast (30% off), Midnight Cravings (25% off), and First Order (20% off for new customers).",
    "discount": "Yes! We have several discount offers running. Check our Offers section for the latest deals and promo codes.",
    "coupon": "Use promo code WKND30 for 30% off weekend feasts, NIGHT25 for 25% off late night orders, or WELCOME20 for 20% off your first order!",
    "price": "Our prices vary by dish, but we offer great value for quality ingredients. Most main dishes range from ₹249 to ₹349.",
    "cheap": "We offer great value! Check our offers section for current discounts and deals.",
    "expensive": "We use premium ingredients and expert preparation to ensure the best quality and taste. Our prices reflect the quality we deliver.",
    "reservation": "We don't take reservations as we primarily focus on delivery and takeout services.",
    "booking": "We don't have a dine-in facility, so we don't take bookings. We specialize in delivery and takeout services.",
    "dine in": "We currently focus on delivery and takeout services. We don't have a dine-in facility.",
    "takeaway": "Yes, we offer takeaway services! You can place your order online or call us, and we'll have it ready for pickup.",
    "app": "You can order through our website or by calling us directly. We don't have a mobile app at the moment.",
    "website": "Our website has all the information you need about our menu, offers, and ordering process!",
    "online": "Yes, you can order online through our website. It's quick and easy!",
    "phone": "You can call us at +91 9550143924 to place your order.",
    "order": "You can order through our website or by calling us at +91 9550143924.",
    "time": "Delivery typically takes 30-45 minutes depending on your location.",
    "fast": "We pride ourselves on lightning fast delivery! Your food will arrive hot and fresh at your doorstep.",
    "late": "We apologize for any delays. If your order is taking longer than expected, please call us at +91 9550143924.",
    "cold": "We ensure food is delivered hot and fresh. If your order arrived cold, please contact us immediately and we'll make it right.",
    "wrong": "We apologize for any mistakes with your order. Please contact us right away so we can correct it.",
    "missing": "If something is missing from your order, please call us immediately and we'll deliver it to you.",
    "refund": "For refund requests, please contact our customer support at +91 9550143924 or info@grillnchill.com.",
    "cancel": "You can cancel your order by calling us immediately after placing it. Once preparation has begun, cancellation may not be possible.",
    "change": "If you need to change your order, please call us as soon as possible. We'll do our best to accommodate your request.",
    "ingredients": "We use fresh, high-quality ingredients in all our dishes. If you have specific ingredient questions, feel free to ask!",
    "halal": "Yes, we serve halal meat in all our dishes.",
    "vegan": "We have several vegan options including our fresh salads and certain vegetable dishes. Please specify when ordering.",
    "gluten": "We have gluten-free options available. Please inform us about any dietary restrictions when ordering.",
    "dairy": "We have dairy-free options available. Please inform us about any dietary restrictions when ordering.",
    "nut": "We take allergies seriously. Please inform us about any nut allergies when ordering, and we'll ensure your food is prepared safely.",
    "recipe": "While we don't share our exact recipes, we can tell you that our dishes are prepared with love and the finest ingredients!",
    "chef": "Our chefs are experienced professionals who are passionate about creating delicious and authentic dishes.",
    "owner": "Grill N Chill was founded by food lovers who wanted to bring authentic flavors to your doorstep.",
    "history": "Grill N Chill started with a simple mission: to deliver fresh, flavorful food with love. We've grown but our commitment to quality remains the same.",
    "future": "We're always looking for ways to improve and expand our services. Stay tuned for new dishes and offers!",
    "review": "We love hearing from our customers! You can leave reviews on our website or social media pages.",
    "rating": "We're proud of our high customer ratings! We strive to maintain quality and service that earns 5-star reviews.",
    "complaint": "We take all complaints seriously. Please contact us directly at +91 9550143924 or info@grillnchill.com so we can address your concerns.",
    "suggestion": "We welcome your suggestions! Please share your ideas with us at info@grillnchill.com.",
    "compliment": "Thank you so much! We appreciate your kind words and look forward to serving you again.",
    "gift": "We don't currently offer gift cards, but it's something we're considering for the future!",
    "event": "We offer catering for events and special occasions. Please contact us for customized packages.",
    "catering": "Yes, we provide catering services for events and parties. Contact us for customized menus and pricing.",
    "bulk": "We offer special pricing for bulk orders. Please contact us for details.",
    "corporate": "We provide corporate catering services for meetings and events. Contact us for professional service.",
    "wedding": "We'd be honored to cater your wedding! Please contact us for customized wedding packages.",
    "birthday": "Make your birthday special with our catering services! We can create a customized menu for your celebration.",
    "anniversary": "Celebrate your anniversary with delicious food from Grill N Chill! We offer special packages for celebrations.",
    "holiday": "We offer special holiday menus and catering for festivals and celebrations. Contact us for details.",
    "party": "We love parties! Contact us for customized party packages that will impress your guests.",
    "meeting": "Fuel your meeting with delicious food from Grill N Chill! We offer convenient catering solutions.",
    "conference": "We can cater your conference with a variety of options to suit all attendees. Contact us for details.",
    "workshop": "Fuel your workshop with delicious food from Grill N Chill! We offer convenient catering solutions.",
    "seminar": "Keep your seminar attendees satisfied with our catering services. We offer a variety of options to suit all tastes.",
    "default": "That's an interesting question! While I'm primarily here to help with Grill N Chill related queries, I'd be happy to chat about anything. Is there something specific about our menu, offers, or services you'd like to know more about?"
};

// DOM elements
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const offerModal = document.getElementById('offerModal');
const authModal = document.getElementById('authModal');
const favoritesModal = document.getElementById('favoritesModal');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalItems = document.getElementById('modalItems');
const closeModal = document.querySelectorAll('.close-modal');
const exploreMenuBtn = document.getElementById('exploreMenuBtn');
const authLinks = document.getElementById('authLinks');
const userSection = document.getElementById('userSection');
const userNameDisplay = document.getElementById('userNameDisplay');
const userAvatar = document.getElementById('userAvatar');
const logoutBtn = document.getElementById('logoutBtn');
const favoritesLink = document.getElementById('favoritesLink');
const favoritesContainer = document.getElementById('favoritesContainer');
const blogSubscribeForm = document.getElementById('blogSubscribeForm');
const offlineBanner = document.getElementById('offlineBanner');

// Chat elements
const chatContainer = document.getElementById('chatContainer');
const chatButton = document.getElementById('chatButton');
const chatClose = document.getElementById('chatClose');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');

// Cart panel elements
const floatingCart = document.getElementById('floatingCart');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const floatingCartCount = document.getElementById('floatingCartCount');
const checkoutBtn = document.getElementById('checkoutBtn');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkUserLoggedIn();
    
    // Load cart from localStorage
    loadCart();
    
    // Load favorites from localStorage
    loadFavorites();
    
    // Check online/offline status
    checkOnlineStatus();
    
    // Dropdown Menu Toggle
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', function(e) {
            e.preventDefault();
            dropdownMenu.classList.toggle('show');
        });
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            if (dropdownMenu) {
                dropdownMenu.classList.remove('show');
            }
        }
    });
    
    // Testimonials Scrolling
    const testimonialsWrapper = document.getElementById('testimonialsWrapper');
    const prevButton = document.getElementById('prevTestimonial');
    const nextButton = document.getElementById('nextTestimonial');
    
    if (prevButton && testimonialsWrapper) {
        prevButton.addEventListener('click', function() {
            testimonialsWrapper.scrollBy({
                left: -380,
                behavior: 'smooth'
            });
        });
    }
    
    if (nextButton && testimonialsWrapper) {
        nextButton.addEventListener('click', function() {
            testimonialsWrapper.scrollBy({
                left: 380,
                behavior: 'smooth'
            });
        });
    }
    
    // Countdown Timer Functionality
    function updateCountdowns() {
        const countdowns = document.querySelectorAll('.countdown');
        
        countdowns.forEach(countdown => {
            const endDate = new Date(countdown.getAttribute('data-end')).getTime();
            const now = new Date().getTime();
            const distance = endDate - now;
            
            if (distance < 0) {
                countdown.innerHTML = "<div style='color:#e74c3c; font-weight:bold;'>Offer Expired</div>";
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            const daysElement = countdown.querySelector('.days');
            const hoursElement = countdown.querySelector('.hours');
            const minutesElement = countdown.querySelector('.minutes');
            const secondsElement = countdown.querySelector('.seconds');
            
            if (daysElement) daysElement.textContent = days.toString().padStart(2, '0');
            if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
            if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
            if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');
        });
    }
    
    // Update countdowns every second
    setInterval(updateCountdowns, 1000);
    updateCountdowns(); // Initial call
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(0, 0, 0, 0.95)';
                header.style.padding = '15px 50px';
            } else {
                header.style.background = 'rgba(0, 0, 0, 0.8)';
                header.style.padding = '20px 50px';
            }
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Explore Menu Button
    if (exploreMenuBtn) {
        exploreMenuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'menu.html';
        });
    }
    
    // Add to Cart buttons for signature dishes
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Check if user is logged in
            if (!isLoggedIn()) {
                // Show authentication modal if not logged in
                if (authModal) authModal.style.display = 'block';
                return;
            }
            
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = this.getAttribute('data-price');
            
            addToCart({
                id: id,
                name: name,
                price: price
            });
            
            // Visual feedback
            this.classList.add('added');
            this.textContent = 'Added!';
            
            setTimeout(() => {
                this.classList.remove('added');
                this.textContent = 'Add to Cart';
            }, 2000);
        });
    });
    
    // View Details buttons for signature dishes
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            const detailsElement = document.getElementById(`details-${itemId}`);
            
            if (detailsElement) {
                detailsElement.classList.toggle('show');
                
                // Update button text
                if (detailsElement.classList.contains('show')) {
                    this.textContent = 'Hide Details';
                } else {
                    this.textContent = 'View Details';
                }
            }
        });
    });
    
    // Favorite buttons for signature dishes
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(button => {
        const itemId = button.getAttribute('data-id');
        
        // Set initial state based on favorites
        if (favorites.includes(itemId)) {
            button.innerHTML = '<i class="fas fa-heart"></i>';
            button.classList.add('active');
        }
        
        button.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            
            if (favorites.includes(itemId)) {
                // Remove from favorites
                favorites = favorites.filter(id => id !== itemId);
                this.innerHTML = '<i class="far fa-heart"></i>';
                this.classList.remove('active');
                showToast('Removed from favorites');
            } else {
                // Add to favorites
                favorites.push(itemId);
                this.innerHTML = '<i class="fas fa-heart"></i>';
                this.classList.add('active');
                showToast('Added to favorites');
            }
            
            // Save to localStorage
            localStorage.setItem('favorites', JSON.stringify(favorites));
        });
    });
    
    // View Items buttons for offers
    const viewItemsButtons = document.querySelectorAll('.view-items-btn');
    viewItemsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const offer = this.getAttribute('data-offer');
            showOfferItems(offer);
        });
    });
    
    // Favorites link
    if (favoritesLink) {
        favoritesLink.addEventListener('click', function(e) {
            e.preventDefault();
            showFavorites();
        });
    }
    
    // Logout button
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation(); // Prevent event bubbling
            logout();
        });
    }
    
    // Blog subscription form
    if (blogSubscribeForm) {
        blogSubscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Show success message
            showToast(`Thank you! We've subscribed ${email} to our blog updates.`);
            
            // Reset form
            this.reset();
        });
    }
    
    // Close modal when clicking on X
    closeModal.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal, .auth-modal, .favorites-modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal') || 
            event.target.classList.contains('auth-modal') || 
            event.target.classList.contains('favorites-modal')) {
            event.target.style.display = 'none';
        }
    });

    // Cart panel functionality
    // Open cart panel
    if (floatingCart) {
        floatingCart.addEventListener('click', function() {
            if (cartPanel) cartPanel.classList.add('open');
            if (cartOverlay) cartOverlay.classList.add('show');
            renderCartItems();
        });
    }

    // Close cart panel
    if (closeCart) {
        closeCart.addEventListener('click', closeCartPanel);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartPanel);
    }

    function closeCartPanel() {
        if (cartPanel) cartPanel.classList.remove('open');
        if (cartOverlay) cartOverlay.classList.remove('show');
    }

    // Continue shopping button
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeCartPanel();
        });
    }

    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) return;
            
            // Check if user is logged in
            if (!isLoggedIn()) {
                // Show authentication modal if not logged in
                if (authModal) authModal.style.display = 'block';
                closeCartPanel();
                return;
            }
            
            // Redirect to checkout page
            window.location.href = 'checkout.html';
        });
    }

    // Chat functionality
    if (chatButton) {
        chatButton.addEventListener('click', function() {
            if (chatContainer) {
                chatContainer.style.display = 'flex';
            }
            if (chatButton) {
                chatButton.style.display = 'none';
            }
        });
    }

    if (chatClose) {
        chatClose.addEventListener('click', function() {
            if (chatContainer) {
                chatContainer.style.display = 'none';
            }
            if (chatButton) {
                chatButton.style.display = 'flex';
            }
        });
    }

    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    function sendMessage() {
        if (!chatInput || !chatMessages) return;
        
        const message = chatInput.value.trim();
        if (message === '') return;

        // Add user message to chat
        addMessage(message, 'user');
        
        // Clear input
        chatInput.value = '';
        
        // Get bot response
        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, 'bot');
        }, 500);
    }

    function addMessage(text, sender) {
        if (!chatMessages) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getBotResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check for keywords in the message
        for (const keyword in chatResponses) {
            if (lowerMessage.includes(keyword)) {
                return chatResponses[keyword];
            }
        }
        
        // If no keyword matches, return default response
        return chatResponses.default;
    }
});

// Check online/offline status
function checkOnlineStatus() {
    window.addEventListener('online', () => {
        if (offlineBanner) {
            offlineBanner.style.display = 'none';
        }
    });
    
    window.addEventListener('offline', () => {
        if (offlineBanner) {
            offlineBanner.style.display = 'block';
        }
    });
    
    // Initial check
    if (!navigator.onLine && offlineBanner) {
        offlineBanner.style.display = 'block';
    }
}

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('userLoggedIn') === 'true';
}

// Check user status and update UI
function checkUserLoggedIn() {
    if (isLoggedIn()) {
        const userName = localStorage.getItem('userName') || 'User';
        if (userNameDisplay) {
            userNameDisplay.textContent = userName;
        }
        
        // Update user avatar with first letter of name
        const firstLetter = userName.charAt(0).toUpperCase();
        if (userAvatar) {
            userAvatar.textContent = firstLetter;
        }
        
        // Show user section and hide auth links
        if (authLinks) {
            authLinks.classList.add('hidden');
        }
        if (userSection) {
            userSection.classList.add('visible');
        }
    } else {
        // Hide user section and show auth links
        if (authLinks) {
            authLinks.classList.remove('hidden');
        }
        if (userSection) {
            userSection.classList.remove('visible');
        }
    }
}

// Logout function
function logout() {
    // Clear user session
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    
    // Clear cart
    cart = [];
    localStorage.removeItem('grillnchill_cart');
    updateCartCount();
    
    // Update UI
    checkUserLoggedIn();
    
    // Show success message
    showToast('You have been logged out successfully!');
    
    // Close dropdown menu
    const dropdownMenu = document.querySelector('.dropdown-menu');
    if (dropdownMenu) {
        dropdownMenu.classList.remove('show');
    }
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('grillnchill_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Load favorites from localStorage
function loadFavorites() {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
    }
}

// Add item to cart
function addToCart(item) {
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(cartItem => cartItem.id === item.id);
    
    if (existingItemIndex !== -1) {
        // If item exists, increase quantity
        cart[existingItemIndex].quantity += 1;
    } else {
        // If item doesn't exist, add it to cart with quantity 1
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    // Update cart count
    updateCartCount();
    
    // Show toast notification
    showToast(`${item.name} added to cart!`);
    
    // Save cart to localStorage
    localStorage.setItem('grillnchill_cart', JSON.stringify(cart));
}

// Update cart count
function updateCartCount() {
    if (floatingCartCount) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        floatingCartCount.textContent = totalItems;
    }
}

// Show toast notification
function showToast(message) {
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Show offer items in modal
function showOfferItems(offerKey) {
    const items = offerItems[offerKey];
    if (!items || !modalTitle || !modalSubtitle || !modalItems) return;
    
    // Set modal title based on offer
    switch(offerKey) {
        case 'weekend-feast':
            modalTitle.textContent = 'Weekend Feast - Family Combo Deal';
            modalSubtitle.textContent = 'Get 30% off on family combo meals';
            break;
        case 'midnight-cravings':
            modalTitle.textContent = 'Midnight Cravings - Late Night Delivery';
            modalSubtitle.textContent = 'Get 25% off on all orders between 10 PM to 2 AM';
            break;
        case 'first-order':
            modalTitle.textContent = 'First Order - New Customer Special';
            modalSubtitle.textContent = 'Get 20% off on your first order';
            break;
        default:
            modalTitle.textContent = 'Offer Items';
            modalSubtitle.textContent = 'Special selection for you';
    }
    
    // Clear previous items
    modalItems.innerHTML = '';
    
    // Add items to modal
    items.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'modal-item-card';
        
        // Get item details
        const details = foodDetails[item.id] || {};
        
        itemCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="modal-item-image">
            <div class="modal-item-content">
                <h3 class="modal-item-title">${item.name}</h3>
                <p class="modal-item-description">${item.description}</p>
                <span class="modal-item-price">₹${item.price}</span>
                <div class="modal-item-actions">
                    <button class="view-details-btn" data-id="${item.id}">View Details</button>
                    <button class="favorite-btn" data-id="${item.id}">
                        ${favorites.includes(item.id.toString()) ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>'}
                    </button>
                </div>
                <div class="modal-item-details" id="modal-details-${item.id}">
                    <h4>Details</h4>
                    <p><strong>Ingredients:</strong> ${details.ingredients || 'Information not available'}</p>
                    <p><strong>Calories:</strong> ${details.calories || 'Information not available'}</p>
                    <p><strong>Carbohydrates:</strong> ${item.carbohydrates || details.carbohydrates || 'Information not available'}</p>
                    <p><strong>Proteins:</strong> ${item.proteins || details.proteins || 'Information not available'}</p>
                    <p><strong>Mineral Fats:</strong> ${item.mineralFats || details.mineralFats || 'Information not available'}</p>
                    <p><strong>Preparation Time:</strong> ${details.prepTime || 'Information not available'}</p>
                    <p><strong>Spicy Level:</strong> 
                        <div class="spicy-level">
                            ${renderSpicyLevel(item.spicyLevel || details.spicyLevel || 0)}
                        </div>
                    </p>
                </div>
                <button class="modal-item-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}">Add to Cart</button>
            </div>
        `;
        
        modalItems.appendChild(itemCard);
    });
    
    // Add event listeners to the new View Details buttons
    const modalViewDetailsButtons = modalItems.querySelectorAll('.view-details-btn');
    modalViewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            const detailsElement = document.getElementById(`modal-details-${itemId}`);
            
            if (detailsElement) {
                detailsElement.classList.toggle('show');
                
                // Update button text
                if (detailsElement.classList.contains('show')) {
                    this.textContent = 'Hide Details';
                } else {
                    this.textContent = 'View Details';
                }
            }
        });
    });
    
    // Add event listeners to the new Favorite buttons
    const modalFavoriteButtons = modalItems.querySelectorAll('.favorite-btn');
    modalFavoriteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            
            if (favorites.includes(itemId)) {
                // Remove from favorites
                favorites = favorites.filter(id => id !== itemId);
                this.innerHTML = '<i class="far fa-heart"></i>';
                showToast('Removed from favorites');
            } else {
                // Add to favorites
                favorites.push(itemId);
                this.innerHTML = '<i class="fas fa-heart"></i>';
                showToast('Added to favorites');
            }
            
            // Save to localStorage
            localStorage.setItem('favorites', JSON.stringify(favorites));
        });
    });
    
    // Add event listeners to the new Add to Cart buttons
    const modalAddToCartButtons = modalItems.querySelectorAll('.modal-item-btn');
    modalAddToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Check authentication only when user tries to add to cart
            if (!isLoggedIn()) {
                // Show authentication modal if not logged in
                if (authModal) authModal.style.display = 'block';
                return;
            }
            
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = this.getAttribute('data-price');
            
            addToCart({
                id: id,
                name: name,
                price: price
            });
            
            // Visual feedback
            this.classList.add('added');
            this.textContent = 'Added!';
            
            setTimeout(() => {
                this.classList.remove('added');
                this.textContent = 'Add to Cart';
            }, 2000);
        });
    });
    
    // Show modal
    if (offerModal) {
        offerModal.style.display = 'block';
    }
}

// Show favorites modal
function showFavorites() {
    if (!favoritesContainer || !favoritesModal) return;
    
    // Clear previous favorites
    favoritesContainer.innerHTML = '';
    
    if (favorites.length === 0) {
        favoritesContainer.innerHTML = `
            <div class="favorites-empty">
                <i class="fas fa-heart-broken"></i>
                <p>You haven't added any favorites yet</p>
                <a href="#" class="btn" id="browseMenuBtn">Browse Menu</a>
            </div>
        `;
        
        // Add event listener to browse menu button
        const browseMenuBtn = document.getElementById('browseMenuBtn');
        if (browseMenuBtn) {
            browseMenuBtn.addEventListener('click', function(e) {
                e.preventDefault();
                favoritesModal.style.display = 'none';
                window.location.href = 'menu.html';
            });
        }
    } else {
        // Create a grid of favorite items
        favorites.forEach(itemId => {
            const itemDetails = foodDetails[itemId];
            if (!itemDetails) return;
            
            const favoriteItem = document.createElement('div');
            favoriteItem.className = 'favorite-item';
            
            // Get item name based on ID
            let itemName = '';
            switch(itemId) {
                case '1': itemName = 'Sushi Platter'; break;
                case '2': itemName = 'Crispy Fried Chicken'; break;
                case '3': itemName = 'South Indian Thali'; break;
                case '4': itemName = 'Black Forest Cake'; break;
                default: itemName = 'Favorite Item';
            }
            
            // Get item price based on ID
            let itemPrice = '';
            switch(itemId) {
                case '1': itemPrice = '349'; break;
                case '2': itemPrice = '249'; break;
                case '3': itemPrice = '349'; break;
                case '4': itemPrice = '299'; break;
                default: itemPrice = '0';
            }
            
            favoriteItem.innerHTML = `
                <img src="${itemDetails.image}" alt="${itemName}" class="favorite-image">
                <div class="favorite-content">
                    <h3 class="favorite-title">${itemName}</h3>
                    <p class="favorite-description">${itemDetails.ingredients ? itemDetails.ingredients.substring(0, 80) + '...' : 'Delicious food item'}</p>
                    <span class="favorite-price">₹${itemPrice}</span>
                    <div class="favorite-actions">
                        <button class="remove-favorite-btn" data-id="${itemId}">Remove</button>
                    </div>
                    <button class="add-fav-to-cart-btn" data-id="${itemId}" data-name="${itemName}" data-price="${itemPrice}">Add to Cart</button>
                </div>
            `;
            
            favoritesContainer.appendChild(favoriteItem);
        });
        
        // Add event listeners to remove favorite buttons
        const removeFavoriteButtons = favoritesContainer.querySelectorAll('.remove-favorite-btn');
        removeFavoriteButtons.forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.getAttribute('data-id');
                
                // Remove from favorites array
                favorites = favorites.filter(id => id !== itemId);
                
                // Save to localStorage
                localStorage.setItem('favorites', JSON.stringify(favorites));
                
                // Refresh favorites display
                showFavorites();
                
                // Show toast notification
                showToast('Removed from favorites');
                
                // Update favorite buttons on the main page
                updateFavoriteButtons();
            });
        });
        
        // Add event listeners to add to cart buttons
        const addToCartButtons = favoritesContainer.querySelectorAll('.add-fav-to-cart-btn');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Check if user is logged in
                if (!isLoggedIn()) {
                    // Show authentication modal if not logged in
                    if (authModal) authModal.style.display = 'block';
                    favoritesModal.style.display = 'none';
                    return;
                }
                
                const id = this.getAttribute('data-id');
                const name = this.getAttribute('data-name');
                const price = this.getAttribute('data-price');
                
                addToCart({
                    id: id,
                    name: name,
                    price: price
                });
                
                // Visual feedback
                this.classList.add('added');
                this.textContent = 'Added!';
                
                setTimeout(() => {
                    this.classList.remove('added');
                    this.textContent = 'Add to Cart';
                }, 2000);
            });
        });
    }
    
    // Show modal
    favoritesModal.style.display = 'block';
}

// Update favorite buttons on the main page
function updateFavoriteButtons() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(button => {
        const itemId = button.getAttribute('data-id');
        
        if (favorites.includes(itemId)) {
            button.innerHTML = '<i class="fas fa-heart"></i>';
            button.classList.add('active');
        } else {
            button.innerHTML = '<i class="far fa-heart"></i>';
            button.classList.remove('active');
        }
    });
}

// Render spicy level icons
function renderSpicyLevel(level) {
    let html = '';
    for (let i = 0; i < 5; i++) {
        if (i < level) {
            html += '<i class="fas fa-pepper-hot"></i>';
        } else {
            html += '<i class="far fa-pepper-hot"></i>';
        }
    }
    return html;
}

// Toggle article full content
function toggleArticle(articleId, button) {
    const article = document.getElementById(articleId);
    if (!article) return;
    
    const isShowing = article.style.display === 'block';
    
    if (isShowing) {
        article.style.display = 'none';
        button.textContent = 'Read More';
    } else {
        article.style.display = 'block';
        button.textContent = 'Read Less';
    }
}

// Render cart items
function renderCartItems() {
    if (!cartItems || !cartEmpty || !cartFooter) return;
    
    // Clear current items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartFooter.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';
        
        // Add each item to the cart
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            
            // Find the image for this item
            let itemImage = 'https://i.pinimg.com/1200x/45/11/81/45118123f9d170ef6fef2146255b2f82.jpg'; // Default image
            
            // Check if it's a signature dish
            if (item.id === '1') {
                itemImage = 'https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
            } else if (item.id === '2') {
                itemImage = 'https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
            } else if (item.id === '3') {
                itemImage = 'https://i.pinimg.com/1200x/38/9c/d5/389cd582824fc68b0cd0d9832aa0efa9.jpg';
            } else if (item.id === '4') {
                itemImage = 'https://i.pinimg.com/1200x/3d/4f/54/3d4f547e4d0155f1f372e59d3bc36777.jpg';
            }
            
            // Check if it's an offer item
            if (item.id >= 101 && item.id <= 106) {
                const weekendFeastItem = offerItems['weekend-feast'].find(i => i.id == item.id);
                if (weekendFeastItem) itemImage = weekendFeastItem.image;
            } else if (item.id >= 201 && item.id <= 206) {
                const midnightCravingsItem = offerItems['midnight-cravings'].find(i => i.id == item.id);
                if (midnightCravingsItem) itemImage = midnightCravingsItem.image;
            } else if (item.id >= 301 && item.id <= 306) {
                const firstOrderItem = offerItems['first-order'].find(i => i.id == item.id);
                if (firstOrderItem) itemImage = firstOrderItem.image;
            }
            
            cartItem.innerHTML = `
                <img src="${itemImage}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-price">₹${parseInt(item.price) * item.quantity}</p>
                    <div class="cart-item-controls">
                        <div class="quantity-controls">
                            <button class="quantity-btn decrease-quantity" data-id="${item.id}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn increase-quantity" data-id="${item.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <button class="remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        // Add event listeners to quantity buttons
        const decreaseButtons = cartItems.querySelectorAll('.decrease-quantity');
        const increaseButtons = cartItems.querySelectorAll('.increase-quantity');
        const removeButtons = cartItems.querySelectorAll('.remove-item');
        
        decreaseButtons.forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.getAttribute('data-id');
                updateQuantity(itemId, -1);
            });
        });
        
        increaseButtons.forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.getAttribute('data-id');
                updateQuantity(itemId, 1);
            });
        });
        
        removeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.getAttribute('data-id');
                removeFromCart(itemId);
            });
        });
        
        // Update total
        updateCartTotal();
    }
}

// Update item quantity
function updateQuantity(itemId, change) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        
        // Remove item if quantity is 0
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        
        // Update cart in localStorage
        localStorage.setItem('grillnchill_cart', JSON.stringify(cart));
        
        // Update cart count
        updateCartCount();
        
        // Re-render cart items
        renderCartItems();
    }
}

// Remove item from cart
function removeFromCart(itemId) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    
    if (itemIndex !== -1) {
        const itemName = cart[itemIndex].name;
        cart.splice(itemIndex, 1);
        
        // Update cart in localStorage
        localStorage.setItem('grillnchill_cart', JSON.stringify(cart));
        
        // Update cart count
        updateCartCount();
        
        // Re-render cart items
        renderCartItems();
        
        // Show toast notification
        showToast(`${itemName} removed from cart`);
    }
}

// Update cart total
function updateCartTotal() {
    if (!cartTotal) return;
    
    let total = 0;
    
    cart.forEach(item => {
        total += parseInt(item.price) * item.quantity;
    });
    
    cartTotal.textContent = `₹${total}`;
}

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('ServiceWorker registration successful with scope: ', registration.scope);
            })
            .catch(error => {
                console.log('ServiceWorker registration failed: ', error);
            });
    });
}