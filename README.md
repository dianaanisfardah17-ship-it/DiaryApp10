# Diary App 10

Authentication dan Authorization Diary App.
React Native (Expo Router, Redux Toolkit) + Express.js + MySQL + JWT.

## Struktur
- `diary-api10/` : backend REST API
- `diary-app10/` : aplikasi mobile

## Menjalankan
Backend:
    cd diary-api10
    npm install
    (salin .env.example menjadi .env, lalu isi nilainya)
    (jalankan schema.sql di MySQL)
    npm run dev

Aplikasi:
    cd diary-app10
    npm install
    (salin .env.example menjadi .env)
    npx expo start -c