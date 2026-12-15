const salesWrapper = document.querySelector(".sale__cards")
const productsWrapper = document.querySelector(".intro__cards")

const minInput = document.querySelector('input[name="minPrice"]')
const maxInput = document.querySelector('input[name="maxPrice"]')
const discountInput = document.querySelector('input[name="onlyDiscount"]')
const sortSelect = document.querySelector('select[name="select-sort"]')

const burger = document.querySelector(".burger")
const navList = document.querySelector(".header__nav__list")
const navActions = document.querySelector(".header__nav__actions")
const cart = document.querySelector(".header__nav__cart")
const cartCountBadge = document.querySelector(".header__nav__cart__count")
const overlay = document.querySelector(".overlay")

const getSection = document.querySelector(".get")
const notify = document.querySelector(".get__notify")
const notifyTitle = document.querySelector(".get__notify__title")
const notifyBtn = document.querySelector(".get__notify__btn")
const getForm = document.querySelector(".get__form")

const cartSection = document.querySelector(".intro")
const cartProductsWrapper = document.querySelector(".intro__order__products")
const cartCountEl = document.querySelector(".intro__order__form__info h4")
const cartTotalEl = document.querySelector(".intro__order__form__info p span")
const cartOrderForm = document.querySelector(".intro__order__form")

const cartNotify = document.querySelector(".intro__notify")
const cartNotifyTitle = document.querySelector(".intro__notify__descr h2")
const cartNotifyText1 = document.querySelectorAll(".intro__notify__descr p")[0]
const cartNotifyText2 = document.querySelectorAll(".intro__notify__descr p")[1]
const cartNotifyClose = document.querySelector(".intro__notify__close")

const productImage = document.querySelector(".intro__image img")
const productTitle = document.querySelector(".intro__info h2")
const productPrice = document.querySelector(".intro__info h3")
const productDesc = document.querySelector(".intro__info p")
const productReadMore = document.querySelector(".intro__info a")

const minusBtn = document.querySelector(".intro__minus-btn")
const plusBtn = document.querySelector(".intro__plus-btn")
const amountEl = document.querySelector(".intro__amount")
const addProductBtn = document.querySelector(".intro__btn")

const url = "https://6b178912130972d84bdc0c8f.mockapi.io/garden-web"
const CART_KEY = "gardenCart"

const BOT_TOKEN = "9072896421:AAHfXnonYz1nbtTvZEr3bLnlsK6D-e--aC0"
const CHAT_ID = "6753596645"

const allowedPages = [
    "",
    "index.html",
    "cateogry.html",
    "products.html",
    "product.html",
    "cart.html",
    "notfound.html",
]

let products = []
let currentProduct = null
let qty = 1

// Проверка страницы
function checkPage() {
    const page = window.location.pathname.split("/").pop()
    if (!allowedPages.includes(page)) {
        window.location.href = "./notfound.html"
    }
}

// Слайдер акций
const swiper1 = new Swiper(".sale__swiper", {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 24 },
    },
})

// Загрузка всех товаров
function getProducts() {
    if (!salesWrapper && !productsWrapper) return

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            products = data
            renderSales(products)
            renderProducts(products)
        })
        .catch((err) => console.log(err))
}

// Отрисовка акций
function renderSales(list) {
    if (!salesWrapper) return
    salesWrapper.innerHTML = ``

    list.forEach((item) => {
        let discount = ``
        let oldPrice = ``

        if (item.discount_percent > 0) {
            discount = `<div class="sale__discount">-${item.discount_percent}%</div>`
            if (item.discount_price) {
                oldPrice = `<del>$${item.discount_price}</del>`
            }
        }

        salesWrapper.innerHTML += `
            <div class="sale__card swiper-slide" onclick="goProduct('${item.id}')" style="cursor: pointer;">
                <div class="sale__card__image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="sale__card__info">
                    <p title="${item.name}">${item.name}</p>
                    <h3>$${item.price} ${oldPrice}</h3>
                    <button type="button" class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart('${item.id}')">Add to cart</button>
                </div>
                ${discount}
            </div>
        `
    })

    swiper1.update()
}

// Отрисовка каталога
function renderProducts(list) {
    if (!productsWrapper) return
    productsWrapper.innerHTML = ``

    if (list.length === 0) {
        productsWrapper.innerHTML = `<p class="no-products">Products not found</p>`
        return
    }

    list.forEach((item) => {
        let discount = ``
        let oldPrice = ``

        if (item.discount_percent > 0) {
            discount = `<div class="intro__card__discount">-${item.discount_percent}%</div>`
            if (item.discount_price) {
                oldPrice = `<del>$${item.discount_price}</del>`
            }
        }

        productsWrapper.innerHTML += `
            <div class="intro__card" onclick="goProduct('${item.id}')" style="cursor: pointer;">
                <div class="intro__card__image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="intro__card__info">
                    <p title="${item.name}">${item.name}</p>
                    <h3>$${item.price} ${oldPrice}</h3>
                    <button type="button" class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart('${item.id}')">Add to cart</button>
                </div>
                ${discount}
            </div>
        `
    })
}

function goProduct(id) {
    window.location.href = `./product.html?id=${id}`
}

// Страница одного товара (product.html)
function getSingleProduct() {
    if (!productTitle) return

    const params = new URLSearchParams(window.location.search)
    const id = params.get("id")

    if (!id) {
        window.location.href = "./notfound.html"
        return
    }

    fetch(`${url}/${id}`)
        .then((res) => {
            if (!res.ok) {
                throw new Error("Not found")
            }
            return res.json()
        })
        .then((data) => {
            if (!data || !data.id) {
                window.location.href = "./notfound.html"
                return
            }
            renderProduct(data)
        })
        .catch(() => {
            window.location.href = "./notfound.html"
        })
}

function renderProduct(item) {
    currentProduct = item
    qty = 1

    if (productImage) productImage.src = item.image
    if (productTitle) productTitle.textContent = item.name
    if (productDesc) productDesc.textContent = item.description || ""
    if (amountEl) amountEl.textContent = qty

    if (productPrice) {
        let oldPrice = ``
        let badge = ``

        if (item.discount_percent > 0) {
            badge = `<span class="intro__discount">-${item.discount_percent}%</span>`
            if (item.discount_price) {
                oldPrice = `<del>$${item.discount_price}</del>`
            }
        }

        productPrice.innerHTML = `$${item.price} ${oldPrice} ${badge}`
    }
}

function initProductPage() {
    if (!productTitle) return

    if (productReadMore && productDesc) {
        productReadMore.addEventListener("click", (e) => {
            e.preventDefault()
            productDesc.classList.toggle("is-expanded")
        })
    }

    if (minusBtn) {
        minusBtn.addEventListener("click", () => {
            if (qty > 1) {
                qty -= 1
                amountEl.textContent = qty
            }
        })
    }

    if (plusBtn) {
        plusBtn.addEventListener("click", () => {
            qty += 1
            amountEl.textContent = qty
        })
    }

    if (addProductBtn) {
        addProductBtn.addEventListener("click", () => {
            if (!currentProduct) return

            const cartItems = getCart()
            const found = cartItems.find((el) => String(el.id) === String(currentProduct.id))

            if (found) {
                found.quantity += qty
            } else {
                cartItems.push({
                    id: currentProduct.id,
                    name: currentProduct.name,
                    price: Number(currentProduct.price),
                    discount_price: currentProduct.discount_price ? Number(currentProduct.discount_price) : null,
                    discount_percent: Number(currentProduct.discount_percent) || 0,
                    image: currentProduct.image,
                    quantity: qty,
                })
            }

            saveCart(cartItems)
            renderCart()
        })
    }
}

// Фильтры и сортировка
function filterProducts() {
    const min = minInput && minInput.value ? Number(minInput.value) : 0
    const max = maxInput && maxInput.value ? Number(maxInput.value) : Infinity
    const onlyDiscount = discountInput ? discountInput.checked : false
    const sort = sortSelect ? sortSelect.value : "default"

    let result = products.filter((item) => {
        const price = Number(item.price)
        const discount = Number(item.discount_percent) || 0
        return price >= min && price <= max && (!onlyDiscount || discount >= 1)
    })

    if (sort === "price-asc") {
        result.sort((a, b) => Number(a.price) - Number(b.price))
    }
    if (sort === "price-desc") {
        result.sort((a, b) => Number(b.price) - Number(a.price))
    }

    renderProducts(result)
}

function initFilters() {
    const inputs = [minInput, maxInput, discountInput, sortSelect]

    inputs.forEach((el) => {
        if (!el) return
        const eventName = el.tagName === "SELECT" || el.type === "checkbox" ? "change" : "input"
        el.addEventListener(eventName, () => {
            if (products.length > 0) filterProducts()
        })
    })
}

// Бургер-меню и перенос корзины
function syncCart() {
    if (!cart || !navList || !navActions) return

    if (window.innerWidth <= 768) {
        if (!navList.contains(cart)) navList.appendChild(cart)
    } else {
        if (!navActions.contains(cart)) navActions.prepend(cart)
    }
}

function closeMenu() {
    if (burger) burger.classList.remove("is-active")
    if (navList) navList.classList.remove("is-open")
    if (overlay) overlay.classList.remove("is-active")
    document.body.classList.remove("menu-open")
}

function initMenu() {
    syncCart()
    window.addEventListener("resize", syncCart)

    if (burger && navList && overlay) {
        burger.addEventListener("click", () => {
            const open = navList.classList.toggle("is-open")
            burger.classList.toggle("is-active", open)
            overlay.classList.toggle("is-active", open)
            document.body.classList.toggle("menu-open", open)
        })

        overlay.addEventListener("click", closeMenu)
    }
}

// Отправка в Telegram
function sendTelegram(text) {
    return fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text: text }),
    }).then((res) => res.json())
}

// Форма скидки (.get)
function showNotify(msg) {
    if (!notify || !notifyTitle) return
    notifyTitle.textContent = msg
    notify.style.display = "flex"
    if (getSection) getSection.classList.add("is-notify-open")
}

function hideNotify() {
    if (notify) notify.style.display = "none"
    if (getSection) getSection.classList.remove("is-notify-open")
}

function initGetForm() {
    if (notifyBtn) notifyBtn.addEventListener("click", hideNotify)
    if (!getForm) return

    getForm.addEventListener("submit", (e) => {
        e.preventDefault()
        const data = Object.fromEntries(new FormData(getForm))

        if (!data.name || !data.phone || !data.email) {
            showNotify("Input cannot be empty")
            return
        }

        const text = `Новая заявка на скидку 5%\nИмя: ${data.name}\nТелефон: ${data.phone}\nEmail: ${data.email}`

        sendTelegram(text)
            .then((res) => {
                if (res.ok) {
                    showNotify("Your information is successfully sent")
                    getForm.reset()
                } else {
                    showNotify("Failed to send message")
                }
            })
            .catch(() => showNotify("Network error"))
    })
}

// Уведомление в корзине (.intro__notify)
function openCartNotify(title, text1, text2) {
    if (!cartNotify || !cartNotifyTitle) return

    cartNotifyTitle.textContent = title
    if (cartNotifyText1) cartNotifyText1.textContent = text1 || ""
    if (cartNotifyText2) {
        cartNotifyText2.textContent = text2 || ""
        cartNotifyText2.style.display = text2 ? "block" : "none"
    }

    cartNotify.style.display = "flex"
    if (cartSection) cartSection.classList.add("notify-active")
}

function closeCartNotify() {
    if (cartNotify) cartNotify.style.display = "none"
    if (cartSection) cartSection.classList.remove("notify-active")
}

function initCartNotify() {
    if (cartNotifyClose) cartNotifyClose.addEventListener("click", closeCartNotify)
}

// Корзина (localStorage)
function getCart() {
    const saved = localStorage.getItem(CART_KEY)
    return saved ? JSON.parse(saved) : []
}

function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
    updateCartBadge()
}

function updateCartBadge() {
    if (!cartCountBadge) return

    const items = getCart()
    let count = 0
    items.forEach((item) => {
        count += item.quantity
    })

    cartCountBadge.textContent = count
    cartCountBadge.classList.toggle("is-empty", count === 0)
}

function addToCart(id) {
    const prod = products.find((item) => String(item.id) === String(id))
    if (!prod) return

    const items = getCart()
    const found = items.find((item) => String(item.id) === String(id))

    if (found) {
        found.quantity += 1
    } else {
        items.push({
            id: prod.id,
            name: prod.name,
            price: Number(prod.price),
            discount_price: prod.discount_price ? Number(prod.discount_price) : null,
            discount_percent: Number(prod.discount_percent) || 0,
            image: prod.image,
            quantity: 1,
        })
    }

    saveCart(items)
    renderCart()
}

function changeQuantity(id, delta) {
    const items = getCart()
    const found = items.find((item) => String(item.id) === String(id))
    if (!found) return

    found.quantity += delta

    if (found.quantity <= 0) {
        removeFromCart(id)
        return
    }

    saveCart(items)
    renderCart()
}

function removeFromCart(id) {
    const updated = getCart().filter((item) => String(item.id) !== String(id))
    saveCart(updated)
    renderCart()
}

function renderSummary(items) {
    let count = 0
    let total = 0

    items.forEach((item) => {
        count += item.quantity
        total += Number(item.price) * item.quantity
    })

    if (cartCountEl) {
        cartCountEl.textContent = `${count} ${count === 1 ? "item" : "items"}`
    }
    if (cartTotalEl) {
        cartTotalEl.textContent = `$${total.toFixed(2).replace(".", ",")}`
    }
}

function renderCart() {
    if (!cartProductsWrapper) return

    const items = getCart()
    cartProductsWrapper.innerHTML = ``

    if (items.length === 0) {
        cartProductsWrapper.innerHTML = `<p class="no-products">Cart is empty</p>`
        renderSummary(items)
        return
    }

    items.forEach((item) => {
        const sum = Number(item.price) * item.quantity
        let oldPrice = ``

        if (item.discount_percent > 0 && item.discount_price) {
            oldPrice = `<del>$${Number(item.discount_price) * item.quantity}</del>`
        }

        cartProductsWrapper.innerHTML += `
            <div class="intro__order__product">
                <div class="intro__order__product__image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="intro__order__product__info">
                    <div class="intro__order__product__info__top">
                        <h3>${item.name}</h3>
                        <button type="button" onclick="removeFromCart('${item.id}')">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <div class="intro__order__product__info__bottom">
                        <div class="quantity">
                            <button type="button" onclick="changeQuantity('${item.id}', -1)">-</button>
                            <p>${item.quantity}</p>
                            <button type="button" onclick="changeQuantity('${item.id}', 1)">+</button>
                        </div>
                        <h2>$${sum} ${oldPrice}</h2>
                    </div>
                </div>
            </div>
        `
    })

    renderSummary(items)
}

function initCartOrder() {
    if (!cartOrderForm) return

    cartOrderForm.addEventListener("submit", (e) => {
        e.preventDefault()

        const items = getCart()
        const data = Object.fromEntries(new FormData(cartOrderForm))

        if (items.length === 0) {
            openCartNotify("Notice", "Your cart is empty.")
            return
        }

        if (!data.name || !data.number || !data.email) {
            openCartNotify("Notice", "Please fill in all fields.")
            return
        }

        let productsText = ``
        let total = 0

        items.forEach((item) => {
            const sum = Number(item.price) * item.quantity
            total += sum
            productsText += `- ${item.name} x${item.quantity} ($${sum})\n`
        })

        const orderText =
            `Новый заказ\n` +
            `Имя: ${data.name}\n` +
            `Телефон: ${data.number}\n` +
            `Email: ${data.email}\n\n` +
            `Товары:\n${productsText}\n` +
            `Итого: $${total}`

        sendTelegram(orderText)
            .then((res) => {
                if (res.ok) {
                    saveCart([])
                    renderCart()
                    cartOrderForm.reset()
                    openCartNotify(
                        "Congratulations!",
                        "Your order has been successfully placed on the website.",
                        "A manager will contact you shortly to confirm your order."
                    )
                } else {
                    openCartNotify("Error", "Failed to send order.")
                }
            })
            .catch(() => openCartNotify("Error", "Network error."))
    })
}

checkPage()
getProducts()
getSingleProduct()
initProductPage()
initFilters()
initMenu()
initGetForm()
initCartNotify()
updateCartBadge()
renderCart()
initCartOrder()