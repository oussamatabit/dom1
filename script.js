document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card-body");
  const totalPriceElement = document.querySelector(".total");

  // Function to update total
  function updateTotal() {
    let total = 0;
    cards.forEach((card) => {
      const price = parseFloat(card.querySelector(".unit-price").textContent);
      const quantity = parseInt(card.querySelector(".quantity").textContent);
      total += price * quantity;
    });
    totalPriceElement.textContent = total + " $";
  }

  cards.forEach((card) => {
    const plus = card.querySelector(".fa-plus-circle");
    const minus = card.querySelector(".fa-minus-circle");
    const trash = card.querySelector(".fa-trash-alt");
    const heart = card.querySelector(".fa-heart");
    const quantityEl = card.querySelector(".quantity");

    // Increase quantity
    plus.addEventListener("click", () => {
      let quantity = parseInt(quantityEl.textContent);
      quantity++;
      quantityEl.textContent = quantity;
      updateTotal();
    });

    // Decrease quantity
    minus.addEventListener("click", () => {
      let quantity = parseInt(quantityEl.textContent);
      if (quantity > 0) {
        quantity--;
        quantityEl.textContent = quantity;
        updateTotal();
      }
    });

    // Delete product
    trash.addEventListener("click", () => {
      card.parentElement.remove(); // remove .card-body
      updateTotal();
    });

    // Toggle like
    heart.addEventListener("click", () => {
      heart.classList.toggle("text-danger");
    });
  });

  // Initial total update
  updateTotal();
});
