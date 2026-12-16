// Sample stores, products and orders, so a fresh site has something to show.
// Used by both the Node.js server and Cloudflare Workers. Added once: it is skipped when the demo
// sellers already exist (or were deleted on purpose, see SEED_DEMO), and it never touches real stores.
// Every demo seller logs in with the password "demo1234".
// Prices are in Ethiopian birr (ETB). Photos come from Unsplash (free to use).
import { hashPassword } from './passwords.js';

export const DEMO_PASSWORD = 'demo1234';

const photo = (id) => `https://images.unsplash.com/photo-${id}?w=600&h=600&fit=crop&q=75`;

// Product: [category, title, description, price, old price, source, availability, quantity, lead days, options, photo id]
export const DEMO_STORES = [
  {
    user: ['Sara', 'demo@xer.store'],
    store: ['Sara Style House', 'sara-style-house', 'Trendy Shein fashion: dresses, tops and bags. Many pieces on hand, the rest we order for you.', '+251911000001', 'Addis Ababa', '@sarastyle', '#ff4d6d'],
    products: [
      ['womens-fashion', 'Floral Wrap Midi Dress', 'Lightweight floral wrap dress with a self-tie belt. Perfect for summer.', 2400, 2900, 'shein', 'in_stock', 4, 0, 'S, M, L', '1572804013309-59a88b7e92f1'],
      ['womens-fashion', 'Off-Shoulder Ruffle Mini Dress', 'White ruffled mini dress with an elastic neckline.', 1950, null, 'shein', 'in_stock', 6, 0, 'XS, S, M, L', '1515372039744-b8f02a3ae446'],
      ['womens-fashion', 'Satin Maxi Slip Dress', 'Flowing satin maxi dress with a thigh slit. Powder blue.', 2700, null, 'shein', 'by_order', 0, 14, 'S, M, L, XL', '1539008835657-9e8e9680c956'],
      ['womens-fashion', 'Red Chiffon Evening Gown', 'Floor-length chiffon gown for weddings and parties.', 4800, 5500, 'shein', 'by_order', 0, 16, 'S, M, L', '1595777457583-95e059d581b8'],
      ['womens-fashion', 'Crochet Knit Poncho', 'Cream fringed poncho, one size.', 1300, null, 'shein', 'in_stock', 5, 0, '', '1434389677669-e08b4cac3105'],
      ['womens-fashion', 'Soft Cotton Basic Tee', 'Everyday crew-neck tee in heather grey.', 650, null, 'shein', 'in_stock', 15, 0, 'S, M, L, XL', '1564584217132-2271feaeb3c5'],
      ['womens-fashion', 'High-Waist Straight Jeans', 'Dark wash, comfortable high rise.', 1800, null, 'shein', 'by_order', 0, 14, '26, 28, 30, 32', '1624378439575-d8705ad7ae80'],
      ['womens-fashion', 'Pink Cargo Jogger Pants', 'Relaxed joggers with cuffed ankles.', 1400, null, 'shein', 'in_stock', 0, 0, 'S, M, L', '1594633312681-425c7b97ccd1'],
      ['bags-accessories', 'Woven Top-Handle Bag', 'Rattan-style bag with leather handle.', 1700, 2100, 'shein', 'in_stock', 3, 0, '', '1590874103328-eac38a683ce7'],
      ['bags-accessories', 'Structured Red Handbag', 'Faux leather handbag with shoulder strap.', 2200, null, 'shein', 'by_order', 0, 14, 'Red, Black', '1584917865442-de89df76afd3'],
      ['jewelry-watches', 'Crystal Pendant Necklace', 'Gold-tone chain with a teal crystal pendant.', 750, null, 'shein', 'by_order', 0, 12, '', '1599643478518-a784e5dc4c8f'],
      ['jewelry-watches', 'Rose Gold Sparkle Bracelet', 'Adjustable bracelet with rhinestones.', 600, null, 'shein', 'in_stock', 9, 0, '', '1611591437281-460bfbe1220a'],
      ['shoes', 'Platform Chunky Sneakers', 'Everyday chunky-sole sneakers.', 2300, null, 'shein', 'by_order', 0, 18, '37, 38, 39, 40', '1560769629-975ec94e6a86'],
    ],
  },
  {
    user: ['Yonas', 'yonas@xer.store'],
    store: ['Yonas Tech Imports', 'yonas-tech-imports', 'Original gadgets from Amazon. Ready stock in Addis, or we bring any Amazon item you want.', '+251911000002', 'Addis Ababa', 't.me/yonastech', '#2563eb'],
    products: [
      ['electronics', 'Wireless Noise Cancelling Earbuds', 'Bluetooth 5.3, 30 hours of battery with the case.', 4200, 5000, 'amazon', 'in_stock', 6, 0, '', '1590658268037-6bf12165a8df'],
      ['electronics', 'Over-Ear Wireless Headphones', 'Foldable, 40-hour battery, deep bass.', 5500, null, 'amazon', 'in_stock', 3, 0, 'Black', '1505740420928-5e560c06d30e'],
      ['electronics', 'Smart Watch Fitness Tracker', 'Heart rate, sleep tracking, 100+ sport modes.', 3900, null, 'amazon', 'by_order', 0, 21, 'Black, Silver', '1546868871-7041f2a55e12'],
      ['electronics', 'Minimal Analog Watch', 'White silicone strap, water resistant.', 1600, null, 'amazon', 'in_stock', 4, 0, '', '1523275335684-37898b6baf30'],
      ['electronics', 'Portable Bluetooth Speaker', 'Waterproof speaker with 12-hour battery.', 4500, 5200, 'amazon', 'by_order', 0, 21, 'Black, Blue', '1608043152269-423dbba4e7e1'],
      ['electronics', '13" Laptop (Refurbished)', '8 GB RAM, 256 GB SSD. Ordered to your specs.', 48000, null, 'amazon', 'by_order', 0, 25, '8GB/256GB, 16GB/512GB', '1496181133206-80ce9b88a853'],
      ['phone-accessories', 'USB-C Fast Charger + Cable', 'Fast charging for iPhone and Android.', 950, null, 'amazon', 'in_stock', 20, 0, '', '1583863788434-e58a36330cf0'],
      ['phone-accessories', 'Shockproof Phone Case', 'Slim case with raised edges to protect the screen.', 800, null, 'amazon', 'by_order', 0, 21, 'iPhone 14, iPhone 15, iPhone 16', '1601784551446-20c9e07cdbdb'],
      ['home-kitchen', 'Portable Blender', 'USB rechargeable, 380 ml. Smoothies anywhere.', 1600, null, 'amazon', 'in_stock', 5, 0, '', '1585515320310-259814833e62'],
      ['home-kitchen', 'Burr Coffee Grinder', '15 grind settings, from espresso to French press.', 6200, 7000, 'amazon', 'by_order', 0, 25, '', '1570222094114-d054a817e56b'],
      ['home-kitchen', 'Insulated Steel Water Bottle', 'Keeps drinks cold for 24 hours, 750 ml.', 900, null, 'amazon', 'in_stock', 0, 0, 'Green, Black', '1602143407151-7111542de6e8'],
    ],
  },
  {
    user: ['Hana', 'hana@xer.store'],
    store: ['Little Ones Corner', 'little-ones-corner', 'Kids clothes and toys from Shein & Amazon.', '+251911000003', 'Adama', '', '#16a34a'],
    products: [
      ['kids-baby', 'Bear Hooded Fleece Onesie', 'Warm fleece onesie with bear ears, 0–24 months.', 1200, null, 'shein', 'in_stock', 8, 0, '0-6M, 6-12M, 12-24M', '1522771930-78848d9293e8'],
      ['kids-baby', 'Kids Casual Outfit Set', 'Tee and shorts set for boys and girls.', 1100, 1350, 'shein', 'by_order', 0, 14, '4Y, 6Y, 8Y, 10Y', '1503944583220-79d8926ad5e2'],
      ['kids-baby', 'Baby Swim Float with Canopy', 'Inflatable float with sun shade, 6–36 months.', 950, null, 'amazon', 'in_stock', 4, 0, '', '1519689680058-324335c77eba'],
      ['toys', 'Building Bricks (1000 pcs)', 'Classic bricks, compatible with major brands.', 2500, null, 'amazon', 'in_stock', 3, 0, '', '1587654780291-39c9404d746b'],
      ['toys', 'Wooden Train Set', '50-piece wooden railway with a station.', 3200, null, 'amazon', 'by_order', 0, 21, '', '1596461404969-9ae70f2830c1'],
      ['toys', 'Soft Plush Animal Set', 'Six cuddly animals, safe for babies.', 1400, null, 'amazon', 'in_stock', 7, 0, '', '1515488042361-ee00e0ddd4e4'],
    ],
  },
  {
    user: ['Abel', 'abel@xer.store'],
    store: ['Abel Menswear & Sport', 'abel-menswear-sport', 'Suits, casual wear and sneakers for men. Most items on hand in Dire Dawa.', '+251911000004', 'Dire Dawa', '@abelmenswear', '#0f766e'],
    products: [
      ['mens-fashion', 'Slim Fit Check Suit (3 pcs)', 'Blue check jacket, vest and trousers.', 9500, 11000, 'amazon', 'by_order', 0, 21, '46, 48, 50, 52', '1594938298603-c8148c4dae35'],
      ['mens-fashion', 'Navy Slim Fit Blazer', 'Smart blazer for office and events.', 4800, null, 'shein', 'in_stock', 3, 0, 'M, L, XL', '1617137968427-85924c800a22'],
      ['mens-fashion', 'Faux Leather Biker Jacket', 'Black jacket with zip details.', 3900, null, 'shein', 'in_stock', 2, 0, 'M, L, XL', '1551028719-00167b16eac5'],
      ['mens-fashion', 'Classic White Tee', '100% cotton, regular fit.', 550, null, 'shein', 'in_stock', 25, 0, 'S, M, L, XL, XXL', '1521572163474-6864f9cf17ab'],
      ['mens-fashion', 'Black Logo Tee', 'Heavyweight cotton with a small chest print.', 700, null, 'shein', 'in_stock', 12, 0, 'M, L, XL', '1618354691373-d851c5c3a990'],
      ['mens-fashion', 'Crew Neck Sweatshirt', 'Soft fleece inside, off-white.', 1500, null, 'shein', 'by_order', 0, 14, 'M, L, XL', '1620799140408-edc6dcb6d633'],
      ['shoes', 'White Leather Sneakers', 'Clean low-top sneakers for every day.', 3600, null, 'amazon', 'in_stock', 4, 0, '40, 41, 42, 43, 44', '1608231387042-66d1773070a5'],
      ['shoes', 'Lightweight Running Shoes', 'Breathable mesh, cushioned sole.', 4200, 4900, 'amazon', 'by_order', 0, 21, '40, 41, 42, 43, 44', '1606107557195-0e29a4b5b4aa'],
      ['shoes', 'Suede Skate Shoes', 'Burgundy low-tops with a white sole.', 2600, null, 'amazon', 'in_stock', 0, 0, '41, 42, 43', '1525966222134-fcfa99b8ae77'],
      ['bags-accessories', 'Laptop Backpack', 'Fits a 15.6" laptop, water resistant.', 2100, null, 'amazon', 'in_stock', 6, 0, '', '1553062407-98eeb64c6a62'],
      ['bags-accessories', 'Classic Sunglasses', 'UV400 lenses, black frame.', 850, null, 'shein', 'in_stock', 10, 0, '', '1572635196237-14b3f281503f'],
      ['sports', 'Exercise Mat', 'Non-slip 6 mm mat for home workouts.', 1300, null, 'amazon', 'by_order', 0, 21, '', '1571019613454-1cb2f99b2d8b'],
    ],
  },
  {
    user: ['Meron', 'meron@xer.store'],
    store: ['Glow Beauty Bar', 'glow-beauty-bar', 'Skincare and makeup from Amazon and Shein. Original products only.', '+251911000005', 'Bahir Dar', 't.me/glowbeautybar', '#c026d3'],
    products: [
      ['beauty', 'Vitamin C Face Serum', 'Brightening serum with hyaluronic acid, 30 ml.', 1500, 1800, 'amazon', 'in_stock', 8, 0, '', '1608571423902-eed4a5ad8108'],
      ['beauty', 'Hydrating Body Lotion', 'Fast-absorbing lotion for dry skin, 200 ml.', 900, null, 'amazon', 'in_stock', 10, 0, '', '1620916566398-39f1143ab7be'],
      ['beauty', 'Skincare Starter Set', 'Cleanser, toner, moisturizer and eye cream.', 4200, null, 'amazon', 'by_order', 0, 21, '', '1598440947619-2c35fc9aa908'],
      ['beauty', 'Eyeshadow Palette + Brush Set', '35 shades with 5 brushes.', 1600, null, 'shein', 'in_stock', 5, 0, '', '1512496015851-a90fb38ba796'],
      ['beauty', 'Volume Mascara', 'Smudge-proof, lengthening mascara.', 550, null, 'shein', 'in_stock', 14, 0, '', '1631214540553-ff044a3ff1d4'],
      ['beauty', 'Moisturizing Lip Gloss Duo', 'Glossy finish, two shades.', 650, null, 'shein', 'by_order', 0, 12, 'Red, Nude', '1586495777744-4413f21062fa'],
    ],
  },
];

// Sample orders, so seller dashboards and order tracking have something to show.
// Track one on the site with its code and phone number, e.g. XS-DEMO01 / 0922000001.
// Order: [code, store slug, customer, phone, address, note, status, days ago, [[product title, qty, option], ...]]
export const DEMO_ORDERS = [
  ['XS-DEMO01', 'sara-style-house', 'Liya Tesfaye', '+251922000001', 'Bole, near Edna Mall, Addis Ababa', 'Please call before delivery', 'pending', 0,
    [['Floral Wrap Midi Dress', 1, 'M'], ['Rose Gold Sparkle Bracelet', 2, '']]],
  ['XS-DEMO02', 'sara-style-house', 'Bethlehem Alemu', '+251922000002', 'Piassa, Addis Ababa', '', 'ordered', 4,
    [['Red Chiffon Evening Gown', 1, 'S']]],
  ['XS-DEMO03', 'sara-style-house', 'Selam Girma', '+251922000003', 'CMC, Addis Ababa', '', 'delivered', 12,
    [['Off-Shoulder Ruffle Mini Dress', 1, 'S'], ['Woven Top-Handle Bag', 1, '']]],
  ['XS-DEMO04', 'yonas-tech-imports', 'Dawit Bekele', '+251922000004', 'Kazanchis, Addis Ababa', 'Office hours only', 'confirmed', 1,
    [['Wireless Noise Cancelling Earbuds', 1, ''], ['USB-C Fast Charger + Cable', 2, '']]],
  ['XS-DEMO05', 'yonas-tech-imports', 'Mekdes Haile', '+251922000005', 'Megenagna, Addis Ababa', '', 'out_for_delivery', 2,
    [['Portable Blender', 1, '']]],
  ['XS-DEMO06', 'yonas-tech-imports', 'Kalkidan Assefa', '+251922000006', 'Sarbet, Addis Ababa', '', 'cancelled', 6,
    [['Smart Watch Fitness Tracker', 1, 'Black']]],
  ['XS-DEMO07', 'little-ones-corner', 'Tigist Worku', '+251922000007', 'Kebele 04, Adama', '', 'arrived', 3,
    [['Wooden Train Set', 1, ''], ['Bear Hooded Fleece Onesie', 2, '6-12M']]],
  ['XS-DEMO08', 'abel-menswear-sport', 'Samuel Tadesse', '+251922000008', 'Kezira, Dire Dawa', 'Size 43 if 42 is out', 'pending', 0,
    [['White Leather Sneakers', 1, '42'], ['Classic White Tee', 3, 'L']]],
  ['XS-DEMO09', 'abel-menswear-sport', 'Nahom Getachew', '+251922000009', 'Sabian, Dire Dawa', '', 'delivered', 9,
    [['Navy Slim Fit Blazer', 1, 'L']]],
  ['XS-DEMO10', 'glow-beauty-bar', 'Hiwot Mulugeta', '+251922000010', 'Kebele 14, Bahir Dar', '', 'confirmed', 1,
    [['Vitamin C Face Serum', 1, ''], ['Volume Mascara', 2, '']]],
];

/** Adds the demo stores, products and orders unless they are already there. Returns true if it did. */
export async function seedDemo(db) {
  const emails = DEMO_STORES.map((s) => s.user[1]);
  const slugs = DEMO_STORES.map((s) => s.store[1]);
  const marks = (list) => list.map(() => '?').join(', ');
  const taken = await db.get(
    `SELECT (SELECT COUNT(*) FROM users WHERE email IN (${marks(emails)}))
          + (SELECT COUNT(*) FROM stores WHERE slug IN (${marks(slugs)})) AS n`,
    ...emails, ...slugs
  );
  if (taken.n > 0) return false;
  // One hash for all demo sellers keeps the first request on Cloudflare fast.
  const passwordHash = await hashPassword(DEMO_PASSWORD);
  const statements = [];
  const products = new Map(); // title -> { slug, price, availability, lead_days, image }

  for (const s of DEMO_STORES) {
    const [name, email] = s.user;
    const [storeName, slug, description, phone, city, social, color] = s.store;
    statements.push(['INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)', name, email, passwordHash]);
    statements.push([
      `INSERT INTO stores (owner_id, name, slug, description, phone, city, social, color)
       VALUES ((SELECT id FROM users WHERE email = ?), ?, ?, ?, ?, ?, ?, ?)`,
      email, storeName, slug, description, phone, city, social, color,
    ]);
    for (const [cat, title, desc, price, oldPrice, source, availability, qty, lead, options, photoId] of s.products) {
      const image = photo(photoId);
      products.set(title, { slug, price, availability, lead_days: lead, image });
      statements.push([
        `INSERT INTO products (store_id, category_id, title, description, price, old_price, image, source, availability, quantity, lead_days, options)
         VALUES ((SELECT id FROM stores WHERE slug = ?), (SELECT id FROM categories WHERE slug = ?), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        slug, cat, title, desc, price, oldPrice, image, source, availability, qty, lead, options,
      ]);
    }
  }

  for (const [code, slug, customer, phone, address, note, status, daysAgo, items] of DEMO_ORDERS) {
    const lines = items.map(([title, qty, option]) => {
      const p = products.get(title);
      if (!p || p.slug !== slug) throw new Error(`Demo order ${code}: unknown product "${title}"`);
      return { title, qty, option, ...p };
    });
    const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
    const when = `-${daysAgo} days`;
    const updated = daysAgo > 0 ? '+1 day' : '+0 days'; // last status change, never in the future
    statements.push([
      `INSERT INTO orders (code, store_id, customer_name, phone, address, note, status, total, created_at, updated_at)
       VALUES (?, (SELECT id FROM stores WHERE slug = ?), ?, ?, ?, ?, ?, ?, datetime('now', ?), datetime('now', ?, ?))`,
      code, slug, customer, phone, address, note, status, total, when, when, updated,
    ]);
    for (const l of lines) {
      statements.push([
        `INSERT INTO order_items (order_id, product_id, title, image, price, qty, option, availability, lead_days)
         VALUES ((SELECT id FROM orders WHERE code = ?),
                 (SELECT p.id FROM products p JOIN stores s ON s.id = p.store_id WHERE s.slug = ? AND p.title = ?),
                 ?, ?, ?, ?, ?, ?, ?)`,
        code, slug, l.title, l.title, l.image, l.price, l.qty, l.option, l.availability, l.lead_days,
      ]);
    }
  }

  await db.batch(statements);
  return true;
}
