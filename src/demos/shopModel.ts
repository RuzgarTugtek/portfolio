export type Product = {
  id: string;
  names: [string, string];
  category: string;
  price: number;
  stock: number;
  photo: string;
};
export type Campaign = { code: string; percent: number };
export type DemoOrder = { id: string; date: string; total: number; items: number };

export const initialProducts: Product[] = [
  { id: 'coat', names: ['Kuşaklı palto', 'Belted coat'], category: 'outer', price: 2890, stock: 12, photo: 'coat.webp' },
  { id: 'dress', names: ['Kırmızı maksi elbise', 'Red maxi dress'], category: 'dress', price: 1590, stock: 8, photo: 'dress.webp' },
  { id: 'shirt', names: ['Beyaz üst', 'White top'], category: 'shirt', price: 990, stock: 16, photo: 'shirt.webp' },
];
export const initialCategories = ['outer', 'dress', 'shirt'];
export const images = ['coat.webp', 'dress.webp', 'shirt.webp'];

export function stored<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback; }
  catch { return fallback; }
}
