const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const caption = document.getElementById("caption");

// Array of image objects with thumbnail, full image URL, and caption
const images = [
  { thumb: "https://source.unsplash.com/300x300/?building", full: "https://source.unsplash.com/1000x1000/?building", caption: "old building" },
  { thumb: "https://source.unsplash.com/300x300/?berries", full: "https://source.unsplash.com/1000x1000/?berries", caption: "berries" },
  { thumb: "https://source.unsplash.com/300x300/?shoes,sky", full: "https://source.unsplash.com/1000x1000/?shoes,sky", caption: "shoes and sky" },
  { thumb: "https://source.unsplash.com/300x300/?sun", full: "https://source.unsplash.com/1000x1000/?sun", caption: "shiny sun" },
  { thumb: "https://source.unsplash.com/300x300/?desert", full: "https://source.unsplash.com/1000x1000/?desert", caption: "Desert Dunes" },
  { thumb: "https://source.unsplash.com/300x300/?flowers", full: "https://source.unsplash.com/1000x1000/?flowers", caption: "flowers" },
  { thumb: "https://source.unsplash.com/300x300/?farm", full: "https://source.unsplash.com/1000x1000/?farm", caption: "crops" },
  { thumb: "https://source.unsplash.com/300x300/?beach", full: "https://source.unsplash.com/1000x1000/?beach", caption: "Beach view" },
  { thumb: "https://source.unsplash.com/300x300/?sunrise", full: "https://source.unsplash.com/1000x1000/?sunrise", caption: "Sunrise" },
  { thumb: "https://source.unsplash.com/300x300/?clouds,orange", full: "https://source.unsplash.com/1000x1000/?clouds,orange", caption: "orange clouds" },
  { thumb: "https://source.unsplash.com/300x300/?truck,old", full: "https://source.unsplash.com/1000x1000/?truck,old", caption: "old truck" },
  { thumb: "https://source.unsplash.com/300x300/?field", full: "https://source.unsplash.com/1000x1000/?field", caption: "fields" }
];

// Dynamically create images
images.forEach((img) => {
  const imageElement = document.createElement("img");
  imageElement.src = img.thumb;

  // Custom data attributes
  imageElement.dataset.full = img.full;
  imageElement.dataset.caption = img.caption;

  gallery.appendChild(imageElement);
});

// EVENT DELEGATION
gallery.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    modalImg.src = e.target.dataset.full;
    caption.textContent = e.target.dataset.caption;
    modal.classList.remove("hidden");
  }
});

// Close modal when clicking anywhere
modal.addEventListener("click", () => {
  modal.classList.add("hidden");
});