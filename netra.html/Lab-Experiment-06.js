const restaurants = [
    {
        name: "Spice Garden",
        category: "South Indian",
        location: "Vijayawada"
    },
    {
        name: "Food Palace",
        category: "North Indian",
        location: "Hyderabad"
    },
    {
        name: "Pizza Corner",
        category: "Fast Food",
        location: "Coimbatore"
    },
    {
        name: "Tasty Bites",
        category: "Chinese",
        location: "Chennai"
    },
    {
        name: "Green Leaf",
        category: "Vegetarian",
        location: "Madurai"
    }
];

function loadRestaurants() {

    const restaurantDetails =
        document.getElementById("restaurantDetails");

    try {

        restaurantDetails.innerHTML = "";

        restaurants.forEach(restaurant => {

            const card = document.createElement("div");

            card.className = "restaurant-card";

            card.innerHTML = `
                <h2>${restaurant.name}</h2>
                <p><strong>Food Category:</strong>
                ${restaurant.category}</p>

                <p><strong>Location:</strong>
                ${restaurant.location}</p>
            `;

            restaurantDetails.appendChild(card);

        });

    }
    catch (error) {

        restaurantDetails.innerHTML =
            "<p>Error displaying restaurant details!</p>";

        console.error(error);

    }
}