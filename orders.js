const LOXO_WHATSAPP_PHONE = "919344624318";

function resolveProductPhotoUrl(photo) {
  if (!photo) return "";
  try {
    return new URL(photo, window.location.href).href;
  } catch (_) {
    return photo;
  }
}

function buildWhatsAppOrderMessage({ name, price, design, fabric, lining, color, size, photo }) {
  const lines = ["Hello, I would like to order from Loxo Fashion:", "", "Product: " + name];
  if (price) lines.push("Price: " + price);
  if (design) lines.push("Design: " + design);
  if (fabric) lines.push("Fabric: " + fabric);
  if (lining) lines.push("Lining: " + lining);
  if (color) lines.push("Colour: " + color);
  if (size) lines.push("Size: " + size);

  const photoUrl = resolveProductPhotoUrl(photo);
  if (photoUrl) {
    lines.push("", "Product photo:", photoUrl);
  }

  return lines.join("\n");
}

window.LoxoOpenWhatsAppOrder = function (details) {
  const url =
    "https://wa.me/" + LOXO_WHATSAPP_PHONE + "?text=" + encodeURIComponent(buildWhatsAppOrderMessage(details));
  window.open(url, "_blank", "noopener,noreferrer");
};

function orderItemIdFromLink(link) {
  if (link.dataset.orderItem) return link.dataset.orderItem;
  const match = (link.getAttribute("href") || "").match(/[?&]item=([^&]+)/);
  return match ? decodeURIComponent(match[1]) : "";
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a.order-now");
  if (!link) return;

  const catalog = window.LoxoProducts;
  if (!catalog) return;

  const itemId = orderItemIdFromLink(link);
  const item = itemId ? catalog[itemId] : null;
  if (!item) return;

  event.preventDefault();
  window.LoxoOpenWhatsAppOrder({
    name: item.name,
    price: item.price,
    design: link.dataset.orderDesign || "",
    fabric: item.fabric || "",
    lining: item.lining || "",
    color: link.dataset.orderColor || "",
    size: link.dataset.orderSize || "",
    photo: item.cover,
  });
});
