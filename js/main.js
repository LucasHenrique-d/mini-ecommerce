const productContainer = document.getElementById("products");

function renderProducts() {
  products.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
      <img src="${product.image}">
      <h3>${product.name}</h3>
      <p>R$ ${product.price}</p>
    `;

    const button = document.createElement("button");
    button.textContent = "Adicionar";

    button.addEventListener("click", () => {
      handleAddToCart(product.id, button);
    });

    div.appendChild(button);
    productContainer.appendChild(div);
  });
}

function handleAddToCart(id, button) {
  addToCart(id);

  button.textContent = "✔ Adicionado";

  setTimeout(() => {
    button.textContent = "Adicionar";
  }, 1000);
}

renderProducts();

const cartBtn = document.getElementById("cart");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCart = document.getElementById("close-cart");

cartBtn.addEventListener("click", () => {
  cartSidebar.classList.remove("hidden");
});

closeCart.addEventListener("click", () => {
  cartSidebar.classList.add("hidden");
});

updateCartUI();

const checkoutBtn = document.getElementById("checkout-btn");
const checkoutModal = document.getElementById("checkout-modal");
const closeCheckout = document.getElementById("close-checkout");
const checkoutForm = document.getElementById("checkout-form");

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  checkoutModal.classList.remove("hidden");
});

closeCheckout.addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

checkoutModal.addEventListener("click", (e) => {
  if (e.target.id === "close-checkout") {
    checkoutModal.classList.add("hidden");
  }
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const card = document.getElementById("card").value;

  if (card.length < 8) {
    alert("Cartão inválido!");
    return;
  }

  checkoutForm.innerHTML = "<p>Processando pagamento</p>";

  setTimeout(() => {
    checkoutForm.innerHTML = `
      <h3>✅ Compra realizada!</h3>
      <p>Obrigado, ${name}!</p>
    `;

    cart = [];
    saveCart();
    updateCartUI();

    setTimeout(() => {
      checkoutModal.classList.add("hidden");

      checkoutForm.innerHTML = `
        <input type="text" id="name" placeholder="Nome completo" required>
        <input type="email" id="email" placeholder="Email" required>
        <input type="text" id="card" placeholder="Número do cartão" required>
        <button type="submit">Pagar</button>
      `;
    }, 2000);
  }, 2000);
});
console.log(checkoutBtn);
