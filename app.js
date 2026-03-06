// Product Database
const products = [
    {
        id: 1,
        name: "Milano Tote",
        category: "tote",
        price: "$245",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80",
        description: "Spacious leather tote perfect for everyday elegance. Features premium Italian leather with reinforced handles.",
        badge: "New"
    },
    {
        id: 2,
        name: "Venice Crossbody",
        category: "crossbody",
        price: "$189",
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500&q=80",
        description: "Minimalist crossbody bag with adjustable strap. Ideal for travel and urban exploration.",
        badge: ""
    },
    {
        id: 3,
        name: "Paris Clutch",
        category: "clutch",
        price: "$156",
        image: "https://images.unsplash.com/photo-1564315561409-2b08b3e76d95?w=500&q=80",
        description: "Elegant clutch with gold accents. Perfect for evening occasions and special events.",
        badge: "Sale"
    },
    {
        id: 4,
        name: "Berlin Tote",
        category: "tote",
        price: "$278",
        image: "https://images.unsplash.com/photo-1471707267537-b85cab00c77b?w=500&q=80",
        description: "Structured tote with multiple compartments. Premium suede with leather trim.",
        badge: ""
    },
    {
        id: 5,
        name: "Tokyo Crossbody",
        category: "crossbody",
        price: "$212",
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&q=80",
        description: "Compact crossbody with signature AURA embossing. Water-resistant coating.",
        badge: "New"
    },
    {
        id: 6,
        name: "Monaco Clutch",
        category: "clutch",
        price: "$198",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80",
        description: "Sophisticated clutch with chain strap. Crafted from sustainable materials.",
        badge: ""
    },
    {
        id: 7,
        name: "Barcelona Tote",
        category: "tote",
        price: "$295",
        image: "https://images.unsplash.com/photo-1520869fe60a9c41ad1516c686b12b76?w=500&q=80",
        description: "Large capacity tote with leather details. Perfect for professionals and travelers.",
        badge: "Sale"
    },
    {
        id: 8,
        name: "Stockholm Crossbody",
        category: "crossbody",
        price: "$175",
        image: "https://images.unsplash.com/photo-1595563236714-bcde20228cc6?w=500&q=80",
        description: "Lightweight crossbody with RFID protection. Minimalist Nordic design.",
        badge: ""
    }
];

let cart = [];
let currentFilter = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const productModal = document.getElementById('productModal');
const closeModal = document.querySelector('.close');
const cartBtn = document.querySelector('.cart-btn');
const cartCount = document.querySelector('.cart-count');
const addToCartBtn = document.querySelector('.add-to-cart-btn');
const ctaBtn = document.querySelector('.cta-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
});

// Render Products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <p class="product-price">${product.price}</p>
            </div>
        `;
        
        productCard.addEventListener('click', () => openModal(product));
        productsGrid.appendChild(productCard);
    });
}

// Filter Products
function filterProducts(category) {
    currentFilter = category;
    
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
    
    // Update active filter button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
}

// Modal Functions
function openModal(product) {
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = product.price;
    document.getElementById('modalDescription').textContent = product.description;
    
    productModal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Store current product for add to cart
    addToCartBtn.dataset.productId = product.id;
    addToCartBtn.dataset.productName = product.name;
    addToCartBtn.dataset.productPrice = product.price;
}

function closeProductModal() {
    productModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Add to Cart
function addProductToCart() {
    const productId = addToCartBtn.dataset.productId;
    const productName = addToCartBtn.dataset.productName;
    const productPrice = addToCartBtn.dataset.productPrice;
    
    cart.push({
        id: productId,
        name: productName,
        price: productPrice
    });
    
    updateCartCount();
    closeProductModal();
    showAddedNotification();
}

function updateCartCount() {
    cartCount.textContent = cart.length;
}

function showAddedNotification() {
    const btn = addToCartBtn;
    const originalText = btn.textContent;
    
    btn.textContent = '✓ Added to Cart';
    btn.style.background = 'var(--accent)';
    btn.style.color = 'var(--primary)';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.color = '';
    }, 2000);
}

// Event Listeners
function setupEventListeners() {
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterProducts(btn.dataset.filter);
        });
    });
    
    // Modal
    closeModal.addEventListener('click', closeProductModal);
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) closeProductModal();
    });
    
    // Add to cart
    addToCartBtn.addEventListener('click', addProductToCart);
    
    // CTA button
    ctaBtn.addEventListener('click', () => {
        document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Cart button
    cartBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty');
        } else {
            alert(`You have ${cart.length} items in your cart:\n\n${cart.map(item => `${item.name} - ${item.price}`).join('\n')}`);
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeProductModal();
    });
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
