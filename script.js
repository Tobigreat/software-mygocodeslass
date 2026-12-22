"use strict";

const productList = document.querySelector(".list-products");
const total = document.querySelector(".total");
const emptyMessage = document.querySelector(".empty");
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Read only the remaining products and calculate in cents.
function updateTotal() {
  const products = productList.querySelectorAll(".card");
  let totalCents = 0;

  products.forEach((product) => {
    const priceCents = Number(product.querySelector(".unit-price").dataset.cents);
    const quantity = Number(product.querySelector(".quantity").textContent);
    totalCents += priceCents * quantity;
  });

  total.textContent = currency.format(totalCents / 100);
  emptyMessage.hidden = products.length > 0;
}

function setupProduct(product) {
  const quantity = product.querySelector(".quantity");
  const plus = product.querySelector(".fa-plus-circle");
  const minus = product.querySelector(".fa-minus-circle");
  const remove = product.querySelector(".fa-trash-alt");
  const heart = product.querySelector(".fa-heart");

  function changeQuantity(amount) {
    const next = Math.max(0, Number(quantity.textContent) + amount);
    quantity.textContent = next;
    minus.disabled = next === 0;
    updateTotal();
  }

  minus.disabled = Number(quantity.textContent) === 0;
  plus.addEventListener("click", () => changeQuantity(1));
  minus.addEventListener("click", () => changeQuantity(-1));

  remove.addEventListener("click", () => {
    product.remove();
    updateTotal();
  });

  heart.addEventListener("click", () => {
    const liked = heart.getAttribute("aria-pressed") === "true";
    heart.setAttribute("aria-pressed", String(!liked));
  });
}

// Each direct child wraps one complete product, including its image.
productList.querySelectorAll(":scope > .card-body").forEach(setupProduct);
updateTotal();
