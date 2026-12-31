export const photo = '/assets/profile/ratu-putri.webp'
export const skills = ['UI/UX Design', 'Website Development', 'Interface Design', 'Laravel/PHP Development', 'Digital Catalog Design']
const dev = (n: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${n}/${n}-original.svg`
export const software = [['MySQL', 'mysql'], ['Next.js', 'nextjs'], ['React', 'react'], ['Vue', 'vuejs'], ['Laravel', 'laravel'], ['Java', 'java'], ['Python', 'python'], ['HTML5', 'html5'], ['JavaScript', 'javascript']].map(([name, n]) => ({ name, icon: dev(n) }))
export const socials = [
  { name: 'Email', handle: 'ratuputridk@gmail.com', url: 'mailto:ratuputridk@gmail.com', icon: '' },
  { name: 'LinkedIn', handle: 'ratu-putri-b65b1a2bb', url: 'https://www.linkedin.com/in/ratu-putri-b65b1a2bb/', icon: dev('linkedin') },
  { name: 'Instagram', handle: '@ratuputriidk', url: 'https://www.instagram.com/ratuputriidk/', icon: 'https://cdn.simpleicons.org/instagram/E4405F' },
  { name: 'GitHub', handle: 'putt29', url: 'https://github.com/putt29', icon: dev('github') },
]
export const playlist = '6nPBU7XFdaM2DYP5BS7Anp'
export const playlistUrl = 'https://open.spotify.com/playlist/6nPBU7XFdaM2DYP5BS7Anp?si=5d29391428794559'
