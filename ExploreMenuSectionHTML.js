const foodDetails = {
    "Non-Veg Starters": "Savor our succulent chicken and mutton starters, prepared with aromatic spices that will leave you craving for more.",
    "Veg Starters": "A delightful mix of crispy paneer, vegetable kebabs, and other vegetarian starters for a healthy beginning.",
    "Soups": "Warm up with our variety of soups – from tangy tomato to creamy mushroom and sweet corn soup.",
    "Fish & Sea food": "Taste the ocean freshness with our grilled seafood collection – prawns, crabs, and perfectly cooked fish.",
    "Main Course": "Relish authentic Hyderabadi biryani, along with rich North Indian curries and complete South Indian meals.",
    "Noodles": "Treat yourself to sizzling hot noodles tossed in flavorful sauces, with a choice of veggies or meat.",
    "Salads": "Fresh and nutritious, our salads feature a mix of greens, fruits, and nuts with rich dressings.",
    "Desserts": "End on a sweet note with our indulgent desserts: cakes, pastries, ice creams, and more!"
};

const prices = {
    "Non-Veg Starters": 250,
    "Veg Starters": 180,
    "Soups": 120,
    "Fish & Sea food": 300,
    "Main Course": 350,
    "Noodles": 200,
    "Salads": 150,
    "Desserts": 170
};

const imageUrls = {
    "Non-Veg Starters": "https://example.com/nonveg.jpg",
    "Veg Starters": "https://example.com/veg.jpg",
    "Soups": "https://example.com/soups.jpg",
    "Fish & Sea food": "https://example.com/seafood.jpg",
    "Main Course": "https://example.com/maincourse.jpg",
    "Noodles": "https://example.com/noodles.jpg",
    "Salads": "https://example.com/salads.jpg",
    "Desserts": "https://example.com/desserts.jpg"
};

const cart = {};
let appliedDiscount = 0;

const buttonStyle = `
    padding: 8px 14px;
    margin: 5px 4px 0 0;
    background-color: #28a745;
    color: #fff;
    border: none;
    border-radius: 5px;
    cursor: pointer;
`;
const secondaryButtonStyle = `
    padding: 8px 14px;
    margin: 5px 4px 0 0;
    background-color: #007bff;
    color: #fff;
    border: none;
    border-radius: 5px;
    cursor: pointer;
`;

const menuLinks = document.querySelectorAll(".menu-item-link");

menuLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const card = this.parentElement;
        let descEl = card.querySelector(".food-description");

        if (descEl) {
            descEl.style.display = descEl.style.display === "none" ? "block" : "none";
        } else {
            const foodTitle = card.querySelector(".menu-card-title").textContent;
            const foodInfo = foodDetails[foodTitle] || "More details coming soon.";
            const foodImage = imageUrls[foodTitle] || "";

            descEl = document.createElement("div");
            descEl.classList.add("food-description");
            descEl.innerHTML = `
                <img src="${foodImage}" alt="${foodTitle}" style="width:100%; max-height:200px; object-fit:cover; margin-bottom:8px;">
                <p>${foodInfo}</p>
                <p><strong>Price:</strong> ₹${prices[foodTitle]}</p>
                <button class="add-to-cart-btn" style="${buttonStyle}">Add to Cart</button>
                <button class="proceed-btn" style="${secondaryButtonStyle}">Proceed to Pay</button>
                <div class="cart-summary" style="margin-top:10px;"></div>
            `;
            card.appendChild(descEl);

            descEl.querySelector(".add-to-cart-btn").addEventListener("click", () => addToCart(foodTitle));
            descEl.querySelector(".proceed-btn").addEventListener("click", () => showOrderSummary(foodTitle, card));
        }
    });
});

function addToCart(item) {
    if (cart[item]) {
        cart[item] += 1;
    } else {
        cart[item] = 1;
    }
    alert(`${item} added to cart.`);
}

function calculateTotal() {
    let total = 0;
    for (let item in cart) {
        total += prices[item] * cart[item];
    }
    return total - appliedDiscount;
}

function showOrderSummary(foodTitle, card) {
    const summaryEl = card.querySelector(".cart-summary");
    summaryEl.innerHTML = `
        <h5>Order Summary</h5>
        <p><strong>Item:</strong> ${foodTitle}</p>
        <p><strong>Quantity:</strong> ${cart[foodTitle] || 0}</p>
        <p><strong>Price:</strong> ₹${(prices[foodTitle] || 0) * (cart[foodTitle] || 0)}</p>

        <input type="text" class="coupon-input" placeholder="Enter Coupon Code" style="padding:6px; margin:6px 4px 6px 0; border-radius:4px; border:1px solid #ccc;" />
        <button class="apply-coupon-btn" style="${buttonStyle} background-color:#ffc107; color:#000;">Apply Coupon</button>
        <button class="pay-now-btn" style="${secondaryButtonStyle}">Pay Now</button>
        
        <div class="payment-options" style="display:none; margin-top: 10px;">
            <h6>Select Payment Method:</h6>
            <label><input type="radio" name="payment-method" value="UPI" checked /> UPI</label><br>
            <label><input type="radio" name="payment-method" value="Debit Card" /> Debit Card</label><br>
            <label><input type="radio" name="payment-method" value="Credit Card" /> Credit Card</label><br>
            <label><input type="radio" name="payment-method" value="Net Banking" /> Net Banking</label><br>
            <button class="confirm-payment-btn" style="${buttonStyle} margin-top:8px;">Proceed to Pay</button>
        </div>

        <div class="payment-status" style="margin-top: 8px;"></div>
    `;

    summaryEl.querySelector(".apply-coupon-btn").addEventListener("click", () => applyCoupon(summaryEl));
    summaryEl.querySelector(".pay-now-btn").addEventListener("click", () => {
        summaryEl.querySelector(".payment-options").style.display = "block";
    });
    summaryEl.querySelector(".confirm-payment-btn").addEventListener("click", () => completePayment(summaryEl));
}

function applyCoupon(summaryEl) {
    const input = summaryEl.querySelector(".coupon-input").value.trim();
    const total = calculateTotal();
    if (input === "FOOD10") {
        appliedDiscount = Math.floor(total * 0.10);
        alert(`Coupon Applied! ₹${appliedDiscount} discount added.`);
    } else {
        appliedDiscount = 0;
        alert("Invalid Coupon Code.");
    }
    updateSummaryDisplay(summaryEl);
}

function updateSummaryDisplay(summaryEl) {
    const total = calculateTotal();
    summaryEl.querySelector(".payment-status").innerHTML = `
        <p><strong>Total Payable:</strong> ₹${total}</p>
        ${appliedDiscount > 0 ? `<p>Discount Applied: ₹${appliedDiscount}</p>` : ""}
    `;
}

function completePayment(summaryEl) {
    const total = calculateTotal();
    if (total === 0) {
        alert("Add items to cart before proceeding to payment.");
        return;
    }

    updateSummaryDisplay(summaryEl);

    const selectedMethod = summaryEl.querySelector('input[name="payment-method"]:checked').value;

    summaryEl.querySelector(".payment-status").innerHTML = `
        <p><strong>Processing Payment via ${selectedMethod}...</strong></p>
    `;

    setTimeout(() => {
        summaryEl.querySelector(".payment-status").innerHTML = `
            <h5>Payment Successful!</h5>
            <p>Thank you for your order. Enjoy your meal!</p>
        `;
        clearCart();
    }, 1500);
}

function clearCart() {
    for (let item in cart) {
        delete cart[item];
    }
    appliedDiscount = 0;
}