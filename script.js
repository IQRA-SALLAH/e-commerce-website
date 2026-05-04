function filterProducts(category) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (category === "all") {
            card.classList.remove("hide");
        } else {
            if (card.classList.contains(category)) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        }
    });
}

let buttons = document.querySelectorAll(".card button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Item added to cart!");
    });
});