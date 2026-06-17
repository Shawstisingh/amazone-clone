const products = [
    {
        name: "Wireless Headphones",
        price: 1999,
        image: "https://i5.walmartimages.com/seo/InsCrazy-Ear-Wireless-Headphones-Bluetooth-5-0-Subwoofer-Head-Mounted-Foldable-Built-in-Mic-Call-Folding-Stereo-Noise-Cancellation-Soft-Earmuffs-Head_15f3d97b-c63f-4517-a232-fcbdab13f54d.4c7fb277fe924ea94463bb96b9234c7e.jpeg"
    },
    {
        name: "Smart Watch",
        price: 2999,
        image: "https://m.media-amazon.com/images/I/61kWA2PbebL._SL1500_.jpg"
    },
    {
        name: "Laptop Backpack",
        price: 999,
        image: "https://m.media-amazon.com/images/I/81YnTfZWmWL._AC_.jpg"
    },
    {
        name: "Bluetooth Speaker",
        price: 1499,
        image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6577/6577667_sd.jpg"
    },
    {
        name: "Gaming Mouse",
        price: 799,
        image: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2022/12/61-f0kqym0l-_ac_sl1500_.jpg"
    },
    {
        name: "Keyboard",
        price: 1299,
        image: "https://tse1.mm.bing.net/th/id/OIP.o-r26t4gPDtJ_FeVDDitvAHaEK?pid=Api&P=0&h=180"
    }
];

const container = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cartCount = document.getElementById("cartCount");

let cart = 0;

function displayProducts(items) {
    container.innerHTML = "";

    items.forEach(product => {
        container.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button onclick="addToCart()">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart() {
    cart++;
    cartCount.textContent = cart;
}

searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("keyup", searchProducts);

function searchProducts() {
    const value = searchInput.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
}

/* Slider */

const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let current = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
}

function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
}

next.addEventListener("click", nextSlide);
prev.addEventListener("click", prevSlide);

setInterval(nextSlide, 3000);

displayProducts(products);
showSlide(current);
