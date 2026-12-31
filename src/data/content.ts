// Semua konten diubah di sini. image: taruh file di public/ lalu isi path-nya.
export const nav = ['Opening', 'Profile', 'Contents', 'Portfolio', 'Contact']
export const profile = {
  name: 'Ratu Putri Danur K.', title: 'Hello, I’m Ratu!', photo: '',
  bio: 'Saya adalah mahasiswa Teknik Informatika yang fokus pada pengembangan website dan desain antarmuka, menggabungkan pemahaman UI/UX dengan implementasi menggunakan Laravel/PHP, dan mampu menyusun tampilan katalog digital yang rapi.',
  education: 'STT Wastukancana — Teknik Informatika, Semester 7',
  experience: 'IT Intern, PT Indo Bharat Rayon (September 2026 – Oktober 2026)',
  software: ['MySQL', 'Laravel', 'Java', 'Python', 'HTML5', 'JavaScript'],
  email: 'ratuputridk@gmail.com',
}
export const categories = [['UI/UX', 'uiux'], ['Web', 'web'], ['Flutter App', 'flutter'], ['My Workflow', 'workflow']]
export type Project = { id?: string; kind: string; name: string; text?: string; tags?: string[]; steps?: string[]; image: string }
export const projects: Project[] = [
  { id: 'uiux', kind: 'UI/UX', name: 'Krisna Bunga', image: '',
    text: 'Rancangan UI/UX untuk aplikasi toko tanaman UMKM Krisna Bunga yang menampilkan daftar tanaman lengkap dengan harga, deskripsi, dan panduan perawatan. Aplikasi ini juga dilengkapi fitur keranjang belanja dan halaman pembayaran yang simpel. Desain dibuat dengan tampilan yang bersih dan ramah bagi pengguna untuk mendukung pengalaman belanja tanaman secara online.',
    steps: ['Login', 'Halaman pembuka', 'Beranda', 'Detail tanaman', 'Keranjang', 'Metode pembayaran', 'Konfirmasi'] },
  { id: 'web', kind: 'Web', name: 'VAMS-IBR', image: '',
    text: 'VAMS-IBR (Visitor Appointment Management System) adalah aplikasi berbasis web yang dikembangkan untuk membantu PT Indo Bharat Rayon mengelola kunjungan tamu secara terintegrasi. Sistem ini mencakup registrasi visitor, pengajuan appointment, konfirmasi PIC melalui WhatsApp dan email, persetujuan kunjungan, QR Code, serta proses check-in dan check-out oleh Security.',
    tags: ['Laravel 12', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Node.js (Baileys)', 'QR Code', 'SMTP Email'] },
  { kind: 'Web Design & Development', name: 'Digital Wedding Invitation', image: '',
    text: 'Merancang dan mengembangkan website undangan pernikahan digital dengan tampilan elegan dan interaktif. Dilengkapi informasi acara, countdown, kisah pasangan, wedding gift, serta form ucapan tamu.',
    steps: ['Sampul amplop', 'Halaman pembuka', 'Mempelai', 'Save the Date', 'Countdown dan lokasi', 'Our Story', 'Wedding Gift dan alamat', 'Ucapan'] },
  { kind: 'Web', name: 'Meadow Coffee', text: 'A little place for good coffee.', image: '' },
  { id: 'flutter', kind: 'Flutter App', name: 'cashire', image: '' },
]
export const workflow = ['Visitor: Register, login & submit appointment', 'Receptionist: Review appointment & pilih PIC', 'PIC Confirmation: Konfirmasi melalui Email', 'PIC Approval: Approve atau reject appointment', 'QR Code: Generate QR & kirim notifikasi', 'Security: Scan QR, verifikasi & check-in', 'Visit: Safety induction & meeting PIC', 'Check-out: Check-out individual & selesai']
