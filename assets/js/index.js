const salesWrapper = document.querySelector(".sale__cards");
const productsWrapper = document.querySelector(".intro__cards");

const minInput = document.querySelector('input[name="minPrice"]');
const maxInput = document.querySelector('input[name="maxPrice"]');
const discountInput = document.querySelector('input[name="onlyDiscount"]');
const sortSelect = document.querySelector('select[name="select-sort"]');

const url = "https://6b178912130972d84bdc0c8f.mockapi.io/garden-web";

let products = [];

// Swiper
const swiper1 = new Swiper('.sale__swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 24,
        },
    },
});

// Render Functions
function renderSales(items) {
    if (!salesWrapper) return;
    salesWrapper.innerHTML = "";
    items.forEach(item => {
        const hasDiscount = item.discount_percent && item.discount_percent > 0;
        salesWrapper.innerHTML += `
            <div class="sale__card swiper-slide">
                <div class="sale__card__image">
                    <img src="${item.image}" alt="${item.name}">
                </div>

                <div class="sale__card__info">
                    <p title="${item.name}">${item.name}</p>
                    <h3>
                        $${item.price}
                        ${hasDiscount && item.discount_price ? `<del>$${item.discount_price}</del>` : ""}
                    </h3>
                </div>

                ${hasDiscount ? `
                    <div class="sale__discount">
                        -${item.discount_percent}%
                    </div>
                ` : ""}
            </div>
        `;
    });
    swiper1.update();
}

function renderProducts(items) {
    if (!productsWrapper) return;
    productsWrapper.innerHTML = "";

    if (items.length === 0) {
        productsWrapper.innerHTML = `<p class="no-products">Товары не найдены</p>`;
        return;
    }

    items.forEach(item => {
        const hasDiscount = item.discount_percent && item.discount_percent > 0;

        productsWrapper.innerHTML += `
            <div class="intro__card">
                <div class="intro__card__image">
                    <img src="${item.image}" alt="${item.name}">
                </div>

                <div class="intro__card__info">
                    <p title="${item.name}">${item.name}</p>
                    <h3>
                        $${item.price}
                        ${hasDiscount && item.discount_price ? `<del>$${item.discount_price}</del>` : ""}
                    </h3>
                </div>

                ${hasDiscount ? `
                    <div class="intro__card__discount">
                        -${item.discount_percent}%
                    </div>
                ` : ""}
            </div>
        `;
    });
}

// Fetch
fetch(url)
    .then(resp => {
        if (!resp.ok) {
            throw new Error(`Ошибка загрузки: ${resp.status}`);
        }
        return resp.json();
    })
    .then(data => {
        products = data;

        renderSales(products);
        renderProducts(products);
    })

// Filter & Sort Products

function filterProducts() {
    const minPrice = Number(minInput.value) || 0;
    const maxPrice = Number(maxInput.value) || Infinity;

    let filtered = products.filter(item => {
        return item.price >= minPrice &&
            item.price <= maxPrice &&
            (!discountInput.checked || item.discount_percent >= 1);
    });

    if (sortSelect.value === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    }

    renderProducts(filtered);
}

const filters = [
    minInput,
    maxInput,
    discountInput,
    sortSelect
];

filters.forEach(item => {
    if (!item) return;
    const eventType = (item.tagName === "SELECT" || item.type === "checkbox") ? "change" : "input";
    item.addEventListener(eventType, () => {
        if (products.length > 0) {
            filterProducts();
        }
    });
});

// Burger Menu
const burger = document.querySelector(".burger");
const navList = document.querySelector(".header__nav__list");
const overlay = document.querySelector(".overlay");

if (burger && navList && overlay) {
    burger.addEventListener("click", () => {
        burger.classList.toggle("is-active");
        navList.classList.toggle("is-open");
        overlay.classList.toggle("is-active");
    });

    overlay.addEventListener("click", () => {
        burger.classList.remove("is-active");
        navList.classList.remove("is-open");
        overlay.classList.remove("is-active");
    });
}
