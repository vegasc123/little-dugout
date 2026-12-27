// What the shop sells, and what it costs. The server trusts ONLY this file for prices:
// the browser says what is in the bag, never how much it costs.
// Keep the numbers in step with CAT / TEES in index.html (those are only for showing prices on the page).
// Kids sizes for the jersey and the tees. Keep in step with KID_SIZES in app.js and with size-guide.html.
export const KID_SIZES = ['2T', '3T', '4T', '5T', 'YXS', 'YS', 'YM', 'YL'];
export const CUSTOM = {
  jersey: { cents: 3499, sizes: KID_SIZES, name: 'Custom jersey' },
  cap: { cents: 1999, sizes: ['one'], name: 'Custom cap' },
  ball: { cents: 1499, sizes: ['official'], name: 'Custom baseball' },
};
export const TEE_CENTS = 2499;
export const TEE_SIZES = KID_SIZES;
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
export const SIZE_NAMES = { ...Object.fromEntries(KID_SIZES.map((s) => [s, 'Size ' + s])), one: 'One size', official: 'Official' };
