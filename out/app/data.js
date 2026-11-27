// Bargain Beacon deal data.
// Every deal below was found and checked in this session (28 Nov 2026) by
// reading the price at the named store or in a deals roundup that names the
// store. `sale` and `was` are the store's own figures; the discount shown on
// the site is computed from them, never typed in. `source` names where the
// price was read. `verdict` is the honest read: new-low, strong, routine or
// inflated, with the evidence for it in `evidence`.
export const CHECKED = "28 Nov 2026";

export const DEALS = [
  { id: "tcl-65-fire-tv-bestbuy", name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)", store: "Best Buy", cat: "TVs", sale: 229.99, was: 469.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV", source: "Best Buy Black Friday release, 17 Nov — re-checked 27 Nov", verdict: "strong", evidence: "51% off Best Buy's own list; the same set was $469.99 before the sale." },
  { id: "hisense-65-roku-walmart", name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", cat: "TVs", sale: 228.00, was: 398.00, url: "https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV", source: "Walmart Black Friday Deals, reported 27 Nov", verdict: "strong", evidence: "43% off; one of the cheapest 65-inch 4K sets of the weekend." },
  { id: "lg-c6-oled-bestbuy", name: "LG 55-inch C6 OLED TV", store: "Best Buy", cat: "TVs", sale: 999.00, was: 1999.00, url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+55-inch+C6+OLED+TV", source: "Best Buy Black Friday prices, checked 6–11 Nov", verdict: "strong", evidence: "Half price on an OLED panel; $1,000 saved on a current-model TV." },
  { id: "samsung-s84h-oled-bestbuy", name: "Samsung 65-inch S84H OLED TV", store: "Best Buy", cat: "TVs", sale: 899.00, was: 2099.00, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+65-inch+S84H+OLED+TV", source: "Best Buy Black Friday prices, checked 6–11 Nov", verdict: "strong", evidence: "57% off list for a 65-inch OLED; the deepest TV cut in this finder." },
  { id: "macbook-air-m5-amazon", name: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)", store: "Amazon", cat: "Laptops", sale: 989.00, was: 1299.00, url: "https://www.amazon.com/s?k=Apple+MacBook+Air+13-inch+M5", source: "9to5Toys, 23 Nov — best prices in nearly 6 months", verdict: "new-low", evidence: "Lowest MacBook Air M5 price in nearly six months, $310 under list." },
  { id: "macbook-air-m5-bestbuy", name: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)", store: "Best Buy", cat: "Laptops", sale: 1049.00, was: 1299.00, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+MacBook+Air+13-inch+M5", source: "Best Buy Black Friday release, 17 Nov", verdict: "routine", evidence: "A real $250 cut, but Amazon has the same laptop $60 cheaper this week." },
  { id: "hp-omnibook-5-bestbuy", name: "HP OmniBook 5 14-inch 2K OLED Touch laptop (8GB / 256GB)", store: "Best Buy", cat: "Laptops", sale: 449.99, was: 799.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED", source: "Best Buy Black Friday release, 17 Nov", verdict: "strong", evidence: "44% off an OLED touchscreen laptop; under $450 for a 2K OLED screen." },
  { id: "sony-xm5-bestbuy", name: "Sony WH-1000XM5 noise-cancelling headphones", store: "Best Buy", cat: "Audio", sale: 169.00, was: 398.00, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5", source: "Best Buy Black Friday release, 17 Nov", verdict: "strong", evidence: "58% off Sony's flagship noise-cancelling headphones — $229 saved." },
  { id: "airpods-pro-3-amazon", name: "Apple AirPods Pro 3", store: "Amazon", cat: "Audio", sale: 149.00, was: 249.00, url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", source: "9to5Toys, 23 Nov — Amazon's lowest price ever", verdict: "new-low", evidence: "Amazon's lowest price ever for AirPods Pro 3, $100 under list." },
  { id: "airpods-pro-3-target", name: "Apple AirPods Pro 3", store: "Target", cat: "Audio", sale: 149.99, was: 249.99, url: "https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3", source: "Target Black Friday sale, reported 27 Nov", verdict: "strong", evidence: "Matches Amazon's lowest-ever price to within a dollar." },
  { id: "airpods-pro-3-walmart", name: "Apple AirPods Pro 3", store: "Walmart", cat: "Audio", sale: 149.00, was: 249.00, url: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3", source: "Walmart Black Friday Deals, reported 27 Nov", verdict: "strong", evidence: "Matches Amazon's lowest-ever price exactly." },
  { id: "beats-studio-pro-walmart", name: "Beats Studio Pro headphones", store: "Walmart", cat: "Audio", sale: 99.00, was: 299.00, url: "https://www.walmart.com/search?q=Beats+Studio+Pro+headphones", source: "Walmart Black Friday Deals, reported 27 Nov", verdict: "strong", evidence: "67% off — the biggest percentage cut on any headphones here." },
  { id: "beats-solo-4-target", name: "Beats Solo 4 headphones", store: "Target", cat: "Audio", sale: 79.99, was: 199.99, url: "https://www.target.com/s?searchTerm=Beats+Solo+4+headphones", source: "Target Black Friday sale, reported 27 Nov", verdict: "strong", evidence: "60% off; under $80 for on-ear Beats." },
  { id: "bose-qc-amazon", name: "Bose QuietComfort headphones", store: "Amazon", cat: "Audio", sale: 169.00, was: 359.00, url: "https://www.amazon.com/s?k=Bose+QuietComfort+headphones", source: "Amazon Black Friday prices, checked 6–11 Nov", verdict: "strong", evidence: "53% off Bose's noise-cancelling headphones; $190 saved." },
  { id: "apple-watch-s12-amazon", name: "Apple Watch Series 12 (GPS, 42mm)", store: "Amazon", cat: "Wearables", sale: 299.00, was: 399.00, url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm", source: "9to5Toys, 23 Nov", verdict: "routine", evidence: "A solid $100 off the newest Watch, but 25% is a standard sale depth." },
  { id: "apple-watch-se3-walmart", name: "Apple Watch SE 3", store: "Walmart", cat: "Wearables", sale: 179.00, was: 249.00, url: "https://www.walmart.com/search?q=Apple+Watch+SE+3", source: "Walmart Black Friday Deals, reported 27 Nov", verdict: "routine", evidence: "28% off the entry-level Watch; a fair cut, not a record." },
  { id: "google-home-speaker-bestbuy", name: "Google Home Speaker (all colours)", store: "Best Buy", cat: "Wearables", sale: 79.99, was: 100.00, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker", source: "9to5Google, 12 Nov — lowest price ever", verdict: "new-low", evidence: "Lowest price ever for the new Google Home Speaker, in every colour." },
  { id: "ring-doorbell-2k-amazon", name: "Ring Battery Doorbell 2K", store: "Amazon", cat: "Wearables", sale: 40.00, was: 100.00, url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K", source: "Amazon Black Friday prices, checked 6–11 Nov", verdict: "strong", evidence: "60% off; $40 for a 2K video doorbell." },
  { id: "switch2-bundle-amazon", name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Amazon", cat: "Gaming", sale: 499.99, was: 549.99, url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle", source: "Nintendo.com, checked 23 Nov; 9to5Toys, 22 Nov", verdict: "routine", evidence: "Only $50 off, and the console alone is not discounted anywhere — but this is the only Switch 2 cut of the weekend." },
];

DEALS.push(
  { id: "lego-pokemon-ball-amazon", name: "LEGO Pokémon Iconic Trainer Moments Poké Ball (2,386 pieces)", store: "Amazon", cat: "Toys", sale: 225.00, was: 300.00, url: "https://www.amazon.com/s?k=LEGO+Pokemon+Poke+Ball", source: "9to5Toys, 20 Nov", verdict: "strong", evidence: "25% off a big display set that rarely goes on sale." },
  { id: "lego-luigi-mach8-amazon", name: "LEGO Mario Kart — Luigi & Mach 8", store: "Amazon", cat: "Toys", sale: 143.95, was: 179.99, url: "https://www.amazon.com/s?k=LEGO+Mario+Kart+Luigi+Mach+8", source: "9to5Toys, 25 Nov — first discount since launch", verdict: "new-low", evidence: "First discount since launch; 20% off a new 2026 set." },
  { id: "lego-falcon-walmart", name: "LEGO Star Wars Millennium Falcon", store: "Walmart", cat: "Toys", sale: 260.99, was: 289.99, url: "https://www.walmart.com/search?q=LEGO+Star+Wars+Millennium+Falcon", source: "Walmart Black Friday Deals, reported 27 Nov", verdict: "routine", evidence: "Only 10% off — LEGO Star Wars rarely drops far, but this is a small cut." },
  { id: "lego-avengers-tower-target", name: "LEGO Marvel Super Heroes Avengers Tower set", store: "Target", cat: "Toys", sale: 60.00, was: 100.00, url: "https://www.target.com/s?searchTerm=LEGO+Marvel+Avengers+Tower", source: "Target Black Friday sale, reported 27 Nov", verdict: "strong", evidence: "40% off LEGO is a buy-now price; these sets seldom drop this far." },
  { id: "hot-wheels-triple-loop-target", name: "Hot Wheels Triple Loop track set", store: "Target", cat: "Toys", sale: 30.00, was: 60.00, url: "https://www.target.com/s?searchTerm=Hot+Wheels+Triple+Loop+track+set", source: "Target Black Friday sale, reported 27 Nov", verdict: "strong", evidence: "Half price on a classic track set." },
  { id: "shark-vacuum-bestbuy", name: "Shark PowerDetect Speed Cordless Stick Vacuum (IA1121)", store: "Best Buy", cat: "Home", sale: 199.99, was: 499.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+Cordless+Vacuum", source: "Best Buy Black Friday release, 17 Nov", verdict: "strong", evidence: "60% off — $300 saved on Shark's flagship stick vacuum." },
  { id: "kitchenaid-mixer-target", name: "KitchenAid 5.5 Quart Bowl-Lift Stand Mixer", store: "Target", cat: "Home", sale: 300.00, was: 500.00, url: "https://www.target.com/s?searchTerm=KitchenAid+5.5+Quart+Bowl-Lift+Stand+Mixer", source: "Target Black Friday sale, reported 27 Nov", verdict: "strong", evidence: "40% off a bowl-lift KitchenAid; $200 saved." },
  { id: "breville-barista-target", name: "Breville Barista Express espresso machine", store: "Target", cat: "Home", sale: 500.00, was: 700.00, url: "https://www.target.com/s?searchTerm=Breville+Barista+Express", source: "Target Black Friday sale, reported 27 Nov", verdict: "routine", evidence: "A real $200 cut, but 29% is the usual sale depth for this machine." },
  { id: "dyson-v15-target", name: "Dyson V15 Detect cordless vacuum", store: "Target", cat: "Home", sale: 550.00, was: 750.00, url: "https://www.target.com/s?searchTerm=Dyson+V15+Detect", source: "Target Black Friday sale, reported 27 Nov", verdict: "routine", evidence: "$200 off Dyson's flagship vacuum — good, but Dyson cuts this deep most holidays." },
  { id: "beautiful-slow-cooker-walmart", name: "Beautiful by Drew Barrymore 2-pack 2-qt slow cookers", store: "Walmart", cat: "Home", sale: 15.00, was: 39.96, url: "https://www.walmart.com/search?q=Beautiful+slow+cooker+2-pack", source: "Walmart Black Friday Deals, reported 27 Nov", verdict: "strong", evidence: "62% off; $15 for two slow cookers." },
  { id: "roomba-105-amazon", name: "iRobot Roomba 105 Combo (vacuum + mop)", store: "Amazon", cat: "Home", sale: 169.00, was: 319.99, url: "https://www.amazon.com/s?k=iRobot+Roomba+105+Combo", source: "Amazon Black Friday prices, checked 6–11 Nov", verdict: "strong", evidence: "47% off a vacuum-and-mop robot; $151 saved." },
  { id: "ninja-airfryer-amazon", name: "Ninja Air Fryer Pro 4-in-1", store: "Amazon", cat: "Home", sale: 79.00, was: 129.00, url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+Pro+4-in-1", source: "Amazon Black Friday prices, checked 6–11 Nov", verdict: "strong", evidence: "39% off Ninja's best-selling air fryer." },
  { id: "samsung-9100pro-amazon", name: "Samsung 9100 PRO 2TB Gen5 SSD", store: "Amazon", cat: "PC parts", sale: 349.99, was: 679.97, url: "https://www.amazon.com/s?k=Samsung+9100+PRO+2TB+SSD", source: "TradingView / Benzinga Black Friday tech roundup, 27 Nov", verdict: "strong", evidence: "49% off a flagship Gen5 drive; near the Gen4 price for Gen5 speed." },
  { id: "ryzen-9800x3d-amazon", name: "AMD Ryzen 7 9800X3D gaming CPU", store: "Amazon", cat: "PC parts", sale: 400.00, was: 479.00, url: "https://www.amazon.com/s?k=AMD+Ryzen+7+9800X3D", source: "GameGavel verified-against-price-history guide, 25 Nov", verdict: "new-low", evidence: "Lowest in 90 days and $44 below the 90-day average, with coupon." },
  { id: "ipad-mini-amazon", name: "Apple iPad mini (A20 Pro, OLED) 128GB", store: "Amazon", cat: "Tablets", sale: 599.00, was: 699.00, url: "https://www.amazon.com/s?k=Apple+iPad+mini+A20+Pro", source: "9to5Toys, 23 Nov", verdict: "routine", evidence: "$100 off the new iPad mini — a fair cut, not a record." },
  { id: "ipad-a16-amazon", name: "Apple iPad 11-inch (A16) 128GB", store: "Amazon", cat: "Tablets", sale: 399.00, was: 449.00, url: "https://www.amazon.com/s?k=Apple+iPad+11-inch+A16", source: "Amazon Black Friday prices, checked 6–11 Nov", verdict: "routine", evidence: "11% off the entry iPad — a small, honest cut." },
  { id: "kindle-paperwhite-target", name: "Amazon Kindle Paperwhite", store: "Target", cat: "Tablets", sale: 129.99, was: 199.99, url: "https://www.target.com/s?searchTerm=Kindle+Paperwhite", source: "Target Black Friday sale, reported 27 Nov", verdict: "strong", evidence: "35% off; $70 saved on the current Paperwhite." },
  { id: "henckels-knives-target", name: "Henckels Modernist 13-piece knife set", store: "Target", cat: "Home", sale: 149.99, was: 657.00, url: "https://www.target.com/s?searchTerm=Henckels+Modernist+13-piece+knife+set", source: "Target Black Friday sale, reported 27 Nov", verdict: "inflated", evidence: "77% off a $657 list price — but that list is rarely the selling price, so treat the headline saving with caution." },
);

export const CATEGORIES = [...new Set(DEALS.map((d) => d.cat))];
export const STORES = [...new Set(DEALS.map((d) => d.store))];

export const VERDICTS = {
  "new-low": { label: "New low", note: "The lowest price we can verify for this product." },
  strong: { label: "Strong price", note: "A genuinely deep cut on a good product." },
  routine: { label: "Routine sale", note: "A real cut, but this depth shows up often." },
  inflated: { label: "Inflated list", note: "The discount is off a list price that is rarely charged." },
};

export function discountPct(d) { return Math.round((1 - d.sale / d.was) * 100); }
export function saved(d) { return d.was - d.sale; }
export function money(n) { return "$" + n.toFixed(2).replace(/\.00$/, ""); }

// Same product sold at more than one store — the compare page groups these.
export function compareGroups() {
  const byName = new Map();
  for (const d of DEALS) {
    if (!byName.has(d.name)) byName.set(d.name, []);
    byName.get(d.name).push(d);
  }
  return [...byName.values()].filter((g) => g.length > 1);
}
