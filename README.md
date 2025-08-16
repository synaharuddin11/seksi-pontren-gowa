# Laporan Surat Masuk/Keluar (Web App)

Aplikasi web ringan untuk input dan pelaporan Surat Masuk & Keluar.
- Multi-user dengan Firebase Authentication
- Data tersimpan permanen di Firestore
- Upload hingga 3 dokumen per surat (Firebase Storage)
- Tampilan responsif, bisa diakses dari Android, iPhone, dan Windows
- Admin kabupaten (berdasarkan whitelist email) bisa melihat semua data dan unduh CSV

## 1. Persiapan
- Install Node.js LTS: https://nodejs.org
- Buat Project di Firebase Console: https://firebase.google.com
- Aktifkan **Authentication** (Email/Password), **Firestore**, dan **Storage**.

## 2. Konfigurasi
Edit file `src/firebase.js` dengan kredensial Web App dari Firebase (Project Settings → SDK setup & configuration).
Tambahkan email admin kabupaten pada `src/config.js`:
```js
export const ADMIN_EMAILS = ['admin.kabupaten@example.go.id']
```

## 3. Jalankan di Lokal
```bash
npm install
npm run dev
```
Buka: http://localhost:3000

## 4. Deploy ke Firebase Hosting
```bash
npm run build
npm install -g firebase-tools
firebase login
firebase init hosting
  # ? Select a default Firebase project -> pilih project Anda
  # ? What do you want to use as your public directory?  dist
  # ? Configure as a single-page app (rewrite all urls to /index.html)? Yes
  # ? Set up automatic builds and deploys with GitHub? No
firebase deploy
```
URL Hosting akan ditampilkan setelah deploy.

## 5. Struktur Data
- Koleksi: `surat`
- Dokumen berisi:
  ```json
  {
    "jenis": "Masuk|Keluar",
    "tanggalMasuk": "YYYY-MM-DD|null",
    "tanggalKeluar": "YYYY-MM-DD|null",
    "tanggalDiterima": "YYYY-MM-DD|null",
    "asal": "string",
    "tujuan": "string",
    "noMasuk": "string|null",
    "noKeluar": "string|null",
    "perihal": "string",
    "sifat": "Biasa|Penting|Rahasia",
    "disposisi": "string",
    "fileUrls": ["url1","url2","url3"],
    "createdBy": "uid",
    "createdByEmail": "email",
    "createdAt": "timestamp"
  }
  ```

## 6. Catatan Keamanan
- Atur **Firestore Rules** agar user hanya dapat membaca datanya sendiri, kecuali admin.
- Contoh rules (sederhana, silakan sesuaikan kebutuhan produksi):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /surat/{docId} {
      allow read, write: if request.auth != null &&
        (request.resource.data.createdBy == request.auth.uid || resource.data.createdBy == request.auth.uid);
    }
  }
}
```
- Untuk akses admin kabupaten penuh, buat koleksi `admins` berisi email/uid dan tulis rules khusus; atau gunakan Cloud Functions untuk **Custom Claims**.

## 7. Lisensi
MIT
