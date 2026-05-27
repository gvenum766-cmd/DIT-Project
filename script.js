/* ================================================================
   DATA
   ================================================================ */
const productsData = [
    {
        id: 1,
        name: 'Men Printed Full sleves T shirt',
        category: 'tshirts',
        categoryLabel: 'T-Shirts',
        price: 49,
        oldPrice: 69,
        rating: 4.5,
        reviews: 128,
        image: 'images/tshirt2.jpg'
    },
    {
        id: 2,
        name: 'Black Oversized Hoodie',
        category: 'hoodies',
        categoryLabel: 'Hoodies',
        price: 89,
        oldPrice: 129,
        rating: 5,
        reviews: 96,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80'
    },
    {
        id: 3,
        name: 'Slim Fit Chinos',
        category: 'pants',
        categoryLabel: 'Pants',
        price: 79,
        oldPrice: 109,
        rating: 4.5,
        reviews: 74,
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80'
    },
    {
        id: 4,
        name: 'Air Max Runners',
        category: 'shoes',
        categoryLabel: 'Shoes',
        price: 149,
        oldPrice: 199,
        rating: 4,
        reviews: 203,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80'
    },
    {
        id: 5,
        name: 'Graphic Print Tee',
        category: 'tshirts',
        categoryLabel: 'T-Shirts',
        price: 59,
        oldPrice: 79,
        rating: 4,
        reviews: 87,
        image: 'https://images.unsplash.com/photo-1503341504253-dff4f37c0a0a?w=500&q=80'
    },
    {
        id: 6,
        name: 'Zip-Up Hoodie',
        category: 'hoodies',
        categoryLabel: 'Hoodies',
        price: 99,
        oldPrice: 139,
        rating: 5,
        reviews: 112,
        image: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=500&q=80'
    },
    {
        id: 7,
        name: 'Cargo Pants',
        category: 'pants',
        categoryLabel: 'Pants',
        price: 89,
        oldPrice: 119,
        rating: 4.5,
        reviews: 65,
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80'
    },
    {
        id: 8,
        name: 'Cover Drive 18',
        category: 'shoes',
        categoryLabel: 'Shoes',
        price: 179,
        oldPrice: 229,
        rating: 5,
        reviews: 156,
        image: 'images/shoes.png'
    }
];

const testimonialsData = [
    {
        name: 'Sarah Mitchell',
        role: 'Fashion Enthusiast',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
        rating: 5,
        text: 'The quality of their clothing is unmatched. Every piece I\'ve purchased has exceeded my expectations. The attention to detail is remarkable and the fabrics feel incredibly premium against the skin.'
    },
    {
        name: 'James Rodriguez',
        role: 'Creative Director',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
        rating: 5,
        text: 'Finally found a brand that delivers on its promise. Premium quality, fast shipping, and the fit is always perfect. I\'ve recommended LUXE to everyone in my circle. Truly a cut above the rest.'
    },
    {
        name: 'Emily Chen',
        role: 'Style Blogger',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
        rating: 4.5,
        text: 'LUXE has become my go-to for all things fashion. The curated collection is always on point and the shopping experience is seamless from browse to unbox. Their customer service is exceptional.'
    }
];

/* ================================================================
   STATE
   ================================================================ */
let cart = [];
let currentFilter = 'all';
let currentSlide = 0;
let testimonialInterval = null;
let wishlist = new Set();

/* ================================================================
   DOM ELEMENTS
   ================================================================ */
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileClose = document.getElementById('mobileClose');
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartBody = document.getElementById('cartBody');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const productsGrid = document.getElementById('productsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const categoryCards = document.querySelectorAll('.category-card');
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialDots = document.getElementById('testimonialDots');
const testimonialPrev = document.getElementById('testimonialPrev');
const testimonialNext = document.getElementById('testimonialNext');
const backToTop = document.getElementById('backToTop');
const toastContainer = document.getElementById('toastContainer');
const newsletterForm = document.getElementById('newsletterForm');

/* ================================================================
   LOADING SCREEN
   ================================================================ */
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
    }, 1600);
});

/* ================================================================
   NAVBAR SCROLL
   ================================================================ */
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    /* Glassmorphism on scroll */
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    /* Back to top button */
    if (scrollY > 600) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    lastScroll = scrollY;
}, { passive: true });

/* ================================================================
   MOBILE MENU
   ================================================================ */
function openMobileMenu() {
    mobileMenu.classList.add('active');
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
    if (mobileMenu.classList.contains('active')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
});

mobileClose.addEventListener('click', closeMobileMenu);
mobileOverlay.addEventListener('click', closeMobileMenu);

document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

/* ================================================================
   SEARCH
   ================================================================ */
function openSearch() {
    searchOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 300);
}

function closeSearch() {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = '';
    searchInput.value = '';
}

searchBtn.addEventListener('click', openSearch);
searchClose.addEventListener('click', closeSearch);

searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSearch();
        closeCart();
        closeMobileMenu();
    }
});

/* ================================================================
   CART DRAWER
   ================================================================ */
function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function updateCartUI() {
    /* Counter */
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    if (totalItems > 0) {
        cartCount.classList.add('visible');
    } else {
        cartCount.classList.remove('visible');
    }

    /* Cart items */
    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartItems.style.display = 'none';
        cartFooter.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        cartItems.style.display = 'block';
        cartFooter.style.display = 'block';

        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
            </div>
        `).join('');

        /* Remove buttons */
        cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                removeFromCart(id);
            });
        });

        /* Total */
        const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }

    updateCartUI();
    showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

/* ================================================================
   TOAST NOTIFICATIONS
   ================================================================ */
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span class="toast-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </span>
        <span class="toast-msg">${message}</span>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        if (toast.parentNode) toast.remove();
    }, 3000);
}

/* ================================================================
   RENDER PRODUCTS
   ================================================================ */
function renderStars(rating) {
    let stars = '';
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 0; i < full; i++) {
        stars += '★';
    }
    if (hasHalf) stars += '★';
    const empty = 5 - stars.length;
    for (let i = 0; i < empty; i++) {
        stars += '☆';
    }
    return stars;
}

function renderProducts() {
    productsGrid.innerHTML = productsData.map(product => {
        const discount = Math.round((1 - product.price / product.oldPrice) * 100);
        const isWishlisted = wishlist.has(product.id);

        return `
            <div class="product-card" data-category="${product.category}">
                <div class="product-img-wrap">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <span class="product-badge">-${discount}%</span>
                    <button class="product-wishlist ${isWishlisted ? 'active' : ''}" data-id="${product.id}" aria-label="Add to wishlist">
                        <svg viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
                    </button>
                    <button class="product-add-cart" data-id="${product.id}">Add to Cart</button>
                </div>
                <div class="product-info">
                    <div class="product-category">${product.categoryLabel}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <span class="product-stars">${renderStars(product.rating)}</span>
                        <span class="product-rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-pricing">
                        <span class="product-price">$${product.price}</span>
                        <span class="product-old-price">$${product.oldPrice}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    /* Add to cart buttons */
    productsGrid.querySelectorAll('.product-add-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });

    /* Wishlist buttons */
    productsGrid.querySelectorAll('.product-wishlist').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            toggleWishlist(id, btn);
        });
    });
}

function toggleWishlist(id, btn) {
    if (wishlist.has(id)) {
        wishlist.delete(id);
        btn.classList.remove('active');
        btn.querySelector('svg').setAttribute('fill', 'none');
    } else {
        wishlist.add(id);
        btn.classList.add('active');
        btn.querySelector('svg').setAttribute('fill', 'currentColor');
    }
}

/* ================================================================
   PRODUCT FILTERING
   ================================================================ */
function filterProducts(category) {
    currentFilter = category;

    /* Update active filter button */
    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });

    /* Animate out then filter */
    const cards = productsGrid.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.classList.add('fade-out');
    });

    setTimeout(() => {
        cards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.classList.remove('hidden', 'fade-out');
            } else {
                card.classList.add('hidden');
                card.classList.remove('fade-out');
            }
        });
    }, 250);
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterProducts(btn.dataset.filter);
    });
});

/* Category cards filter */
categoryCards.forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        const filter = card.dataset.filter;
        setTimeout(() => {
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => filterProducts(filter), 400);
        }, 100);
    });
});

/* ================================================================
   COUNTDOWN TIMER
   ================================================================ */
function initCountdown() {
    /* Set target to 3 days, 12 hours, 45 minutes, 30 seconds from now */
    const now = new Date().getTime();
    const target = now + (3 * 24 * 60 * 60 * 1000) + (12 * 60 * 60 * 1000) + (45 * 60 * 1000) + (30 * 1000);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function update() {
        const remaining = target - Date.now();

        if (remaining <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }

        const d = Math.floor(remaining / (1000 * 60 * 60 * 24));
        const h = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((remaining % (1000 * 60)) / 1000);

        daysEl.textContent = String(d).padStart(2, '0');
        hoursEl.textContent = String(h).padStart(2, '0');
        minutesEl.textContent = String(m).padStart(2, '0');
        secondsEl.textContent = String(s).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
}

/* ================================================================
   TESTIMONIAL SLIDER
   ================================================================ */
function renderTestimonials() {
    testimonialTrack.innerHTML = testimonialsData.map(t => `
        <div class="testimonial-slide">
            <div class="testimonial-card">
                <div class="testimonial-stars">${renderStars(t.rating)}</div>
                <p class="testimonial-text">"${t.text}"</p>
                <div class="testimonial-author">
                    <div class="testimonial-avatar">
                        <img src="${t.image}" alt="${t.name}" loading="lazy">
                    </div>
                    <div>
                        <div class="testimonial-name">${t.name}</div>
                        <div class="testimonial-role">${t.role}</div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    /* Dots */
    testimonialDots.innerHTML = testimonialsData.map((_, i) => `
        <div class="testimonial-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
    `).join('');

    testimonialDots.querySelectorAll('.testimonial-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.dataset.index));
        });
    });
}

function goToSlide(index) {
    currentSlide = index;
    testimonialTrack.style.transform = `translateX(-${index * 100}%)`;

    testimonialDots.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });

    /* Reset auto-play */
    clearInterval(testimonialInterval);
    startTestimonialAutoplay();
}

function nextSlide() {
    const next = (currentSlide + 1) % testimonialsData.length;
    goToSlide(next);
}

function prevSlide() {
    const prev = (currentSlide - 1 + testimonialsData.length) % testimonialsData.length;
    goToSlide(prev);
}

function startTestimonialAutoplay() {
    testimonialInterval = setInterval(nextSlide, 5000);
}

testimonialNext.addEventListener('click', nextSlide);
testimonialPrev.addEventListener('click', prevSlide);

/* Touch / swipe support for testimonials */
let touchStartX = 0;
let touchEndX = 0;

testimonialTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

testimonialTrack.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
    }
}, { passive: true });

/* ================================================================
   SCROLL REVEAL (IntersectionObserver)
   ================================================================ */
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
}

/* ================================================================
   BACK TO TOP
   ================================================================ */
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ================================================================
   SMOOTH SCROLL FOR NAV LINKS
   ================================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

/* ================================================================
   ACTIVE NAV LINK ON SCROLL
   ================================================================ */
function initActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-72px 0px -50% 0px'
    });

    sections.forEach(section => observer.observe(section));
}

/* ================================================================
   NEWSLETTER
   ================================================================ */
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    if (email) {
        showToast('Thank you for subscribing!');
        newsletterForm.reset();
    }
});

/* ================================================================
   INIT
   ================================================================ */
function init() {
    renderProducts();
    renderTestimonials();
    initCountdown();
    initScrollReveal();
    initActiveNavOnScroll();
    startTestimonialAutoplay();
    updateCartUI();
}

init();