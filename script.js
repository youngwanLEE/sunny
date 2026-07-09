const photos = [
  { thumb: "assets/thumbs/photo-01.jpg", full: "photos/sunny%20(9).jpg" },
  { thumb: "assets/thumbs/photo-02.jpg", full: "photos/sunny%20(1).jpg" },
  { thumb: "assets/thumbs/photo-03.jpg", full: "photos/sunny%20(2).jpg" },
  { thumb: "assets/thumbs/photo-04.jpg", full: "photos/sunny%20(3).jpg" },
  { thumb: "assets/thumbs/photo-05.jpg", full: "photos/sunny%20(4).jpg" },
  { thumb: "assets/thumbs/photo-06.jpg", full: "photos/sunny%20(5).jpg" },
  { thumb: "assets/thumbs/photo-07.jpg", full: "photos/sunny%20(6).jpg" },
  { thumb: "assets/thumbs/photo-08.jpg", full: "photos/sunny%20(7).jpg" },
  { thumb: "assets/thumbs/photo-09.jpg", full: "photos/sunny%20(8).jpg" },
  { thumb: "assets/thumbs/photo-10.jpg", full: "photos/IMG_8849.JPG" },
  { thumb: "assets/thumbs/photo-11.jpg", full: "photos/IMG_8850.JPG" },
  { thumb: "assets/thumbs/photo-12.jpg", full: "photos/IMG_8851.JPG" },
  { thumb: "assets/thumbs/photo-13.jpg", full: "photos/IMG_8852.JPG" },
  { thumb: "assets/thumbs/photo-14.jpg", full: "photos/IMG_8853.JPG" },
  { thumb: "assets/thumbs/photo-15.jpg", full: "photos/IMG_8854.JPG" },
  { thumb: "assets/thumbs/photo-16.jpg", full: "photos/IMG_8855.JPG" },
  { thumb: "assets/thumbs/photo-17.jpg", full: "photos/IMG_8856.JPG" },
  { thumb: "assets/thumbs/photo-18.jpg", full: "photos/IMG_8857.JPG" },
  { thumb: "assets/thumbs/photo-19.jpg", full: "photos/IMG_8858.JPG" },
  { thumb: "assets/thumbs/photo-20.jpg", full: "photos/IMG_8859.JPG" },
  { thumb: "assets/thumbs/photo-21.jpg", full: "photos/IMG_8860.JPG" },
  { thumb: "assets/thumbs/photo-22.jpg", full: "photos/IMG_8861.JPG" },
  { thumb: "assets/thumbs/photo-23.jpg", full: "photos/IMG_8862.JPG" },
  { thumb: "assets/thumbs/photo-24.jpg", full: "photos/IMG_8863.JPG" },
  { thumb: "assets/thumbs/photo-25.jpg", full: "photos/IMG_8864.JPG" },
  { thumb: "assets/thumbs/photo-26.jpg", full: "photos/IMG_8865.JPG" },
  { thumb: "assets/thumbs/photo-27.jpg", full: "photos/IMG_8866.JPG" },
  { thumb: "assets/thumbs/photo-28.jpg", full: "photos/IMG_8867.JPG" },
  { thumb: "assets/thumbs/photo-29.jpg", full: "photos/IMG_8868.JPG" },
];

const galleryTrack = document.querySelector("#galleryTrack");
const galleryStatus = document.querySelector("#galleryStatus");
const galleryPrevButton = document.querySelector(".gallery-control--prev");
const galleryNextButton = document.querySelector(".gallery-control--next");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCount = document.querySelector("#lightboxCount");
const closeButton = document.querySelector(".lightbox__close");
const prevButton = document.querySelector(".lightbox__nav--prev");
const nextButton = document.querySelector(".lightbox__nav--next");

let activeIndex = 0;
let carouselIndex = 0;

function renderGallery() {
  const fragment = document.createDocumentFragment();

  photos.forEach((src, index) => {
    const button = document.createElement("button");
    button.className = "gallery-slide";
    button.type = "button";
    button.setAttribute("aria-label", `하선이 사진 ${index + 1} 크게 보기`);

    const image = document.createElement("img");
    image.src = src.thumb;
    image.alt = `하선이 사진 ${index + 1}`;
    image.loading = "lazy";
    image.decoding = "async";

    button.append(image);
    button.addEventListener("click", () => openLightbox(index));
    fragment.append(button);
  });

  galleryTrack.append(fragment);
  updateCarouselStatus();
}

function moveCarousel(step) {
  const nextIndex = (carouselIndex + step + photos.length) % photos.length;
  scrollCarouselTo(nextIndex);
}

function scrollCarouselTo(index) {
  const slideWidth = galleryTrack.clientWidth;
  galleryTrack.scrollTo({ left: slideWidth * index, behavior: "smooth" });
  carouselIndex = index;
  updateCarouselStatus();
}

function updateCarouselFromScroll() {
  const slideWidth = galleryTrack.clientWidth || 1;
  carouselIndex = Math.round(galleryTrack.scrollLeft / slideWidth);
  updateCarouselStatus();
}

function updateCarouselStatus() {
  galleryStatus.textContent = `${carouselIndex + 1} / ${photos.length}`;
}

function openLightbox(index) {
  activeIndex = index;
  updateLightbox();
  lightbox.classList.add("is-open");
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  document.body.style.overflow = "";
}

function moveLightbox(step) {
  activeIndex = (activeIndex + step + photos.length) % photos.length;
  updateLightbox();
}

function updateLightbox() {
  lightboxImage.src = photos[activeIndex].full;
  lightboxImage.alt = `하선이 사진 ${activeIndex + 1}`;
  lightboxCount.textContent = `${activeIndex + 1} / ${photos.length}`;
}

closeButton.addEventListener("click", closeLightbox);
prevButton.addEventListener("click", () => moveLightbox(-1));
nextButton.addEventListener("click", () => moveLightbox(1));
galleryPrevButton.addEventListener("click", () => moveCarousel(-1));
galleryNextButton.addEventListener("click", () => moveCarousel(1));
galleryTrack.addEventListener("scroll", () => {
  window.requestAnimationFrame(updateCarouselFromScroll);
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    moveLightbox(-1);
  }

  if (event.key === "ArrowRight") {
    moveLightbox(1);
  }
});

renderGallery();
