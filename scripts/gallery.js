// Add your photos here. Set src to a relative path and describe the photo in alt.
const galleryPhotos = [
  { id: "shore", title: "Quiet Shore", src: "", alt: "", placeholder: "shore" },
  { id: "ridge", title: "Blue Ridge", src: "", alt: "", placeholder: "ridge" },
  { id: "courtyard", title: "The Courtyard", src: "", alt: "", placeholder: "courtyard" },
  { id: "horizon", title: "Soft Horizon", src: "", alt: "", placeholder: "horizon" },
  { id: "dunes", title: "Evening Dunes", src: "", alt: "", placeholder: "dunes" },
  { id: "window", title: "Window Light", src: "", alt: "", placeholder: "window" },
];

const galleryGrid = document.querySelector("[data-gallery]");
const homeGallery = galleryGrid.dataset.gallery === "home";
const visiblePhotos = homeGallery ? galleryPhotos.slice(0, 3) : galleryPhotos;

for (const photo of visiblePhotos) {
  const card = document.createElement(homeGallery ? "a" : "button");
  card.className = "photo-card";

  if (homeGallery) {
    card.href = "products.html?photo=" + encodeURIComponent(photo.id);
  } else {
    card.type = "button";
    card.dataset.photo = photo.id;
    card.setAttribute("aria-controls", "order-panel");
    card.setAttribute("aria-pressed", "false");
  }

  const artwork = document.createElement(photo.src ? "img" : "div");
  if (photo.src) {
    artwork.className = "photo";
    artwork.src = photo.src;
    artwork.alt = photo.alt;
    artwork.loading = "lazy";
  } else {
    artwork.className = "art art-" + photo.placeholder;
    artwork.setAttribute("aria-hidden", "true");
  }

  const title = document.createElement("span");
  title.className = "photo-title";
  title.textContent = photo.title;
  card.append(artwork, title);
  galleryGrid.append(card);
}

document.querySelector("#gallery-note").hidden = visiblePhotos.every((photo) => photo.src);
