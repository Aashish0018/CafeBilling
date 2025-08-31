const items = [
  { name: "Cheese Burger", price: 120, img: "https://source.unsplash.com/160x100/?burger" },
  { name: "French Fries", price: 80, img: "https://source.unsplash.com/160x100/?fries" },
  { name: "Veg Pizza", price: 150, img: "https://source.unsplash.com/160x100/?pizza" },
  { name: "Coke", price: 60, img: "https://source.unsplash.com/160x100/?coke" },
  { name: "Chicken Burger", price: 140, img: "https://source.unsplash.com/160x100/?chickenburger" },
  { name: "Pepsi", price: 50, img: "https://source.unsplash.com/160x100/?pepsi" },
];

const cart = [];
let total = 0;

const itemList = document.getElementById("itemList");
const cartItems = document.getElementById("cartItems");
const totalAmount = document.getElementById("totalAmount");
const searchBar = document.getElementById("searchBar");

function displayItems(filteredItems = items) {
  itemList.innerHTML = "";
  filteredItems.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" />
      <h4>${item.name}</h4>
      <p>₹${item.price}</p>
      <button onclick="addToCart(${index})">+ Add</button>
    `;
    itemList.appendChild(card);
  });
}

function addToCart(index) {
  const selectedItem = items[index];
  cart.push(selectedItem);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  total = 0;
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
  });
  totalAmount.textContent = total;
}

function makePayment() {
  if (cart.length === 0) {
    alert("🛒 Cart is empty!");
  } else {
    alert("✅ Order placed! Total: ₹" + total);
    cart.length = 0;
    updateCart();
  }
}

searchBar.addEventListener("input", () => {
  const query = searchBar.value.toLowerCase();
  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(query)
  );
  displayItems(filtered);
});

displayItems();