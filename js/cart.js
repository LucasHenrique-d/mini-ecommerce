let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existingProduct = cart.find((item) => item.id === id);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);

  saveCart();
  updateCartUI();
}

function decreaseQuantity(id) {
  const product = cart.find((item) => item.id === id);

  if (product.quantity > 1) {
    product.quantity--;
  } else {
    removeFromCart(id);
    return;
  }

  saveCart();
  updateCartUI();
}

function increaseQuantity(id) {
  const product = cart.find((item) => item.id === id);
  product.quantity++;

  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartUI() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    const li = document.createElement("li");

    li.innerHTML = `
    <strongg>${item.name}</strong><br>
    R$ ${item.price} x ${item.quantity}
    
    <div>
      <button onclick="decreaseQuantity(${item.id})">-</button>
      <button onclick="increaseQuantity(${item.id})">+</button>
      <button onclick="removeFromCart(${item.id})">Remover</button>
      </div>
      `;

    cartItems.appendChild(li);
  });

  cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
  cartTotal.textContent = total.toFixed(2);
}
