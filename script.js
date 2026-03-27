const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const caption = document.getElementById("caption");

const images = [
  {
    thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400",
    full: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
    caption: "Mountain Lake"
  },
  {
    thumb: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400",
    full: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
    caption: "Forest Landscape"
  },
  {
    thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400",
    full: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
    caption: "Tropical Beach Sunset"
  },
  {
    thumb: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400",
    full: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200",
    caption: "Ocean View"
  },
  {
    thumb: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400",
    full: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    caption: "City Skyline"
  },
  {
    thumb: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400",
    full: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    caption: "Desert Road"
  },
  {
    thumb: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400",
    full: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    caption: "Snowy Mountains"
  },
  {
    thumb: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400",
    full: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200",
    caption: "Misty Forest"
  },
  {
    thumb: "https://images.unsplash.com/photo-1504198458649-3128b932f49b?w=400",
    full: "https://images.unsplash.com/photo-1504198458649-3128b932f49b?w=1200",
    caption: "River Valley"
  },
  {
    thumb: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400",
    full: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200",
    caption: "Golden Sunset"
  },
  {
    thumb: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400",
    full: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200",
    caption: "Countryside Road"
  }
        ];
images.forEach((img) => {
  const imageElement = document.createElement("img");
  imageElement.src = img.thumb;
  imageElement.alt = img.caption;
  imageElement.dataset.full = img.full;
  imageElement.dataset.caption = img.caption;
  imageElement.onerror = () => {
    imageElement.src = "https://via.placeholder.com/400?text=Image+Not+Found";
    imageElement.alt = "Image Not Found";
  };
  gallery.appendChild(imageElement);
});

gallery.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
        modal.classList.remove("hidden");
    modalImg.src = e.target.dataset.full;
        caption.textContent = e.target.dataset.caption;
  }
    });
modal.addEventListener("click", () => {
  modal.classList.add("hidden");
});