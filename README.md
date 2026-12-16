# Fuma Store

Fuma, React ve Redux Toolkit ile hazırlanmış modern bir e-ticaret vitrini uygulamasıdır. Ürünleri kategori ve arama ile filtreleyebilir, ürün adetlerini seçip sepet toplamını görüntüleyebilirsiniz.

## Özellikler

- Ürün kataloğu
- Ürün arama
- Ayakkabı, Spor, Aksesuar, Elektronik ve Ev kategorileri
- Ürün adetini artırma ve azaltma
- Dinamik sepet toplamı
- Boş sepet ve boş arama sonuçları
- Masaüstü ve mobil uyumlu tasarım

## Teknolojiler

- React 18
- Vite 5
- Redux Toolkit
- React Redux
- Material UI
- ESLint

## Kurulum

Projeyi klonladıktan sonra bağımlılıkları yükleyin:

```bash
npm install
```

## Geliştirme Sunucusu

```bash
npm run dev
```

Uygulama varsayılan olarak `http://localhost:5173` adresinde çalışır.

## Üretim Derlemesi

```bash
npm run build
```

Üretilen dosyalar `dist` klasöründe bulunur.

## Lint Kontrolü

```bash
npm run lint
```

## Proje Yapısı

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Product.jsx
│   └── Basket.jsx
├── data/
│   └── products.json
├── redux/
│   ├── store.js
│   └── productSlice.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```
