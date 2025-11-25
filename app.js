/* =============== PRODUCT DATABASE =============== */
const products = [
    { id:1, name:"Golden Pearl Necklace", price:1250, cat:"Necklace", img:"images/product-1.jpg" },
    { id:2, name:"Classic Jhumka Earrings", price:650, cat:"Earrings", img:"images/product-2.jpg" },
    { id:3, name:"Bead Bracelet Set", price:450, cat:"Bracelet", img:"images/product-3.jpg" },
    { id:4, name:"Silver Ring", price:350, cat:"Ring", img:"images/product-4.jpg" },
    { id:5, name:"Combo Gift Box", price:1850, cat:"Combo", img:"images/product-5.jpg" }
];


/* =============== RENDER PRODUCTS =============== */
function renderProducts(filter = null){
    const grid = document.getElementById("product-grid");
    grid.innerHTML = "";

    products
    .filter(p => !filter || p.cat === filter)
    .forEach(p => {
        grid.innerHTML += `
        <div class="product-card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>${p.price} ৳</p>
            <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>`;
    });
}

renderProducts();


/* =============== FILTER CATEGORY =============== */
function filterCategory(cat){
    renderProducts(cat);
}


/* =============== CART FUNCTIONS =============== */
let cart = [];

function toggleCart(){
    document.getElementById("cart").classList.toggle("open");
}

function addToCart(id){
    let item = products.find(p => p.id === id);
    cart.push(item);
    document.getElementById("cart-count").innerText = cart.length;
    updateCart();
}

function updateCart(){
    let box = document.getElementById("cart-items");
    box.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        box.innerHTML += `<p>${item.name} – ${item.price}৳</p>`;
        total += item.price;
    });

    document.getElementById("cart-total").innerText = total;
}

function goToOrder(){
    window.location.href = "#order";
    toggleCart();
}


/* =============== CONFIRM ORDER ================= */
function confirmOrder(){
    // show thank you page
    document.getElementById("thankyou").style.display = "block";

    // scroll to thank you
    window.location.href = "#thankyou";
}
