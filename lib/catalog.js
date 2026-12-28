// What the shop sells, and what it costs. The server trusts ONLY this file for prices:
// the browser says what is in the bag, never how much it costs.
// Keep the numbers in step with CAT / TEES in index.html (those are only for showing prices on the page).
// Real garment sizes. Keep in step with JERSEY_SIZES and TEE_SIZES in app.js and with size-guide.html.
// Jersey: Champro BST72 youth. Tees: Rabbit Skins 3321 (2T to 5/6) and LAT 6101 (YS to YXL). Cap: 1010 Hats youth 5-panel (ages 4 to 8).
export const JERSEY_SIZES = ['YXXS', 'YXS', 'YS', 'YM', 'YL', 'YXL', 'Y2XL'];
export const TEE_SIZES = ['2T', '3T', '4T', '5/6', 'YS', 'YM', 'YL', 'YXL'];
export const CUSTOM = {
  jersey: { cents: 3499, sizes: JERSEY_SIZES, name: 'Custom jersey' },
  cap: { cents: 1999, sizes: ['one'], colors: ['black-rope', 'deep-blue'], name: 'Custom cap' },
  ball: { cents: 1499, sizes: ['official'], name: 'Custom baseball' },
};
export const TEE_CENTS = 2499;
// Garment color names used by the supplier for both tee styles; they are what goes on the order.
const ALL = ['heather', 'sunset', 'butter', 'sage', 'saltwater', 'light-blue', 'vintage-indigo', 'granite-heather', 'navy', 'vintage-smoke'];
const LIGHT = ['heather', 'sunset', 'butter', 'sage', 'saltwater', 'light-blue'];
export const TEES = {
  miniballer: { name: 'Mini Baller tee', colors: LIGHT },
  batter: { name: 'The Slugger tee', colors: ALL },
  leaning: { name: 'Leaning In tee', colors: ALL },
  dirtdog: { name: 'Dirt Dog tee', colors: ALL },
  rookie: { name: 'The Rookie tee', colors: ALL },
  dugout: { name: 'Little Dugout tee', colors: ALL },
};
export const COLOR_NAMES = { 'heather': 'Heather', 'sunset': 'Sunset', 'butter': 'Butter', 'sage': 'Sage', 'saltwater': 'Saltwater', 'light-blue': 'Light Blue', 'vintage-indigo': 'Vintage Indigo', 'granite-heather': 'Granite Heather', 'navy': 'Navy', 'vintage-smoke': 'Vintage Smoke', 'black-rope': 'Black with White Rope', 'deep-blue': 'Deep Blue' };
export const FONTS = ['varsity', 'slab', 'block', 'speed', 'own'];
export const SIZE_NAMES = { ...Object.fromEntries([...JERSEY_SIZES, ...TEE_SIZES].map((s) => [s, 'Size ' + s])), one: 'One size (ages 4-8)', official: 'Official' };
