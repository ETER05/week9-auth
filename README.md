# Week 9 - Auth

F1D02310095 - Wicaksono Hadidul Mannan


## Deskripsi
Tugas week 9 adalah melakukan autentikasi user dengan register dan login, dimana bagian endpoint /books tidak bisa diakses tanpa melakukan login.


## File Penting Auth
- app.js
- authController.js (folder controller)
- authRoutes.js (folder routes)
- authMiddleware.js (folder middleware)

## Database
Import database `books_db.sql` dari folder database.

## Instalasi

1. Clone Repository
   ```bash
   git clone link-repo
   ```

2. Masuk ke Folder Project

3. Install Dependencies
   ```bash
   npm install
   ```

4. Konfigurasi Environtment

    Ubah file env menjadi .env dan isi sesuai dengan konfigurasi
   ```env
    # konfigurasi server
    PORT=
    JWT_SECRET=

    # konfigurasi database
    DB_HOST=
    DB_USER=
    DB_PASSWORD=
    DB_NAME=books_db
   ```


## Menjalankan Kode
- Jalankan diantara kedua perintah itu pada terminal untuk memulai server API.
    ```bash
    npm start || npm run dev
    ```

- Buat akun pada endpoint /auth/register kemudian masukkan username dan password pada body selanjutnya login pada endpoint /auth/login dengan paramater yang sama.

    ```json
    {
    "username": "Required",
    "password": "Required",
    }
    ```

- Gunakan parameter header key dan value untuk mengakses beberapa endpoint.

    ```json
    {
    "Key": "Authorization",
    "Value": "Bearer (value)"
    }
    ```

- Gunakan parameter di bawah ini pada body di postman untuk create dan update data di endpoint /books.

    ```json
    {
    "title": "Required",
    "author": "Required",
    "published_by": "Required",
    "published_date": "Required",
    "price": intRequired,
    "stock": intRequired,
    "description": "Not Required"
    }
    ```

## Hasil Kode
1. Akses Ditolak Saat Tidak Login

    ![output](./screenshot/AksesDitolak.png)

2. Register

    ![output](./screenshot/Register.png)

3. Login

    ![output](./screenshot/Login.png)

4. Akses Diterima Setelah Login

    ![output](./screenshot/AksesDiterima.png)