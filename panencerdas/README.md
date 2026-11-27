# PanenCerdas

Prototipe frontend (tanpa backend) untuk pencegahan susut hasil pascapanen.
Dibuat oleh **TIM Hihuuu**.

## Struktur
```
panencerdas/
├── index.html      Halaman utama (semua tab dalam satu file)
├── css/style.css   Gaya, tema terang dan gelap, animasi
├── js/app.js       Logika hitung, login, pemantau gudang, asisten, riwayat
└── README.md
```

## Cara menjalankan
1. Ekstrak file ZIP.
2. Buka `index.html` di browser (klik dua kali).
3. Butuh internet hanya untuk memuat font Google. Tanpa internet, tampilan memakai font cadangan.

Opsional, jalankan server lokal: `python -m http.server 8000` lalu buka http://localhost:8000

## Fitur
- Daftar, masuk, dan keluar akun (disimpan di localStorage browser)
- Estimasi susut, rekomendasi pengeringan, risiko penyimpanan, simulasi keuntungan
- Pemantau gudang (sensor simulasi), prakiraan 5 hari, asisten tanya jawab
- Riwayat hitung per akun

## Catatan
Semua angka adalah simulasi. Akun dan riwayat hanya tersimpan di browser dan perangkat yang dipakai.
Untuk produk sungguhan, pindahkan autentikasi dan data ke backend (Laravel atau FastAPI) dan database.
