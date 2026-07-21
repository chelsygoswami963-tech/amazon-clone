// Shopping Cart Management System

// Show auto-closing notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        font-size: 14px;
        z-index: 10000;
        animation: slideIn 0.3s ease-in-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Auto-close after 2 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Add animation styles
if (!document.querySelector('style[data-notification]')) {
    const style = document.createElement('style');
    style.setAttribute('data-notification', 'true');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('amazon_cart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('amazon_cart', JSON.stringify(cart));
    updateCartBadge();
}

// Add item to cart
function addToCart(product) {
    let cart = getCart();

    // Check if product already exists
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);

    // Show success message (auto-closes in 2 seconds)
    showNotification(`${product.name} added to cart!`);
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    let cart = getCart();

    if (newQuantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    } else {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
        }
    }

    saveCart(cart);

    // Refresh cart display if on cart page
    if (typeof displayCart === 'function') {
        displayCart();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);

    // Refresh cart display if on cart page
    if (typeof displayCart === 'function') {
        displayCart();
    }
}

// Calculate total price
function calculateTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Calculate total items
function getTotalItems() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Update cart badge in navbar
function updateCartBadge() {
    const badge = document.getElementById('cart-count');
    if (badge) {
        const count = getTotalItems();
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    }
}

// Clear entire cart
function clearCart() {
    localStorage.removeItem('amazon_cart');
    updateCartBadge();

    // Refresh cart display if on cart page
    if (typeof displayCart === 'function') {
        displayCart();
    }
}

// Display cart on cart.html page
function displayCart() {
    const cart = getCart();
    const cartContainer = document.getElementById('cart-items');
    const emptyMessage = document.getElementById('empty-cart');
    const cartSummary = document.getElementById('cart-summary');

    if (!cartContainer) return;

    if (cart.length === 0) {
        emptyMessage.style.display = 'block';
        cartSummary.style.display = 'none';
        cartContainer.innerHTML = '';
        return;
    }

    emptyMessage.style.display = 'none';
    cartSummary.style.display = 'block';

    cartContainer.innerHTML = '';

    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="cart-item-image">
                <div class="product-placeholder" style="background: ${item.image};">
                    <span>${item.name.split(' ')[0]}</span>
                </div>
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
                <div class="quantity-controls">
                    <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})" class="qty-btn">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})" class="qty-btn">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <p class="cart-item-subtotal">Subtotal: ₹${(item.price * item.quantity).toLocaleString('en-IN')}</p>
                <button onclick="removeFromCart('${item.id}')" class="remove-btn">Remove</button>
            </div>
        `;
        cartContainer.appendChild(itemDiv);
    });

    // Update summary
    const subtotal = calculateTotal();
    const shipping = subtotal > 500 ? 0 : 40;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('shipping').textContent = subtotal > 500 ? 'FREE' : `₹${shipping}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Checkout function
function proceedToCheckout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = calculateTotal();
    const shipping = total > 500 ? 0 : 40;
    const finalTotal = total + shipping;

    alert(`Order placed successfully!\nTotal: ₹${finalTotal.toLocaleString('en-IN')}\n\nThank you for shopping with us!`);

    clearCart();
}

// Initialize cart badge on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();

    // If on cart page, display cart
    if (document.getElementById('cart-items')) {
        displayCart();
    }
});
