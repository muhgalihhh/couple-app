markdown_content = """# Design System: Couple App (Aesthetic Pink Theme)

Dokumen ini memuat panduan sistem desain (Design System) untuk aplikasi pasangan, berdasarkan referensi visual bernuansa *soft pink*, romantis, dan estetika modern. Sesuai instruksi, tata letak (layout) dikunci secara eksklusif untuk tampilan *mobile*, meskipun diakses melalui *desktop*.

---

## 1. Konsep Layout Utama (Mobile-Only Constraint)
Aplikasi ini dirancang menggunakan pendekatan *mobile-app wrapper*. Saat dibuka di layar lebar (tablet/desktop), aplikasi akan tetap tampil dalam rasio *smartphone* yang berada di tengah layar, dengan *background* luar yang memisahkan aplikasi dari tepi layar.

**Spesifikasi Kontainer Utama (Tailwind CSS):**
- **Lebar Maksimal:** `max-w-[430px]` (Ukuran standar iPhone Pro Max / layar mobile besar).
- **Posisi:** Tengah layar (`mx-auto`).
- **Tinggi:** Layar penuh (`min-h-screen` atau `h-[100dvh]`).
- **Latar Belakang Luar (Body):** Warna netral yang sangat redup (misal: `#F8F9FA`) agar kontainer aplikasi menonjol.
- **Navigasi:** *Bottom Navigation Bar* *fixed* di bagian bawah kontainer utama, bukan di layar *browser*.

---

## 2. Palet Warna (Color Palette)
Warna diambil dari nuansa *Valentine/LoveStory* pada referensi desain, menggunakan kombinasi *soft gradient* dan warna solid beraksen kuat.

| Nama Token | Hex Code | Penggunaan Utama |
| :--- | :--- | :--- |
| **Primary (Brand)** | `#F74C6C` | Tombol utama, ikon aktif, indikator status penting, elemen *love*. |
| **Primary Light** | `#FF758F` | *Hover state* tombol utama, aksen sekunder, ilustrasi. |
| **Background (App)** | `#FFF5F7` | Latar belakang aplikasi (*soft pink/peach gradient*). |
| **Surface (Card)** | `#FFFFFF` | Latar belakang *card*, *input form*, atau kontainer putih bersih. |
| **Text Primary** | `#2D3142` | Teks utama, judul, agar lebih lembut dari hitam pekat (`#000000`). |
| **Text Secondary** | `#9094A6` | Teks deskripsi, *placeholder input*, ikon *inactive*. |
| **Border / Line** | `#FEE2E9` | Garis pembatas (*divider*), *outline input form*. |

---

## 3. Tipografi (Typography)
Gunakan *font* *sans-serif* yang memiliki karakter geometris, modern, dan membulat agar sesuai dengan estetika aplikasi. 
**Rekomendasi Font:** `Poppins` atau `Plus Jakarta Sans`.

- **Heading 1 (H1):** 28px, Bold (Untuk halaman *Login/Welcome*, Judul Besar).
- **Heading 2 (H2):** 20px, Semi-Bold (Judul *Section*, Nama Profil).
- **Body Regular:** 14px, Regular (Teks paragraf, deskripsi kencan).
- **Body Medium:** 14px, Medium (Teks dalam tombol, *badge* status).
- **Caption / Small:** 12px, Regular (*Timestamp*, teks pendukung kecil).

---

## 4. Komponen UI (UI Components)

### A. Tombol (Buttons)
Bentuk tombol harus membulat (*pill-shaped* atau *fully rounded*) untuk memberikan kesan *friendly*.
- **Primary Button:** - Background: `#F74C6C` (Solid)
  - Text: `#FFFFFF` (Bold/Medium)
  - Border-radius: `9999px` (Pill)
  - Shadow: *Soft drop shadow* warna *pink* (`shadow-[0_4px_14px_0_rgba(247,76,108,0.39)]`).
- **Secondary / Ghost Button:**
  - Background: Transparan atau `#FFF5F7`
  - Text: `#F74C6C`

### B. Input Fields
- **Bentuk:** Sudut membulat (`rounded-2xl` atau radius `16px`).
- **Background:** Putih transparan atau solid putih.
- **Border:** Tipis (`1px solid #FEE2E9`), berubah menjadi warna *Primary* saat fokus (*on-focus*).
- **Ikon:** Sering kali terdapat ikon kecil di sebelah kiri input (misal ikon gembok untuk *password*).

### C. Cards & Containers
- **Border-radius:** `24px` atau `rounded-3xl` untuk *card* kencan, permintaan pasangan, atau panel profil.
- **Shadow:** *Drop shadow* yang sangat halus agar seolah mengambang (`box-shadow: 0px 8px 24px rgba(211, 212, 226, 0.25)`).
- **Background:** Putih bersih (`#FFFFFF`).

### D. Bottom Navigation Bar
Karena aplikasi ini dikunci di tampilan *mobile*, Bottom Navbar sangat krusial.
- **Posisi:** `absolute bottom-0 w-full` (mengikat pada kontainer utama 430px, bukan *viewport* layar desktop).
- **Bentuk:** Bisa menggunakan bilah melayang (*floating pill*) dengan *margin* di kiri-kanan, atau bilah penuh yang menempel di ujung bawah layar.
- **State:** - *Active:* Ikon berubah warna menjadi *Primary* (`#F74C6C`), bisa disertai indikator titik (*dot*) di bawah ikon.
  - *Inactive:* Ikon warna *Text Secondary* (`#9094A6`).
- **Ikon Menu:** Home (Dashboard), Date Plans (Kalender/Hati), Keuangan (Dompet), Profil (User).

---
