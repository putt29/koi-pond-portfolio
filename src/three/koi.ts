// base, warna2, warna3, jumlah2, jumlah3, skala corak, seed, panjang, gemuk, ekor, kilau, sisik
export type Koi = [string, string, string, number, number, number, number, number, number, number, number, number]
const W = '#f4f1e8', R = '#d4321f', K = '#15161c', O = '#f07a1c', G = '#f2b51d'
// 5 pertama dipakai di ponsel
export const kois: Koi[] = [
  [W, R, K, .5, .28, 4, 3, 150, .105, 1, 0, 0], // Sanke
  [K, R, W, .48, .34, 3, 11, 165, .12, .8, 0, 0], // Showa
  [O, W, K, .34, .3, 5, 23, 130, .095, 1.2, 0, 0],
  [G, G, G, 0, 0, 1, 5, 140, .1, 1.3, 1, 0], // Ogon
  [W, R, W, .52, 0, 3.4, 41, 125, .11, .9, 0, 0], // Kohaku
  [K, W, K, .45, 0, 4.5, 57, 115, .09, 1.1, 0, 0], // Utsuri
  ['#6f89a8', '#e8622a', W, .2, .12, 3, 71, 145, .1, 1, 0, 1], // Asagi
  [R, R, R, 0, 0, 1, 83, 105, .095, 1.4, 0, 0],
  [O, K, O, .38, 0, 5.5, 97, 120, .115, .85, 0, 0],
]
