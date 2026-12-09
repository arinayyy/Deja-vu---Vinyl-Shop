// ---------- Данные (вместо базы данных) ----------
const PRODUCTS = [
    { id: 2, artist: 'Linkin Park', album: "Lost Demos '23", country: 'Европа', label: 'Warner', style: 'Инди / Альтернатива', type: 'Переиздание', condition: 'SS/SS', price: 3512, img: 'images/linkin-park-lost-demos__max.jpg' },
    { id: 3, artist: 'Tame Impala', album: "Currents (2LP) '15", country: 'Франция', label: 'Fiction', style: 'Инди / Альтернатива', type: 'Переиздание', condition: 'SS/SS', price: 5272, img: 'images/list_img-img_5962__max.webp' },
    { id: 4, artist: 'Red Hot Chili Peppers', album: 'Unlimited Love', country: 'Германия', label: 'Warner', style: 'Инди / Альтернатива', type: 'Оригинал', condition: 'SS/SS', price: 5592, img: 'images/list_img-img_3954__max.webp' },
    { id: 5, artist: 'Deftones', album: "Private Music '25", country: 'Европа', label: 'Reprise', style: 'Инди / Альтернатива', type: 'Оригинал', condition: 'SS/SS', price: 5490, img: 'images/list_img-img_4688__max.webp' },
    { id: 6, artist: 'My Chemical Romance', album: "Three Cheers For Sweet Revenge '08", country: 'Германия', label: 'Reprise', style: 'Инди / Альтернатива', type: 'Переиздание', condition: 'SS/SS', price: 7890, img: 'images/list_img-img_3304__max.webp' },
    { id: 7, artist: 'Origami', album: '...И Ангелы Ошибаются...', country: 'Россия', label: 'Disco Doge', style: 'Новая Волна', type: 'Оригинал', condition: 'NM/NM', price: 15100, img: 'images/origami-...i-angeli-oshibayutsya...__max.webp' }
];

const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString('ru-RU');

// ---------- Каталог и фильтры ----------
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
        </div>`).join('')
        : '<p class="empty">Ничего не найдено. Измените фильтры или нажмите «Сбросить».</p>';
}

function fillCountries() {
    [...new Set(PRODUCTS.map(p => p.country))].sort().forEach(c => {
        $('fCountry').insertAdjacentHTML('beforeend', `<option>${c}</option>`);
    });
}

// ---------- События ----------
['fSearch', 'fType', 'fCountry', 'fSort'].forEach(id =>
    $(id).addEventListener('input', renderCatalog));

$('fReset').addEventListener('click', () => {
    ['fSearch', 'fType', 'fCountry', 'fSort'].forEach(id => $(id).value = '');
    renderCatalog();
});

fillCountries();
renderCatalog();
