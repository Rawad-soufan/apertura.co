const sizePrices = { a3: 40, a2: 75 };
const paperPrices = { glossy: 5, matte: 10 };
const deliveryRates = {
  beirut: 5, "mount-lebanon": 7, "keserwan-jbeil": 8, north: 10,
  akkar: 12, beqaa: 10, "baalbek-hermel": 12, south: 10, nabatieh: 12,
};

const shop = document.querySelector(".shop");
const orderPanel = document.querySelector("#order-panel");
const orderHeading = document.querySelector("#print-title");
const orderStep = document.querySelector("#order-step");
const printForm = document.querySelector("#print-form");
const paymentForm = document.querySelector("#payment-form");
const deliveryFields = document.querySelector("#delivery-fields");
const size = printForm.elements.size;
const paper = printForm.elements.paper;
const region = paymentForm.elements.region;
const address = paymentForm.elements.address;
const orderStatus = document.querySelector("#order-status");
const orderTotal = document.querySelector("#order-total");
const shopCards = galleryGrid.querySelectorAll("button[data-photo]");
let selectedPhoto;

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function getPrice() {
  const subtotal = sizePrices[size.value] + paperPrices[paper.value];
  const delivery = paymentForm.elements.payment.value === "delivery";
  const fee = delivery ? deliveryRates[region.value] : 0;
  return { subtotal, delivery, fee, total: fee === undefined ? undefined : subtotal + fee };
}

function updateTotals() {
  const { subtotal, delivery, fee, total } = getPrice();
  deliveryFields.hidden = !delivery;
  for (const field of [region, address]) {
    field.disabled = !delivery;
    field.required = delivery;
  }
  document.querySelector("#print-subtotal").textContent = money.format(subtotal);
  document.querySelector("#payment-subtotal").textContent = money.format(subtotal);
  document.querySelector("#delivery-fee").textContent = fee === undefined ? "Choose a governorate" : money.format(fee);
  orderTotal.textContent = total === undefined ? "Pending" : money.format(total);
}

function showStep(step, focus = true) {
  printForm.hidden = step !== 1;
  paymentForm.hidden = step !== 2;
  orderStep.textContent = "Step " + step + " of 2";
  orderHeading.textContent = step === 1 ? "Configure print" : "Payment and delivery";
  orderStatus.textContent = "";
  updateTotals();
  if (focus) orderHeading.focus();
}

function selectPhoto(photo, focus) {
  selectedPhoto = photo;
  for (const card of shopCards) {
    card.setAttribute("aria-pressed", String(card.dataset.photo === photo.id));
  }
  document.querySelector("#selected-photo").textContent = photo.title;
  orderPanel.hidden = false;
  shop.classList.add("has-selection");
  showStep(1, focus);
}

galleryGrid.addEventListener("click", (event) => {
  const card = event.target.closest("button[data-photo]");
  if (card) selectPhoto(galleryPhotos.find((photo) => photo.id === card.dataset.photo), true);
});

printForm.addEventListener("change", updateTotals);
paymentForm.addEventListener("change", updateTotals);
printForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showStep(2);
});
document.querySelector("#back-button").addEventListener("click", () => showStep(1));
address.addEventListener("input", () => address.setCustomValidity(""));

paymentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selectedPhoto) return;
  const { subtotal, delivery, fee, total } = getPrice();
  const location = address.value.trim();
  if (delivery && !location) {
    address.setCustomValidity("Enter a town or neighborhood in Lebanon.");
    address.reportValidity();
    return;
  }

  const order = {
    photo: selectedPhoto.id, size: size.value, paper: paper.value,
    payment: paymentForm.elements.payment.value, subtotal, deliveryFee: fee, total,
    ...(delivery && { region: region.value, address: location }),
    date: new Date().toISOString(),
  };
  try {
    const orders = JSON.parse(localStorage.getItem("apertura.orders") || "[]");
    orders.push(order);
    localStorage.setItem("apertura.orders", JSON.stringify(orders));
    paymentForm.reset();
    address.setCustomValidity("");
    showStep(1);
    orderStatus.textContent = "Demo order saved for " + selectedPhoto.title + ". Total " + money.format(total) + ".";
  } catch {
    orderStatus.textContent = "The demo order could not be saved. Check that browser storage is enabled and try again.";
  }
});

const requestedPhoto = new URLSearchParams(window.location.search).get("photo");
const initialPhoto = galleryPhotos.find((photo) => photo.id === requestedPhoto);
if (initialPhoto) selectPhoto(initialPhoto, false);
