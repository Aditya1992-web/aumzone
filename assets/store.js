// ── Aum Zone · Product Catalog & Store Utilities ──────────────────────────────

// Product images — curated Unsplash CDN photos (no API key, stable direct links)
const AZ_IMAGES = {
  // Rudraksha beads — brown/earthy prayer beads
  mala5:    "https://images.unsplash.com/photo-1602528495981-13c3b4e6e2e2?w=600&h=600&fit=crop&q=80",
  mukhi14:  "https://images.unsplash.com/photo-1600298882283-dbc81e0c2f48?w=600&h=600&fit=crop&q=80",
  bracelet: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop&q=80",
  // Crystals — purple/pink/clear mineral specimens
  amethyst: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=600&h=600&fit=crop&q=80",
  rose:     "https://images.unsplash.com/photo-1603791239531-1dda55e194a6?w=600&h=600&fit=crop&q=80",
  quartz:   "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=600&fit=crop&q=80",
  // Daily Pooja items
  deepam:   "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&h=600&fit=crop&q=80",
  incense:  "https://images.unsplash.com/photo-1544750969-5d35a2e2c59b?w=600&h=600&fit=crop&q=80",
  zen:      "https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=600&h=600&fit=crop&q=80",
  // Journal / blog images
  journal1: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop&q=80",
  journal2: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=500&fit=crop&q=80",
  journal3: "https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=800&h=500&fit=crop&q=80",
  himalayas:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1000&fit=crop&q=80",
};

// ── Product Catalog ────────────────────────────────────────────────────────────
const PRODUCTS = [
  // Rudraksha
  {
    id: 1, name: "5 Mukhi Nepali Mala", category: "Rudraksha",
    subcategory: "Jap Mala Collection",
    price: 128, originalPrice: 160,
    badge: "Best Seller", rating: 4.9, reviews: 284,
    img: AZ_IMAGES.mala5,
    images: [AZ_IMAGES.mala5, AZ_IMAGES.mukhi14, AZ_IMAGES.bracelet],
    shortDesc: "108-bead authentic Panchmukhi Rudraksha from Nepal",
    desc: "Handpicked from the sacred foothills of Nepal, this authentic 108-bead mala carries the energy of Panchmukhi Rudraksha — ideal for Japa meditation, pranayama, and chakra alignment. Each bead is strung on natural silk thread with a guru bead and tassel. Energised and certified.",
    specs: { Origin: "Nepal", Beads: "108 + 1 Guru", Size: "8–10 mm", Thread: "Natural silk", Weight: "~85 g", Certification: "Lab certified" },
    tags: ["meditation", "rudraksha", "mala", "japa"], inStock: true, featured: true
  },
  {
    id: 2, name: "14 Mukhi Collector Bead", category: "Rudraksha",
    subcategory: "Collector Grade",
    price: 850, originalPrice: null,
    badge: "Limited Edition", rating: 5.0, reviews: 42,
    img: AZ_IMAGES.mukhi14,
    images: [AZ_IMAGES.mukhi14, AZ_IMAGES.mala5],
    shortDesc: "Extremely rare 14 Mukhi Hanuman Rudraksha, collector grade",
    desc: "One of the rarest beads in Vedic tradition, the 14 Mukhi Hanuman Rudraksha is revered as the eye of Lord Shiva. This collector-grade specimen from Java has natural, well-defined facets with a deep brown colour and no cracks. Comes with a silver cap and a certificate of authenticity.",
    specs: { Origin: "Java, Indonesia", Mukhis: "14", Size: "22 mm", Weight: "3.8 g", Cap: "92.5 Silver", Certification: "Govind Rudraksha Lab" },
    tags: ["rudraksha", "collector", "rare", "powerful"], inStock: true, featured: false
  },
  {
    id: 3, name: "Panchmukhi Bracelet", category: "Rudraksha",
    subcategory: "Bracelets",
    price: 45, originalPrice: 60,
    badge: "Artisan Crafted", rating: 4.7, reviews: 156,
    img: AZ_IMAGES.bracelet,
    images: [AZ_IMAGES.bracelet, AZ_IMAGES.mala5],
    shortDesc: "Elastic 5 Mukhi Rudraksha bracelet with silver spacers",
    desc: "A wearable daily protection and meditation tool — this 5 Mukhi bracelet features 10 mm beads on an elastic cord with oxidised silver spacers. Lightweight enough for all-day wear, it keeps the calming energy of Jupiter close to the skin.",
    specs: { Beads: "5 Mukhi", Size: "10 mm", Wrist: "Adjustable 16–19 cm", Spacers: "Oxidised silver", Cord: "Elastic nylon" },
    tags: ["bracelet", "rudraksha", "wearable", "daily"], inStock: true, featured: true
  },
  // Crystals
  {
    id: 4, name: "Uruguayan Amethyst Cluster", category: "Crystals",
    subcategory: "Crystal Cluster",
    price: 75, originalPrice: null,
    badge: null, rating: 4.8, reviews: 198,
    img: AZ_IMAGES.amethyst,
    images: [AZ_IMAGES.amethyst, AZ_IMAGES.quartz, AZ_IMAGES.rose],
    shortDesc: "Deep violet Uruguayan Amethyst cluster, ~930 g",
    desc: "Sourced directly from the caves of Uruguay, this deep-violet amethyst cluster radiates a calming, high-frequency energy. Perfect for meditation corners, bedroom décor, or as a chakra-cleansing tool. Each piece is unique — colour, size, and formation will vary.",
    specs: { Origin: "Uruguay", Weight: "~930 g", Colour: "Deep violet", Chakra: "Crown / Third Eye", Size: "13–16 cm", Hardness: "7 Mohs" },
    tags: ["amethyst", "cluster", "meditation", "protection"], inStock: true, featured: true
  },
  {
    id: 5, name: "Madagascar Rose Quartz", category: "Crystals",
    subcategory: "Crystal Natural",
    price: 32, originalPrice: null,
    badge: null, rating: 4.6, reviews: 320,
    img: AZ_IMAGES.rose,
    images: [AZ_IMAGES.rose, AZ_IMAGES.amethyst],
    shortDesc: "Soft pink Rose Quartz heart — the stone of unconditional love",
    desc: "This hand-polished Rose Quartz heart from Madagascar is the quintessential stone of unconditional love, self-care, and emotional healing. Hold it during meditation, place it on your heart chakra, or keep it on your desk as a daily reminder to lead with compassion.",
    specs: { Origin: "Madagascar", Weight: "~157 g", Colour: "Pale to medium pink", Chakra: "Heart", Size: "6 × 5 cm", Hardness: "7 Mohs" },
    tags: ["rose quartz", "love", "healing", "heart"], inStock: true, featured: false
  },
  {
    id: 6, name: "Clear Quartz Tower", category: "Crystals",
    subcategory: "Crystal Tower",
    price: 58, originalPrice: 70,
    badge: "High Vibes", rating: 4.9, reviews: 87,
    img: AZ_IMAGES.quartz,
    images: [AZ_IMAGES.quartz, AZ_IMAGES.amethyst],
    shortDesc: "Clear Quartz polished tower — master amplifier crystal",
    desc: "Known as the 'master healer', this pristine Clear Quartz tower amplifies intentions and the energy of surrounding crystals. Highly polished from a single piece of natural quartz, it makes a stunning centrepiece for altars or healing grids.",
    specs: { Origin: "Brazil", Weight: "~101 g", Colour: "Crystal clear", Chakra: "All / Crown", Height: "8–10 cm", Hardness: "7 Mohs" },
    tags: ["quartz", "tower", "amplifier", "healer"], inStock: true, featured: true
  },
  {
    id: 7, name: "Black Tourmaline Tower", category: "Crystals",
    subcategory: "Crystal Tower",
    price: 72, originalPrice: null,
    badge: "Protective", rating: 4.8, reviews: 113,
    img: AZ_IMAGES.quartz,
    images: [AZ_IMAGES.quartz, AZ_IMAGES.amethyst],
    shortDesc: "Black Tourmaline tower — powerful EMF & psychic shield",
    desc: "Black Tourmaline is the premier stone of protection — it creates an energetic shield against negative energies, EMF radiation, and psychic attacks. This polished tower is ideal for placing near electronic devices, doorways, or in each corner of a room for a full protective grid.",
    specs: { Origin: "India", Weight: "~890 g", Colour: "Opaque black", Chakra: "Root", Size: "10–13 cm", Hardness: "7–7.5 Mohs" },
    tags: ["tourmaline", "protection", "grounding", "EMF"], inStock: true, featured: false
  },
  // Natural Crystals
  {
    id: 8, name: "Golden Pyrite Cluster", category: "Natural Crystals",
    subcategory: "Crystal Cluster",
    price: 120, originalPrice: 145,
    badge: "Premium", rating: 4.9, reviews: 64,
    img: AZ_IMAGES.amethyst,
    images: [AZ_IMAGES.amethyst, AZ_IMAGES.quartz],
    shortDesc: "Metallic Golden Pyrite 'Fool's Gold' cluster, ~300 g",
    desc: "Pyrite — 'Fool's Gold' — is the stone of abundance, willpower, and vitality. This museum-grade cluster from Peru has brilliant metallic facets that catch light beautifully. Keep it in your workspace or wealth corner to invite prosperity and boost motivation.",
    specs: { Origin: "Peru", Weight: "~300 g", Colour: "Metallic gold", Chakra: "Solar Plexus", Size: "8–10 cm", Hardness: "6–6.5 Mohs" },
    tags: ["pyrite", "abundance", "prosperity", "wealth"], inStock: true, featured: true
  },
  {
    id: 9, name: "Desert Rose Crystal", category: "Natural Crystals",
    subcategory: "Crystal Natural",
    price: 55, originalPrice: null,
    badge: null, rating: 4.7, reviews: 45,
    img: AZ_IMAGES.rose,
    images: [AZ_IMAGES.rose, AZ_IMAGES.amethyst],
    shortDesc: "Selenite Desert Rose formation from the Sahara, ~616 g",
    desc: "Formed over thousands of years in dry, arid desert basins, the Desert Rose is a natural Selenite formation that resembles the petals of a rose. Associated with clarity of mind, creativity, and energetic cleansing, it is a mesmerising natural sculpture.",
    specs: { Origin: "Morocco (Sahara)", Weight: "~616 g", Colour: "Sandy beige / cream", Chakra: "Crown / Sacral", Size: "10–12 cm", Hardness: "2 Mohs" },
    tags: ["selenite", "desert rose", "clarity", "cleansing"], inStock: true, featured: false
  },
  // Crystal Pyramids
  {
    id: 10, name: "7 Chakra Crystal Pyramid", category: "Crystal Pyramids",
    subcategory: "Crystal Pyramid",
    price: 85, originalPrice: null,
    badge: "Healing", rating: 4.8, reviews: 92,
    img: AZ_IMAGES.amethyst,
    images: [AZ_IMAGES.amethyst, AZ_IMAGES.quartz, AZ_IMAGES.rose],
    shortDesc: "7-layer chakra pyramid with gemstone inlays — healing & balance",
    desc: "Each tier of this hand-crafted pyramid contains a layer of genuine gemstones aligned with the seven chakras: Amethyst (Crown), Lapis Lazuli (Third Eye), Blue Lace Agate (Throat), Green Aventurine (Heart), Yellow Citrine (Solar Plexus), Carnelian (Sacral), and Red Jasper (Root).",
    specs: { Stones: "7 chakra gemstones", Base: "9 cm × 9 cm", Height: "7 cm", Weight: "~320 g", Binding: "Copper wire & resin", Origin: "India" },
    tags: ["chakra", "pyramid", "healing", "balance"], inStock: true, featured: true
  },
  {
    id: 11, name: "Amethyst Orgonite Pyramid", category: "Crystal Pyramids",
    subcategory: "Orgonite Pyramid",
    price: 95, originalPrice: 110,
    badge: null, rating: 4.6, reviews: 77,
    img: AZ_IMAGES.amethyst,
    images: [AZ_IMAGES.amethyst, AZ_IMAGES.quartz],
    shortDesc: "Orgonite pyramid with Amethyst, copper coil & gold flake",
    desc: "Orgonite combines organic resin, metallic shavings, and crystals to transform stagnant DOR (dead orgone energy) into POR (positive orgone). This pyramid is packed with Amethyst chips, a copper Tensor ring coil, and 24k gold flake within a clear resin matrix.",
    specs: { Stones: "Amethyst chips", Metals: "Copper coil + gold flake", Base: "8 cm × 8 cm", Height: "6 cm", Weight: "~280 g", Origin: "India" },
    tags: ["orgonite", "amethyst", "EMF", "energy"], inStock: true, featured: false
  },
  // Daily Pooja
  {
    id: 12, name: "Authentic Brass Deepam", category: "Daily Pooja",
    subcategory: "Lamps",
    price: 89, originalPrice: null,
    badge: null, rating: 4.9, reviews: 210,
    img: AZ_IMAGES.deepam,
    images: [AZ_IMAGES.deepam, AZ_IMAGES.incense],
    shortDesc: "Traditional 5-wick brass oil lamp, hand-cast in Kanchipuram",
    desc: "A sacred heirloom piece hand-cast by third-generation artisans in Kanchipuram. This five-wick Deepam is made from 80% brass with intricate Tanjore-style engravings on the base. Use with sesame or coconut oil for daily puja rituals. Comes with a velvet gift box.",
    specs: { Material: "80% Brass", Wicks: "5", Height: "22 cm", Weight: "~680 g", Finish: "Antique polish", Origin: "Kanchipuram, Tamil Nadu" },
    tags: ["brass", "deepam", "lamp", "puja", "pooja"], inStock: true, featured: true
  },
  {
    id: 13, name: "Sandalwood Incense Sticks", category: "Daily Pooja",
    subcategory: "Incense",
    price: 18, originalPrice: 22,
    badge: "Temple Grade", rating: 4.8, reviews: 430,
    img: AZ_IMAGES.incense,
    images: [AZ_IMAGES.incense, AZ_IMAGES.deepam],
    shortDesc: "100% organic temple-grade Sandalwood agarbatti, 50 sticks",
    desc: "These premium agarbatti are hand-rolled on bamboo sticks using pure Mysore Sandalwood paste — no synthetic fragrances, no chemical binders. Burn time is ~45 minutes per stick. The scent is deep, woody, and sacred — the same used in Tirupati temple rituals.",
    specs: { Material: "Pure Mysore Sandalwood", Sticks: "50 per pack", Burn Time: "~45 min each", Length: "23 cm", Binding: "Charcoal-free", Origin: "Mysore, Karnataka" },
    tags: ["incense", "sandalwood", "agarbatti", "puja"], inStock: true, featured: false
  },
  // Collections / Sets
  {
    id: 14, name: "Zen Meditation Set", category: "Collections",
    subcategory: "Gift Sets",
    price: 240, originalPrice: 295,
    badge: "Curated Set", rating: 4.9, reviews: 155,
    img: AZ_IMAGES.zen,
    images: [AZ_IMAGES.zen, AZ_IMAGES.mala5, AZ_IMAGES.incense],
    shortDesc: "Complete meditation kit: mala, crystal, incense & journal",
    desc: "Our flagship gift set brings together everything needed to establish a daily meditation practice: one 5 Mukhi Rudraksha mala (108 beads), one Clear Quartz point, one sandalwood incense pack (25 sticks), a rolled beeswax candle, and a handmade cotton pouch. A meaningful gift for any seeker.",
    specs: { Contents: "Mala + Crystal Point + Incense + Candle + Pouch", Pouch: "Handloom cotton", Candle: "Beeswax, 4 hrs", Packaging: "Recycled gift box", Origin: "India" },
    tags: ["set", "gift", "meditation", "starter", "kit"], inStock: true, featured: true
  },
  {
    id: 15, name: "7 Chakra Reiki Set", category: "Collections",
    subcategory: "Reiki Sets",
    price: 110, originalPrice: null,
    badge: null, rating: 4.7, reviews: 88,
    img: AZ_IMAGES.amethyst,
    images: [AZ_IMAGES.amethyst, AZ_IMAGES.quartz, AZ_IMAGES.rose],
    shortDesc: "7-piece heart-shaped Reiki crystal set with chakra guide",
    desc: "A full-spectrum chakra kit of seven hand-polished heart-shaped stones, each chosen for its vibrational affinity with one of the seven energy centres. Includes a velvet roll-up pouch and a printed chakra placement guide. Ideal for Reiki practitioners and energy healers.",
    specs: { Stones: "Red Jasper, Carnelian, Citrine, Green Aventurine, Blue Lace Agate, Lapis Lazuli, Amethyst", Shape: "Heart (3–4 cm)", Pouch: "Velvet roll-up", Guide: "Included" },
    tags: ["chakra", "reiki", "healing", "set", "heart"], inStock: true, featured: false
  },
  // Spiritual Accessories
  {
    id: 16, name: "Labradorite Crystal Point", category: "Crystals",
    subcategory: "Crystal Point",
    price: 78, originalPrice: null,
    badge: "Mystical", rating: 4.8, reviews: 66,
    img: AZ_IMAGES.quartz,
    images: [AZ_IMAGES.quartz, AZ_IMAGES.amethyst],
    shortDesc: "Labradorite wand with vivid labradorescence flash",
    desc: "Labradorite — the stone of magic and transformation — displays a breathtaking iridescent flash (labradorescence) of blues, greens, and golds across its surface. This hand-cut point is ideal for energy work, chakra clearing, and as a mesmerising desk piece.",
    specs: { Origin: "Madagascar", Weight: "~78 g", Colour: "Grey with blue/green flash", Chakra: "Third Eye / Throat", Height: "9–11 cm", Hardness: "6–6.5 Mohs" },
    tags: ["labradorite", "point", "magic", "transformation"], inStock: true, featured: false
  },
  {
    id: 17, name: "Crystal Tumble Set (6 pcs)", category: "Crystals",
    subcategory: "Crystal Tumbles",
    price: 35, originalPrice: 45,
    badge: "Starter Set", rating: 4.7, reviews: 512,
    img: AZ_IMAGES.rose,
    images: [AZ_IMAGES.rose, AZ_IMAGES.amethyst, AZ_IMAGES.quartz],
    shortDesc: "6 assorted tumbled crystals: Amethyst, Rose Quartz, Citrine & more",
    desc: "The perfect entry point into crystal healing — six hand-selected tumbled stones covering a range of intentions: Amethyst (calm), Rose Quartz (love), Citrine (joy), Black Tourmaline (protection), Green Aventurine (luck), and Clear Quartz (clarity). Comes in a muslin drawstring pouch with a mini guide card.",
    specs: { Contents: "6 stones × ~15–20 g each", Sizes: "2–3 cm", Pouch: "Muslin drawstring", Guide: "Mini card included", Origin: "Brazil / India mix" },
    tags: ["tumble", "set", "starter", "beginner", "assorted"], inStock: true, featured: true
  },
  {
    id: 18, name: "Septarian Nodule", category: "Natural Crystals",
    subcategory: "Crystal Natural",
    price: 65, originalPrice: null,
    badge: null, rating: 4.6, reviews: 38,
    img: AZ_IMAGES.amethyst,
    images: [AZ_IMAGES.amethyst, AZ_IMAGES.quartz],
    shortDesc: "Ancient Septarian dragon stone nodule, ~814 g",
    desc: "Septarian (or Dragon Stone) formed over 70 million years ago from sea-floor sediment. The distinctive geometric pattern — yellow Calcite in brown Aragonite veins — makes each nodule a natural work of art. Known for grounding, communication, and connecting to ancient wisdom.",
    specs: { Origin: "Madagascar", Weight: "~814 g", Minerals: "Calcite + Aragonite + Limestone", Chakra: "Root / Sacral", Size: "12–14 cm", Age: "~70 million years" },
    tags: ["septarian", "nodule", "grounding", "ancient"], inStock: true, featured: false
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────────
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function getProduct(id)   { return PRODUCTS.find(p => p.id === Number(id)); }
function getFeatured()    { return PRODUCTS.filter(p => p.featured); }
function getByCategory(c) { return c === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === c); }

// ── Cart ───────────────────────────────────────────────────────────────────────
const Cart = {
  get()         { try { return JSON.parse(localStorage.getItem("az_cart") || "[]"); } catch { return []; } },
  save(items)   { localStorage.setItem("az_cart", JSON.stringify(items)); Cart.updateBadge(); },
  add(id, qty = 1) {
    const items = Cart.get();
    const i = items.findIndex(x => x.id === id);
    if (i > -1) items[i].qty += qty; else items.push({ id, qty });
    Cart.save(items);
    Cart.flash();
  },
  remove(id)    { Cart.save(Cart.get().filter(x => x.id !== id)); },
  update(id, qty) {
    const items = Cart.get();
    const i = items.findIndex(x => x.id === id);
    if (i > -1) { if (qty < 1) items.splice(i, 1); else items[i].qty = qty; }
    Cart.save(items);
  },
  clear()       { localStorage.removeItem("az_cart"); Cart.updateBadge(); },
  count()       { return Cart.get().reduce((s, x) => s + x.qty, 0); },
  total()       { return Cart.get().reduce((s, x) => s + (getProduct(x.id)?.price || 0) * x.qty, 0); },
  updateBadge() {
    const n = Cart.count();
    document.querySelectorAll(".cart-badge").forEach(el => {
      el.textContent = n; el.classList.toggle("hidden", n === 0);
    });
  },
  flash() {
    const icon = document.querySelector("[data-cart-icon]");
    if (!icon) return;
    icon.classList.add("scale-125"); setTimeout(() => icon.classList.remove("scale-125"), 300);
  }
};

// ── Wishlist ───────────────────────────────────────────────────────────────────
const Wishlist = {
  get()        { try { return JSON.parse(localStorage.getItem("az_wish") || "[]"); } catch { return []; } },
  save(ids)    { localStorage.setItem("az_wish", JSON.stringify(ids)); Wishlist.updateBadge(); },
  toggle(id)   {
    const ids = Wishlist.get();
    const i   = ids.indexOf(id);
    if (i > -1) ids.splice(i, 1); else ids.push(id);
    Wishlist.save(ids); return i === -1;
  },
  has(id)      { return Wishlist.get().includes(id); },
  count()      { return Wishlist.get().length; },
  updateBadge(){ document.querySelectorAll(".wish-badge").forEach(el => { const n = Wishlist.count(); el.textContent = n; el.classList.toggle("hidden", n === 0); }); }
};

// ── Init (run on every page) ───────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  Cart.updateBadge();
  Wishlist.updateBadge();
});
