const apiBase = (window.API_BASE || 'http://localhost:4000').replace(/\/$/, '');
const auth = {
    get token() { return localStorage.getItem('token'); },
    get user() { try { return JSON.parse(localStorage.getItem('user')||'null'); } catch { return null; } }
};

const state = {
    foods: [],
    cart: new Map(), // key: foodId, value: { food, quantity }
};

function formatCurrency(num) {
    return (Math.round(num * 100) / 100).toFixed(2);
}

async function fetchFoods() {
    const res = await fetch(`${apiBase}/api/foods`);
    state.foods = await res.json();
    renderFoods();
}

function addToCart(food) {
    const existing = state.cart.get(food._id);
    const quantity = existing ? existing.quantity + 1 : 1;
    state.cart.set(food._id, { food, quantity });
    renderCart();
}

function updateQty(foodId, delta) {
    const entry = state.cart.get(foodId);
    if (!entry) return;
    const newQty = entry.quantity + delta;
    if (newQty <= 0) state.cart.delete(foodId); else entry.quantity = newQty;
    renderCart();
}

function renderFoods() {
    const container = document.getElementById('foods');
    container.innerHTML = '';
    state.foods.forEach((food) => {
        const el = document.createElement('div');
        el.className = 'card';
        el.innerHTML = `
            <img src="${food.imageUrl || ''}" alt="${food.name}">
            <div class="content">
                <div class="row"><strong>${food.name}</strong><span>$${formatCurrency(food.price)}</span></div>
                <small>${food.category || ''}</small>
                <p>${food.description || ''}</p>
                <button>Add to cart</button>
            </div>
        `;
        el.querySelector('button').addEventListener('click', () => addToCart(food));
        container.appendChild(el);
    });
}

function renderCart() {
    const cartEl = document.getElementById('cart');
    cartEl.innerHTML = '';
    let total = 0;
    for (const [foodId, { food, quantity }] of state.cart.entries()) {
        const line = food.price * quantity;
        total += line;
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div>${food.name}</div>
            <div class="qty">
                <button aria-label="decrease">-</button>
                <span>${quantity}</span>
                <button aria-label="increase">+</button>
            </div>
            <div>$${formatCurrency(line)}</div>
        `;
        const [decBtn, , incBtn] = row.querySelectorAll('button, span, button');
        decBtn.addEventListener('click', () => updateQty(foodId, -1));
        incBtn.addEventListener('click', () => updateQty(foodId, +1));
        cartEl.appendChild(row);
    }
    document.getElementById('total').textContent = formatCurrency(total);
}

async function submitOrder(e) {
    e.preventDefault();
    if (!auth.token) { alert('Please login first'); location.href = 'login.html'; return; }
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    if (state.cart.size === 0) return;

    const items = Array.from(state.cart.values()).map(({ food, quantity }) => ({
        foodId: food._id,
        quantity,
    }));

    const res = await fetch(`${apiBase}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${auth.token}` },
        body: JSON.stringify({
            customerName: name,
            customerPhone: phone,
            customerAddress: address,
            items,
        }),
    });
    const msgEl = document.getElementById('msg');
    if (res.ok) {
        const data = await res.json();
        msgEl.textContent = `Order placed! #${data._id} Total $${formatCurrency(data.totalAmount)}`;
        state.cart.clear();
        renderCart();
        document.getElementById('checkout-form').reset();
    } else {
        const err = await res.json().catch(() => ({}));
        msgEl.textContent = `Failed to place order: ${err.error || res.status}`;
        msgEl.style.color = '#b91c1c';
    }
}

document.getElementById('checkout-form').addEventListener('submit', submitOrder);

fetchFoods().catch((e) => console.error(e));


