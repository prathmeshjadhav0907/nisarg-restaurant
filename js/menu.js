/* =====================================================
   NISARG RESTAURANT
   FOOD MENU DATA AND FILTERING
===================================================== */


const restaurantMenu = [

    // STARTERS

    {
        name: "Veg Samosa",
        category: "starter",
        price: 20,
        description: "Crispy pastry filled with spiced potatoes.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"
    },

    {
        name: "Veg Pakora",
        category: "starter",
        price: 60,
        description: "Crispy mixed vegetable fritters.",
        image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600"
    },

    {
        name: "Paneer Tikka",
        category: "starter",
        price: 120,
        description: "Grilled paneer with Indian spices.",
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600"
    },

    {
        name: "Hara Bhara Kebab",
        category: "starter",
        price: 100,
        description: "Delicious green vegetable kebabs.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"
    },


    // MAIN COURSE

    {
        name: "Dal Tadka",
        category: "main",
        price: 100,
        description: "Yellow lentils tempered with Indian spices.",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600"
    },

    {
        name: "Paneer Butter Masala",
        category: "main",
        price: 160,
        description: "Paneer cubes in creamy tomato gravy.",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"
    },

    {
        name: "Veg Kolhapuri",
        category: "main",
        price: 130,
        description: "Mixed vegetables in spicy Maharashtrian gravy.",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600"
    },

    {
        name: "Mix Veg",
        category: "main",
        price: 110,
        description: "Seasonal vegetables cooked with spices.",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600"
    },

    {
        name: "Chole Masala",
        category: "main",
        price: 110,
        description: "Chickpeas cooked in flavourful Indian gravy.",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600"
    },

    {
        name: "Palak Paneer",
        category: "main",
        price: 140,
        description: "Paneer in a smooth spinach gravy.",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"
    },


    // BREADS

    {
        name: "Plain Roti",
        category: "bread",
        price: 12,
        description: "Fresh Indian whole wheat flatbread.",
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=600"
    },

    {
        name: "Butter Roti",
        category: "bread",
        price: 18,
        description: "Soft whole wheat roti with butter.",
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=600"
    },

    {
        name: "Butter Naan",
        category: "bread",
        price: 35,
        description: "Soft naan topped with butter.",
        image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600"
    },

    {
        name: "Garlic Naan",
        category: "bread",
        price: 45,
        description: "Naan flavoured with garlic and herbs.",
        image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600"
    },


    // RICE

    {
        name: "Steamed Rice",
        category: "rice",
        price: 60,
        description: "Simple and fluffy steamed rice.",
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600"
    },

    {
        name: "Jeera Rice",
        category: "rice",
        price: 90,
        description: "Aromatic rice with cumin seeds.",
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600"
    },

    {
        name: "Veg Pulao",
        category: "rice",
        price: 110,
        description: "Rice cooked with fresh vegetables and spices.",
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600"
    },

    {
        name: "Veg Biryani",
        category: "rice",
        price: 130,
        description: "Aromatic basmati rice with vegetables.",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600"
    },


    // DESSERTS

    {
        name: "Gulab Jamun",
        category: "dessert",
        price: 30,
        description: "Soft milk dumplings in sugar syrup.",
        image: "https://images.unsplash.com/photo-1666190092159-1c7b5e5c3d0f?w=600"
    },

    {
        name: "Gajar Halwa",
        category: "dessert",
        price: 60,
        description: "Traditional carrot dessert with milk.",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600"
    },

    {
        name: "Vanilla Ice Cream",
        category: "dessert",
        price: 50,
        description: "Classic creamy vanilla ice cream.",
        image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=600"
    },


    // BEVERAGES

    {
        name: "Tea",
        category: "beverage",
        price: 15,
        description: "Freshly prepared Indian milk tea.",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600"
    },

    {
        name: "Cold Coffee",
        category: "beverage",
        price: 70,
        description: "Chilled coffee with a creamy texture.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },

    {
        name: "Fresh Lime Soda",
        category: "beverage",
        price: 40,
        description: "Refreshing lime drink.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600"
    },

    {
        name: "Mango Lassi",
        category: "beverage",
        price: 60,
        description: "Sweet and refreshing mango yogurt drink.",
        image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600"
    },


    // CHINESE

    {
        name: "Veg Hakka Noodles",
        category: "chinese",
        price: 100,
        description: "Stir-fried noodles with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600"
    },

    {
        name: "Veg Fried Rice",
        category: "chinese",
        price: 100,
        description: "Fried rice with vegetables and sauces.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600"
    },

    {
        name: "Veg Manchurian",
        category: "chinese",
        price: 110,
        description: "Vegetable balls in spicy Chinese sauce.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600"
    },


    // SOUTH INDIAN

    {
        name: "Plain Dosa",
        category: "south",
        price: 60,
        description: "Crispy dosa served with chutney and sambar.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600"
    },

    {
        name: "Masala Dosa",
        category: "south",
        price: 80,
        description: "Crispy dosa filled with potato masala.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600"
    },

    {
        name: "Idli Sambar",
        category: "south",
        price: 50,
        description: "Soft steamed idlis served with sambar.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600"
    }

];



/* =====================================================
   MENU CARD GENERATION
===================================================== */


const menuGrid = document.getElementById("menu-grid");


function displayMenu(category = "all") {

    if (!menuGrid) return;

    const filteredMenu = category === "all"
        ? restaurantMenu
        : restaurantMenu.filter(item => item.category === category);


    if (filteredMenu.length === 0) {

        menuGrid.innerHTML = "<p>No dishes found.</p>";

        return;

    }


    menuGrid.innerHTML = filteredMenu.map(item => `

        <article class="menu-card">

            <div class="menu-image">

                <img src="${item.image}" alt="${item.name}" loading="lazy">

                <span class="veg-indicator" aria-label="Vegetarian"></span>

            </div>


            <div class="menu-card-content">

                <div class="menu-title-row">

                    <h3>${item.name}</h3>

                    <strong>₹${item.price}</strong>

                </div>


                <p>${item.description}</p>


                <span class="menu-category-label">

                    <i class="fa-solid fa-leaf"></i>

                    Pure Vegetarian

                </span>

            </div>

        </article>

    `).join("");

}


displayMenu();




/* =====================================================
   CATEGORY FILTERING
===================================================== */


const filterButtons = document.querySelectorAll(".filter-btn");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");

        displayMenu(category);

    });

});



/* =====================================================
   CATEGORY CARD NAVIGATION
===================================================== */


document.querySelectorAll("[data-category-link]").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.categoryLink;

        const targetButton = document.querySelector(
            `.filter-btn[data-filter="${category}"]`
        );


        if (targetButton) {

            targetButton.click();

        }

    });

});