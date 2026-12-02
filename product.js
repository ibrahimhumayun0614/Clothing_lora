const products = window.LoxoProducts;

const defaultSizes = ["S", "M", "L", "XL"];
const gallery = document.querySelector("[data-gallery]");
const galleryPrev = document.querySelector("[data-gallery-prev]");
const galleryNext = document.querySelector("[data-gallery-next]");
const buy = document.querySelector("[data-buy]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const params = new URLSearchParams(window.location.search);
const requestedId = params.get("item");

let productId = products[requestedId] ? requestedId : "hakooba-floral-maxi";
let product = products[productId];
let colorIndex = 0;
let size = (product.sizes && product.sizes[0]) || "M";
let shotIndex = 0;
let designIndex = 0;

function productSizes(item) {
  return item.sizes && item.sizes.length ? item.sizes : defaultSizes;
}

const designs = Object.entries(products)
  .filter(([, item]) => item.name === product.name)
  .map(([id, item], index) => ({
    id,
    label: "Design " + (index + 1),
    cover: item.cover,
    shots: item.shots,
    price: item.price,
    colors: item.colors,
    description: item.description,
    group: item.group,
    type: item.type,
    fabric: item.fabric || "",
    lining: item.lining || "",
    sizes: productSizes(item),
  }));

designIndex = Math.max(
  0,
  designs.findIndex((item) => item.id === productId)
);

const ui = {
  crumbs: null,
  title: null,
  price: null,
  note: null,
  details: null,
  designGroup: null,
  colorLabel: null,
  colorGroup: null,
  sizeLabel: null,
  sizeGroup: null,
  order: null,
  status: null,
  copy: null,
};

document.title = product.name + " — Loxo Fashion";

function applyDesign(index) {
  const design = designs[index];
  if (!design || index === designIndex) return;

  gallery.classList.add("is-fading");

  window.setTimeout(() => {
    designIndex = index;
    productId = design.id;
    product = products[productId];
    colorIndex = 0;
    shotIndex = 0;

    const url = new URL(window.location.href);
    url.searchParams.set("item", productId);
    window.history.replaceState({}, "", url);

    document.title = product.name + " — Loxo Fashion";
    renderGallery();
    updateBuyPanel();
    renderRelated();

    window.requestAnimationFrame(() => {
      gallery.classList.remove("is-fading");
    });
  }, 450);
}

function activeCover() {
  const color = product.colors[colorIndex];
  if (color && color.cover) return color.cover;
  return designs[designIndex].cover;
}

function shotPosition(src) {
  const match = designs[designIndex].shots.find((shot) => shot.src === src);
  return (match && match.position) || "center top";
}

function activeShots() {
  const design = designs[designIndex];
  const cover = activeCover();
  const coverShot = { src: cover, position: shotPosition(cover) };
  const rest = design.shots.filter((shot) => shot.src !== cover);
  return [coverShot].concat(rest);
}

function previewOptions() {
  if (designs.length > 1) {
    return designs.map((design, index) => ({
      type: "design",
      index,
      cover: design.cover,
      label: design.label,
    }));
  }

  return product.colors
    .map((color, index) =>
      color.cover
        ? {
            type: "color",
            index,
            cover: color.cover,
            label: color.name,
          }
        : null
    )
    .filter(Boolean);
}

function selectPreview(option) {
  if (option.type === "design") {
    applyDesign(option.index);
    return;
  }

  if (option.index === colorIndex) return;
  colorIndex = option.index;
  shotIndex = 0;
  renderGallery();
  updateBuyPanel();
}

function updateGalleryArrows() {
  if (!galleryPrev || !galleryNext) return;

  const maxScroll = gallery.scrollWidth - gallery.clientWidth;
  const atStart = gallery.scrollLeft <= 4;
  const atEnd = gallery.scrollLeft >= maxScroll - 4;
  const canScroll = maxScroll > 4;

  galleryPrev.hidden = !canScroll || atStart;
  galleryNext.hidden = !canScroll || atEnd;
}

function scrollGalleryBy(direction) {
  const amount = gallery.clientWidth || 0;
  gallery.scrollBy({ left: direction * amount, behavior: "smooth" });
}

function renderGallery() {
  gallery.innerHTML = "";
  activeShots().forEach((shot, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-shot";
    button.setAttribute("aria-label", "Open image lightbox");
    const image = document.createElement("img");
    image.src = shot.src;
    image.alt = product.name + ", view " + (index + 1);
    image.style.objectPosition = shot.position;
    button.append(image);
    button.addEventListener("click", () => openLightbox(index));
    gallery.append(button);
  });
  gallery.scrollLeft = 0;
  updateGalleryArrows();
}

if (galleryPrev && galleryNext) {
  galleryPrev.addEventListener("click", () => scrollGalleryBy(-1));
  galleryNext.addEventListener("click", () => scrollGalleryBy(1));
  gallery.addEventListener("scroll", updateGalleryArrows, { passive: true });
  window.addEventListener("resize", updateGalleryArrows);
}

function renderColorOptions() {
  ui.colorGroup.innerHTML = "";
  product.colors.forEach((color, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.style.background = color.hex;
    button.setAttribute("aria-label", color.name);
    button.setAttribute("aria-pressed", index === colorIndex ? "true" : "false");
    button.addEventListener("click", () => {
      colorIndex = index;
      shotIndex = 0;
      ui.colorLabel.textContent = "Colour — " + color.name;
      ui.colorGroup.querySelectorAll("button").forEach((item, itemIndex) => {
        item.setAttribute("aria-pressed", itemIndex === index ? "true" : "false");
      });
      renderGallery();
      renderDesignOptions();
      ui.status.textContent = "";
    });
    ui.colorGroup.append(button);
  });
  ui.colorLabel.textContent = "Colour — " + product.colors[colorIndex].name;
}

function renderSizeOptions() {
  const available = productSizes(product);
  if (!available.includes(size)) size = available[0];

  ui.sizeGroup.innerHTML = "";
  available.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item;
    button.setAttribute("aria-pressed", item === size ? "true" : "false");
    button.addEventListener("click", () => {
      size = item;
      ui.sizeLabel.textContent = "Size — " + item;
      ui.sizeGroup.querySelectorAll("button").forEach((choice) => {
        choice.setAttribute("aria-pressed", choice.textContent === item ? "true" : "false");
      });
      ui.status.textContent = "";
    });
    ui.sizeGroup.append(button);
  });
  ui.sizeLabel.textContent = "Size — " + size;
}

function productDetailsText(item) {
  const parts = [];
  if (item.fabric) parts.push("Fabric: " + item.fabric);
  if (item.type) parts.push("Style: " + item.type);
  if (item.lining) parts.push("Lining: " + item.lining);
  return parts.join(" · ");
}

function updateBuyPanel() {
  ui.crumbs.innerHTML =
    '<a href="index.html">Loxo Fashion</a><span aria-hidden="true">/</span>' +
    '<a href="' +
    (product.group === "Women" ? "index.html#sellers" : product.group.toLowerCase() + ".html") +
    '">' +
    product.group +
    '</a><span aria-hidden="true">/</span>' +
    "<span>" +
    product.type +
    "</span>";

  ui.title.textContent = product.name;
  ui.price.textContent = product.price;
  ui.copy.textContent = product.description;
  ui.details.textContent = productDetailsText(product);
  ui.details.hidden = !ui.details.textContent;
  ui.note.textContent = "INR 675.00 + free shipping. Duties & taxes included.";

  renderDesignOptions();
  renderColorOptions();
  renderSizeOptions();
  ui.status.textContent = "";
}

function renderDesignOptions() {
  const options = previewOptions();
  ui.designGroup.innerHTML = "";
  ui.designGroup.hidden = options.length < 2;

  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "design-option";
    button.style.backgroundImage = "url('" + option.cover.replace(/'/g, "%27") + "')";
    button.setAttribute("aria-label", option.label);
    const selected = option.type === "design" ? option.index === designIndex : option.index === colorIndex;
    button.setAttribute("aria-pressed", selected ? "true" : "false");
    button.addEventListener("click", () => selectPreview(option));
    ui.designGroup.append(button);
  });
}

function renderBuy() {
  ui.crumbs = document.createElement("nav");
  ui.crumbs.className = "crumbs";
  ui.crumbs.setAttribute("aria-label", "Breadcrumb");

  ui.title = document.createElement("h1");

  ui.price = document.createElement("p");
  ui.price.className = "product-price-line";

  ui.note = document.createElement("p");
  ui.note.className = "product-note";

  ui.details = document.createElement("p");
  ui.details.className = "product-details";

  ui.designGroup = document.createElement("div");
  ui.designGroup.className = "design-options";
  ui.designGroup.setAttribute("role", "group");
  ui.designGroup.setAttribute("aria-label", "Design");

  ui.colorLabel = document.createElement("p");
  ui.colorLabel.className = "option-label";
  ui.colorLabel.id = "color-label";

  ui.colorGroup = document.createElement("div");
  ui.colorGroup.className = "color-options";
  ui.colorGroup.setAttribute("role", "group");
  ui.colorGroup.setAttribute("aria-labelledby", "color-label");

  ui.sizeLabel = document.createElement("p");
  ui.sizeLabel.className = "option-label";
  ui.sizeLabel.id = "size-label";

  ui.sizeGroup = document.createElement("div");
  ui.sizeGroup.className = "size-options";
  ui.sizeGroup.setAttribute("role", "group");
  ui.sizeGroup.setAttribute("aria-labelledby", "size-label");

  ui.order = document.createElement("button");
  ui.order.type = "button";
  ui.order.className = "order-submit";
  ui.order.textContent = "Order now";

  ui.status = document.createElement("p");
  ui.status.className = "order-status";
  ui.status.setAttribute("role", "status");

  ui.copy = document.createElement("p");
  ui.copy.className = "product-copy";

  ui.order.addEventListener("click", () => {
    const color = product.colors[colorIndex].name;
    const design = designs[designIndex];
    window.LoxoOpenWhatsAppOrder({
      name: product.name,
      price: product.price,
      design: designs.length > 1 ? design.label : "",
      fabric: product.fabric || "",
      lining: product.lining || "",
      color,
      size,
      photo: activeCover(),
    });
    ui.status.textContent = "Opening WhatsApp to complete your order.";
  });

  buy.append(
    ui.crumbs,
    ui.title,
    ui.price,
    ui.note,
    ui.details,
    ui.designGroup,
    ui.colorLabel,
    ui.colorGroup,
    ui.sizeLabel,
    ui.sizeGroup,
    ui.order,
    ui.status,
    ui.copy
  );

  updateBuyPanel();
}

function showShot() {
  const shots = activeShots();
  const shot = shots[shotIndex];
  lightboxImage.src = shot.src;
  lightboxImage.alt = product.name + ", view " + (shotIndex + 1);
  lightboxImage.style.objectPosition = shot.position;
}

function openLightbox(index) {
  shotIndex = index;
  showShot();
  lightbox.showModal();
}

document.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
document.querySelector("[data-lightbox-prev]").addEventListener("click", () => {
  const shots = activeShots();
  shotIndex = (shotIndex + shots.length - 1) % shots.length;
  showShot();
});
document.querySelector("[data-lightbox-next]").addEventListener("click", () => {
  const shots = activeShots();
  shotIndex = (shotIndex + 1) % shots.length;
  showShot();
});
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

function renderRelated() {
  const row = document.querySelector("[data-related]");
  row.innerHTML = "";

  const sameType = Object.entries(products).filter(([id, item]) => id !== productId && item.type === product.type);
  const others = Object.entries(products).filter(([id, item]) => id !== productId && item.type !== product.type);

  sameType.concat(others).slice(0, 4).forEach(([id, item]) => {
    const article = document.createElement("article");
    article.className = "product";

    const swatches = item.colors
      .slice(0, 4)
      .map((color) => '<i style="background:' + color.hex + '"></i>')
      .join("");

    article.innerHTML =
      '<div class="product-photo" style="background-image:url(\'' +
      item.cover +
      '\')"><a class="product-open" href="product.html?item=' +
      id +
      '"><span class="visually-hidden">' +
      item.name +
      "</span></a></div>" +
      '<div class="swatch-row"><div class="swatches" aria-hidden="true">' +
      swatches +
      '</div><p class="product-price">' +
      item.price +
      "</p></div>" +
      '<div class="product-meta"><p><a href="product.html?item=' +
      id +
      '">' +
      item.name +
      '</a></p><a class="order-now" href="product.html?item=' +
      id +
      '">Order now</a></div>';

    row.append(article);
  });
}

renderGallery();
renderBuy();
renderRelated();
