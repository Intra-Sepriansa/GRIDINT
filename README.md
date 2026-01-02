<!-- markdownlint-disable MD033 MD041 -->
<div align="center">
  <img src="/apps/web/public/banner.png" alt="Banner Gridint Studio" width="20%" />
  <h1>Gridint Studio</h1>
  <p>Editor laporan gambar internal profesional dengan kolase grid, teks berlapis, dan pipeline ekspor.</p>
  <p><strong>Repository:</strong> GRIDINT</p>
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;size=16&amp;duration=2400&amp;pause=900&amp;color=0E1116&amp;center=true&amp;vCenter=true&amp;width=720&amp;lines=Studio+laporan+gambar+profesional;Editor+kanvas+layer+dan+ekspor+cepat;Template+grid+teks+metadata+aset;Dibuat+untuk+tim+internal" alt="Animasi typing" />
  <p align="center">
    <img alt="React" src="https://img.shields.io/badge/React-20232A?logo=react&amp;logoColor=61DAFB" />
    <img alt="Vite" src="https://img.shields.io/badge/Vite-1E1E1E?logo=vite&amp;logoColor=FFB700" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-0F172A?logo=typescript&amp;logoColor=3178C6" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-0B1120?logo=tailwindcss&amp;logoColor=38BDF8" />
    <img alt="Redux Toolkit" src="https://img.shields.io/badge/Redux%20Toolkit-1E1B4B?logo=redux&amp;logoColor=764ABC" />
    <img alt="Node.js" src="https://img.shields.io/badge/Node.js-0F172A?logo=nodedotjs&amp;logoColor=339933" />
    <img alt="Express" src="https://img.shields.io/badge/Express-111827?logo=express&amp;logoColor=FFFFFF" />
    <img alt="Prisma" src="https://img.shields.io/badge/Prisma-0F172A?logo=prisma&amp;logoColor=FFFFFF" />
    <img alt="SQLite" src="https://img.shields.io/badge/SQLite-0B1120?logo=sqlite&amp;logoColor=003B57" />
  </p>
  <div align="center">
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" alt="Vite" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" alt="Redux" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" alt="Prisma" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" alt="SQLite" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" alt="npm" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" />
    <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postcss/postcss-original.svg" alt="PostCSS" />
  </div>
</div>

<img src="/apps/web/public/divider.png" alt="divider" width="100%" />

### Ringkasan Isi

- Editor kanvas dengan layer, transformasi, dan filter
- Template kolase dengan grid dan snap
- Tool teks untuk caption dan label
- Library aset dengan upload dan tag
- Pipeline ekspor untuk PNG, JPG, dan PDF
- Metadata proyek untuk konteks laporan
- Pusat laporan untuk proyek tersimpan

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Ringkasan Tata Letak UI](#ringkasan-tata-letak-ui)
- [Arsitektur Monorepo](#arsitektur-monorepo)
- [Tumpukan Teknologi](#tumpukan-teknologi)
- [Struktur Folder](#struktur-folder)
- [Mulai Cepat](#mulai-cepat)
- [Variabel Lingkungan](#variabel-lingkungan)
- [Skrip](#skrip)
- [Database dan Prisma](#database-dan-prisma)
- [Penyimpanan Upload dan Ekspor](#penyimpanan-upload-dan-ekspor)
- [Referensi API](#referensi-api)
- [Pemecahan Masalah](#pemecahan-masalah)
- [Peta Jalan](#peta-jalan)
- [Kontribusi](#kontribusi)
- [Keamanan dan Pemberitahuan Internal](#keamanan-dan-pemberitahuan-internal)
- [Lisensi / Pemberitahuan Internal](#lisensi--pemberitahuan-internal)

## Fitur Utama

| Modul | Fokus | Detail MVP |
| --- | --- | --- |
| <img height="16" src="/docs/assets/icons/icon-canvas.svg" alt="Ikon editor kanvas" /> Editor Kanvas | Upload, layer, undo/redo | Resize, rotate, flip, brightness, contrast, saturation, grid, snap |
| <img height="16" src="/docs/assets/icons/icon-grid.svg" alt="Ikon kolase" /> Grid dan Kolase | Template dan layout | 2x2, 3x3, 1x2, custom, padding, gap, background |
| <img height="16" src="/docs/assets/icons/icon-text.svg" alt="Ikon tool teks" /> Tool Teks | Caption dan labeling | Font, size, color, align, resizable, draggable |
| <img height="16" src="/docs/assets/icons/icon-asset.svg" alt="Ikon aset" /> Library Aset | Upload dan tagging | Preview, tag, reuse assets |
| <img height="16" src="/docs/assets/icons/icon-export.svg" alt="Ikon ekspor" /> Ekspor | Output pipeline | PNG, JPG, PDF, output resolusi tinggi |
| <img height="16" src="/docs/assets/icons/icon-metadata.svg" alt="Ikon metadata" /> Metadata | Laporan kontekstual | Sumber toko, tanggal, catatan per project |

Ikon modul menggunakan aset Flaticon yang disimpan lokal di `docs/assets/icons`.

## Ringkasan Tata Letak UI

Layout editor dirancang untuk workflow cepat dengan panel yang konsisten.

- Sidebar kiri: tools dan mode kerja
- Top bar: aksi seperti undo/redo dan ekspor
- Tengah: kanvas editor
- Panel kanan: properti, layer, dan metadata
- Komponen UI (shadcn/ui): Button, Tabs, Dialog, Sheet, Dropdown, Slider

```mermaid
flowchart LR
  Sidebar[Sidebar kiri - tools]
  Topbar[Top bar - aksi]
  Canvas[Kanvas tengah]
  RightPanel[Panel kanan - properti dan layer]
  Sidebar --> Canvas
  Topbar --> Canvas
  RightPanel --> Canvas
```

## Arsitektur Monorepo

Monorepo memisahkan UI dan API agar scalable dan mudah dideploy.

```mermaid
flowchart LR
  Web[apps/web] --> API[apps/api]
  API --> Prisma[Prisma ORM]
  Prisma --> SQLite[SQLite]
```

```mermaid
flowchart LR
  Canvas[Render kanvas] --> ExportAPI[/api/exports]
  ExportAPI --> Files[File output di apps/api/exports]
```

## Tumpukan Teknologi

<div align="left">
  <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
  <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" alt="Vite" />
  <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" />
  <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" />
  <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" alt="Redux" />
  <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" />
  <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express" />
  <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" alt="Prisma" />
  <img height="18" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" alt="SQLite" />
</div>

Stack inti

- apps/web: React + Vite + TypeScript + Tailwind CSS + shadcn/ui
- apps/api: Node.js + Express
- Database: SQLite + Prisma
- State: Redux Toolkit + RTK Query
- Canvas: Konva.js (react-konva)
- UI primitives: Radix UI
- Storage: local filesystem

Alasan pilihan utama

- Express: middleware matang untuk upload, logging, dan PDF export
- Redux Toolkit + RTK Query: state editor terstruktur dan API cache yang konsisten
- Konva: scene graph yang cocok untuk layer dan transform canvas

## Struktur Folder

```text
.
├── apps
│   ├── api
│   │   ├── prisma
│   │   │   ├── schema.prisma
│   │   │   └── seed.ts
│   │   └── src
│   │       └── index.ts
│   └── web
│       ├── public
│       └── src
│           ├── components
│           ├── pages
│           ├── store
│           └── types
├── docs
│   └── assets
└── package.json
```

Folder penting

- apps/web: UI editor, layout, dan state management
- apps/api: API upload, project CRUD, export pipeline
- docs/assets: asset visual untuk README

## Mulai Cepat

Prasyarat

- Node.js 20+
- npm (direkomendasikan)

Install dependencies

```bash
npm install
```

Setup env

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

Setup Prisma

```bash
npm run db:push
npm run db:seed
```

Jalankan dev server

```bash
npm run dev
```

Port default

- Web: <http://localhost:5173>
- API: <http://localhost:4000>

## Variabel Lingkungan

apps/api/.env

| Variable | Example | Description |
| --- | --- | --- |
| DATABASE_URL | file:./dev.db | SQLite database path |
| PORT | 4000 | API port |

apps/web/.env

| Variable | Example | Description |
| --- | --- | --- |
| VITE_API_URL | <http://localhost:4000> | Base URL for API |

## Skrip

| Script | Description |
| --- | --- |
| npm run dev | Run web and api together |
| npm run dev:web | Run web only |
| npm run dev:api | Run api only |
| npm run build | Build web and api |
| npm run lint | Lint web |
| npm run db:push | Prisma db push |
| npm run db:seed | Seed database |

## Database dan Prisma

Model ringkas

| Model | Purpose | Key fields |
| --- | --- | --- |
| Project | Save canvas + metadata | id, name, canvas, metadata, updatedAt |
| Asset | Store uploaded files | id, name, path, mimeType, size, tags |

Payload JSON tersimpan

- canvas: { width, height, background, nodes[] }
- metadata: { source, date, notes }

## Penyimpanan Upload dan Ekspor

- Uploads: `apps/api/uploads`
- Exports: `apps/api/exports`
- Naming: `<project-name>-<timestamp>.<ext>`
- Diakses dari API: `/uploads/*` dan `/exports/*`

## Referensi API

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | /api/assets | Upload asset file |
| GET | /api/assets | List assets |
| GET | /api/projects | List projects |
| GET | /api/projects/:id | Get project |
| POST | /api/projects | Create project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |
| POST | /api/exports | Export canvas to file |

Catatan payload

- POST /api/assets memakai multipart form data dengan `file` dan optional `tags`
- POST /api/projects memakai JSON dengan `name`, `canvas`, dan `metadata`
- POST /api/exports memakai JSON dengan `name`, `format`, dan `dataUrl`

Contoh: ekspor

```http
POST /api/exports
Content-Type: application/json

{
  "name": "weekly-report",
  "format": "png",
  "dataUrl": "data:image/png;base64,..."
}
```

Respons

```json
{
  "url": "/exports/weekly-report-1700000000000.png",
  "format": "png"
}
```

## Pemecahan Masalah

- Web tidak bisa mengakses API: cek `VITE_API_URL` dan port API
- Upload gagal: pastikan `apps/api/uploads` ada dan API berjalan
- Error Prisma: jalankan `npm run db:push` lalu `npm run db:seed`
- Ekspor kanvas kosong: pastikan aset load dari origin yang sama atau CORS aktif
- Ekspor besar gagal: kecilkan ukuran kanvas atau naikkan limit body JSON

## Peta Jalan

- [ ] Kolaborasi editing dan role pengguna
- [ ] Riwayat versi dengan snapshot
- [ ] Crop dan masking tools
- [ ] Preset ekspor per tipe laporan
- [ ] Integrasi cloud storage

## Kontribusi

Panduan kontribusi internal

- Jaga modularitas per domain: editor, assets, projects, export
- Gunakan RTK slices untuk state editor dan RTK Query untuk API
- Tambahkan komponen UI di `apps/web/src/components/ui`

## Keamanan dan Pemberitahuan Internal

Repository ini hanya untuk penggunaan internal. Jangan dipublikasikan atau dibagikan ke luar organisasi.

## Lisensi / Pemberitahuan Internal

Copyright Intra Team. All rights reserved. Internal use only.
