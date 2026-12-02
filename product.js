// Product catalogue. To use real photos, add an `image` path to any product,
// e.g. image: "images/mug.jpg" — otherwise a coloured placeholder is shown.
const PRODUCTS = [
  { id: 1, name: "perfectil max", category: "supplement", price:300,
    hue: 24, featured: true, image: "images/a.webp",description: "Supports skin health and radiance." },
  { id: 2, name: "wellman max", category: "supplement", price: 300,
    hue: 140, featured: false, image: "images/b.webp", description: "Natural stress relief, energy & immune support." },
  { id: 3, name: "nature's bounty L-Arginine 1000mg capsules", category: "supplement", price: 370,
    hue: 32, featured: true, image: "images/c.jpeg.jpeg", description: "Supports healthy blood flow and cardiovascular function." },
  { id: 4, name: "wellwoman max", category: "supplement", price: 310,
    hue: 210, featured: false, image: "images/d.jpeg.jpg",  description: "Supports women's health and well-being." },
  { id: 5, name: "wellwoman original", category: "supplement", price: 170,
    hue: 10, featured: true, image: "images/e.webp", description: "Supports women's health and well-being." },
  { id: 6, name: "slimming tea", category: "Weight management", price: 150,
    hue: 45, featured: false, image: "images/f.jpeg.jpeg", description: "Supports weight loss and metabolism." },
  { id: 7, name: "womens probiotic gummies", category: "supplement", price: 150,
    hue: 38, featured: false, image: "images/g.jpeg.jpeg", description: "Support your daily women’s wellness with these delicious cranberry-flavoured probiotic gummies." },
  { id: 8, name: "mason natural daily bladder comfort", category: "supplement", price: 370,
    hue: 330, featured: true, image: "images/h.jpeg.jpeg", description: "Supports bladder health and comfort." },
  { id: 9, name: "max curve coffee", category: "Weight management", price: 150,
    hue: 190, featured: false, image: "images/i.jpeg.jpeg", description: "Supports metabolism and fat burning." },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "₵" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}