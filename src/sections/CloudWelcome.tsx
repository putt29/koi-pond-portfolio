// Ganti file di public/assets/typography/ untuk mengganti lettering awan.
const art = [
  ['/assets/typography/welcome-cloud-1.webp', 'Welcome to my', 'min(470px,62vw)'],
  ['/assets/typography/welcome-cloud-2.webp', 'personal portfolio', 'min(690px,90vw)'],
]

// class "lettering" membuat GSAP (useMotion) memunculkan elemen ini paling awal.
export default function CloudWelcome() {
  return <div>{art.map(([src, alt, width]) => <img key={src} className="lettering" src={src} alt={alt} style={{ width, margin: '0 auto' }} />)}</div>
}
