const cart = document.getElementById("cartIn");
const CART_DATA = 'cartData';
const cartRows = JSON.parse(localStorage.getItem(CART_DATA)) || [];
let currentId = cartRows.length ? Math.max(...cartRows.map(({ id }) => id)) + 1 : 1;

const saveDataCart = () => {
    localStorage.setItem(CART_DATA, JSON.stringify(cartRows));
}

const render = () => {
    cart.innerHTML = '';
    cartRows.forEach(({ id, name, q, total }) => {
        const cartItem = document.createElement('div');
        cartItem.innerHTML = `
            <p>ID: ${id}, product name: "${name}", quantity: ${q}, Total: ${total} $ 
            <button type="button" class="btn btn-delete" data-id="${id}">Delete</button></p>
        `;
        cart.prepend(cartItem);
    });
}

const createCartData = (productElement) => {
    let q = prompt("How many?", 1);
    if (q === null) return;

    q = parseFloat(q);
    if (isNaN(q) || q <= 0) return alert("Invalid quantity");

    const name = productElement.querySelector("h3").textContent;
    const prix = parseFloat(productElement.querySelector(".price").textContent.replace("$", ""));

    // Перевіряємо, чи такий товар вже є в корзині
    const existingItem = cartRows.find(item => item.name === name);
    if (existingItem) {
        existingItem.q += q; // додаємо кількість
        existingItem.total = (existingItem.q * prix).toFixed(2); // оновлюємо суму
    } else {
        const data = {
            id: currentId++,
            name: name,
            prix: prix,
            q: q,
            total: (prix * q).toFixed(2),
        }
        cartRows.push(data);
    }

    saveDataCart();
    render();
}

const findCartRow = (id) => {
    const index = cartRows.findIndex(item => item.id === id);
    if (index === -1) return null;
    const [data] = cartRows.splice(index, 1);
    return data;
}

const removeCartRow = (id) => {
    findCartRow(id);
    saveDataCart();
    render();
}

document.addEventListener('click', (event) => {
    const target = event.target;

    // Додавання в корзину
    if (target.classList.contains('btn-add')) {
        const productElement = target.closest('.product');
        createCartData(productElement);
    }

    // Видалення з корзини
    if (target.classList.contains('btn-delete')) {
        const currentCartId = Number(target.dataset.id);
        removeCartRow(currentCartId);
    }
});

document.addEventListener('DOMContentLoaded', render);
