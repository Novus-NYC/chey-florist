import type { Product } from './types';

export const occasionLinks = [
  ['Love & Romance', '/collections/love-romance'],
  ['Birthday', '/collections/birthday'],
  ['Sympathy', '/sympathy'],
  ['Well Wishes', '/collections/well-wishes'],
  ['Just Because', '/collections/just-because'],
  ['Plants', '/collections/plants'],
] as const;

function arrangement(
  category: string,
  slug: string,
  name: string,
  leadTime: string,
  fullDescription: string,
  options: [string, number][],
  photos: string[],
): Product {
  return {
    category, slug, name, leadTime, fullDescription,
    price: options.length ? Math.min(...options.map(([, price]) => price)) : null,
    variants: options.map(([name, price], index) => ({ name, price, sku: `${slug}-${index + 1}` })),
    subcategory: '', compareAtPrice: null, availability: 'available',
    badges: [], imagePaths: photos.map((photo) => `/chey-collection/${photo}.webp`), sourcePageUrl: '', sourceMarkdownFile: '',
  };
}

export const featuredArrangements = [
  arrangement('birthday', 'peek-a-boo-puppy-vase', 'Peek-a-Boo Puppy Vase', 'At least 1 day’s notice',
    'A puppy-themed birthday arrangement in a vase. Choose the standard or medium size.',
    [['Standard', 65], ['Medium', 80]], ['peek-a-boo-puppy-vase', 'peek-a-boo-puppy-vase-medium']),
  arrangement('love-romance', 'puppy-lovers', 'Puppy Lovers', 'At least 1 week’s notice',
    'A puppy-themed floral arrangement from our Love & Romance collection.',
    [['Standard', 180]], ['puppy-lovers', 'puppy-lovers-basket', 'puppy-lovers-wrapped']),
];

export const cheyArrangements = [
  ...featuredArrangements,
  arrangement('love-romance', 'chey-roses', 'Roses', 'Lead time varies by color',
    'Red, white and pink may be available the same day. Allow at least 2 days for yellow or orange, and at least 1 week for blue or rainbow.',
    [['12 roses', 90], ['18 roses', 120], ['24 roses', 150]], ['roses', 'roses-dark']),
  arrangement('love-romance', 'shades-of-pink', 'Shades of Pink', 'At least 3 days’ notice',
    'A pink arrangement available in a vase or basket.', [['Vase', 105], ['Basket', 110]], ['shades-of-pink-vase', 'shades-of-pink-basket']),
  arrangement('love-romance', 'chey-designers-choice', 'Designer’s Choice', 'Same-day availability',
    'Let the florist select the flowers and compose an arrangement for your occasion.',
    [['$55 arrangement', 55], ['$65 arrangement', 65], ['$75 arrangement', 75], ['$85 arrangement', 85], ['$95 arrangement', 95]], ['designers-choice']),
  arrangement('birthday', 'color-my-day-bouquet', 'Color My Day Bouquet', 'Same-day availability',
    'A hand-tied birthday bouquet with lime-colored flowers, hydrangeas, chrysanthemums, and roses.',
    [['Hand-tied', 89.99], ['With vase', 99.99]], ['color-my-day']),
  arrangement('birthday', 'blue-spritz', 'Blue Spritz', 'At least 2 days’ notice',
    'A hand-tied birthday bouquet with an optional vase.', [['Hand-tied', 85], ['With vase', 95]], ['blue-spritz', 'blue-spritz-hand-tied']),
  arrangement('birthday', 'pink-and-white-birthday-vase', 'Pink & White Mixed Birthday Vase', 'Same-day availability',
    'A mixed pink and white birthday arrangement in a vase.', [['Standard', 55], ['Medium', 75], ['Large', 95]], ['mixed-birthday-vase']),
  arrangement('sympathy', 'all-white-mixed-sympathy-arrangement', 'All-White Mixed Sympathy Arrangement', 'Same-day availability',
    'An all-white mixed floral arrangement for expressing sympathy.', [['Small', 60], ['Medium', 85], ['Large', 100]], ['white-sympathy', 'white-sympathy-alt']),
  arrangement('sympathy', 'chey-floor-basket', 'Sympathy Floor Basket', 'Same-day availability',
    'Floor baskets range from $100 to $200. Call to discuss flower choices and pricing for the service.', [['Starting price', 100]], ['floor-basket']),
  arrangement('sympathy', 'chey-standing-spray', 'Standard Oval Standing Spray', 'Same-day availability',
    'An oval standing spray with a choice of two accent colors.', [['Starting price', 150]], ['oval-spray']),
  arrangement('sympathy', 'chey-standing-cross', 'Funeral Standing Cross', 'Same-day availability',
    'Standing floral crosses start at $250. Call to discuss colors and service timing.', [['Starting price', 250]], ['standing-cross']),
];
