let total = 0;

function addToCart(item, price) {
  const cartList = document.getElementById("cart-list");
  const li = document.createElement("li");
  li.textContent = item + " - ₹" + price;
  cartList.appendChild(li);

  total += price;
  document.getElementById("total").textContent = total;
}

function placeOrder() {
  if (total === 0) {
    alert("Please add items to your order first 🍫");
  } else {
    alert("Order placed successfully! Total: ₹" + total + " 🎉");
  }
}
