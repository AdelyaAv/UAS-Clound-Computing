// --- DATA PRODUK ---
const productsData = [
    { id: 1, name: "Adidas Spezial", category: "pria", price: 1900000, stock: 15, image: "img/sepatu2.jpeg", desc: "Sneaker casual yang cocok untuk kegiatan sehari-hari. Bahan breathability tinggi." },
    { id: 2, name: "Adidas Gazelle", category: "pria", price: 1800000, stock: 8, image: "img/sepatu3.jpeg", desc: "Loafer dengan desain elegan, cocok untuk acara formal maupun semi-formal." },
    { id: 3, name: "Adidas Spezial", category: "wanita", price: 1700000, stock: 20, image: "img/sepatu5.jpeg", desc: "Sepatu lari dengan teknologi air-cushion untuk kenyamanan maksimal." },
    { id: 4, name: "Adidas Handball Spezial", category: "wanita", price: 1900000, stock: 10, image: "img/sepatu6.jpeg", desc: "Flat shoes simpel dan ringan, wajib punya untuk wanita aktif." },
    { id: 5, name: "Adidas Samba", category: "anak", price: 1100000, stock: 25, image: "img/sepatu8.jpeg", desc: "Sepatu anak dengan desain lucu dan sol anti-slip." },
    { id: 6, name: "Adidas Handball Spezial", category: "wanita", price: 1300000, stock: 5, image: "img/sepatu7.jpeg", desc: "Boots setinggi lutut yang modis dan tahan lama." },
    { id: 7, name: "Adidas Handball Spezial", category: "pria", price: 1900000, stock: 30, image: "img/sepatu10.jpeg", desc: "Gampang dipakai, model simpel tapi menarik perhatian." },
    { id: 8, name: "Adidas Superstar", category: "anak", price: 1200000, stock: 12, image: "img/sepatu9.jpeg", desc: "Sepatu balita yang bisa menyala, membuat anak semangat berjalan." }
];

// --- STATE APLIKASI ---
const app = {
    cart: [],
    currentFilter: 'all',
    currentProduct: null,

    // Inisialisasi
    init: function() {
        this.renderProducts(productsData);
        this.updateCartCount();
    },

    // Navigasi Halaman
    navigate: function(pageId) {
        // Sembunyikan semua section
        document.querySelectorAll('.page-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Tampilkan section target
        document.getElementById(pageId).classList.add('active');
        
        // Update navigasi aktif
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            // Logika sederhana untuk highlight menu (opsional)
        });

        // Scroll ke atas
        window.scrollTo(0, 0);

        // Tutup menu mobile jika terbuka
        document.getElementById('navLinks').classList.remove('active');

        // Jika masuk halaman keranjang, render ulang
        if(pageId === 'cart') this.renderCart();
    },

    // Toggle Menu Mobile
    toggleMenu: function() {
        document.getElementById('navLinks').classList.toggle('active');
    },

    // Render Produk ke Grid
    renderProducts: function(data) {
        const grid = document.getElementById('productGrid');
        grid.innerHTML = '';

        if (data.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Produk tidak ditemukan.</p>';
            return;
        }

        data.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img" onclick="app.showDetail(${product.id})">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <span class="product-cat">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <span class="product-price">Rp ${product.price.toLocaleString('id-ID')}</span>
                    <div class="card-actions">
                        <button class="btn" style="width:100%; font-size:0.8rem;" onclick="app.showDetail(${product.id})">Lihat Detail</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    // Filter Kategori
    filterCategory: function(category) {
        this.currentFilter = category;
        
        // Update tombol aktif
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');

        // Filter data
        if (category === 'all') {
            this.renderProducts(productsData);
        } else {
            const filtered = productsData.filter(p => p.category === category);
            this.renderProducts(filtered);
        }
        
        // Reset pencarian
        document.getElementById('searchInput').value = '';
    },

    // Pencarian
    searchProduct: function() {
        const keyword = document.getElementById('searchInput').value.toLowerCase();
        
        // Filter berdasarkan keyword DAN kategori yang sedang aktif
        let filtered = productsData.filter(p => p.name.toLowerCase().includes(keyword));
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(p => p.category === this.currentFilter);
        }
        
        this.renderProducts(filtered);
    },

    // Sort Harga
    sortPrice: function() {
        const sortType = document.getElementById('priceFilter').value;
        let items = [...document.querySelectorAll('.product-card')]; // Clone node list (tidak mengubah data asli, hanya visual DOM)
        
        // Cara yang lebih benar adalah mengurutkan data array, lalu render ulang
        let dataToRender = (this.currentFilter === 'all') 
            ? [...productsData] 
            : productsData.filter(p => p.category === this.currentFilter);

        if (sortType === 'low') {
            dataToRender.sort((a, b) => a.price - b.price);
        } else if (sortType === 'high') {
            dataToRender.sort((a, b) => b.price - a.price);
        }

        this.renderProducts(dataToRender);
    },

    // Tampilkan Detail Produk
    showDetail: function(id) {
        const product = productsData.find(p => p.id === id);
        this.currentProduct = product;

        const detailContainer = document.getElementById('productDetailContent');
        detailContainer.innerHTML = `
            <div class="detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="detail-info">
                <h2>${product.name}</h2>
                <div class="detail-price">Rp ${product.price.toLocaleString('id-ID')}</div>
                <p class="detail-desc">${product.desc}</p>
                
                <div class="stock-status ${product.stock > 0 ? 'in-stock' : 'out-stock'}">
                    <i class="fas ${product.stock > 0 ? 'fa-check' : 'fa-times'}"></i> 
                    ${product.stock > 0 ? `Tersedia (${product.stock} stok)` : 'Stok Habis'}
                </div>

                <div class="size-selector">
                    <label>Pilih Ukuran:</label>
                    <div class="size-options">
                        <div class="size-btn" onclick="app.selectSize(this, 38)">38</div>
                        <div class="size-btn" onclick="app.selectSize(this, 39)">39</div>
                        <div class="size-btn" onclick="app.selectSize(this, 40)">40</div>
                        <div class="size-btn" onclick="app.selectSize(this, 41)">41</div>
                        <div class="size-btn" onclick="app.selectSize(this, 42)">42</div>
                        <div class="size-btn" onclick="app.selectSize(this, 43)">43</div>
                    </div>
                    <p id="sizeError" style="color:red; font-size:0.8rem; margin-top:5px; display:none;">Silakan pilih ukuran.</p>
                </div>

                <button class="btn" style="width:100%" onclick="app.addToCartFromDetail()">
                    <i class="fas fa-cart-plus"></i> Tambah ke Keranjang
                </button>
            </div>
        `;

        this.navigate('product-detail');
    },

    selectedSize: null,
    selectSize: function(el, size) {
        document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('selected'));
        el.classList.add('selected');
        this.selectedSize = size;
        document.getElementById('sizeError').style.display = 'none';
    },

    // Tambah ke Keranjang dari Halaman Detail
    addToCartFromDetail: function() {
        if (!this.selectedSize) {
            document.getElementById('sizeError').style.display = 'block';
            return;
        }

        const item = {
            ...this.currentProduct,
            cartId: Date.now(), // ID unik untuk item di keranjang (jika beli 2 pasang ukuran beda)
            size: this.selectedSize,
            qty: 1
        };

        this.cart.push(item);
        this.updateCartCount();
        this.showToast("Produk berhasil ditambahkan!");
    },

    // Update Badge Keranjang
    updateCartCount: function() {
        document.getElementById('cartCount').innerText = this.cart.length;
    },

    // Render Halaman Keranjang
    renderCart: function() {
        const cartContainer = document.getElementById('cartContent');
        
        if (this.cart.length === 0) {
            cartContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 50px;">
                    <i class="fas fa-shopping-basket" style="font-size: 3rem; color: #ddd; margin-bottom: 20px;"></i>
                    <h3>Keranjang Kosong</h3>
                    <p>Ayo mulai belanja sepatu impianmu!</p>
                    <button class="btn" onclick="app.navigate('products')" style="margin-top: 20px;">Ke Produk</button>
                </div>
            `;
            return;
        }

        let total = 0;
        let itemsHtml = '';

        this.cart.forEach((item, index) => {
            total += item.price * item.qty;
            itemsHtml += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details" style="flex-grow:1;">
                        <h4>${item.name}</h4>
                        <div style="font-size:0.9rem; color:#666;">Ukuran: ${item.size}</div>
                        <div class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</div>
                        <div class="cart-controls">
                            <button class="qty-btn" onclick="app.changeQty(${index}, -1)">-</button>
                            <span>${item.qty}</span>
                            <button class="qty-btn" onclick="app.changeQty(${index}, 1)">+</button>
                            <button class="qty-btn" style="color:red; margin-left:10px;" onclick="app.removeFromCart(${index})"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                </div>
            `;
        });

        cartContainer.innerHTML = `
            <div class="cart-items">
                ${itemsHtml}
            </div>
            <div class="cart-summary">
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>Rp ${total.toLocaleString('id-ID')}</span>
                </div>
                <div class="summary-row">
                    <span>Pajak (0%)</span>
                    <span>Rp 0</span>
                </div>
                <div class="summary-row total-row">
                    <span>Total</span>
                    <span>Rp ${total.toLocaleString('id-ID')}</span>
                </div>
                <button class="btn" style="width:100%; margin-top:20px;" onclick="app.goToCheckout(${total})">Checkout</button>
            </div>
        `;
    },

    // Ubah Quantity di Keranjang
    changeQty: function(index, change) {
        if (this.cart[index].qty + change > 0) {
            this.cart[index].qty += change;
        } else {
            // Jika qty 0, konfirmasi hapus (opsional, disini langsung hapus)
            this.cart.splice(index, 1);
        }
        this.updateCartCount();
        this.renderCart();
    },

    // Hapus Item
    removeFromCart: function(index) {
        this.cart.splice(index, 1);
        this.updateCartCount();
        this.renderCart();
    },

    // Pindah ke Checkout
    goToCheckout: function(total) {
        document.getElementById('checkoutTotal').innerText = 'Rp ' + total.toLocaleString('id-ID');
        this.navigate('checkout');
    },

    // Proses Checkout (Integrasi WhatsApp)
    processCheckout: function(e) {
        e.preventDefault();
        
        if (this.cart.length === 0) {
            this.showToast("Keranjang kosong!");
            return;
        }

        const name = document.getElementById('custName').value;
        const phone = document.getElementById('custPhone').value;
        const address = document.getElementById('custAddress').value;
        const payment = document.getElementById('paymentMethod').value;
        
        // Format pesan WhatsApp
        let message = `Halo PrimeSport, saya ingin memesan:\n\n`;
        let total = 0;
        
        this.cart.forEach((item, i) => {
            const subtotal = item.price * item.qty;
            total += subtotal;
            message += `${i+1}. ${item.name} (Ukuran: ${item.size}) - ${item.qty}x - Rp ${subtotal.toLocaleString('id-ID')}\n`;
        });

        message += `\n*Total: Rp ${total.toLocaleString('id-ID')}*\n`;
        message += `--------------------------\n`;
        message += `Nama: ${name}\n`;
        message += `No HP: ${phone}\n`;
        message += `Alamat: ${address}\n`;
        message += `Pembayaran: ${payment}`;

        // Encode URL dan buka WhatsApp
        const encodedMessage = encodeURIComponent(message);
        const waNumber = "6281234567890"; // Ganti dengan nomor WhatsApp toko
        const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;

        window.open(waUrl, '_blank');
        
        // Kosongkan keranjang setelah pesanan (opsional, tergantung preferensi)
        // this.cart = [];
        // this.updateCartCount();
    },

    // Notifikasi Toast
    showToast: function(msg) {
        const toast = document.getElementById('toast');
        toast.innerText = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
};

// Mulai Aplikasi
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});