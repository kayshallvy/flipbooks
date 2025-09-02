# 🎵 KPOP Merch & Jastip - Microsite E-commerce

Microsite e-commerce modern untuk layanan Jastip & Merch K-Pop dengan flipbook katalog yang interaktif, dibangun menggunakan HTML, CSS, dan JavaScript murni.

## ✨ Fitur Utama

### 🛍️ **E-commerce Lengkap**
- **Katalog Produk**: 20+ produk K-Pop original (Album, Photocard, Pakaian, Aksesoris)
- **Shopping Cart**: Keranjang belanja dengan localStorage
- **Checkout**: Integrasi WhatsApp untuk proses pembayaran
- **Filter Kategori**: Navigasi produk berdasarkan kategori

### 📖 **Flipbook Katalog**
- **Efek Membalik Halaman**: Seperti Heyzine dengan animasi smooth
- **Navigasi Keyboard**: Tombol panah kiri/kanan
- **Touch Support**: Swipe gesture untuk mobile
- **Pagination**: Kontrol halaman dengan info real-time

### 🚀 **Layanan Jastip**
- **Form Jastip**: Formulir lengkap untuk permintaan produk spesifik
- **Workflow 4 Langkah**: Proses jastip yang jelas dan terstruktur
- **Integrasi WhatsApp**: Langsung terhubung ke customer service

### 📱 **Responsive Design**
- **Mobile First**: Optimized untuk semua ukuran layar
- **Touch Friendly**: Gesture dan interaksi mobile yang smooth
- **Progressive Web App**: Bisa diinstall sebagai app

### 🎨 **UI/UX Modern**
- **Gradient Design**: Warna-warna K-Pop yang vibrant
- **Animations**: Smooth transitions dan hover effects
- **Typography**: Font Inter yang modern dan readable
- **Icons**: Font Awesome untuk visual yang konsisten

## 🛠️ Teknologi

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Styling**: CSS Custom Properties, Flexbox, Grid
- **Animations**: CSS Transitions, Keyframes, Transform
- **Icons**: Font Awesome 6.0
- **Fonts**: Google Fonts (Inter)
- **Storage**: LocalStorage untuk cart persistence
- **Performance**: Lazy loading, Debouncing, Intersection Observer

## 🚀 Cara Menjalankan

### 1. **Clone Repository**
```bash
git clone https://github.com/username/kpop-merch-jastip.git
cd kpop-merch-jastip
```

### 2. **Buka di Browser**
```bash
# Buka file index.html di browser
# Atau gunakan live server
python -m http.server 8000
# Buka http://localhost:8000
```

## 📁 Struktur File

```
kpop-merch-jastip/
├── index.html          # File HTML utama
├── styles.css          # Styling dan animations
├── script.js           # JavaScript functionality
├── demo.html           # Demo flipbook standalone
└── README.md           # Dokumentasi proyek
```

## 🎯 Fitur Detail

### **Flipbook Katalog**
- **6 produk per halaman** untuk optimal viewing
- **Smooth page transitions** dengan CSS transforms
- **Keyboard navigation** (Arrow keys)
- **Touch/swipe support** untuk mobile devices
- **Page counter** real-time

### **Shopping Cart**
- **Local storage** untuk persistence
- **Quantity controls** dengan +/- buttons
- **Real-time total calculation**
- **Remove individual items**
- **Clear all functionality**

### **Product Management**
- **20 produk K-Pop** dengan detail lengkap
- **4 kategori**: Album, Photocard, Pakaian, Aksesoris
- **Search functionality** dengan filter real-time
- **Product modals** dengan detail lengkap

### **Form Handling**
- **Jastip Form**: Link produk, nama, kontak, alamat
- **Contact Form**: Nama, email, subjek, pesan
- **WhatsApp Integration**: Auto-redirect dengan pre-filled message
- **Form validation** dengan error styling

## 🎨 Customization

### **Warna & Theme**
```css
:root {
    --primary-color: #ff6b9d;      /* Pink K-Pop */
    --secondary-color: #6c5ce7;    /* Purple */
    --accent-color: #fdcb6e;       /* Yellow */
    --text-primary: #2d3436;       /* Dark text */
    --bg-primary: #ffffff;         /* White background */
}
```

### **Menambah Produk**
```javascript
// Tambah di array products di script.js
{
    id: 21,
    name: "Nama Produk Baru",
    price: 250000,
    category: "albums",
    description: "Deskripsi produk",
    image: "🎵",
    stock: 10
}
```

### **Mengubah Kategori**
```javascript
// Update di script.js dan HTML
const labels = {
    'albums': 'Album',
    'photocards': 'Photocard',
    'clothing': 'Pakaian',
    'accessories': 'Aksesoris',
    'newcategory': 'Kategori Baru'
};
```

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 768px - 480px  
- **Mobile**: < 480px

## 🔧 Performance Features

- **Lazy Loading**: Images dan content
- **Debounced Events**: Scroll dan resize
- **Intersection Observer**: Animations on scroll
- **CSS Optimizations**: Hardware acceleration
- **Minimal Dependencies**: Vanilla JS tanpa framework

## 🌐 Browser Support

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+
- **Mobile**: iOS Safari, Chrome Mobile

## 📊 SEO & Accessibility

- **Semantic HTML**: Proper heading structure
- **Meta tags**: Title, description, viewport
- **Alt text**: Untuk semua images
- **Keyboard navigation**: Full keyboard support
- **Screen reader friendly**: ARIA labels

## 🐛 Troubleshooting

### **Flipbook tidak muncul**
- Pastikan JavaScript enabled
- Check console untuk error
- Verify DOM elements exist

### **Cart tidak tersimpan**
- Check localStorage support
- Verify browser permissions
- Clear browser cache

### **Mobile tidak responsive**
- Check viewport meta tag
- Verify CSS media queries
- Test di device simulator

## 🤝 Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Contact

- **Website**: [kpopmerchjastip.com](https://kpopmerchjastip.com)
- **WhatsApp**: +62 812-3456-7890
- **Instagram**: [@kpopmerchjastip](https://instagram.com/kpopmerchjastip)
- **Email**: info@kpopmerchjastip.com

## 🙏 Acknowledgments

- **BTS, BLACKPINK, TWICE, EXO** - Inspirasi produk
- **Font Awesome** - Icon library
- **Google Fonts** - Typography
- **CSS Grid & Flexbox** - Layout system
- **Intersection Observer API** - Performance optimization

---

**Made with ❤️ for K-Pop fans everywhere!** 🎵✨
