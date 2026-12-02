const kurtiShots = [
  { src: "images/Raw_silk_kurti.webp", position: "center" },
  { src: "images/Raw_silk_kurti_03.webp", position: "center" },
];

const maxiShots = [
  { src: "images/Cotton_Maxi.webp", position: "center" },
  { src: "images/Cotton_Maxi_02.webp", position: "center" },
  { src: "images/cotton_maxi_03.webp", position: "center" },
  { src: "images/cotton_Maxi_04.webp", position: "center" },
  { src: "images/cotton_Maxi_05.webp", position: "center top" },
];

const hakoobaShots = [
  { src: "images/Hakooba_1.jpg", position: "center" },
  { src: "images/Hakooba_2.jpg", position: "center" },
  { src: "images/Hakooba_3.jpg", position: "center" },
  { src: "images/Hakooba_4.jpg", position: "center" },
  { src: "images/Hakooba_5.jpg", position: "center" },
  { src: "images/Hakooba_6.jpg", position: "center" },
];

const mullChanderiShots = [
  { src: "images/Mull Chanderi_1.jpg", position: "center" },
  { src: "images/Mull Chanderi_2.jpg", position: "center" },
  { src: "images/Mull Chanderi_3.jpg", position: "center" },
  { src: "images/Mull Chanderi_4.jpg", position: "center" },
];

const vaticanFoilShots = [
  { src: "images/Vatican_Foil_1.jpg", position: "center top" },
  { src: "images/Vatican_Foil_2.jpg", position: "center top" },
];

window.LoxoProducts = {
  "vatican-foil-aline-kurti": {
    name: "Vatican Foil Kurti",
    cover: "images/Vatican_Foil_1.jpg",
    shots: vaticanFoilShots,
    price: "INR 675.00",
    group: "Women",
    type: "A Line kurti",
    fabric: "Vatican Foil",
    lining: "No lining",
    sizes: ["M", "L", "XL", "XXL"],
    description:
      "An A-line Vatican Foil kurti with floral print and mirror yoke detail. No lining, and free shipping on this piece.",
    colors: [
      { name: "Magenta floral", hex: "#911139", cover: "images/Vatican_Foil_1.jpg" },
      { name: "Mustard floral", hex: "#c9a227", cover: "images/Vatican_Foil_2.jpg" },
    ],
  },
  "mull-chanderi-maxi": {
    name: "Mull Chanderi Maxi",
    cover: "images/Mull Chanderi_1.jpg",
    shots: mullChanderiShots,
    price: "INR 675.00",
    group: "Women",
    type: "Maxi",
    fabric: "Mull Chanderi",
    lining: "Full lining",
    sizes: ["M", "L", "XL", "XXL"],
    description:
      "A daisy-check Mull Chanderi maxi with full lining. Light fabric, soft tiers, and free shipping on this piece.",
    colors: [
      { name: "Aqua check", hex: "#4db8c0", cover: "images/Mull Chanderi_1.jpg" },
      { name: "Pink check", hex: "#e0919c", cover: "images/Mull Chanderi_2.jpg" },
      { name: "Lilac check", hex: "#b19cd9", cover: "images/Mull Chanderi_3.jpg" },
      { name: "Lime check", hex: "#a8c84a", cover: "images/Mull Chanderi_4.jpg" },
    ],
  },
  "hakooba-floral-maxi": {
    name: "Hakooba Maxi",
    cover: "images/Hakooba_1.jpg",
    shots: hakoobaShots,
    price: "INR 675.00",
    group: "Women",
    type: "Maxi",
    fabric: "Hakooba",
    lining: "Full lining",
    sizes: ["M", "L", "XL", "XXL"],
    description:
      "A floral Hakooba maxi with full lining. Soft eyelet fabric, easy waist tie, and free shipping on this piece.",
    colors: [
      { name: "Aqua floral", hex: "#4db6c4", cover: "images/Hakooba_1.jpg" },
      { name: "Pink floral", hex: "#e0919c", cover: "images/Hakooba_5.jpg" },
      { name: "Teal floral", hex: "#2f7a6f", cover: "images/Hakooba_3.jpg" },
    ],
  },
  "mission-ridge-straight-chino": {
    name: "Raw Silk Kurti",
    cover: "images/Raw_silk_kurti.webp",
    shots: kurtiShots,
    price: "INR 675.00",
    group: "Men",
    type: "Trousers",
    description: "A straight chino in easy cotton. Cut for the office, the weekend, and everywhere in between.",
    colors: [
      { name: "Stone", hex: "#6e6a64" },
      { name: "Sand", hex: "#c4a574" },
      { name: "Bark", hex: "#8a5a3a" },
      { name: "Ink", hex: "#1c1c1c" },
    ],
  },
  "mens-alpineglo-sweater": {
    name: "Cotton Maxi",
    cover: "images/Cotton_Maxi.webp",
    shots: maxiShots,
    price: "INR 675.00",
    group: "Men",
    type: "Knits",
    description: "A knit layer with a quiet hand. Worn on its own or over a tee.",
    colors: [
      { name: "Pine", hex: "#1f3d34" },
      { name: "Navy", hex: "#24324a" },
      { name: "Ink", hex: "#1c1c1c" },
      { name: "Grey", hex: "#8d8d8d" },
    ],
  },
  "coaster-cord-lean-pant": {
    name: "Raw Silk Kurti",
    cover: "images/Raw_silk_kurti_03.webp",
    shots: kurtiShots,
    price: "INR 675.00",
    group: "Men",
    type: "Trousers",
    description: "A lean cord pant for cooler days. Soft enough for the whole week.",
    colors: [
      { name: "Ink", hex: "#2a2a2a" },
      { name: "Brown", hex: "#6b4a32" },
      { name: "Camel", hex: "#c2a27a" },
      { name: "Blush", hex: "#d7b39a" },
    ],
  },
  "airsmyth-shirt": {
    name: "Cotton Maxi",
    cover: "images/Cotton_Maxi_02.webp",
    shots: maxiShots,
    price: "INR 675.00",
    group: "Men",
    type: "Shirts",
    description: "An everyday shirt with a clean collar. Quiet enough for work, easy enough after.",
    colors: [
      { name: "Navy", hex: "#2c3a4a" },
      { name: "Earth", hex: "#6d5344" },
      { name: "Grey", hex: "#9a9a9a" },
    ],
  },
  "harbor-wool-overshirt": {
    name: "Raw Silk Kurti",
    cover: "images/Raw_silk_kurti.webp",
    shots: kurtiShots,
    price: "INR 675.00",
    group: "Men",
    type: "Shirts",
    description: "A wool overshirt that works as a light jacket. Layer it over a tee or a shirt.",
    colors: [
      { name: "Taupe", hex: "#4a4038" },
      { name: "Camel", hex: "#8c7355" },
      { name: "Ink", hex: "#1c1c1c" },
    ],
  },
  "ridgeline-denim-jacket": {
    name: "Cotton Maxi",
    cover: "images/cotton_maxi_03.webp",
    shots: maxiShots,
    price: "INR 675.00",
    group: "Men",
    type: "Outerwear",
    description: "A denim jacket with a straight shoulder. The piece you leave by the door.",
    colors: [
      { name: "Mid wash", hex: "#3d4f66" },
      { name: "Indigo", hex: "#1c2833" },
      { name: "Light wash", hex: "#6e7f91" },
    ],
  },
  "fieldday-cotton-tee": {
    name: "Raw Silk Kurti",
    cover: "images/Raw_silk_kurti_03.webp",
    shots: kurtiShots,
    price: "INR 675.00",
    group: "Men",
    type: "Tees",
    description: "A cotton tee with a settled neck. The same cut, ready for every day.",
    colors: [
      { name: "Ecru", hex: "#efe8dc" },
      { name: "Ink", hex: "#1c1c1c" },
      { name: "Brown", hex: "#6b4a32" },
      { name: "Forest", hex: "#2f4a3c" },
    ],
  },
  "northline-chore-coat": {
    name: "Cotton Maxi",
    cover: "images/cotton_Maxi_05.webp",
    shots: maxiShots,
    price: "INR 675.00",
    group: "Men",
    type: "Outerwear",
    description: "A chore coat with room to move. Pockets for the day, cloth that holds its shape.",
    colors: [
      { name: "Olive", hex: "#5c6b4a" },
      { name: "Stone", hex: "#c4b49a" },
      { name: "Ink", hex: "#2a2a2a" },
    ],
  },
};
