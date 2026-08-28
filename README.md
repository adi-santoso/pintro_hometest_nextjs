# Pintro Home Test — Aplikasi Notifikasi (Next.js)

Implementasi poin 1 Take Home Test: slicing halaman list notification + popover notification dengan Next.js dan Tailwind CSS.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- React 19

## Testing

```bash
npm install
npm run dev
```

Buka http://localhost:3000 — halaman akan otomatis redirect ke `/notifications`.

## Build Produksi

```bash
npm run build
npm start
```

## Struktur

```
app/
  page.tsx                     # redirect ke /notifications
  globals.css                  # konfigurasi Tailwind + font
  icons/Icons.tsx              # kumpulan ikon SVG
  notifications/
    page.tsx                   # server component (entry)
    types/notification.ts      # tipe data notification
    data/notifications.ts      # data mock
    lib/
      notification-utils.ts    # util format tanggal, filter, grouping
      useNotifications.ts      # hook state tunggal (data bersama)
    components/
      NotificationsClient.tsx  # wrapper client: # state bersama halaman & navbar
      NotificationsView.tsx    # halaman utama
      NotificationPanel.tsx    # panel reusable (halaman & popover)
      NotificationList.tsx     # list notifikasi, dikelompokkan per section
      NotificationItem.tsx     # item notifikasi
      Tabs.tsx                 # tab Reminder / Update
      ButtonFilter.tsx         # chip filter
      Navbar.tsx               # breadcrumb, bell, akun
      BreadCrumb.tsx           # breadcrumb reusable
```

## Fitur

- **Navbar** — breadcrumb `Pages / Notifications`, tombol bell dengan badge jumlah unread, info akun.
- **Halaman list notification** — judul, tab Reminder/Update (dengan badge unread), chip filter Follow Up / Withdrawal / Document IN, list dikelompokkan ke section *Follow Up Today* dan *Needs to be followed up soon*.
- **Popover notification** — muncul saat hover pada bell, konten sama dengan halaman (compact), dibatasi tinggi dengan scroll, tombol **See more** untuk menampilkan semua item, dan overlay blur di belakang.
- **Interaksi** — klik item menandai sudah dibaca (badge & total unread ikut berubah); ganti tab/filter di popover tidak memengaruhi tab halaman, tapi data (status dibaca) tetap sinkron.
- **Tanggal dinamis** — label *Follow Up on* dihitung dari field tanggal (`Date`) setiap item, bukan teks hardcode. Grouping *Today* / *soon* juga dihitung dari tanggal.
- **Semua data lewat props** — komponen tidak menyimpan data statis; data di-pass dari parent agar reusable.

## Catatan

- Slicing mengikuti mockup pada dokumen soal.
- Data masih mock di file `data/notifications.ts` dan dapat diganti dengan data dari API tanpa mengubah komponen.