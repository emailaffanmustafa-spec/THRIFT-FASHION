
const products = [

    {
        id: 1,

        name: "Montana Sweatshirt",

        category: "men",

        type: "Sweatshirts",

        price: 1399,

        oldPrice: null,

        rating: 5,

        reviews: 86,

        badge: "NEW",

        image:
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 2,

        name: "Essential Hoodie",

        category: "women",

        type: "Hoodies",

        price: 1599,

        oldPrice: null,

        rating: 5,

        reviews: 98,

        badge: "HOT",

        image:
            "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 3,

        name: "Vintage Denim Jacket",

        category: "men",

        type: "Jackets",

        price: 2199,

        oldPrice: 2749,

        rating: 5,

        reviews: 76,

        badge: "-20%",

        image:
            "https://images.unsplash.com/photo-1523205565295-f8e0f2c1f5e0?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 4,

        name: "Chaos Graphic Tee",

        category: "women",

        type: "T-Shirts",

        price: 899,

        oldPrice: null,

        rating: 5,

        reviews: 64,

        badge: "TRENDING",

        image:
            "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 5,

        name: "Cargo Utility Pants",

        category: "men",

        type: "Pants",

        price: 1899,

        oldPrice: null,

        rating: 5,

        reviews: 92,

        badge: "NEW",

        image:
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 6,

        name: "Urban Chunky Sneakers",

        category: "shoes",

        type: "Footwear",

        price: 2499,

        oldPrice: null,

        rating: 5,

        reviews: 111,

        badge: "POPULAR",

        image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 7,

        name: "Cream Knit Sweater",

        category: "women",

        type: "Sweaters",

        price: 1299,

        oldPrice: 1599,

        rating: 5,

        reviews: 71,

        badge: "-19%",

        image:
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85"
    },


    {
        id: 8,

        name: "Classic White Sneakers",

        category: "shoes",

        type: "Footwear",

        price: 1999,

        oldPrice: null,

        rating: 5,

        reviews: 110,

        badge: "NEW",

        image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85"
    }

];


let cart = JSON.parse(
    localStorage.getItem("thriftFashionCart")
) || [];


const productGrid =
    document.getElementById("productGrid");

const cartCount =
    document.getElementById("cartCount");

const cartItems =
    document.getElementById("cartItems");

const summaryItems =
    document.getElementById("summaryItems");

const summarySubtotal =
    document.getElementById("summarySubtotal");

const summaryTotal =
    document.getElementById("summaryTotal");

const drawerItems =
    document.getElementById("drawerItems");

const drawerTotal =
    document.getElementById("drawerTotal");

const toast =
    document.getElementById("toast");

const toastText =
    document.getElementById("toastText");

function formatPrice(price) {

    return "PKR " +
        price.toLocaleString("en-PK");

}

function createStars(rating) {

    let stars = "";

    for (let i = 0; i < 5; i++) {

        if (i < rating) {

            stars += "★";

        } else {

            stars += "☆";

        }

    }

    return stars;
}

function displayProducts(list) {

    if (list.length === 0) {

        productGrid.innerHTML = `
            <div class="empty-cart"
                 style="grid-column:1/-1">

                <i class="fa-solid fa-magnifying-glass"></i>

                <h3>No products found</h3>

                <p>
                    Try another product or category.
                </p>

            </div>
        `;

        return;
    }


    productGrid.innerHTML = list.map(product => {

        return `

            <article class="product-card">

                <div class="product-image-wrap">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="product-image"
                    >

                    <span class="product-badge">
                        ${product.badge}
                    </span>

                    <button
                        class="wishlist-btn"
                        onclick="toggleWishlist(this)"
                        aria-label="Add to wishlist"
                    >
                        <i class="fa-regular fa-heart"></i>
                    </button>

                </div>


                <div class="product-info">

                    <span class="product-category">
                        ${product.type}
                    </span>

                    <h3 class="product-name">
                        ${product.name}
                    </h3>

                    <div class="product-price">

                        ${formatPrice(product.price)}

                        ${
                            product.oldPrice
                                ? `
                                    <span class="old-price">
                                        ${formatPrice(product.oldPrice)}
                                    </span>
                                  `
                                : ""
                        }

                    </div>


                    <div class="product-rating">

                        ${createStars(product.rating)}

                        <span>
                            (${product.reviews})
                        </span>

                    </div>


                    <button
                        class="add-to-cart"
                        onclick="addToCart(${product.id})"
                    >

                        <i class="fa-solid fa-bag-shopping"></i>

                        ADD TO CART

                    </button>

                </div>

            </article>

        `;

    }).join("");

}

function filterProducts(category) {

    if (category === "all") {

        displayProducts(products);

        return;
    }


    const filtered =
        products.filter(
            product => product.category === category
        );

    displayProducts(filtered);
}

document.querySelectorAll(".filter-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".filter-btn")
                .forEach(btn => {

                    btn.classList.remove("active");

                });


            button.classList.add("active");


            filterProducts(
                button.dataset.filter
            );

        });

    });


document.querySelectorAll(".category-card")
    .forEach(card => {

        card.addEventListener("click", () => {

            const category =
                card.dataset.category;


            document
                .querySelectorAll(".filter-btn")
                .forEach(btn => {

                    btn.classList.remove("active");

                    if (
                        btn.dataset.filter === category
                    ) {

                        btn.classList.add("active");

                    }

                });


            filterProducts(category);


            document
                .getElementById("products")
                .scrollIntoView({
                    behavior: "smooth"
                });

        });

    });

function addToCart(productId) {

    const product =
        products.find(
            item => item.id === productId
        );


    if (!product) {
        return;
    }


    const existing =
        cart.find(
            item => item.id === productId
        );


    if (existing) {

        existing.quantity += 1;

    } else {

        cart.push({

            id: productId,

            quantity: 1

        });

    }


    saveCart();


    showToast(
        product.name +
        " added to your bag"
    );


    openCart();

}

function removeFromCart(productId) {

    cart =
        cart.filter(
            item => item.id !== productId
        );


    saveCart();


    showToast("Product removed");
}

function saveCart() {

    localStorage.setItem(
        "thriftFashionCart",
        JSON.stringify(cart)
    );


    updateCart();
}

function updateCart() {

    let totalItems = 0;

    let totalPrice = 0;


    cart.forEach(item => {

        const product =
            products.find(
                product => product.id === item.id
            );


        if (!product) {
            return;
        }


        totalItems += item.quantity;

        totalPrice +=
            product.price *
            item.quantity;

    });


    cartCount.textContent =
        totalItems;


    summaryItems.textContent =
        totalItems;


    summarySubtotal.textContent =
        formatPrice(totalPrice);


    summaryTotal.textContent =
        formatPrice(totalPrice);


    drawerTotal.textContent =
        formatPrice(totalPrice);


    renderCheckout();

    renderDrawer();

}

function renderCheckout() {

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-bag-shopping"></i>

                <h3>Your cart is empty</h3>

                <p>
                    Add something from our collection.
                </p>

                <a
                    href="#products"
                    class="btn btn-dark"
                >
                    Start Shopping
                </a>

            </div>

        `;

        return;
    }


    cartItems.innerHTML =
        cart.map(item => {

            const product =
                products.find(
                    product => product.id === item.id
                );


            const total =
                product.price *
                item.quantity;


            return `

                <div class="cart-row">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >


                    <div>

                        <h4>
                            ${product.name}
                        </h4>

                        <p>
                            ${product.type}
                        </p>

                        <p>
                            Quantity:
                            ${item.quantity}
                        </p>

                    </div>


                    <div>

                        <div class="cart-price">
                            ${formatPrice(total)}
                        </div>

                        <button
                            class="remove-cart"
                            onclick="removeFromCart(${product.id})"
                        >
                            Remove
                        </button>

                    </div>

                </div>

            `;

        }).join("");

}

function renderDrawer() {

    if (cart.length === 0) {

        drawerItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-bag-shopping"></i>

                <h3>Your bag is empty</h3>

                <p>
                    Add your favorite thrift finds.
                </p>

            </div>

        `;

        return;
    }


    drawerItems.innerHTML =
        cart.map(item => {

            const product =
                products.find(
                    product => product.id === item.id
                );


            return `

                <div class="drawer-product">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >


                    <div>

                        <h4>
                            ${product.name}
                        </h4>

                        <p>
                            Qty:
                            ${item.quantity}
                        </p>

                        <p>
                            ${formatPrice(
                                product.price *
                                item.quantity
                            )}
                        </p>

                    </div>


                    <button
                        class="drawer-remove"
                        onclick="removeFromCart(${product.id})"
                    >
                        Remove
                    </button>

                </div>

            `;

        }).join("");

}

const cartDrawer =
    document.getElementById("cartDrawer");

const cartOverlay =
    document.getElementById("cartOverlay");


function openCart() {

    cartDrawer.classList.add("open");

    cartOverlay.classList.add("open");

    document.body.style.overflow = "hidden";
}


function closeCartDrawer() {

    cartDrawer.classList.remove("open");

    cartOverlay.classList.remove("open");

    document.body.style.overflow = "";

}


document
    .getElementById("cartButton")
    .addEventListener(
        "click",
        openCart
    );


document
    .getElementById("closeCart")
    .addEventListener(
        "click",
        closeCartDrawer
    );


cartOverlay.addEventListener(
    "click",
    closeCartDrawer
);


document
    .getElementById("drawerCheckout")
    .addEventListener(
        "click",
        closeCartDrawer
    );

document
    .getElementById("clearCart")
    .addEventListener("click", () => {

        if (cart.length === 0) {

            showToast("Your cart is already empty");

            return;
        }


        cart = [];

        saveCart();

        showToast("Your cart has been cleared");

    });

function showToast(message) {

    toastText.textContent =
        message;

    toast.classList.add("show");


    clearTimeout(window.toastTimer);


    window.toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

}

function toggleWishlist(button) {

    const icon =
        button.querySelector("i");


    if (
        icon.classList.contains(
            "fa-regular"
        )
    ) {

        icon.classList.remove(
            "fa-regular"
        );

        icon.classList.add(
            "fa-solid"
        );

        showToast(
            "Added to wishlist"
        );

    } else {

        icon.classList.remove(
            "fa-solid"
        );

        icon.classList.add(
            "fa-regular"
        );

        showToast(
            "Removed from wishlist"
        );

    }

}

const searchPanel =
    document.getElementById(
        "searchPanel"
    );


document
    .getElementById("searchOpen")
    .addEventListener(
        "click",
        () => {

            searchPanel.classList.add(
                "open"
            );

            document
                .getElementById("searchInput")
                .focus();

        }
    );


document
    .getElementById("searchClose")
    .addEventListener(
        "click",
        () => {

            searchPanel.classList.remove(
                "open"
            );

        }
    );

function searchProducts() {

    const query =
        document
            .getElementById("searchInput")
            .value
            .trim()
            .toLowerCase();


    if (!query) {

        displayProducts(products);

        return;
    }


    const results =
        products.filter(product => {

            return (

                product.name
                    .toLowerCase()
                    .includes(query)

                ||

                product.type
                    .toLowerCase()
                    .includes(query)

                ||

                product.category
                    .toLowerCase()
                    .includes(query)

            );

        });


    displayProducts(results);


    searchPanel.classList.remove(
        "open"
    );


    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}


document
    .getElementById("searchButton")
    .addEventListener(
        "click",
        searchProducts
    );


document
    .getElementById("searchInput")
    .addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                searchProducts();

            }

        }
    );


const customerName =
    document.getElementById(
        "customerName"
    );

const welcomeText =
    document.getElementById(
        "welcomeText"
    );


const savedName =
    localStorage.getItem(
        "thriftFashionName"
    );


if (savedName) {

    customerName.value =
        savedName;

    welcomeText.innerHTML =
        `Welcome back,
         <strong>${savedName}</strong>!`;

}


document
    .getElementById("saveName")
    .addEventListener(
        "click",
        () => {

            const name =
                customerName.value.trim();


            if (!name) {

                showToast(
                    "Please enter your first name"
                );

                customerName.focus();

                return;
            }


            localStorage.setItem(
                "thriftFashionName",
                name
            );


            welcomeText.innerHTML =
                `Welcome,
                 <strong>${name}</strong>!`;

            showToast(
                "Welcome to Thrift Fashion, " +
                name
            );

        }
    );


let visitors =
    Number(
        localStorage.getItem(
            "thriftFashionVisitors"
        )
    ) || 0;


visitors++;


localStorage.setItem(
    "thriftFashionVisitors",
    visitors
);


document
    .getElementById("visitorCount")
    .textContent =
    visitors.toLocaleString();


function updateDateTime() {

    const now =
        new Date();


    const date =
        now.toLocaleDateString(
            "en-PK",
            {
                weekday: "long",
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );


    const time =
        now.toLocaleTimeString(
            "en-PK",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            }
        );


    document
        .getElementById("dateTime")
        .innerHTML =
        `
            <i class="fa-regular fa-clock"></i>
            ${date} | ${time}
        `;


    updateTicker(
        date,
        time
    );

}


setInterval(
    updateDateTime,
    1000
);

let locationText =
    "Location permission not given";


function getLocation() {

    if (
        !navigator.geolocation
    ) {

        locationText =
            "Location unavailable";

        return;
    }


    navigator.geolocation.getCurrentPosition(

        position => {

            const latitude =
                position.coords.latitude
                    .toFixed(2);

            const longitude =
                position.coords.longitude
                    .toFixed(2);


            locationText =
                `Your location:
                 ${latitude},
                 ${longitude}`;

            updateTicker();

        },

        () => {

            locationText =
                "Location permission not given";

            updateTicker();

        }

    );

}

function updateTicker(
    date,
    time
) {

    const now =
        new Date();


    if (!date) {

        date =
            now.toLocaleDateString(
                "en-PK",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            );

    }


    if (!time) {

        time =
            now.toLocaleTimeString(
                "en-PK"
            );

    }


    document
        .getElementById("tickerContent")
        .textContent =
        `
        Today: ${date}
        • Time: ${time}
        • ${locationText}
        • Thrift Fashion
        • Preloved. Reloved. Loved.
        • Sustainable Fashion
        • Affordable Style
        `;
}

const mobileMenuBtn =
    document.getElementById(
        "mobileMenuBtn"
    );

const mainNavigation =
    document.getElementById(
        "mainNavigation"
    );


mobileMenuBtn.addEventListener(
    "click",
    () => {

        mainNavigation.classList.toggle(
            "show"
        );


        const icon =
            mobileMenuBtn.querySelector(
                "i"
            );


        if (
            mainNavigation.classList.contains(
                "show"
            )
        ) {

            icon.classList.remove(
                "fa-bars"
            );

            icon.classList.add(
                "fa-xmark"
            );

        } else {

            icon.classList.remove(
                "fa-xmark"
            );

            icon.classList.add(
                "fa-bars"
            );

        }

    }
);


document
    .querySelectorAll(".nav-link")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                mainNavigation.classList.remove(
                    "show"
                );

                const icon =
                    mobileMenuBtn.querySelector(
                        "i"
                    );

                icon.classList.remove(
                    "fa-xmark"
                );

                icon.classList.add(
                    "fa-bars"
                );

            }
        );

    });


const sections =
    document.querySelectorAll(
        "main section"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;


            if (
                window.scrollY >=
                sectionTop
            ) {

                current =
                    section.getAttribute(
                        "id"
                    );

            }

        });


        document
            .querySelectorAll(".nav-link")
            .forEach(link => {

                link.classList.remove(
                    "active"
                );


                const href =
                    link.getAttribute(
                        "href"
                    );


                if (
                    href ===
                    "#" + current
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            });

    }
);

document
    .getElementById("feedback")
    .addEventListener(
        "submit",
        event => {

            event.preventDefault();


            showToast(
                "Thank you for your feedback!"
            );


            event.target.reset();

        }
    );



displayProducts(products);

updateCart();

getLocation();

updateDateTime();