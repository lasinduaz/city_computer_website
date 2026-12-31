import laptop from '@/assets/laptop.asset.json';
import desktop from '@/assets/desktop.asset.json';
import printer from '@/assets/printer.asset.json';
import components from '@/assets/components.asset.json';
import accessories from '@/assets/accessories.asset.json';
import networking from '@/assets/networking.asset.json';
export const categories = [
 { name: 'Laptops', image: laptop.url, subtitle: 'Work. Create. Play.' },
 { name: 'Desktops', image: desktop.url, subtitle: 'Power for every purpose' },
 { name: 'Printers', image: printer.url, subtitle: 'Bring ideas to paper' },
 { name: 'Components', image: components.url, subtitle: 'Build something better' },
 { name: 'Accessories', image: accessories.url, subtitle: 'Complete your setup' },
 { name: 'Networking', image: networking.url, subtitle: 'Stay connected' },
];
export const products = [
 { id: 'asus-vivobook', name: 'ASUS Vivobook 15', category: 'Laptops', brand: 'ASUS', price: 189900, image: laptop.url, specs: 'Intel Core i5 · 8GB RAM · 512GB SSD', tag: 'EVERYDAY ESSENTIAL', condition: 'New' },
 { id: 'custom-gaming-pc', name: 'Custom Gaming Desktop', category: 'Desktops', brand: 'City Computers', price: 249000, image: desktop.url, specs: 'Intel Core i5 · 16GB RAM · RTX 3060', tag: 'BUILT FOR YOU', condition: 'New' },
 { id: 'canon-pixma', name: 'Canon PIXMA G3010', category: 'Printers', brand: 'Canon', price: 68500, image: printer.url, specs: 'Print, scan & copy · Wi-Fi · Ink tank', tag: 'HOME & OFFICE', condition: 'New' },
 { id: 'wireless-headphones', name: 'Wireless Headphones', category: 'Accessories', brand: 'Logitech', price: 15900, image: accessories.url, specs: 'Bluetooth · Wireless · Comfortable fit', tag: 'UPGRADE YOUR EVERYDAY', condition: 'New' },
 { id: 'graphics-upgrade', name: 'GeForce RTX 3060', category: 'Components', brand: 'NVIDIA', price: 119000, image: components.url, specs: '12GB GDDR6 · Dual fan · PCIe 4.0', tag: 'MORE PERFORMANCE', condition: 'New' },
 { id: 'wifi-router', name: 'TP-Link Archer Wi-Fi Router', category: 'Networking', brand: 'TP-Link', price: 18900, image: networking.url, specs: 'Dual-band · Gigabit · Four antennas', tag: 'BETTER CONNECTED', condition: 'New' },
 { id: 'used-office-laptop', name: 'Pre-owned Office Laptop', category: 'Laptops', brand: 'Dell', price: 79000, image: laptop.url, specs: 'Intel Core i5 · 8GB RAM · 256GB SSD', tag: 'PRE-OWNED', condition: 'Used' },
];
export type Product = typeof products[number];
export const money = (value: number) => `Rs. ${value.toLocaleString('en-LK')}`;
export function filterProducts(q = '', category = '', brand = '', max = 500000, condition = '') {
 return products.filter(p => (!category || p.category === category) && (!brand || p.brand === brand) && (!condition || p.condition === condition) && p.price <= max && `${p.name} ${p.specs} ${p.brand}`.toLowerCase().includes(q.toLowerCase()));
}
export function cartTotal(cart: Record<string, number>) {
 return products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);
}
export function pageHead(title: string, description: string) {
 return { meta: [{ title: `${title} | City Computers` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | City Computers` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
