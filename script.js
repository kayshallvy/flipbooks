// Data produk K-Pop
const products = [
    // Album K-Pop
    {
        id: 1,
        name: "BTS - Map of the Soul: 7",
        price: 450000,
        category: "albums",
        description: "Album studio ke-4 dari BTS dengan lagu hits 'ON' dan 'Black Swan'. Termasuk photobook 100 halaman dan 2 CD.",
        image: "🎵",
        stock: 15,
        artist: "BTS",
        releaseYear: 2020
    },
    {
        id: 2,
        name: "BLACKPINK - THE ALBUM",
        price: 380000,
        category: "albums",
        description: "Album debut full-length dari BLACKPINK dengan lagu 'Lovesick Girls', 'How You Like That', dan 'Ice Cream' feat. Selena Gomez.",
        image: "💿",
        stock: 12,
        artist: "BLACKPINK",
        releaseYear: 2020
    },
    {
        id: 3,
        name: "TWICE - Eyes Wide Open",
        price: 320000,
        category: "albums",
        description: "Album studio ke-2 dari TWICE dengan konsep yang matang. Termasuk lagu 'I Can't Stop Me' dan 'Cry For Me'.",
        image: "🎤",
        stock: 18,
        artist: "TWICE",
        releaseYear: 2020
    },
    {
        id: 4,
        name: "EXO - Don't Mess Up My Tempo",
        price: 410000,
        category: "albums",
        description: "Album studio ke-5 dari EXO dengan lagu 'Tempo', 'Love Shot', dan 'Gravity'. Termasuk photobook exclusive.",
        image: "🎧",
        stock: 10,
        artist: "EXO",
        releaseYear: 2018
    },
    {
        id: 5,
        name: "Red Velvet - The ReVe Festival: Finale",
        price: 350000,
        category: "albums",
        description: "Album kompilasi dari Red Velvet dengan lagu 'Psycho', 'Zimzalabim', dan 'Umpah Umpah'. Limited edition.",
        image: "🎭",
        stock: 14,
        artist: "Red Velvet",
        releaseYear: 2019
    },
    {
        id: 6,
        name: "SEVENTEEN - Semicolon",
        price: 390000,
        category: "albums",
        description: "Album special dari SEVENTEEN dengan lagu 'HOME;RUN', 'Do Re Mi', dan 'Light a Flame'. Termasuk 13 photocards.",
        image: "🏃",
        stock: 16,
        artist: "SEVENTEEN",
        releaseYear: 2020
    },
    {
        id: 7,
        name: "ITZY - GUESS WHO",
        price: 280000,
        category: "albums",
        description: "Album mini ke-4 dari ITZY dengan lagu 'In the morning' dan 'Sorry Not Sorry'. Termasuk photobook dan photocard.",
        image: "🎪",
        stock: 20,
        artist: "ITZY",
        releaseYear: 2021
    },
    {
        id: 8,
        name: "Stray Kids - NOEASY",
        price: 360000,
        category: "albums",
        description: "Album studio ke-2 dari Stray Kids dengan lagu 'Thunderous', 'Domino', dan 'The View'. Limited edition dengan poster.",
        image: "🎭",
        stock: 12,
        artist: "Stray Kids",
        releaseYear: 2021
    },
    {
        id: 9,
        name: "aespa - Savage",
        price: 310000,
        category: "albums",
        description: "Album mini ke-1 dari aespa dengan lagu 'Savage', 'Next Level', dan 'YEPPI YEPPI'. Termasuk photocard set.",
        image: "🤖",
        stock: 18,
        artist: "aespa",
        releaseYear: 2021
    },
    {
        id: 10,
        name: "ENHYPEN - DIMENSION : DILEMMA",
        price: 340000,
        category: "albums",
        description: "Album mini ke-1 dari ENHYPEN dengan lagu 'Tamed-Dashed' dan 'Go Big or Go Home'. Termasuk photobook dan sticker.",
        image: "🌙",
        stock: 15,
        artist: "ENHYPEN",
        releaseYear: 2021
    },
    
    // Photocards
    {
        id: 11,
        name: "BTS Jimin Photocard Set",
        price: 85000,
        category: "photocards",
        description: "Set 5 photocards exclusive Jimin BTS dari berbagai era: Map of the Soul, Butter, Dynamite, dan BE.",
        image: "📸",
        stock: 25,
        artist: "BTS",
        member: "Jimin"
    },
    {
        id: 12,
        name: "BLACKPINK Jennie Photocard",
        price: 65000,
        category: "photocards",
        description: "Photocard Jennie BLACKPINK dari era 'How You Like That' dan 'THE ALBUM'. High quality print.",
        image: "✨",
        stock: 30,
        artist: "BLACKPINK",
        member: "Jennie"
    },
    {
        id: 13,
        name: "TWICE Tzuyu Photocard",
        price: 55000,
        category: "photocards",
        description: "Photocard Tzuyu TWICE dari album 'Eyes Wide Open' dan 'Taste of Love'. Cute concept.",
        image: "🌟",
        stock: 22,
        artist: "TWICE",
        member: "Tzuyu"
    },
    {
        id: 14,
        name: "EXO Kai Photocard",
        price: 70000,
        category: "photocards",
        description: "Photocard Kai EXO dari era 'Obsession' dan 'Don't Mess Up My Tempo'. Handsome concept.",
        image: "🔥",
        stock: 18,
        artist: "EXO",
        member: "Kai"
    },
    {
        id: 15,
        name: "BTS Jungkook Photocard",
        price: 75000,
        category: "photocards",
        description: "Photocard Jungkook BTS dari era 'Butter' dan 'Permission to Dance'. Golden Maknae concept.",
        image: "🐰",
        stock: 20,
        artist: "BTS",
        member: "Jungkook"
    },
    {
        id: 16,
        name: "BLACKPINK Lisa Photocard",
        price: 70000,
        category: "photocards",
        description: "Photocard Lisa BLACKPINK dari era 'LALISA' dan 'MONEY'. Dance queen concept.",
        image: "💎",
        stock: 25,
        artist: "BLACKPINK",
        member: "Lisa"
    },
    {
        id: 17,
        name: "TWICE Nayeon Photocard",
        price: 60000,
        category: "photocards",
        description: "Photocard Nayeon TWICE dari album 'Formula of Love' dan 'Taste of Love'. Bubble concept.",
        image: "🍭",
        stock: 18,
        artist: "TWICE",
        member: "Nayeon"
    },
    {
        id: 18,
        name: "SEVENTEEN Hoshi Photocard",
        price: 65000,
        category: "photocards",
        description: "Photocard Hoshi SEVENTEEN dari era 'Semicolon' dan 'Your Choice'. Tiger concept.",
        image: "🐯",
        stock: 16,
        artist: "SEVENTEEN",
        member: "Hoshi"
    },
    
    // Pakaian
    {
        id: 19,
        name: "BTS Hoodie Official",
        price: 280000,
        category: "clothing",
        description: "Hoodie resmi BTS dengan logo dan desain exclusive. Material premium cotton, tersedia ukuran S, M, L, XL.",
        image: "👕",
        stock: 8,
        artist: "BTS",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 20,
        name: "BLACKPINK T-Shirt",
        price: 180000,
        category: "clothing",
        description: "T-shirt BLACKPINK dengan print foto grup yang keren. Material cotton 100%, tersedia ukuran XS, S, M, L.",
        image: "👚",
        stock: 12,
        artist: "BLACKPINK",
        sizes: ["XS", "S", "M", "L"]
    },
    {
        id: 21,
        name: "TWICE Sweater",
        price: 220000,
        category: "clothing",
        description: "Sweater TWICE dengan motif yang cute dan nyaman. Material wool blend, tersedia ukuran S, M, L.",
        image: "🧥",
        stock: 10,
        artist: "TWICE",
        sizes: ["S", "M", "L"]
    },
    {
        id: 22,
        name: "EXO Jacket",
        price: 350000,
        category: "clothing",
        description: "Jacket EXO dengan desain yang stylish dan elegan. Material denim premium, tersedia ukuran M, L, XL.",
        image: "🧥",
        stock: 6,
        artist: "EXO",
        sizes: ["M", "L", "XL"]
    },
    {
        id: 23,
        name: "BTS Varsity Jacket",
        price: 420000,
        category: "clothing",
        description: "Varsity jacket BTS dengan patch logo dan nama member. Material polyester blend, tersedia ukuran S, M, L, XL.",
        image: "🎽",
        stock: 5,
        artist: "BTS",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 24,
        name: "BLACKPINK Bomber Jacket",
        price: 380000,
        category: "clothing",
        description: "Bomber jacket BLACKPINK dengan embroidery logo. Material satin dan rib, tersedia ukuran XS, S, M, L.",
        image: "🛩️",
        stock: 8,
        artist: "BLACKPINK",
        sizes: ["XS", "S", "M", "L"]
    },
    
    // Aksesoris
    {
        id: 25,
        name: "BTS Lightstick Army Bomb",
        price: 450000,
        category: "accessories",
        description: "Lightstick resmi BTS dengan fitur bluetooth dan LED. Termasuk baterai dan case pelindung.",
        image: "💡",
        stock: 5,
        artist: "BTS",
        type: "Lightstick"
    },
    {
        id: 26,
        name: "BLACKPINK Lightstick",
        price: 380000,
        category: "accessories",
        description: "Lightstick BLACKPINK dengan desain yang unik. Termasuk baterai dan strap tangan.",
        image: "✨",
        stock: 7,
        artist: "BLACKPINK",
        type: "Lightstick"
    },
    {
        id: 27,
        name: "TWICE Candy Bong",
        price: 320000,
        category: "accessories",
        description: "Lightstick TWICE dengan warna-warna yang cerah. Termasuk baterai dan case lucu.",
        image: "🍭",
        stock: 9,
        artist: "TWICE",
        type: "Lightstick"
    },
    {
        id: 28,
        name: "EXO Lightstick",
        price: 400000,
        category: "accessories",
        description: "Lightstick EXO dengan teknologi LED yang canggih. Termasuk baterai dan manual book.",
        image: "💎",
        stock: 4,
        artist: "EXO",
        type: "Lightstick"
    },
    {
        id: 29,
        name: "BTS Keychain Set",
        price: 120000,
        category: "accessories",
        description: "Set keychain BTS dengan 7 member yang lucu. Material acrylic dan metal, termasuk keyring.",
        image: "🔑",
        stock: 20,
        artist: "BTS",
        type: "Keychain"
    },
    {
        id: 30,
        name: "BLACKPINK Phone Case",
        price: 95000,
        category: "accessories",
        description: "Phone case BLACKPINK dengan desain yang trendy. Compatible iPhone dan Samsung, anti-scratch.",
        image: "📱",
        stock: 15,
        artist: "BLACKPINK",
        type: "Phone Case"
    },
    {
        id: 31,
        name: "TWICE Tumbler",
        price: 85000,
        category: "accessories",
        description: "Tumbler TWICE dengan motif cute. Material stainless steel, kapasitas 500ml, termal.",
        image: "🥤",
        stock: 18,
        artist: "TWICE",
        type: "Tumbler"
    },
    {
        id: 32,
        name: "SEVENTEEN Cap",
        price: 110000,
        category: "accessories",
        description: "Cap SEVENTEEN dengan logo grup. Material cotton, adjustable size, tersedia warna hitam dan putih.",
        image: "🧢",
        stock: 12,
        artist: "SEVENTEEN",
        type: "Cap"
    },
    {
        id: 33,
        name: "BTS Socks Set",
        price: 75000,
        category: "accessories",
        description: "Set kaos kaki BTS dengan motif logo dan nama member. Material cotton, 3 pasang, ukuran 36-42.",
        image: "🧦",
        stock: 25,
        artist: "BTS",
        type: "Socks"
    },
    {
        id: 34,
        name: "BLACKPINK Bag",
        price: 280000,
        category: "accessories",
        description: "Tas BLACKPINK dengan desain exclusive. Material canvas, ukuran medium, termasuk inner pocket.",
        image: "👜",
        stock: 8,
        artist: "BLACKPINK",
        type: "Bag"
    }
];

// State aplikasi
let currentPage = 1;
let currentCategory = 'all';
let cart = [];
let currentProduct = null;
let searchQuery = '';

// DOM Elements
const flipbook = document.getElementById('flipbook');
const currentPageSpan = document.getElementById('currentPage');
const totalPagesSpan = document.getElementById('totalPages');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartModal = document.getElementById('closeCartModal');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCart');
const checkoutBtn = document.getElementById('checkout');
const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const successMessage = document.getElementById('successMessage');
const successText = document.getElementById('successText');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    initializeFlipbook();
    setupEventListeners();
    updateCartDisplay();
    setupMobileMenu();
});

// Setup event listeners
function setupEventListeners() {
    // Navigation
    prevPageBtn.addEventListener('click', () => changePage(-1));
    nextPageBtn.addEventListener('click', () => changePage(1));
    
    // Cart
    cartBtn.addEventListener('click', openCartModal);
    closeCartModal.addEventListener('click', closeCartModal);
    clearCartBtn.addEventListener('click', clearCart);
    checkoutBtn.addEventListener('click', checkout);
    
    // Product modal
    closeProductModal.addEventListener('click', closeProductModal);
    
    // Category filters
    document.querySelectorAll('.catalog-filter').forEach(filter => {
        filter.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            filterProducts(category);
        });
    });
    
    // Footer category links
    document.querySelectorAll('[data-category]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = e.target.dataset.category;
            filterProducts(category);
            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Forms
    document.getElementById('jastipForm').addEventListener('submit', handleJastipSubmit);
    document.getElementById('contactForm').addEventListener('submit', handleContactSubmit);
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) closeCartModal();
        if (e.target === productModal) closeProductModal();
    });
}

// Setup mobile menu
function setupMobileMenu() {
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const navMenu = document.querySelector('.nav-menu');
            navMenu.classList.toggle('active');
        });
    }
}

// Inisialisasi flipbook
function initializeFlipbook() {
    renderFlipbook();
    updatePageInfo();
}

// Render flipbook dengan produk
function renderFlipbook() {
    flipbook.innerHTML = '';
    
    const filteredProducts = currentCategory === 'all' 
        ? products 
        : products.filter(p => p.category === currentCategory);
    
    const productsPerPage = 6;
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        const page = createFlipbookPage(pageNum, filteredProducts, productsPerPage);
        flipbook.appendChild(page);
    }
    
    // Update page info
    totalPagesSpan.textContent = totalPages;
    currentPage = 1;
    updatePageInfo();
    showCurrentPage();
}

// Buat halaman flipbook
function createFlipbookPage(pageNum, products, productsPerPage) {
    const page = document.createElement('div');
    page.className = 'flipbook-page';
    page.dataset.page = pageNum;
    
    const startIndex = (pageNum - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const pageProducts = products.slice(startIndex, endIndex);
    
    const content = document.createElement('div');
    content.className = 'flipbook-page-content';
    
    pageProducts.forEach(product => {
        const productCard = createProductCard(product);
        content.appendChild(productCard);
    });
    
    page.appendChild(content);
    return page;
}

// Buat kartu produk
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.productId = product.id;
    
    card.innerHTML = `
        <div class="product-image">
            ${product.image}
        </div>
        <div class="product-info">
            <div class="product-name">${product.name}</div>
            <div class="product-price">Rp ${formatNumber(product.price)}</div>
            <div class="product-category">${getCategoryLabel(product.category)}</div>
        </div>
    `;
    
    card.addEventListener('click', () => openProductModal(product));
    return card;
}

// Get category label
function getCategoryLabel(category) {
    const labels = {
        'albums': 'Album',
        'photocards': 'Photocard',
        'clothing': 'Pakaian',
        'accessories': 'Aksesoris'
    };
    return labels[category] || category;
}

// Filter produk berdasarkan kategori
function filterProducts(category) {
    currentCategory = category;
    currentPage = 1;
    
    // Update active filter button
    document.querySelectorAll('.catalog-filter').forEach(filter => {
        filter.classList.remove('active');
        if (filter.dataset.category === category) {
            filter.classList.add('active');
        }
    });
    
    renderFlipbook();
}

// Change page
function changePage(direction) {
    const totalPages = parseInt(totalPagesSpan.textContent);
    const newPage = currentPage + direction;
    
    if (newPage >= 1 && newPage <= totalPages) {
        currentPage = newPage;
        updatePageInfo();
        showCurrentPage();
    }
}

// Update page info
function updatePageInfo() {
    currentPageSpan.textContent = currentPage;
    
    // Update button states
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === parseInt(totalPagesSpan.textContent);
}

// Show current page
function showCurrentPage() {
    document.querySelectorAll('.flipbook-page').forEach((page, index) => {
        if (index + 1 === currentPage) {
            page.style.display = 'block';
        } else {
            page.style.display = 'none';
        }
    });
}

// Open product modal
function openProductModal(product) {
    currentProduct = product;
    
    document.getElementById('modalProductTitle').textContent = product.name;
    document.getElementById('modalProductImage').innerHTML = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductDescription').textContent = product.description;
    document.getElementById('modalProductPrice').textContent = `Rp ${formatNumber(product.price)}`;
    document.getElementById('productQty').value = 1;
    
    productModal.classList.add('active');
}

// Close product modal
function closeProductModal() {
    productModal.classList.remove('active');
    currentProduct = null;
}

// Add to cart
function addToCart() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('productQty').value);
    const existingItem = cart.find(item => item.id === currentProduct.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...currentProduct,
            quantity: quantity
        });
    }
    
    updateCartDisplay();
    closeProductModal();
    showSuccessMessage('Produk berhasil ditambahkan ke keranjang!');
}

// Update cart display
function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Keranjang belanja kosong</p>';
    } else {
        cart.forEach(item => {
            const cartItem = createCartItem(item);
            cartItems.appendChild(cartItem);
        });
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `Rp ${formatNumber(total)}`;
}

// Create cart item
function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    
    cartItem.innerHTML = `
        <div class="cart-item-image">
            ${item.image}
        </div>
        <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">Rp ${formatNumber(item.price)}</div>
            <div class="cart-item-quantity">
                Qty: ${item.quantity}
            </div>
        </div>
        <button class="btn btn-secondary" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i>
        </button>
    `;
    
    return cartItem;
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    showSuccessMessage('Produk berhasil dihapus dari keranjang!');
}

// Clear cart
function clearCart() {
    cart = [];
    updateCartDisplay();
    showSuccessMessage('Keranjang berhasil dikosongkan!');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Keranjang belanja kosong!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const message = `Halo! Saya ingin checkout produk berikut:\n\n${cart.map(item => 
        `- ${item.name} (Qty: ${item.quantity}) - Rp ${formatNumber(item.price * item.quantity)}`
    ).join('\n')}\n\nTotal: Rp ${formatNumber(total)}\n\nMohon info cara pembayaran dan pengiriman.`;
    
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    closeCartModal();
}

// Open cart modal
function openCartModal() {
    cartModal.classList.add('active');
}

// Close cart modal
function closeCartModal() {
    cartModal.classList.remove('active');
}

// Handle jastip form submit
function handleJastipSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    const message = `Halo! Saya ingin jastip produk berikut:\n\n` +
        `Link Produk: ${data.productLink}\n` +
        `Nama Produk: ${data.productName}\n` +
        `Nama: ${data.customerName}\n` +
        `WhatsApp: ${data.customerPhone}\n` +
        `Alamat: ${data.customerAddress}\n\n` +
        `Mohon info harga dan estimasi waktu pengiriman.`;
    
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    e.target.reset();
    showSuccessMessage('Permintaan jastip berhasil dikirim!');
}

// Handle contact form submit
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    const message = `Halo! Ada pesan dari:\n\n` +
        `Nama: ${data.contactName}\n` +
        `Email: ${data.contactEmail}\n` +
        `Subjek: ${data.contactSubject}\n` +
        `Pesan: ${data.contactMessage}`;
    
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    e.target.reset();
    showSuccessMessage('Pesan berhasil dikirim!');
}

// Show success message
function showSuccessMessage(message) {
    successText.textContent = message;
    successMessage.classList.add('show');
    
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
}

// Format number to Indonesian currency
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Quantity controls
document.getElementById('decreaseQty').addEventListener('click', () => {
    const qtyInput = document.getElementById('productQty');
    if (qtyInput.value > 1) {
        qtyInput.value = parseInt(qtyInput.value) - 1;
    }
});

document.getElementById('increaseQty').addEventListener('click', () => {
    const qtyInput = document.getElementById('productQty');
    qtyInput.value = parseInt(qtyInput.value) + 1;
});

document.getElementById('addToCart').addEventListener('click', addToCart);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax effect for floating elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-item');
    
    parallaxElements.forEach(element => {
        const speed = element.dataset.speed;
        const yPos = -(scrolled * speed / 10);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Keyboard navigation for flipbook (already handled in enhanced version below)

// Lazy loading untuk gambar (jika ada)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
    // Handle scroll events here
}, 16); // ~60fps

window.addEventListener('scroll', debouncedScrollHandler);

// Add loading states
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
    element.disabled = true;
}

function hideLoading(element, originalText) {
    element.innerHTML = originalText;
    element.disabled = false;
}

// Enhanced form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Add error styling to CSS
const style = document.createElement('style');
style.textContent = `
    .form-group input.error,
    .form-group textarea.error {
        border-color: #e74c3c;
        box-shadow: 0 0 0 2px rgba(231, 76, 60, 0.2);
    }
    
    .form-group input.error::placeholder,
    .form-group textarea.error::placeholder {
        color: #e74c3c;
    }
`;
document.head.appendChild(style);

// Auto-save cart to localStorage
function saveCart() {
    localStorage.setItem('kpopCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('kpopCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

// Load cart on page load
document.addEventListener('DOMContentLoaded', loadCart);

// Save cart whenever it changes
function updateCartDisplay() {
    // Existing updateCartDisplay code...
    saveCart();
}

// Add to cart with auto-save
function addToCart() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('productQty').value);
    const existingItem = cart.find(item => item.id === currentProduct.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...currentProduct,
            quantity: quantity
        });
    }
    
    updateCartDisplay();
    closeProductModal();
    showSuccessMessage('Produk berhasil ditambahkan ke keranjang!');
}

// Enhanced success message with different types
function showSuccessMessage(message, type = 'success') {
    const successMessage = document.getElementById('successMessage');
    const successText = document.getElementById('successText');
    
    // Update colors based on type
    if (type === 'error') {
        successMessage.style.background = '#e74c3c';
    } else if (type === 'warning') {
        successMessage.style.background = '#f39c12';
    } else {
        successMessage.style.background = '#00b894';
    }
    
    successText.textContent = message;
    successMessage.classList.add('show');
    
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
}

// Add search functionality
function addSearchFunctionality() {
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    searchContainer.style.cssText = `
        margin-bottom: 2rem;
        text-align: center;
    `;
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '🔍 Cari produk K-Pop...';
    searchInput.className = 'search-input';
    searchInput.style.cssText = `
        width: 100%;
        max-width: 400px;
        padding: 1rem 1.5rem;
        border: 2px solid var(--border-color);
        border-radius: 25px;
        font-size: 1rem;
        margin-bottom: 1rem;
        background: white;
        box-shadow: var(--shadow);
        transition: var(--transition);
    `;
    
    const filterContainer = document.createElement('div');
    filterContainer.className = 'filter-container';
    filterContainer.style.cssText = `
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
        margin-bottom: 1rem;
    `;
    
    // Artist filter
    const artistFilter = document.createElement('select');
    artistFilter.className = 'filter-select';
    artistFilter.innerHTML = `
        <option value="">Semua Artist</option>
        <option value="BTS">BTS</option>
        <option value="BLACKPINK">BLACKPINK</option>
        <option value="TWICE">TWICE</option>
        <option value="EXO">EXO</option>
        <option value="SEVENTEEN">SEVENTEEN</option>
        <option value="ITZY">ITZY</option>
        <option value="Stray Kids">Stray Kids</option>
        <option value="aespa">aespa</option>
        <option value="ENHYPEN">ENHYPEN</option>
    `;
    artistFilter.style.cssText = `
        padding: 0.5rem 1rem;
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius);
        background: white;
        font-size: 0.9rem;
        cursor: pointer;
    `;
    
    // Price filter
    const priceFilter = document.createElement('select');
    priceFilter.className = 'filter-select';
    priceFilter.innerHTML = `
        <option value="">Semua Harga</option>
        <option value="0-100000">Dibawah Rp 100.000</option>
        <option value="100000-300000">Rp 100.000 - 300.000</option>
        <option value="300000-500000">Rp 300.000 - 500.000</option>
        <option value="500000+">Diatas Rp 500.000</option>
    `;
    priceFilter.style.cssText = `
        padding: 0.5rem 1rem;
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius);
        background: white;
        font-size: 0.9rem;
        cursor: pointer;
    `;
    
    // Stock filter
    const stockFilter = document.createElement('select');
    stockFilter.className = 'filter-select';
    stockFilter.innerHTML = `
        <option value="">Semua Stock</option>
        <option value="in-stock">Tersedia</option>
        <option value="low-stock">Stock Terbatas</option>
        <option value="out-of-stock">Habis</option>
    `;
    stockFilter.style.cssText = `
        padding: 0.5rem 1rem;
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius);
        background: white;
        font-size: 0.9rem;
        cursor: pointer;
    `;
    
    // Clear filters button
    const clearFiltersBtn = document.createElement('button');
    clearFiltersBtn.textContent = '🗑️ Hapus Filter';
    clearFiltersBtn.className = 'btn btn-secondary';
    clearFiltersBtn.style.cssText = `
        padding: 0.5rem 1rem;
        font-size: 0.9rem;
        opacity: 0.8;
    `;
    
    filterContainer.appendChild(artistFilter);
    filterContainer.appendChild(priceFilter);
    filterContainer.appendChild(stockFilter);
    filterContainer.appendChild(clearFiltersBtn);
    
    searchContainer.appendChild(searchInput);
    searchContainer.appendChild(filterContainer);
    
    // Insert search container before catalog nav
    const catalogNav = document.querySelector('.catalog-nav');
    catalogNav.parentNode.insertBefore(searchContainer, catalogNav);
    
    // Search and filter functionality
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedArtist = artistFilter.value;
        const selectedPrice = priceFilter.value;
        const selectedStock = stockFilter.value;
        
        let filteredProducts = products.filter(product => {
            // Search term filter
            const matchesSearch = !searchTerm || 
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm) ||
                (product.artist && product.artist.toLowerCase().includes(searchTerm));
            
            // Artist filter
            const matchesArtist = !selectedArtist || product.artist === selectedArtist;
            
            // Price filter
            let matchesPrice = true;
            if (selectedPrice) {
                const [min, max] = selectedPrice.split('-').map(p => p === '+' ? Infinity : parseInt(p));
                matchesPrice = product.price >= min && (max === Infinity ? true : product.price <= max);
            }
            
            // Stock filter
            let matchesStock = true;
            if (selectedStock) {
                if (selectedStock === 'in-stock') matchesStock = product.stock > 5;
                else if (selectedStock === 'low-stock') matchesStock = product.stock <= 5 && product.stock > 0;
                else if (selectedStock === 'out-of-stock') matchesStock = product.stock === 0;
            }
            
            return matchesSearch && matchesArtist && matchesPrice && matchesStock;
        });
        
        renderFilteredProducts(filteredProducts);
        updateProductCount(filteredProducts.length);
    }
    
    // Event listeners
    searchInput.addEventListener('input', performSearch);
    artistFilter.addEventListener('change', performSearch);
    priceFilter.addEventListener('change', performSearch);
    stockFilter.addEventListener('change', performSearch);
    
    clearFiltersBtn.addEventListener('click', () => {
        searchInput.value = '';
        artistFilter.value = '';
        priceFilter.value = '';
        stockFilter.value = '';
        performSearch();
    });
    
    // Search input focus effects
    searchInput.addEventListener('focus', () => {
        searchInput.style.borderColor = 'var(--primary-color)';
        searchInput.style.boxShadow = '0 0 0 3px rgba(255, 107, 157, 0.1)';
    });
    
    searchInput.addEventListener('blur', () => {
        searchInput.style.borderColor = 'var(--border-color)';
        searchInput.style.boxShadow = 'var(--shadow)';
    });
    
    // Keyboard shortcuts
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            performSearch();
            searchInput.blur();
        }
    });
}

// Render filtered products with enhanced display
function renderFilteredProducts(filteredProducts) {
    flipbook.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        flipbook.innerHTML = `
            <div style="text-align: center; padding: 4rem 2rem; color: var(--text-secondary);">
                <i class="fas fa-search" style="font-size: 4rem; margin-bottom: 1.5rem; opacity: 0.3;"></i>
                <h3 style="margin-bottom: 1rem; color: var(--text-primary);">Tidak ada produk ditemukan</h3>
                <p style="margin-bottom: 1.5rem;">Coba kata kunci lain atau ubah filter pencarian</p>
                <button class="btn btn-primary" onclick="clearAllFilters()">
                    <i class="fas fa-refresh"></i> Reset Filter
                </button>
            </div>
        `;
        return;
    }
    
    const productsPerPage = 6;
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        const page = createFlipbookPage(pageNum, filteredProducts, productsPerPage);
        flipbook.appendChild(page);
    }
    
    totalPagesSpan.textContent = totalPages;
    currentPage = 1;
    updatePageInfo();
    showCurrentPage();
}

// Clear all filters function
function clearAllFilters() {
    const searchInput = document.querySelector('.search-input');
    const artistFilter = document.querySelector('.filter-select:nth-child(1)');
    const priceFilter = document.querySelector('.filter-select:nth-child(2)');
    const stockFilter = document.querySelector('.filter-select:nth-child(3)');
    
    if (searchInput) searchInput.value = '';
    if (artistFilter) artistFilter.value = '';
    if (priceFilter) priceFilter.value = '';
    if (stockFilter) stockFilter.value = '';
    
    renderFlipbook();
    updateProductCount(products.length);
}

// Update product count display
function updateProductCount(count) {
    const countDisplay = document.querySelector('.product-count');
    if (countDisplay) {
        countDisplay.textContent = `Menampilkan ${count} produk`;
    }
}

// Enhanced product card with more details
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.productId = product.id;
    
    // Stock status indicator
    let stockStatus = '';
    let stockClass = '';
    if (product.stock === 0) {
        stockStatus = '<span class="stock-badge out-of-stock">Habis</span>';
        stockClass = 'out-of-stock';
    } else if (product.stock <= 5) {
        stockStatus = '<span class="stock-badge low-stock">Stock Terbatas</span>';
        stockClass = 'low-stock';
    } else {
        stockStatus = '<span class="stock-badge in-stock">Tersedia</span>';
        stockClass = 'in-stock';
    }
    
    // Artist info
    const artistInfo = product.artist ? `<div class="product-artist">${product.artist}</div>` : '';
    
    card.innerHTML = `
        <div class="product-image ${stockClass}">
            ${product.image}
            ${stockStatus}
        </div>
        <div class="product-info">
            <div class="product-name">${product.name}</div>
            ${artistInfo}
            <div class="product-price">Rp ${formatNumber(product.price)}</div>
            <div class="product-category">${getCategoryLabel(product.category)}</div>
            <div class="product-stock">Stock: ${product.stock}</div>
        </div>
    `;
    
    // Add hover effects
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
        card.style.boxShadow = 'var(--shadow-lg)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = 'var(--shadow)';
    });
    
    card.addEventListener('click', () => openProductModal(product));
    return card;
}

// Enhanced product modal with more details
function openProductModal(product) {
    currentProduct = product;
    
    document.getElementById('modalProductTitle').textContent = product.name;
    document.getElementById('modalProductImage').innerHTML = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductDescription').textContent = product.description;
    document.getElementById('modalProductPrice').textContent = `Rp ${formatNumber(product.price)}`;
    document.getElementById('productQty').value = 1;
    
    // Add additional product details
    const modalDetails = document.getElementById('modalProductDetails') || createModalDetails();
    modalDetails.innerHTML = `
        <div class="product-detail-item">
            <strong>Artist:</strong> ${product.artist || 'N/A'}
        </div>
        <div class="product-detail-item">
            <strong>Kategori:</strong> ${getCategoryLabel(product.category)}
        </div>
        <div class="product-detail-item">
            <strong>Stock:</strong> <span class="${product.stock === 0 ? 'out-of-stock' : product.stock <= 5 ? 'low-stock' : 'in-stock'}">${product.stock}</span>
        </div>
        ${product.releaseYear ? `<div class="product-detail-item"><strong>Tahun Rilis:</strong> ${product.releaseYear}</div>` : ''}
        ${product.member ? `<div class="product-detail-item"><strong>Member:</strong> ${product.member}</div>` : ''}
        ${product.sizes ? `<div class="product-detail-item"><strong>Ukuran:</strong> ${product.sizes.join(', ')}</div>` : ''}
        ${product.type ? `<div class="product-detail-item"><strong>Tipe:</strong> ${product.type}</div>` : ''}
    `;
    
    productModal.classList.add('active');
}

// Create modal details container if it doesn't exist
function createModalDetails() {
    const detailsContainer = document.createElement('div');
    detailsContainer.id = 'modalProductDetails';
    detailsContainer.className = 'product-details';
    detailsContainer.style.cssText = `
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border-color);
    `;
    
    const modalContent = document.querySelector('.modal-content');
    modalContent.appendChild(detailsContainer);
    
    return detailsContainer;
}

// Enhanced cart item with more details
function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    
    cartItem.innerHTML = `
        <div class="cart-item-image">
            ${item.image}
        </div>
        <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-artist">${item.artist || ''}</div>
            <div class="cart-item-price">Rp ${formatNumber(item.price)}</div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
        <div class="cart-item-total">
            Rp ${formatNumber(item.price * item.quantity)}
        </div>
        <button class="btn btn-secondary btn-remove" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i>
        </button>
    `;
    
    return cartItem;
}

// Update quantity function
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const newQuantity = item.quantity + change;
        if (newQuantity > 0) {
            item.quantity = newQuantity;
        } else {
            removeFromCart(productId);
            return;
        }
        updateCartDisplay();
    }
}

// Enhanced checkout with better formatting
function checkout() {
    if (cart.length === 0) {
        showSuccessMessage('Keranjang belanja kosong!', 'warning');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const message = `🛒 *CHECKOUT PRODUK K-POP* 🛒\n\n` +
        cart.map((item, index) => 
            `${index + 1}. *${item.name}*\n` +
            `   Artist: ${item.artist || 'N/A'}\n` +
            `   Qty: ${item.quantity}\n` +
            `   Harga: Rp ${formatNumber(item.price)}\n` +
            `   Subtotal: Rp ${formatNumber(item.price * item.quantity)}`
        ).join('\n\n') +
        `\n\n💰 *TOTAL: Rp ${formatNumber(total)}* 💰\n\n` +
        `Mohon info cara pembayaran dan pengiriman. Terima kasih! 🎵✨`;
    
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    closeCartModal();
    showSuccessMessage('Checkout berhasil! Redirect ke WhatsApp...', 'success');
}

// Enhanced jastip form with better formatting
function handleJastipSubmit(e) {
    e.preventDefault();
    
    if (!validateForm(e.target)) {
        showSuccessMessage('Mohon lengkapi semua field yang diperlukan!', 'error');
        return;
    }
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    const message = `🛍️ *JASTIP PRODUK K-POP* 🛍️\n\n` +
        `*Link Produk:* ${data.productLink}\n` +
        `*Nama Produk:* ${data.productName}\n\n` +
        `*Data Customer:*\n` +
        `Nama: ${data.customerName}\n` +
        `WhatsApp: ${data.customerPhone}\n` +
        `Alamat: ${data.customerAddress}\n\n` +
        `Mohon info harga dan estimasi waktu pengiriman. Terima kasih! 🎵✨`;
    
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    e.target.reset();
    showSuccessMessage('Permintaan jastip berhasil dikirim! Redirect ke WhatsApp...', 'success');
}

// Enhanced contact form with better formatting
function handleContactSubmit(e) {
    e.preventDefault();
    
    if (!validateForm(e.target)) {
        showSuccessMessage('Mohon lengkapi semua field yang diperlukan!', 'error');
        return;
    }
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    const message = `📧 *PESAN KONTAK* 📧\n\n` +
        `*Data Pengirim:*\n` +
        `Nama: ${data.contactName}\n` +
        `Email: ${data.contactEmail}\n` +
        `Subjek: ${data.contactSubject}\n\n` +
        `*Pesan:*\n${data.contactMessage}\n\n` +
        `Terima kasih telah menghubungi kami! 🎵✨`;
    
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    e.target.reset();
    showSuccessMessage('Pesan berhasil dikirim! Redirect ke WhatsApp...', 'success');
}

// Initialize search functionality
document.addEventListener('DOMContentLoaded', addSearchFunctionality);

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K untuk search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // Escape untuk tutup modal
    if (e.key === 'Escape') {
        if (cartModal.classList.contains('active')) {
            closeCartModal();
        }
        if (productModal.classList.contains('active')) {
            closeProductModal();
        }
    }
    
    // Arrow keys untuk navigasi flipbook
    if (e.key === 'ArrowLeft') {
        changePage(-1);
    } else if (e.key === 'ArrowRight') {
        changePage(1);
    }
});

// Add product count display
function addProductCount() {
    const countDisplay = document.createElement('div');
    countDisplay.className = 'product-count';
    countDisplay.style.cssText = `
        text-align: center;
        margin-bottom: 2rem;
        color: var(--text-secondary);
        font-weight: 500;
        font-size: 1.1rem;
    `;
    
    function updateCount() {
        const filteredProducts = currentCategory === 'all' 
            ? products 
            : products.filter(p => p.category === currentCategory);
        countDisplay.textContent = `Menampilkan ${filteredProducts.length} produk K-Pop`;
    }
    
    updateCount();
    
    // Insert after section subtitle
    const subtitle = document.querySelector('.catalog .section-subtitle');
    if (subtitle) {
        subtitle.parentNode.insertBefore(countDisplay, subtitle.nextSibling);
    }
    
    // Update count when filtering
    const originalFilterProducts = filterProducts;
    filterProducts = function(category) {
        originalFilterProducts(category);
        updateCount();
    };
}

// Initialize product count
document.addEventListener('DOMContentLoaded', addProductCount);

// Add "Back to Top" button
function addBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: var(--shadow-lg);
        transition: var(--transition);
        opacity: 0;
        visibility: hidden;
        z-index: 1000;
    `;
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(backToTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Hover effects
    backToTopBtn.addEventListener('mouseenter', () => {
        backToTopBtn.style.transform = 'translateY(-3px)';
        backToTopBtn.style.background = 'var(--secondary-color)';
    });
    
    backToTopBtn.addEventListener('mouseleave', () => {
        backToTopBtn.style.transform = 'translateY(0)';
        backToTopBtn.style.background = 'var(--primary-color)';
    });
}

// Initialize back to top button
document.addEventListener('DOMContentLoaded', addBackToTopButton);

// Enhanced localStorage integration
function saveCart() {
    localStorage.setItem('kpopCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('kpopCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCartDisplay();
        } catch (error) {
            console.error('Error loading cart from localStorage:', error);
            cart = [];
        }
    }
}

// Load cart on page load
document.addEventListener('DOMContentLoaded', loadCart);

// Enhanced success message with different types
function showSuccessMessage(message, type = 'success') {
    const successMessage = document.getElementById('successMessage');
    const successText = document.getElementById('successText');
    
    if (!successMessage || !successText) return;
    
    // Update colors based on type
    if (type === 'error') {
        successMessage.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
    } else if (type === 'warning') {
        successMessage.style.background = 'linear-gradient(135deg, #f39c12, #e17055)';
    } else {
        successMessage.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
    }
    
    successText.textContent = message;
    successMessage.classList.add('show');
    
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 4000);
}

// Enhanced form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Enhanced mobile menu
function setupMobileMenu() {
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const navMenu = document.querySelector('.nav-menu');
            navMenu.classList.toggle('active');
            
            // Toggle icon
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
        
        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                const navMenu = document.querySelector('.nav-menu');
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.className = 'fas fa-bars';
            });
        });
    }
}

// Enhanced touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next page
            changePage(1);
        } else {
            // Swipe right - previous page
            changePage(-1);
        }
    }
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .step, .contact-item, .product-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Parallax effect for floating elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-item');
    
    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(scrolled * speed / 10);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Quantity controls
document.getElementById('decreaseQty').addEventListener('click', () => {
    const qtyInput = document.getElementById('productQty');
    if (qtyInput.value > 1) {
        qtyInput.value = parseInt(qtyInput.value) - 1;
    }
});

document.getElementById('increaseQty').addEventListener('click', () => {
    const qtyInput = document.getElementById('productQty');
    qtyInput.value = parseInt(qtyInput.value) + 1;
});

document.getElementById('addToCart').addEventListener('click', addToCart);

// Add error styling to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .form-group input.error,
    .form-group textarea.error {
        border-color: #e74c3c;
        box-shadow: 0 0 0 2px rgba(231, 76, 60, 0.2);
    }
    
    .form-group input.error::placeholder,
    .form-group textarea.error::placeholder {
        color: #e74c3c;
    }
    
    .qty-btn {
        width: 30px;
        height: 30px;
        border: 1px solid var(--border-color);
        background: white;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        transition: all 0.3s ease;
    }
    
    .qty-btn:hover {
        background: var(--primary-color);
        color: white;
        border-color: var(--primary-color);
        transform: scale(1.1);
    }
`;
document.head.appendChild(style);
