# Happy English — Website belajar Bahasa Inggris inklusif

Website statis untuk belajar Bahasa Inggris tingkat SD. Dibuat dengan HTML, CSS, dan JavaScript murni sehingga dapat dipublikasikan gratis melalui GitHub Pages.

## Fitur
- Materi Alphabet, Vocabulary, Numbers, dan Greetings.
- Kartu belajar dengan gambar emoji, terjemahan, dan pengucapan melalui Web Speech API.
- Matching Game dan kuis sederhana.
- Pengaturan ukuran teks dan mode kontras tinggi.
- Navigasi keyboard, tautan lewati ke materi, dan umpan balik yang diumumkan ke pembaca layar.
- Progres dan bintang disimpan di `localStorage` pada perangkat yang digunakan.

## Cara menjalankan di komputer
Buka `index.html` di browser. Untuk pengalaman yang lebih konsisten, jalankan server lokal sederhana atau gunakan GitHub Pages.

## Cara publikasi gratis dengan GitHub Pages
1. Buat akun di https://github.com jika belum punya.
2. Buat repository baru, misalnya `happy-english`.
3. Unggah `index.html`, `style.css`, `script.js`, dan `README.md` ke halaman utama (root) repository.
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu proses publikasi. Alamat situs biasanya `https://USERNAME.github.io/happy-english/`.

## Catatan aksesibilitas dan pengembangan
- Pengucapan menggunakan suara yang tersedia di browser/perangkat. Ketersediaan suara Bahasa Inggris dapat berbeda antarperangkat. Konten teks tetap tersedia jika suara tidak tersedia.
- Website ini merupakan fondasi awal. Uji bersama anak, guru, dan pendamping dengan kebutuhan yang beragam sebelum digunakan secara luas.
- Untuk anak tunarungu, tambahkan video bahasa isyarat atau visual instruksi sesuai bahasa isyarat yang digunakan komunitas setempat.
- Untuk anak low vision/tunanetra, perlu pengujian pembaca layar, deskripsi gambar yang lebih rinci, dan navigasi yang lebih lengkap.
- Progres tersimpan lokal di browser/perangkat, belum tersinkron antarperangkat.
- Tidak ada akun pengguna, pelacakan, atau pengumpulan data pribadi.
