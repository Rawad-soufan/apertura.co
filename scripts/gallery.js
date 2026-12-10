// Add your photos here. Set src to a relative path and describe the photo in alt.


const galleryPhotos = [
  {
    id: "seal",
    title: "Seal",
    src: "images/seal.jpg",
    alt: "A seal resting on a rock",
  },
  {
    id: "Lion",
    title: "Lion in shade",
    src: "images/Lion.jpg",
    alt: "Lion in the bushes",
  },
  {
    id: "Squirrel",
    title: "Squirrel on branch",
    src: "images/Squirrel.jpg",
    alt: "A sunlit courtyard",
  },
  {
    id: "horse",
    title: "horse in field",
    src: "images/horse.jpg",
    alt: "A horse in the field",
  },
  {
    id: "White wolf",
    title: "white wolf",
    src: "images/blanco.jpg",
    alt: "white wolf",
  },
  {
    id: "clouds",
    title: "cloudy landscape",
    src: "images/clouds.jpg",
    alt: "clouds",
  },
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

document.querySelector("#gallery-note").hidden = visiblePhotos.every(
  (photo) => photo.src,
);
