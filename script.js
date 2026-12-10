const PRODUCTS = [
    { id: 2, artist: 'Linkin Park', album: "Lost Demos '23", country: 'Европа', label: 'Warner', style: 'Инди / Альтернатива', type: 'Переиздание', condition: 'SS/SS', price: 3512, img: 'images/linkin-park-lost-demos__max.jpg' },
    { id: 3, artist: 'Tame Impala', album: "Currents (2LP) '15", country: 'Франция', label: 'Fiction', style: 'Инди / Альтернатива', type: 'Переиздание', condition: 'SS/SS', price: 5272, img: 'images/list_img-img_5962__max.webp' },
    { id: 4, artist: 'Red Hot Chili Peppers', album: 'Unlimited Love', country: 'Германия', label: 'Warner', style: 'Инди / Альтернатива', type: 'Оригинал', condition: 'SS/SS', price: 5592, img: 'images/list_img-img_3954__max.webp' },
    { id: 5, artist: 'Deftones', album: "Private Music '25", country: 'Европа', label: 'Reprise', style: 'Инди / Альтернатива', type: 'Оригинал', condition: 'SS/SS', price: 5490, img: 'images/list_img-img_4688__max.webp' },
    { id: 6, artist: 'My Chemical Romance', album: "Three Cheers For Sweet Revenge '08", country: 'Германия', label: 'Reprise', style: 'Инди / Альтернатива', type: 'Переиздание', condition: 'SS/SS', price: 7890, img: 'images/list_img-img_3304__max.webp' },
    { id: 7, artist: 'Origami', album: '...И Ангелы Ошибаются...', country: 'Россия', label: 'Disco Doge', style: 'Новая Волна', type: 'Оригинал', condition: 'NM/NM', price: 15100, img: 'images/origami-...i-angeli-oshibayutsya...__max.webp' },
    { id: 8, artist: 'Metallica', album: "...And Justice For All (2LP) '18", country: 'США', label: 'Blackened', style: 'Метал', type: 'Переиздание', condition: 'SS/SS', price: 8990, img: 'images/list_img-img_8649__max.webp' },
    { id: 9, artist: 'System Of A Down', album: "Mezmerize '05", country: 'Европа', label: 'American', style: 'Метал', type: 'Переиздание', condition: 'SS/SS', price: 5490, img: 'images/system-of-a-down-mezmerize__max.webp' },
    { id: 10, artist: 'Panic! At The Disco', album: "Death Of A Bachelor '16", country: 'Европа', label: 'Fueled By Ramen', style: 'Инди / Альтернатива', type: 'Оригинал', condition: 'SS/SS', price: 4990, img: 'images/panic_-at-the-disco-death-of-a-bachelor__max.webp' }
];

const STORAGE_KEY = 'dejavu_cart';
const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString('ru-RU');

let cart = loadCart();

// Корзина
function loadCart() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return data && typeof data === 'object' ? data : {};
    } catch (e) {
        return {};
    }
}

function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) {}
}

function changeQty(id, delta) {
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
}

function removeItem(id) {
    delete cart[id];
    saveCart();
    renderCart();
}

function renderCart() {
    const ids = Object.keys(cart);
    let total = 0, count = 0;

    $('cartItems').innerHTML = ids.length ? ids.map(id => {
        const p = PRODUCTS.find(x => x.id === +id);
        if (!p) return '';
        const qty = cart[id];
        total += p.price * qty;
        count += qty;
        return `
        <div class="cart_row">
            <img src="${p.img}" alt="${p.artist}">
            <div>
                <p class="cart_name">${p.artist}</p>
                <p class="cart_sub">${p.album} · ${fmt(p.price)} руб.</p>
                <div class="qty">
                    <button data-act="dec" data-id="${p.id}">−</button>
                    <span>${qty}</span>
                    <button data-act="inc" data-id="${p.id}">+</button>
                </div>
            </div>
            <button class="cart_remove" data-act="del" data-id="${p.id}">Убрать</button>
        </div>`;
    }).join('') : '<p class="cart_empty">Корзина пуста. Добавьте пластинку из каталога.</p>';

    $('cartTotal').textContent = fmt(total);
    $('cartCount').textContent = count;
    $('cartClear').style.display = ids.length ? '' : 'none';
}

function toggleCart(open) {
    $('cart').classList.toggle('open', open);
    $('overlay').classList.toggle('open', open);
}

// Каталог и фильтры
function getFiltered() {
    const q = $('fSearch').value.trim().toLowerCase();
    const type = $('fType').value;
    const country = $('fCountry').value;
    const sort = $('fSort').value;

    const list = PRODUCTS.filter(p =>
        (!q || (p.artist + ' ' + p.album).toLowerCase().includes(q)) &&
        (!type || p.type === type) &&
        (!country || p.country === country)
    );
    if (sort === 'asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'desc') list.sort((a, b) => b.price - a.price);
    return list;
}

function renderCatalog() {
    const list = getFiltered();
    $('found').textContent = `Найдено: ${list.length} из ${PRODUCTS.length}`;
    $('grid').innerHTML = list.length ? list.map(p => `
        <div class="card">
            <img class="card_img" src="${p.img}" alt="${p.artist}">
            <p class="card_artist">${p.artist}</p>
            <p>${p.album}</p>
            <p class="card_info">${p.country} / ${p.label}</p>
            <p class="card_info">${p.style}</p>
            <p class="card_info">${p.type} · ${p.condition}</p>
            <p class="card_price">${fmt(p.price)} руб.</p>
            <button class="card_buy" data-id="${p.id}">В корзину</button>
        </div>`).join('')
        : '<p class="empty">Ничего не найдено. Измените фильтры или нажмите «Сбросить».</p>';
}

function fillCountries() {
    [...new Set(PRODUCTS.map(p => p.country))].sort().forEach(c => {
        $('fCountry').insertAdjacentHTML('beforeend', `<option>${c}</option>`);
    });
}

// События
['fSearch', 'fType', 'fCountry', 'fSort'].forEach(id =>
    $(id).addEventListener('input', renderCatalog));

$('fReset').addEventListener('click', () => {
    ['fSearch', 'fType', 'fCountry', 'fSort'].forEach(id => $(id).value = '');
    renderCatalog();
});

$('grid').addEventListener('click', e => {
    const btn = e.target.closest('.card_buy');
    if (!btn) return;
    changeQty(+btn.dataset.id, 1);
    toggleCart(true);
});

$('cartItems').addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const id = +btn.dataset.id;
    if (btn.dataset.act === 'inc') changeQty(id, 1);
    if (btn.dataset.act === 'dec') changeQty(id, -1);
    if (btn.dataset.act === 'del') removeItem(id);
});

$('cartClear').addEventListener('click', () => {
    cart = {};
    saveCart();
    renderCart();
});

$('cartToggle').addEventListener('click', () => toggleCart(true));
$('cartClose').addEventListener('click', () => toggleCart(false));
$('overlay').addEventListener('click', () => toggleCart(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleCart(false); });

fillCountries();
renderCatalog();
renderCart();
