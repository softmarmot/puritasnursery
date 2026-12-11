// EXAMPLE catalog data. These are sample listings to show how a plant
// catalog could work on the site. They are not Puritas Nursery's real
// stock, and no prices are listed on purpose. Replace with Dale's actual
// inventory (or remove `example: true` items) before launch.

export const catalogIsExample = true;

export const catalogCategories = [
  { id: 'annuals', label: 'Annuals' },
  { id: 'perennials', label: 'Perennials' },
  { id: 'vegetables', label: 'Vegetables & herbs' },
  { id: 'shrubs', label: 'Shrubs' },
  { id: 'trees', label: 'Trees' },
  { id: 'baskets', label: 'Hanging baskets' }
];

export const seasons = [
  { id: 'spring', label: 'Spring' },
  { id: 'summer', label: 'Summer' },
  { id: 'fall', label: 'Fall' }
];

export const lightLevels = [
  { id: 'sun', label: 'Full sun' },
  { id: 'part', label: 'Part shade' },
  { id: 'shade', label: 'Shade' }
];

// light: list of light levels the plant tolerates.
// seasons: when it is typically on the benches.
export const plants = [
  { name: 'Petunia', latin: 'Petunia × hybrida', category: 'annuals', light: ['sun'], seasons: ['spring', 'summer'], note: 'Nonstop color for beds, pots and baskets.', tag: 'Grown on site' },
  { name: 'Impatiens', latin: 'Impatiens walleriana', category: 'annuals', light: ['part', 'shade'], seasons: ['spring', 'summer'], note: 'The go-to flower for shady porches.', tag: 'Grown on site' },
  { name: 'Marigold', latin: 'Tagetes patula', category: 'annuals', light: ['sun'], seasons: ['spring', 'summer'], note: 'Tough, cheerful and great next to the tomatoes.' },
  { name: 'Pansy', latin: 'Viola × wittrockiana', category: 'annuals', light: ['sun', 'part'], seasons: ['spring', 'fall'], note: 'Shrugs off cool nights in April and October.' },
  { name: 'Garden mum', latin: 'Chrysanthemum × morifolium', category: 'perennials', light: ['sun'], seasons: ['fall'], note: 'Fall color for steps, planters and beds.', tag: 'Seasonal' },
  { name: 'Hosta', latin: 'Hosta spp.', category: 'perennials', light: ['part', 'shade'], seasons: ['spring', 'summer'], note: 'Bold leaves for the shady side of the house.' },
  { name: 'Black-eyed Susan', latin: 'Rudbeckia hirta', category: 'perennials', light: ['sun'], seasons: ['summer', 'fall'], note: 'Ohio native that pollinators love.', tag: 'Native' },
  { name: 'Purple coneflower', latin: 'Echinacea purpurea', category: 'perennials', light: ['sun', 'part'], seasons: ['summer'], note: 'Drought tolerant once settled, and a bee favorite.', tag: 'Native' },
  { name: 'Daylily', latin: 'Hemerocallis spp.', category: 'perennials', light: ['sun', 'part'], seasons: ['spring', 'summer'], note: 'Nearly indestructible summer bloomer.' },
  { name: 'Tomato starts', latin: 'Solanum lycopersicum', category: 'vegetables', light: ['sun'], seasons: ['spring'], note: 'Slicers, cherries and heirlooms for the backyard plot.', tag: 'Grown on site' },
  { name: 'Pepper starts', latin: 'Capsicum annuum', category: 'vegetables', light: ['sun'], seasons: ['spring'], note: 'Sweet and hot varieties, ready to plant after frost.', tag: 'Grown on site' },
  { name: 'Basil', latin: 'Ocimum basilicum', category: 'vegetables', light: ['sun'], seasons: ['spring', 'summer'], note: 'Plant a few near the kitchen door.' },
  { name: 'Hydrangea', latin: 'Hydrangea macrophylla', category: 'shrubs', light: ['part'], seasons: ['spring', 'summer'], note: 'Big summer blooms; ask us about pink vs blue.' },
  { name: 'Boxwood', latin: 'Buxus spp.', category: 'shrubs', light: ['sun', 'part'], seasons: ['spring', 'summer', 'fall'], note: 'Evergreen structure for hedges and borders.' },
  { name: 'Arborvitae', latin: 'Thuja occidentalis', category: 'shrubs', light: ['sun', 'part'], seasons: ['spring', 'fall'], note: 'Fast privacy screen for city lots.' },
  { name: 'Red maple', latin: 'Acer rubrum', category: 'trees', light: ['sun', 'part'], seasons: ['spring', 'fall'], note: 'Native shade tree with brilliant fall color.', tag: 'Native' },
  { name: 'Serviceberry', latin: 'Amelanchier canadensis', category: 'trees', light: ['sun', 'part'], seasons: ['spring', 'fall'], note: 'Spring flowers, summer berries for the birds.', tag: 'Native' },
  { name: 'Fern basket', latin: 'Nephrolepis exaltata', category: 'baskets', light: ['part', 'shade'], seasons: ['spring', 'summer'], note: 'Classic porch basket for covered entries.' },
  { name: 'Mixed flower basket', latin: 'Assorted annuals', category: 'baskets', light: ['sun', 'part'], seasons: ['spring', 'summer'], note: 'Ready-made color to hang the day you buy it.', tag: 'Grown on site' }
];
