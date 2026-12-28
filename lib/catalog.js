// What the shop sells, and what it costs. The server trusts ONLY this file for prices:
// the browser says what is in the bag, never how much it costs.
// Keep the numbers in step with CAT / TEES in index.html (those are only for showing prices on the page).
// Real garment sizes. Keep in step with JERSEY_SIZES and TEE_SIZES in app.js and with size-guide.html.
// Jersey: Champro BST72 youth. Tees: Rabbit Skins 3321 (2T to 5/6) and LAT 6101 (YS to YXL).
export const JERSEY_SIZES = ['YXXS', 'YXS', 'YS', 'YM', 'YL', 'YXL', 'Y2XL'];
export const TEE_SIZES = ['2T', '3T', '4T', '5/6', 'YS', 'YM', 'YL', 'YXL'];
export const CUSTOM = {
  jersey: { cents: 3499, sizes: JERSEY_SIZES, name: 'Custom jersey' },
  cap: { cents: 1999, sizes: ['one'], name: 'Custom cap' },
  ball: { cents: 1499, sizes: ['official'], name: 'Custom baseball' },
};
export const TEE_CENTS = 2499;
const ALL = ['gris-jaspeado', 'naranja', 'amarillo', 'verde-claro', 'verde-menta', 'aqua', 'azul', 'gris', 'azul-marino', 'carbon'];
const LIGHT = ['gris-jaspeado', 'naranja', 'amarillo', 'verde-claro', 'verde-menta', 'aqua'];
export const TEES = {
  miniballer: { name: 'Mini Baller tee', colors: LIGHT },
  batter: { name: 'The Slugger tee', colors: ALL },
  leaning: { name: 'Leaning In tee', colors: ALL },
  dirtdog: { name: 'Dirt Dog tee', colors: ALL },
  rookie: { name: 'The Rookie tee', colors: ALL },
  dugout: { name: 'Little Dugout tee', colors: ALL },
};
export const COLOR_NAMES = { 'gris-jaspeado': 'Heather gray', naranja: 'Orange', amarillo: 'Yellow', 'verde-claro': 'Light green', 'verde-menta': 'Mint', aqua: 'Aqua', azul: 'Blue', gris: 'Gray', 'azul-marino': 'Navy', carbon: 'Charcoal' };
export const FONTS = ['varsity', 'slab', 'block', 'speed', 'own'];
export const SIZE_NAMES = { ...Object.fromEntries([...JERSEY_SIZES, ...TEE_SIZES].map((s) => [s, 'Size ' + s])), one: 'One size', official: 'Official' };
