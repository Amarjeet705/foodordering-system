const foods = [
    {name:"Burger", price:99, img:"https://assets.bonappetit.com/photos/57acae2d1b33404414975121/master/pass/ultimate-veggie-burger.jpg"},
    {name:"Pizza", price:230,img:"https://images5.alphacoders.com/357/thumb-1920-357914.jpg"},
    {name:"Hot Dog", price:140, img:"https://hips.hearstapps.com/hmg-prod/images/delish-202104-airfryerhotdogs-044-1619472270.jpg?crop=0.448xw:1.00xh;0.0657xw"},
    {name:"Pasta", price:180, img:"https://tse4.mm.bing.net/th/id/OIP.FCoZSLBBEQ_Coh4wpqCKnQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"},
    {name:"Fries", price:60, img:"https://tse2.mm.bing.net/th/id/OIP.GqUvr8wmgKYa7LL8YpnGMAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3"},
    {name:"Tacos", price:105, img:"https://tse1.mm.bing.net/th/id/OIP.pelK9k5ccm6GNDcM6fEozQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"},
    {name:"Noodles", price:70, img:"https://tse3.mm.bing.net/th/id/OIP.soReKl6stnbQEmlWYBWQJQHaLH?pid=ImgDet&w=191&h=286&c=7&o=7&rm=3"},
    {name:"Fried Rice", price:90, img:"https://tse1.mm.bing.net/th/id/OIP.YApcU8od_RiBVdyZ7qWqwAHaLG?rs=1&pid=ImgDetMain&o=7&rm=3"},
    {name:"Chicken", price:250, img:"https://tse4.mm.bing.net/th/id/OIP.Qx6gOW99HBcOzMdplQyjXQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"},
    {name:"Salad", price:30, img:"https://th.bing.com/th/id/OIP.gko9l9fT9OyPDeHetA-qpQHaKy?w=184&h=268&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Ice Cream", price:80, img:"https://th.bing.com/th/id/R.27c0d9e2ced4fc038301ab0ae6b91bc3?rik=pNOuGOSg6O0HIw&riu=http%3a%2f%2fnutritionmeetsfoodscience.com%2fwp-content%2fuploads%2f2019%2f04%2fiStock-157671800-1-1024x853.jpg&ehk=%2fxmqGNAXrZfGl553d0hcwJzsQqwErFcrlqe2cQ2uw%2f8%3d&risl=&pid=ImgRaw&r=0"},
    {name:"Donut", price:120, img:"https://th.bing.com/th/id/OIP.wamiuEHzVEG6bP4p9hoMrwHaFb?w=247&h=180&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Cake", price:100, img:"https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/chocolate_drip_cake_48926_16x9.jpg"},
    {name:"Sushi", price:110, img:"https://tse4.mm.bing.net/th/id/OIP.kUtTzpGTMZQxCEyv2brQ4wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"},
    {name:"Steak", price:100, img:"https://tse3.mm.bing.net/th/id/OIP.s79SRapmGEXyiwaexIPV1gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"},
    {name:"Pancake", price:180, img:"https://www.cubesnjuliennes.com/wp-content/uploads/2020/08/Best-Fluffy-American-Pancake-Recipe.jpg"},
    {name:"Waffle", price:90, img:"https://www.momontimeout.com/wp-content/uploads/2021/10/waffle-recipe.jpeg"},
    {name:"Milkshake", price:70, img:"https://tse4.mm.bing.net/th/id/OIP.Xn_pKMmhS8OIkUZVwnOqcQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3"},
    {name:"Coffee", price:80, img:"https://tse3.mm.bing.net/th/id/OIP.7igJCLa_q7NrIzHKm8dLugHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"}
];

const foodList = document.getElementById("food-list");
const cartCount = document.getElementById("cart-count");
const totalPriceEl = document.getElementById("total-price");
const cartItemsEl = document.getElementById("cart-items");
const searchInput = document.getElementById("search");

let cart = [];
let totalPrice = 0;

// 🔹 Display foods
function displayFoods(foodArray) {
    foodList.innerHTML = "";

    foodArray.forEach(food => {
        const index = foods.indexOf(food);
        foodList.innerHTML += `
            <div class="card">
                <img src="${food.img}">
                <h3>${food.name}</h3>
                <p>₹${food.price}</p>
                <button onclick="addToCart(${index})">Add to Cart</button>
            </div>
        `;
    });
}

// 🔹 Add to cart
function addToCart(index) {
    cart.push(foods[index]);
    totalPrice += foods[index].price;
    updateCart();
}

// 🔹 Remove from cart
function removeFromCart(index) {
    totalPrice -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
}

// 🔹 Update cart UI
function updateCart() {
    cartItemsEl.innerHTML = "";

    cart.forEach((item, index) => {
        cartItemsEl.innerHTML += `
            <div>
                ${item.name} - ₹${item.price}
                <button onclick="removeFromCart(${index})">❌</button>
            </div>
        `;
    });

    cartCount.innerText = cart.length;
    totalPriceEl.innerText = totalPrice;
}

// 🔹 Search
searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = foods.filter(food =>
        food.name.toLowerCase().includes(value)
    );
    displayFoods(filtered);
});

// Initial load
displayFoods(foods);
