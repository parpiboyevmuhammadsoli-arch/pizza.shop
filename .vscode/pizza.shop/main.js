let savatcha = document.querySelector(".cart")
let displays = document.querySelector(".boxx");
let exit = document.querySelector("#exit");

savatcha.addEventListener("click", () => {
    displays.style.display = "block";
});

exit.addEventListener("click", () => {
    displays.style.display = "none";
});

document.addEventListener('DOMContentLoaded', function () {

    document.querySelectorAll('.box1').forEach(card => {

        const plusButton = card.querySelector('.plus_one');
        const minusButton = card.querySelector('.minus_one');
        const numberSpan = card.querySelector('.number');
        const priceDisplay = card.querySelector('.plus_and_minus h1');
        const initialPriceText = priceDisplay.textContent.replace('$', '').replace(',', '.').trim();
        const unitPrice = parseFloat(initialPriceText);


        plusButton.addEventListener('click', () => {
            let quantity = parseInt(numberSpan.textContent);
            quantity++;
            numberSpan.textContent = quantity;

            const currentTotalPrice = unitPrice * quantity;

            const newPriceText = currentTotalPrice.toFixed(2).replace('.', ',') + '$';
            priceDisplay.textContent = newPriceText;
        });
        minusButton.addEventListener('click', () => {
            let quantity = parseInt(numberSpan.textContent);

            if (quantity > 1) {
                quantity--;
                numberSpan.textContent = quantity;


                const currentTotalPrice = unitPrice * quantity;

                const newPriceText = currentTotalPrice.toFixed(2).replace('.', ',') + '$';
                priceDisplay.textContent = newPriceText;
            }
        });
    });
});