# GearHub web

Landing page GearHub, platform sewa gear multimedia antar kreator (proyek EM105 Technopreneurship, UMN). Situs statis tanpa build step: `index.html`, `styles.css`, `main.js`, dan `assets/`.

Gaya visual mengikuti file Figma GearHub dan tema aplikasi Android: biru `#005596`, kuning `#F5C542`, font Rethink Sans. Mockup ponsel diambil dari rekaman layar aplikasi, dan foto serta harga gear diambil dari seed Supabase aplikasi.

## Menjalankan lokal

```bash
python3 -m http.server 8765
# buka http://localhost:8765
```

## Deploy ke GitHub Pages

1. Push repo ini ke GitHub.
2. Settings → Pages → Source: `Deploy from a branch`, branch `main`, folder `/ (root)`.
3. Situs tersedia di `https://<username>.github.io/<repo>/`.
