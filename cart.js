let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItemsDiv = document.getElementById("cart-items");
const cartTotalDiv = document.getElementById("cart-total");

function displayCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price}</p>

        <div class="qty-controls">
          <button onclick="decreaseQty(${index})">−</button>
          <span>${item.quantity}</span>
          <button onclick="increaseQty(${index})">+</button>
        </div>

        <p>Subtotal: ₹${subtotal}</p>

        <button class="remove-btn" onclick="removeItem(${index})">
          Remove
        </button>
      </div>
    `;
  });

  cartTotalDiv.innerText = `Total: ₹${total}`;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function increaseQty(index) {
  cart[index].quantity++;
  displayCart();
}

function decreaseQty(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  }
  displayCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  displayCart();
}

displayCart();
