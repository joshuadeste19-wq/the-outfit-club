// Replace this number with the real Outfit Club WhatsApp number later.
// Use international format without + or spaces, e.g. 923001234567.
const WHATSAPP_NUMBER = "923001234567";

function whatsappUrl(product = "") {
  const message = product
    ? `Hi The Outfit Club! I’m interested in "${product}". Please share availability, sizes and details.`
    : `Hi The Outfit Club! I’d like to know more about your collection.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".order").forEach(btn => {
  btn.addEventListener("click", () => {
    window.open(whatsappUrl(btn.dataset.product), "_blank");
  });
});

document.getElementById("mainWhatsApp").href = whatsappUrl();

const buttons = document.querySelectorAll(".currency button");
const prices = document.querySelectorAll("[data-pkr]");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const currency = button.dataset.currency;
    prices.forEach(price => {
      const value = price.dataset[currency.toLowerCase()];
      price.textContent = `${currency} ${Number(value).toLocaleString()}`;
    });
  });
});
