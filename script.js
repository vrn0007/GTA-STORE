// ===== GAME DATA =====
const GAMES = [
    {
        id: 'gtav', name: 'Grand Theft Auto V', price: 2799, originalPrice: 3499,
        img: 'images/gta_v.png', badge: '🔥 Bestseller', badgeClass: 'bestseller',
        rating: '4.9', features: ['4K HDR', 'Ray Tracing', '60 FPS'],
        desc: 'Experience Los Santos like never before with stunning 4K visuals, ray tracing, faster loading, and immersive haptic feedback on PS5.'
    },
    {
        id: 'gtasa', name: 'GTA: San Andreas — Definitive Edition', price: 1999, originalPrice: 2999,
        img: 'images/gta_san_andreas.png', badge: '✨ Remastered', badgeClass: 'remastered',
        rating: '4.7', features: ['Rebuilt', 'Enhanced', '4K'],
        desc: 'Return to the streets of Los Santos, San Fierro, and Las Venturas with rebuilt lighting, environmental upgrades, and refined controls.'
    },
    {
        id: 'gtavc', name: 'GTA: Vice City — Definitive Edition', price: 1999, originalPrice: 2999,
        img: 'images/gta_vice_city.png', badge: '🌴 Classic', badgeClass: 'classic',
        rating: '4.6', features: ['80s Vibe', 'Enhanced', 'HDR'],
        desc: 'Relive the iconic 1980s Miami-inspired world with upgraded graphics, improved gunplay, and a legendary soundtrack.'
    },
    {
        id: 'gta3', name: 'GTA III — Definitive Edition', price: 1499, originalPrice: 2999,
        img: 'images/gta_iii.png', badge: '🏙️ Origin', badgeClass: 'origin',
        rating: '4.5', features: ['Legendary', 'Rebuilt', '4K'],
        desc: 'The game that started it all — reimagined for PS5. Explore Liberty City with modern visuals and the raw, gritty atmosphere.'
    }
];

// ===== STATE =====
let cart = [];

// ===== DOM REFS =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItems = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const cartFooter = document.getElementById('cart-footer');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const gamesGrid = document.getElementById('games-grid');
const modalOverlay = document.getElementById('modal-overlay');
const modal = document.getElementById('quick-view-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const toastContainer = document.getElementById('toast-container');
const checkoutBtn = document.getElementById('checkout-btn');
const newsletterForm = document.getElementById('newsletter-form');
const addBundleBtn = document.getElementById('add-bundle');

// ===== RENDER GAME CARDS =====
function renderGames() {
    gamesGrid.innerHTML = GAMES.map(g => `
        <div class="game-card" data-game="${g.id}">
            <div class="card-badge ${g.badgeClass}">${g.badge}</div>
            <div class="card-image">
                <img src="${g.img}" alt="${g.name} - PS5" loading="lazy">
                <div class="card-overlay">
                    <button class="quick-view-btn" data-game="${g.id}">Quick View</button>
                </div>
            </div>
            <div class="card-content">
                <div class="card-platform">
                    <span class="ps5-badge">PS5</span>
                    <span class="rating">⭐ ${g.rating}</span>
                </div>
                <h3>${g.name}</h3>
                <p class="card-desc">${g.desc}</p>
                <div class="card-features">${g.features.map(f => `<span>${f}</span>`).join('')}</div>
                <div class="card-price">
                    <div class="price-info">
                        <span class="original-price">₹${g.originalPrice.toLocaleString()}</span>
                        <span class="current-price">₹${g.price.toLocaleString()}</span>
                    </div>
                    <button class="add-to-cart-btn" data-id="${g.id}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER =====
hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});
document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('active'));
});

// ===== CART FUNCTIONS =====
function openCart() { cartSidebar.classList.add('active'); cartOverlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeCart() { cartSidebar.classList.remove('active'); cartOverlay.classList.remove('active'); document.body.style.overflow = ''; }

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function addToCart(id) {
    if (id === 'bundle') {
        // Remove individual items if present, add bundle
        cart = cart.filter(item => item.id === 'bundle');
        if (!cart.find(item => item.id === 'bundle')) {
            cart.push({ id: 'bundle', name: 'Complete GTA Collection', price: 5999, img: 'images/gta_v.png', qty: 1 });
        }
    } else {
        const existing = cart.find(item => item.id === id);
        if (existing) {
            showToast('Already in cart!', '⚠️');
            return;
        }
        const game = GAMES.find(g => g.id === id);
        if (game) cart.push({ id: game.id, name: game.name, price: game.price, img: game.img, qty: 1 });
    }
    updateCart();
    showToast('Added to cart!', '✅');
    openCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    showToast('Removed from cart', '🗑️');
}

function updateCart() {
    cartCount.textContent = cart.length;
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
        cartItems.innerHTML = '';
        cartItems.appendChild(cartEmpty);
    } else {
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        cartTotalPrice.textContent = `₹${total.toLocaleString()}`;
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">₹${item.price.toLocaleString()}</span>
                </div>
                <button class="cart-item-remove" data-id="${item.id}">&times;</button>
            </div>
        `).join('');
        // Attach remove listeners
        cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
        });
    }
}

// ===== EVENT DELEGATION FOR GAME CARDS =====
gamesGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart-btn');
    if (addBtn) { addToCart(addBtn.dataset.id); return; }
    const qvBtn = e.target.closest('.quick-view-btn');
    if (qvBtn) { openQuickView(qvBtn.dataset.game); }
});

// ===== BUNDLE BUTTON =====
addBundleBtn.addEventListener('click', () => addToCart('bundle'));

// ===== QUICK VIEW MODAL =====
function openQuickView(gameId) {
    const game = GAMES.find(g => g.id === gameId);
    if (!game) return;
    modalBody.innerHTML = `
        <img src="${game.img}" alt="${game.name}" style="width:100%;aspect-ratio:3/4;object-fit:cover;">
        <h3>${game.name}</h3>
        <p>${game.desc}</p>
        <div class="card-features" style="margin-bottom:16px;">${game.features.map(f => `<span>${f}</span>`).join('')}</div>
        <div class="modal-price">₹${game.price.toLocaleString()}</div>
        <button class="btn btn-primary btn-full" onclick="addToCart('${game.id}');closeModal();">Add to Cart</button>
    `;
    modal.classList.add('active');
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    modal.classList.remove('active');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// ===== TOAST =====
function showToast(message, icon = '🎮') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span> ${message}`;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ===== CHECKOUT =====
checkoutBtn.addEventListener('click', () => {
    showToast('Checkout coming soon!', '🚀');
});

// ===== NEWSLETTER =====
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value;
    if (email) {
        showToast('Subscribed successfully!', '📧');
        newsletterForm.reset();
    }
});

// ===== HERO PARTICLES =====
function createParticles() {
    const container = document.getElementById('hero-particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 1;
        Object.assign(particle.style, {
            position: 'absolute',
            width: size + 'px', height: size + 'px',
            background: `rgba(168, 85, 247, ${Math.random() * 0.4 + 0.1})`,
            borderRadius: '50%',
            left: Math.random() * 100 + '%', top: Math.random() * 100 + '%',
            animation: `float ${Math.random() * 4 + 3}s ease-in-out infinite`,
            animationDelay: Math.random() * 3 + 's'
        });
        container.appendChild(particle);
    }
}

// ===== SCROLL ANIMATION =====
function animateOnScroll() {
    const cards = document.querySelectorAll('.game-card, .about-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderGames();
    createParticles();
    animateOnScroll();
});
