# 📖 PDF Flipbook Viewer

Sebuah aplikasi web *front-end* sederhana untuk melihat file PDF sebagai *flipbook* interaktif yang realistis. Unggah PDF Anda dan balik halamannya seolah-olah Anda sedang membaca buku atau majalah sungguhan.

Proyek ini dibuat dengan Vanilla JavaScript, menggunakan **pdf.js** untuk me-render PDF dan **Page-Flip.js** untuk membuat animasi buku.

## 🚀 Live Demo

🔗 **Coba aplikasinya di sini: [https://s4rt4.github.io/pdf-flipbook/](https://s4rt4.github.io/pdf-flipbook/)**


---

## ✨ Fitur

-   📂 **Unggah PDF:** Muat file PDF apa pun dari komputer Anda.
-   📖 **Animasi Balik Halaman:** Interaksi membalik halaman yang mulus menggunakan *library* Page-Flip.
-    layout **Tata Letak Majalah:** Halaman pertama ditampilkan sebagai halaman tunggal di sebelah kanan (`showCover: false`), diikuti oleh dua halaman (kiri-kanan) untuk sisa dokumen.
-   🔎 **Kontrol Zoom:** Perbesar dan perkecil tampilan untuk keterbacaan yang lebih baik.
-   ✈️ **Navigasi Cepat:** Lompat langsung ke nomor halaman tertentu.
-   🚫 **Antarmuka Bersih:** Semua tombol navigasi panah (baik *custom* maupun bawaan *library*) telah disembunyikan menggunakan CSS untuk tampilan yang bersih dan minimalis.

---

## 🚀 Teknologi yang Digunakan

-   **[pdf.js](https://mozilla.github.io/pdf.js/):** Digunakan untuk mem-parsing dan me-render halaman PDF ke elemen HTML `<canvas>`.
-   **[Page-Flip.js](https://page-flip.js.org/):** Digunakan untuk mengambil halaman yang telah di-render dan mengubahnya menjadi komponen *flipbook* 2D yang interaktif.
-   **Vanilla JavaScript (ES6+):** Menangani semua logika aplikasi, *event listener*, dan integrasi *library*.
-   **HTML5 & CSS3:** Untuk struktur dan *styling* antarmuka.

---

## 🔧 Cara Kerja

1.  **Pengaturan Worker:** Skrip menginisialisasi *worker* `pdf.js` untuk menangani pemrosesan PDF di *background*.
2.  **Unggah File:** Saat pengguna memilih file, `FileReader` membaca file sebagai `ArrayBuffer`.
3.  **Render PDF.js:** `pdfjsLib.getDocument()` mem-parsing data PDF. Skrip kemudian melakukan *looping* untuk setiap halaman.
4.  **Pembuatan Canvas:** Untuk setiap halaman PDF, sebuah elemen `<canvas>` dibuat. Halaman tersebut di-render ke kanvas menggunakan `page.render()`.
5.  **Inisialisasi Page-Flip:** Setiap kanvas dibungkus dalam `<div class="page">` dan diberi *style* `width: 100%` agar responsif. Setelah semua halaman di-render, *library* `St.PageFlip` diinisialisasi dengan ukuran tetap (`width: 600`, `height: 800`) untuk mengambil semua elemen `.page` tersebut dan menyusunnya menjadi buku yang interaktif.
6.  **Kontrol:**
    -   **Zoom:** Mengubah properti CSS `transform: scale()` pada elemen pembungkus (`#flipbook`).
    -   **Lompat Halaman:** Memanggil metode API `pageFlip.flip(pageNum)`.

---

## 📦 Instalasi & Penggunaan

Proyek ini adalah aplikasi web statis murni. Tidak diperlukan *build step*.

1.  **Clone repositori ini:**
    ```bash
    git clone [https://github.com/s4rt4/pdf-flipbook.git](https://github.com/s4rt4/pdf-flipbook.git)
    ```
2.  **Masuk ke direktori:**
    ```bash
    cd pdf-flipbook
    ```
3.  **Jalankan di server lokal:**
    Buka file `index.html` di browser Anda.

    💡 **Catatan Penting:** Karena kebijakan keamanan browser (CORS) terkait *Web Workers* (`pdf.worker.min.js`), Anda harus menjalankan proyek ini menggunakan server lokal. Membuka `index.html` secara langsung (protokol `file:///`) akan gagal memuat *worker* PDF.

    Cara termudah adalah menggunakan ekstensi **"Live Server"** di Visual Studio Code.
