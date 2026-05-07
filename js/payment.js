

window.onload = function () {
    loadUserDetails();
    renderCartSummary();
};


function loadUserDetails() {
    try {
        var user = JSON.parse(localStorage.getItem("elarisse_user"));
        if (!user) return;
        if (user.name) document.getElementById("checkoutName").value = user.name;
        if (user.address)
        document.getElementById("checkoutAddress").value = user.address;
        if (user.city) document.getElementById("checkoutCity").value = user.city;
        if (user.pincode)
        document.getElementById("checkoutPincode").value = user.pincode;
        if (user.phone) document.getElementById("checkoutPhone").value = user.phone;
    } catch (e) {}
}


function renderCartSummary() {
    var container = document.getElementById("summaryItems");
    var subtotalEl = document.getElementById("summarySubtotal");
    var totalEl = document.getElementById("summaryTotal");

    var cart = [];
    try {
        cart = JSON.parse(localStorage.getItem("elarisse_cart")) || [];
    } catch (e) {}

    if (!cart.length) {
        container.innerHTML = '<p class="summary-empty">Your cart is empty.</p>';
        subtotalEl.textContent = "₹0";
        totalEl.textContent = "₹0";
        return;
    }

    var subtotal = 0;
    var html = "";

    cart.forEach(function (item) {
        var linePrice = (item.price || 0) * (item.qty || 1);
        subtotal += linePrice;
        html += '<div class="summary-item">';
        if (item.image) {
        html +=
            '<img src="' + item.image + '" alt="' + (item.name || "") + '" />';
        }
        html += '<div class="summary-item-info">';
        html +=
        '<div class="summary-item-name">' + (item.name || "Product") + "</div>";
        html += '<div class="summary-item-qty">Qty: ' + (item.qty || 1) + "</div>";
        html += "</div>";
        html +=
        '<div class="summary-item-price">₹' +
        linePrice.toLocaleString("en-IN") +
        "</div>";
        html += "</div>";
    });

    container.innerHTML = html;
    subtotalEl.textContent = "₹" + subtotal.toLocaleString("en-IN");
    totalEl.textContent = "₹" + subtotal.toLocaleString("en-IN");
}


function placeOrder() {
    var fields = [
        { id: "checkoutName", label: "Full Name" },
        { id: "checkoutAddress", label: "Address" },
        { id: "checkoutCity", label: "City" },
        { id: "checkoutPincode", label: "Pincode" },
        { id: "checkoutPhone", label: "Phone Number" },
    ];

    var valid = true;

    
    fields.forEach(function (f) {
        document.getElementById(f.id).classList.remove("error");
    });

    
    fields.forEach(function (f) {
        var el = document.getElementById(f.id);
        var val = el.value.trim();
        if (!val) {
        el.classList.add("error");
        valid = false;
        }
    });

    if (!valid) return;

    
    var btn = document.querySelector(".btn-pay");
    btn.textContent = "Placing Order…";
    btn.disabled = true;

    
    setTimeout(function () {
        
        try {
        localStorage.removeItem("elarisse_cart");
        } catch (e) {}

    
    var badge = document.getElementById("cartCount");
    if (badge) badge.textContent = "0";

    alert("Order placed successfully! Thank you for shopping with Elarisse.");
    window.location.href = "index.html";
    }, 1000);
}