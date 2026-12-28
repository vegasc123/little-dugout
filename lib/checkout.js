// Turns the bag the browser sends into a Stripe Checkout Session request.
// Everything is re-checked here: prices come from lib/catalog.js, text is cleaned, sizes and colors must exist.
import { CUSTOM, TEE_CENTS, TEE_SIZES, TEES, COLOR_NAMES, FONTS, SIZE_NAMES } from './catalog.js';
import { shippingFor, SHIPPING_LABEL } from './shipping.js';

const MAX_LINES = 20, MAX_QTY = 20;
const DESIGN_ID = /^[A-Za-z0-9_-]{12}$/;
const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, max);

export function buildSession({ items, lang, origin }) {
  if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINES) throw new Error('bad bag');
  let pieces = 0, custom = false;
  const line_items = [], meta = {};
  items.forEach((it, i) => {
    if (!it || typeof it !== 'object') throw new Error('bad item');
    const qty = Number(it.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) throw new Error('bad quantity');
    let name, cents, desc = [], tag;
    if (it.id === 'tee') {
      const tee = TEES[it.tee];
      if (!tee || !tee.colors.includes(it.color) || !TEE_SIZES.includes(it.size)) throw new Error('bad tee');
      name = tee.name; cents = TEE_CENTS;
      desc = [COLOR_NAMES[it.color], SIZE_NAMES[it.size]];
      tag = ['tee', it.tee, it.color, it.size];
    } else if (CUSTOM[it.id]) {
      const p = CUSTOM[it.id];
      if (!p.sizes.includes(it.size)) throw new Error('bad size');
      if (p.colors && !p.colors.includes(it.color)) throw new Error('bad color');
      name = p.name; cents = p.cents; custom = true;
      if (p.colors) desc.push(COLOR_NAMES[it.color]);
      if (it.id === 'jersey') {
        if (!FONTS.includes(it.font)) throw new Error('bad font');
        if (it.font === 'own') desc.push('Own lettering');
        else {
          const nombre = clean(it.nombre, 12), numero = clean(it.numero, 2);
          if (!/^[0-9]*$/.test(numero)) throw new Error('bad number');
          desc.push((nombre || 'No name') + ' #' + (numero || '0'), 'Font ' + it.font);
        }
      }
      if (it.id === 'ball' && it.texto) desc.push('Engraved: ' + clean(it.texto, 40));
      desc.push(SIZE_NAMES[it.size]);
      const files = Number.isInteger(it.files) && it.files > 0 && it.files <= 6 ? it.files : 0;
      if (files) desc.push(files + ' logo file(s)');
      let design = '';
      if (it.design != null && it.design !== '') {
        if (typeof it.design !== 'string' || !DESIGN_ID.test(it.design)) throw new Error('bad design id');
        design = it.design; desc.push('Design ' + design);
      }
      // Never take money for artwork we did not receive: the files are only reachable through the saved design.
      if ((files || it.font === 'own') && !design) throw new Error('missing artwork');
      tag = ['custom', it.id, ...(p.colors ? [it.color] : []), it.size, design];
    } else throw new Error('bad product');
    pieces += qty;
    line_items.push({
      quantity: qty,
      price_data: { currency: 'usd', unit_amount: cents, product_data: { name, ...(desc.length ? { description: desc.join(' · ') } : {}) } },
    });
    meta['item_' + (i + 1)] = (qty + 'x ' + tag.join('|') + (tag[0] === 'custom' ? '' : '') + ' ' + desc.join(' · ')).slice(0, 480);
  });
  const es = lang === 'es';
  const params = {
    mode: 'payment',
    line_items,
    locale: es ? 'es' : 'en',
    shipping_address_collection: { allowed_countries: ['US'] },
    phone_number_collection: { enabled: true },
    shipping_options: [{
      shipping_rate_data: {
        type: 'fixed_amount',
        fixed_amount: { amount: shippingFor(pieces), currency: 'usd' },
        display_name: SHIPPING_LABEL,
      },
    }],
    metadata: { ...meta, kind: custom ? 'custom-review' : 'ready', pieces: String(pieces) },
    payment_intent_data: { description: 'Little Dugout order', metadata: { kind: custom ? 'custom-review' : 'ready' }, ...(custom ? { capture_method: 'manual' } : {}) },
    success_url: origin + '/?checkout=success',
    cancel_url: origin + '/?checkout=cancel',
  };
  if (custom) {
    params.custom_text = { submit: { message: es
      ? 'Tu pedido personalizado se autoriza ahora y se cobra cuando confirmemos tu diseño.'
      : 'Your custom order is authorized now and charged once we confirm your design.' } };
  }
  if (process.env.STRIPE_TAX === '1') params.automatic_tax = { enabled: true };
  return { params, custom, pieces };
}
