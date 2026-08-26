# Zetta Street — Wear the Signal

Frontend e-commerce dan editorial streetwear multi-page dengan visual dark brutalist, alur customer lengkap, serta dashboard operasional. Project ini dirancang sebagai prototype presentasi yang dapat dijelajahi end-to-end tanpa backend.

## Cakupan pengalaman

### Storefront

- Homepage editorial, katalog, collection, search, filter, sorting, dan product quick view.
- Product detail dengan galeri, ukuran, stok per varian, wishlist, compare, restock alert, serta rekomendasi terkait.
- Recently viewed yang tersimpan pada perangkat.
- Lookbook dan journal beserta halaman detail yang dapat langsung mengarah ke produk.
- Halaman brand, size guide, authenticity, shipping/returns, FAQ, contact, terms, dan privacy.
- Guided demo untuk mempresentasikan discovery, conversion, retention, dan operations flow.

### Commerce dan customer

- Cart drawer dan cart page dengan quantity, promo, subtotal, diskon, serta estimasi pengiriman.
- Checkout tiga tahap dengan validasi form, pilihan pengiriman, dan pilihan pembayaran.
- Status pembayaran pending, failed, dan expired.
- Order success, tracking, riwayat dan detail order.
- Return request dan return tracking.
- Login/register demo, account overview, wishlist, address book, dan account settings.

### Zetta Ops

- Guard dan login admin device-local.
- Dashboard overview, catalog, inventory, orders, customers, promotions, content, analytics, activity log, dan settings.
- Product create/edit, variant editor, order detail, customer detail, serta editorial content editor.

## Prinsip implementasi

- Seluruh data operasional masih berupa typed mock data.
- Cart, wishlist, compare, recently viewed, restock alert, promo, dan sesi demo disimpan melalui `localStorage`.
- Tidak ada kredensial atau data pembayaran yang dikirim.
- Route-level lazy loading, loading skeleton, error recovery, page transition, reduced-motion handling, focus state, dan skip link telah disiapkan.
- Metadata halaman diperbarui berdasarkan route; product dan lookbook detail menggunakan title, description, dan social image masing-masing.

## Teknologi

- React 19 dan TypeScript
- Vite 6
- React Router
- Tailwind CSS 4
- Motion
- Lucide React

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Development server tersedia di `http://localhost:3000`.

## Validasi

```bash
npm run lint
npm run build
npm run preview
```

Output production berada di folder `dist`.

## Route demo yang direkomendasikan

1. `/shop`
2. `/products/jaket-invo`
3. `/compare`
4. `/cart`
5. `/checkout`
6. `/account/orders`
7. `/admin/login`
8. `/admin`

Login customer maupun admin menerima nilai apa pun dalam mode presentasi. Session hanya tersimpan pada perangkat.

## Integrasi backend berikutnya

Struktur frontend sudah menyediakan titik sambung untuk authentication, catalog/inventory, checkout/payment provider, logistics, customer/order data, return workflow, CMS, analytics, dan file storage. Integrasi tersebut belum diaktifkan dalam prototype ini.
