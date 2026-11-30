# Manga Library

**Nama:** Weldia Novianda  
**Tema:** Katalog Manga

## Deskripsi

Manga Library merupakan website katalog manga yang dibuat menggunakan React dan Vite. Website ini memungkinkan pengguna menjelajahi koleksi manga, melihat informasi detail, mencari manga, serta menyaring daftar berdasarkan kategori.

Aplikasi ini juga dilengkapi dengan fitur autentikasi pengguna, daftar manga favorit, dan halaman Admin untuk mengelola koleksi manga.

## Teknologi

- React
- Vite
- Tailwind CSS
- JavaScript
- React Router
- JSON Server
- JSON Server Auth
- localStorage

## Fitur

- Menampilkan koleksi manga.
- Melihat detail informasi manga.
- Mencari manga berdasarkan nama.
- Filter manga berdasarkan kategori.
- Menampilkan jumlah manga secara dinamis.
- Menampilkan informasi jumlah halaman.
- Menampilkan status ketersediaan manga.
- Menambahkan dan menghapus manga dari daftar favorit.
- Menyimpan daftar favorit menggunakan localStorage.
- Registrasi akun dan login pengguna.
- Logout dan mempertahankan status login setelah refresh.
- Halaman Admin yang dilindungi autentikasi.
- Menambahkan dan menghapus koleksi manga melalui halaman Admin.
- Tampilan responsif.

## Cara Menjalankan Proyek

### 1. Clone repositori

Clone repositori GitHub dan buka folder proyek melalui terminal.

```bash
git clone URL_REPOSITORY_KAMU
cd baru-belajar-frontend
```

### 2. Install dependency

```bash
npm install
```

### 3. Konfigurasi Environment

Buat file `.env.local` di folder utama proyek dengan isi:

```env
VITE_ALAMAT_SERVER=http://localhost:3001
```

File `.env.example` tersedia sebagai contoh konfigurasi environment.

### 4. Jalankan Backend

Buka terminal pertama dan jalankan:

```bash
npm run server
```

Backend akan berjalan pada alamat:

`http://localhost:3001`

### 5. Jalankan Frontend

Buka terminal kedua dan jalankan:

```bash
npm run dev
```

Buka alamat aplikasi yang diberikan Vite melalui browser.

Pastikan terminal backend dan frontend tetap berjalan agar aplikasi dapat berkomunikasi dengan server.

## Pemeriksaan Proyek

Untuk menjalankan pemeriksaan kode:

```bash
npm run lint
```

Untuk membuat production build:

```bash
npm run build
```

Untuk menjalankan hasil production build:

```bash
npm run preview
```

## Catatan

- Daftar favorit disimpan menggunakan localStorage agar tidak hilang setelah halaman di-refresh.
- Autentikasi menggunakan JSON Server Auth.
- Penambahan dan penghapusan manga membutuhkan token autentikasi.
- Halaman Admin hanya dapat diakses setelah pengguna login.
- File `.env.local` tidak boleh diunggah ke repositori Git.