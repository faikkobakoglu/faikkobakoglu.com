# faikkobakoglu.com

Kişisel site: portföy + hakkımda. Varsayılan dil İngilizce (`/`), Türkçe `/tr/` altında.
Hiçbir paket gerekmez; sadece Node.js.

## Dosyalar
- `content.mjs` — bütün metinler ve projeler. Yeni proje = `projects` listesine bir nesne (`published: true` olanlar görünür).
- `build.mjs` — sayfaları `dist/` klasörüne üretir.
- `public/` — CSS, favicon; olduğu gibi kopyalanır.

## Yerelde çalıştırma
```bash
node build.mjs
npx serve dist        # ya da: python3 -m http.server -d dist 8000
```

## Cloudflare Pages ayarları
- Framework preset: **None**
- Build command: `node build.mjs`
- Build output directory: `dist`

## Adresler
| Sayfa | İngilizce | Türkçe |
|---|---|---|
| Ana sayfa | `/` | `/tr/` |
| fTV | `/projects/ftv/` | `/tr/projects/ftv/` |
| fTV gizlilik | `/projects/ftv/privacy/` | `/tr/projects/ftv/privacy/` |
| fTV destek | `/projects/ftv/support/` | `/tr/projects/ftv/support/` |
