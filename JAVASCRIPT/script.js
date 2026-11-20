const openCartBtn = document.querySelector("#open-cart-btn");
const closeCartBtn = document.querySelector("#close-cart-btn");
const cardBtnTwo = document.querySelector(".checkout-btn");
const addbtn = document.querySelectorAll(".buy-btn");
const sideCart = document.querySelector("#side-cart");
const notificationElement = document.querySelector(".notification");
const darkBtn = document.querySelector("#dark-mode-btn");

let cart = [];


// ===============================
// ADD TO CART
// ===============================

addbtn.forEach(button => {

    button.addEventListener("click", (event) => {

        const clickedButton = event.currentTarget;

        const foodId = clickedButton.dataset.id;
        const foodName = clickedButton.dataset.name;
        const foodPrice = clickedButton.dataset.price;


        // پیدا کردن محصول یکسان بر اساس اسم + قیمت
        const existingItem = cart.find(item =>
            item.name.trim().toLowerCase() === foodName.trim().toLowerCase() &&
            parseFloat(item.price) === parseFloat(foodPrice)
        );


        if (existingItem) {

            // زیاد کردن تعداد
            existingItem.quantity++;

            // همین دکمه هم Added شود
            clickedButton.innerText = "Added";
            clickedButton.disabled = true;

            // ذخیره کردن دکمه
            existingItem.buttons.push(clickedButton);

        } else {

            // محصول جدید
            cart.push({
                id: foodId,
                name: foodName,
                price: foodPrice,
                quantity: 1,

                // ذخیره تمام دکمه‌های این محصول
                buttons: [clickedButton]
            });

            clickedButton.innerText = "Added";
            clickedButton.disabled = true;
        }


        renderCart();

        showNotification("Added to cart!");

    });

});


// ===============================
// RENDER CART
// ===============================

function renderCart() {

    const cartBody = document.querySelector(".side-cart-body");

    cartBody.innerHTML = "";


    if (cart.length === 0) {

        cartBody.innerHTML = "<p>Cart is empty.</p>";

        updateTotal();

        return;
    }


    const ul = document.createElement("ul");


    cart.forEach((item, index) => {

        const li = document.createElement("li");


        li.innerHTML = `
            <div class="cart-item-info">

                <strong>${item.name}</strong>

                <span>
                    $${parseFloat(item.price).toFixed(2)}
                </span>

            </div>


            <div class="cart-controls">

                <button
                    class="quantity-btn minus-btn"
                    data-index="${index}">
                    −
                </button>


                <span class="quantity-number">
                    ${item.quantity}
                </span>


                <button
                    class="quantity-btn plus-btn"
                    data-index="${index}">
                    +
                </button>


                <button
                    class="delete-btn"
                    data-index="${index}">
                    🗑
                </button>

            </div>
        `;


        ul.appendChild(li);

    });


    cartBody.appendChild(ul);


    // ===============================
    // MINUS
    // ===============================

    document.querySelectorAll(".minus-btn").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            const item = cart[index];


            if (item.quantity > 1) {

                item.quantity--;

            } else {

                // فعال کردن تمام دکمه‌های این محصول
                item.buttons.forEach(productButton => {

                    productButton.disabled = false;
                    productButton.innerText = "Add to cart";

                });


                cart.splice(index, 1);
            }


            renderCart();

        });

    });


    // ===============================
    // PLUS
    // ===============================

    document.querySelectorAll(".plus-btn").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart[index].quantity++;

            renderCart();

        });

    });


    // ===============================
    // DELETE
    // ===============================

    document.querySelectorAll(".delete-btn").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            const removedItem = cart[index];


            // فعال کردن تمام دکمه‌های مربوط به این محصول
            removedItem.buttons.forEach(productButton => {

                productButton.disabled = false;
                productButton.innerText = "Add to cart";

            });


            cart.splice(index, 1);

            renderCart();

        });

    });


    updateTotal();

}


// ===============================
// OPEN CART
// ===============================

openCartBtn.addEventListener("click", () => {

    sideCart.classList.add("active");

});


// ===============================
// CLOSE CART
// ===============================

closeCartBtn.addEventListener("click", () => {

    sideCart.classList.remove("active");

});


// ===============================
// PLACE ORDER
// ===============================

cardBtnTwo.addEventListener("click", () => {

    if (cart.length === 0) {

        showNotification("Your cart is empty!");

        notificationElement.style.backgroundColor = "red";

        return;
    }


    // فعال کردن تمام دکمه‌ها
    cart.forEach(item => {

        item.buttons.forEach(productButton => {

            productButton.disabled = false;
            productButton.innerText = "Add to cart";

        });

    });


    // خالی کردن سبد
    cart = [];

    renderCart();


    showNotification("Your order was placed successfully!");

    notificationElement.style.backgroundColor = "green";

});


// ===============================
// NOTIFICATION
// ===============================

function showNotification(message) {

    notificationElement.innerText = message;

    notificationElement.classList.add("show");

    notificationElement.style.backgroundColor = "green";
    notificationElement.style.color = "white";


    setTimeout(() => {

        notificationElement.classList.remove("show");

    }, 3000);

}


// ===============================
// UPDATE TOTAL
// ===============================

function updateTotal() {

    const total = cart.reduce((sum, item) => {

        return sum + (
            parseFloat(item.price) * item.quantity
        );

    }, 0);


    const priceElement = document.querySelector("#total-price");


    if (priceElement) {

        priceElement.innerText =
            `$${total.toFixed(2)}`;

    }

}

darkBtn.addEventListener("click", function (){    
    const bodyElement = document.body; 

    if ( bodyElement.classList.contains('Light-mode') ) {
        bodyElement.classList.remove("Light-mode");
        bodyElement.classList.add("dark-mode");
    }
    else {
        bodyElement.classList.remove("dark-mode");
        bodyElement.classList.add("Light-mode");
    }
});