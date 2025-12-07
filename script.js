// ===== DADOS DOS PRODUTOS =====
const products = [
    {
        id: 1,
        name: "Vidro Temperado Transparente 8mm",
        category: "temperado",
        price: 180.00,
        image: "images/vidro-temperado-transparente.svg",
        description: "Vidro temperado de alta qualidade, ideal para janelas e portas. Oferece maior resistência e segurança.",
        specs: [
            "Espessura: 8mm",
            "Tamanho: 100x100cm",
            "Resistente a impactos",
            "Certificado de segurança"
        ],
        rating: 4.8,
        reviews: 156
    },
    {
        id: 2,
        name: "Vidro Comum Transparente 3mm",
        category: "comum",
        price: 45.00,
        image: "images/vidro-comum-transparente.svg",
        description: "Vidro comum transparente para uso geral. Ótimo custo-benefício para aplicações diversas.",
        specs: [
            "Espessura: 3mm",
            "Transparência total",
            "Fácil instalação",
            "Versátil"
        ],
        rating: 4.3,
        reviews: 89
    },
    {
        id: 3,
        name: "Vidro Laminado Protetor 6mm",
        category: "laminado",
        price: 220.00,
        image: "images/vidro-laminado.svg",
        description: "Vidro laminado com proteção contra raios UV e som. Seguro e durável para ambientes externos.",
        specs: [
            "Espessura: 6mm",
            "Proteção UV",
            "Isolamento acústico",
            "Anti-quebra"
        ],
        rating: 4.7,
        reviews: 203
    },
    {
        id: 4,
        name: "Espelho Comum 5mm",
        category: "espelho",
        price: 85.00,
        image: "images/espelho-comum.svg",
        description: "Espelho tradicional de qualidade superior. Ideal para banheiros, quartos e decoração.",
        specs: [
            "Espessura: 5mm",
            "Reflexão nítida",
            "Acabamento padrão",
            "Versátil"
        ],
        rating: 4.5,
        reviews: 127
    },
    {
        id: 5,
        name: "Vidro Decorativo Fumê 4mm",
        category: "decorativo",
        price: 95.00,
        image: "images/vidro-decorativo-fume.svg",
        description: "Vidro fumê para decoração e privacidade. Reduz a claridade mantendo elegância visual.",
        specs: [
            "Espessura: 4mm",
            "Cor fumê",
            "Estilo moderno",
            "Privacidade aumentada"
        ],
        rating: 4.6,
        reviews: 98
    },
    {
        id: 6,
        name: "Vidro Temperado Fumê 10mm",
        category: "temperado",
        price: 280.00,
        image: "images/vidro-temperado-fume.svg",
        description: "Vidro temperado fumê premium. Combina segurança com estética moderna.",
        specs: [
            "Espessura: 10mm",
            "Temperado",
            "Cor fumê",
            "Ultra resistente"
        ],
        rating: 4.9,
        reviews: 134
    },
    {
        id: 7,
        name: "Vidro Laminado Colorido 8mm",
        category: "laminado",
        price: 320.00,
        image: "images/vidro-laminado-colorido.svg",
        description: "Vidro laminado colorido para ambientes criativos. Oferece segurança e design diferenciado.",
        specs: [
            "Espessura: 8mm",
            "Cores variadas",
            "Laminado seguro",
            "Design exclusivo"
        ],
        rating: 4.4,
        reviews: 76
    },
    {
        id: 8,
        name: "Espelho Fumê 6mm",
        category: "espelho",
        price: 120.00,
        image: "images/espelho-fume.svg",
        description: "Espelho fumê sofisticado. Perfeito para criar ambientes elegantes e modernos.",
        specs: [
            "Espessura: 6mm",
            "Cor fumê",
            "Reflexão elegante",
            "Design moderno"
        ],
        rating: 4.7,
        reviews: 145
    },
    {
        id: 9,
        name: "Vidro Comum Fumê 4mm",
        category: "comum",
        price: 58.00,
        image: "images/vidro-comum-fume.svg",
        description: "Vidro comum fumê econômico. Ótima opção para privacidade a preço acessível.",
        specs: [
            "Espessura: 4mm",
            "Cor fumê",
            "Econômico",
            "Bom custo-benefício"
        ],
        rating: 4.2,
        reviews: 112
    },
    {
        id: 10,
        name: "Vidro Temperado com Proteção Solar",
        category: "temperado",
        price: 350.00,
        image: "images/vidro-temperado-solar.svg",
        description: "Vidro temperado com filtro solar avançado. Reduz calor e protege contra raios UV.",
        specs: [
            "Espessura: 12mm",
            "Filtro solar",
            "Reduz calor em 80%",
            "Certificado"
        ],
        rating: 4.9,
        reviews: 189
    },
    {
        id: 11,
        name: "Vidro Decorativo Espelhado Prata",
        category: "decorativo",
        price: 150.00,
        image: "images/vidro-decorativo-espelhado.svg",
        description: "Vidro decorativo com acabamento espelhado em prata. Traz luxo e sofisticação.",
        specs: [
            "Espessura: 5mm",
            "Acabamento prata",
            "Reflexivo",
            "Premium"
        ],
        rating: 4.8,
        reviews: 167
    },
    {
        id: 12,
        name: "Vidro Laminado Transparente 10mm",
        category: "laminado",
        price: 420.00,
        image: "images/vidro-laminado-espesso.svg",
        description: "Vidro laminado espesso e resistente. Segurança máxima para fachadas e estruturas.",
        specs: [
            "Espessura: 10mm",
            "Laminado duplo",
            "Máxima resistência",
            "Certificação internacional"
        ],
        rating: 4.9,
        reviews: 201
    }
];

let cart = [];
let currentProduct = null;
let currentQty = 1;

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    // Apenas executar no index.html onde existe products-grid e cart-btn
    if (document.getElementById('products-grid') && document.getElementById('cart-btn')) {
        renderProducts(products);
        setupEventListeners();
    }
});

function setupEventListeners() {
    const cartBtn = document.getElementById('cart-btn');
    const chatBtn = document.getElementById('chat-btn');
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const chatInput = document.getElementById('chat-input');
    
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (chatBtn) chatBtn.addEventListener('click', openChat);
    if (searchInput) searchInput.addEventListener('input', filterProducts);
    if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
    if (priceFilter) priceFilter.addEventListener('change', filterProducts);
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendMessage();
        });
    }
}

// ===== RENDERIZAR PRODUTOS =====
function renderProducts(productsToRender) {
    const grid = document.getElementById('products-grid');
    
    if (productsToRender.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #666;">Nenhum produto encontrado</div>';
        return;
    }

    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-card-body">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <i class="fas fa-star"></i>
                    <span>${product.rating} (${product.reviews} avaliações)</span>
                </div>
                <div class="product-price">R$ ${product.price.toFixed(2)}</div>
                <div class="product-card-actions">
                    <button class="btn-add-cart" onclick="quickAddToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Carrinho
                    </button>
                    <button class="btn-details" onclick="openProductModal(${product.id})">
                        <i class="fas fa-info-circle"></i> Detalhes
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const categories = {
        'comum': 'Vidro Comum',
        'temperado': 'Temperado',
        'laminado': 'Laminado',
        'espelho': 'Espelho',
        'decorativo': 'Decorativo'
    };
    return categories[category] || category;
}

// ===== FILTROS =====
function filterProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const priceRange = document.getElementById('price-filter').value;

    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                            product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || product.category === category;
        
        let matchesPrice = true;
        if (priceRange === '0-100') matchesPrice = product.price <= 100;
        else if (priceRange === '100-500') matchesPrice = product.price >= 100 && product.price <= 500;
        else if (priceRange === '500-1000') matchesPrice = product.price >= 500 && product.price <= 1000;
        else if (priceRange === '1000+') matchesPrice = product.price >= 1000;

        return matchesSearch && matchesCategory && matchesPrice;
    });

    renderProducts(filtered);
}

// ===== CARRINHO =====
function quickAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCartCount();
    showNotification(`${product.name} adicionado ao carrinho!`);
}

function openCart() {
    const modal = document.getElementById('cart-modal');
    modal.classList.add('active');
    renderCart();
}

function closeCart() {
    document.getElementById('cart-modal').classList.remove('active');
}

function renderCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Seu carrinho está vazio</p>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">Adicione produtos para começar!</p>
            </div>
        `;
        document.getElementById('subtotal').textContent = 'R$ 0,00';
        document.getElementById('shipping').textContent = 'R$ 0,00';
        document.getElementById('total').textContent = 'R$ 0,00';
        return;
    }

    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image"><img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;"></div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button onclick="updateCartQty(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="btn-remove" onclick="removeFromCart(${item.id})">Remover</button>
        </div>
    `).join('');

    updateCartTotals();
}

function updateCartQty(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            renderCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
    showNotification('Produto removido do carrinho');
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? Math.min(subtotal * 0.1, 50) : 0;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `R$ ${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `R$ ${total.toFixed(2)}`;
}

function requestQuote() {
    if (cart.length === 0) {
        alert('Adicione produtos ao carrinho para solicitar orçamento!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const items = cart.map(item => `${item.name} (x${item.quantity})`).join(', ');
    
    const message = `Olá! Gostaria de solicitar um orçamento para: ${items}. Total aproximado: R$ ${total.toFixed(2)}`;
    alert(`Orçamento solicitado!\n\n${message}\n\nEntre em contato conosco para mais informações.`);
    
    cart = [];
    updateCartCount();
    closeCart();
}

// ===== MODAL DE DETALHES =====
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentProduct = product;
    currentQty = 1;

    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-price').textContent = `R$ ${product.price.toFixed(2)}`;
    document.getElementById('modal-product-description').textContent = product.description;
    document.getElementById('modal-product-image').src = product.image;
    document.getElementById('product-qty').value = 1;

    const specsList = document.getElementById('modal-product-specs');
    specsList.innerHTML = product.specs.map(spec => `<li>${spec}</li>`).join('');

    document.getElementById('product-modal').classList.add('active');
}

function closeProductModal() {
    document.getElementById('product-modal').classList.remove('active');
}

function increaseQty() {
    const input = document.getElementById('product-qty');
    input.value = parseInt(input.value) + 1;
}

function decreaseQty() {
    const input = document.getElementById('product-qty');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function addToCart() {
    if (!currentProduct) return;
    
    const qty = parseInt(document.getElementById('product-qty').value);
    const existingItem = cart.find(item => item.id === currentProduct.id);
    
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({...currentProduct, quantity: qty});
    }

    updateCartCount();
    closeProductModal();
    showNotification(`${qty}x ${currentProduct.name} adicionado ao carrinho!`);
}

// ===== CHAT =====
const vendorResponses = [
    "Ótimo! Como posso ajudá-lo com esse produto?",
    "Você tem dúvidas sobre as dimensões ou especificações?",
    "Posso fornecer um orçamento personalizado para você!",
    "Temos promoções especiais para compras em grande quantidade.",
    "Entrega disponível para toda a região. Qual é seu endereço?",
    "Nossos produtos têm garantia de qualidade por 2 anos.",
    "Posso agendar uma visita para você conhecer nossos vidros presencialmente?",
    "Aceitamos várias formas de pagamento. Qual é sua preferência?",
    "Obrigado pelo interesse! Estou aqui para ajudar no que precisar.",
    "Posso enviar fotos de instalações anteriores para você ver a qualidade?"
];

function openChat() {
    document.getElementById('chat-modal').classList.add('active');
    document.getElementById('chat-input').focus();
}

function closeChat() {
    document.getElementById('chat-modal').classList.remove('active');
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;

    const chatMessages = document.getElementById('chat-messages');
    
    // Adicionar mensagem do usuário
    chatMessages.innerHTML += `<div class="chat-message user"><p>${message}</p></div>`;
    input.value = '';

    // Simular resposta do vendedor
    setTimeout(() => {
        const randomResponse = vendorResponses[Math.floor(Math.random() * vendorResponses.length)];
        chatMessages.innerHTML += `<div class="chat-message vendor"><p>${randomResponse}</p></div>`;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ===== NOTIFICAÇÕES =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 102, 204, 0.3);
        animation: slideInRight 0.3s ease;
        z-index: 1000;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Adicionar animações CSS para notificações
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== FECHAR MODAIS AO CLICAR FORA =====
window.addEventListener('click', function(e) {
    const cartModal = document.getElementById('cart-modal');
    const chatModal = document.getElementById('chat-modal');
    const productModal = document.getElementById('product-modal');

    if (e.target === cartModal) closeCart();
    if (e.target === chatModal) closeChat();
    if (e.target === productModal) closeProductModal();
});

// ===== TECLA ESC PARA FECHAR MODAIS =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCart();
        closeChat();
        closeProductModal();
    }
});
