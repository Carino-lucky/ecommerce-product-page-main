let quantity = 0;
function updateQuantity(amount) {
  quantity = Math.max(0, quantity + amount); // Prevents negative quantity
  document.getElementById("qty").textContent = quantity; // Updates the quantity display
}

/**
 * Adds the selected quantity of items to the cart.
 * If quantity is 0, the function exits early.
 *  it displays the cart count and populates the cart content.
 *  it displays the cart count and populates the cart content.
 */
function addToCart() {
  if (quantity === 0) return; // Do nothing if no items are selected

  // Show the cart count badge
  document.getElementById("cart-count").style.display = "block";

  // Update the cart count badge with the selected quantity
  document.getElementById("cart-count").textContent = quantity;

  // Populate the cart content with item details and a checkout button
  document.getElementById("cart-content").innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      <img src="/mnt/data/active-states-basket-empty.jpg" width="50" /> <!-- Product thumbnail -->
      <div>
        Fall Limited Edition Sneakers<br> <!-- Product name -->
        $125.00 x ${quantity} = <strong>$${
    125 * quantity
  }.00</strong> <!-- Price calculation -->
      </div>
    </div>
    <button style="width: 100%; margin-top: 15px; background: orange; border: none; color: white; padding: 10px; border-radius: 8px; cursor: pointer;">
      Checkout
    </button> <!-- Checkout button -->
  `;
}

/**
 * for the visibility of the cart dropdown.
 * Adds or removes the 'active' class to show/hide the cart.
 */
function toggleCart() {
  document.getElementById("cart-dropdown").classList.toggle("active"); // Toggle cart visibility
}

/**
 * Changes the main product image when a thumbnail is clicked.
 * Also highlights the selected thumbnail.
 */
function changeImage(el) {
  const mainImgEl = document.getElementById("main-img");
  mainImgEl.src = el.src; // Set main image to clicked thumbnail

  // Remove 'selected' class from all thumbnails
  document
    .querySelectorAll(".thumbnails img")
    .forEach((img) => img.classList.remove("selected"));

  // Add 'selected' class to the clicked thumbnail
  el.classList.add("selected");

  // Update currentImgIndex for lightbox sync
  const idx = productImages.findIndex(img => el.src.includes(img));
  if (idx !== -1) {
    currentImgIndex = idx;
  }
}
document.getElementById("mobile-menu").addEventListener("click", () => {
  document.getElementById("main-nav").classList.toggle("visible");
});

// Ensure mobile menu closes on link click
const navLinks = document.querySelectorAll('.main-nav a');
const mainNav = document.getElementById('main-nav');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (mainNav.classList.contains('visible')) {
      mainNav.classList.remove('visible');
    }
  });
});

// Keyboard navigation for gallery thumbnails
const thumbnails = document.querySelectorAll('.thumbnails img');
thumbnails.forEach((thumb, idx) => {
  thumb.setAttribute('tabindex', '0');
  thumb.setAttribute('aria-label', `Product image ${idx + 1}`);
  thumb.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      changeImage(thumb);
      thumb.focus();
    }
    if (e.key === 'ArrowRight') {
      if (idx < thumbnails.length - 1) thumbnails[idx + 1].focus();
    }
    if (e.key === 'ArrowLeft') {
      if (idx > 0) thumbnails[idx - 1].focus();
    }
  });
});

// Focus trap for lightbox
lightbox.addEventListener('keydown', function(e) {
  if (lightbox.style.display !== 'flex') return;
  const focusable = [lightboxClose, lightboxPrev, lightboxNext];
  let idx = focusable.indexOf(document.activeElement);
  if (e.key === 'Tab') {
    e.preventDefault();
    if (e.shiftKey) {
      idx = (idx - 1 + focusable.length) % focusable.length;
    } else {
      idx = (idx + 1) % focusable.length;
    }
    focusable[idx].focus();
  }
});

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const mainImg = document.getElementById('main-img');

const productImages = [
  '/images/image-product-1.jpg',
  '/images/image-product-2.jpg',
  '/images/image-product-3.jpg',
  '/images/image-product-4.jpg'
];
let currentImgIndex = 0;

function openLightbox(index) {
  currentImgIndex = index;
  lightboxImg.src = productImages[currentImgIndex];
  lightbox.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}
function closeLightbox() {
  lightbox.style.display = 'none';
  document.body.style.overflow = '';
}
function showPrevImg() {
  currentImgIndex = (currentImgIndex - 1 + productImages.length) % productImages.length;
  lightboxImg.src = productImages[currentImgIndex];
  // Sync main image and thumbnail
  syncMainImageWithLightbox();
}
function showNextImg() {
  currentImgIndex = (currentImgIndex + 1) % productImages.length;
  lightboxImg.src = productImages[currentImgIndex];
  // Sync main image and thumbnail
  syncMainImageWithLightbox();
}
function syncMainImageWithLightbox() {
  // Update main image
  document.getElementById("main-img").src = productImages[currentImgIndex];
  // Update selected thumbnail
  document.querySelectorAll(".thumbnails img").forEach((img, idx) => {
    if (img.src.includes(productImages[currentImgIndex])) {
      img.classList.add("selected");
    } else {
      img.classList.remove("selected");
    }
  });
}
mainImg.addEventListener('click', function() {
  // Find current image index
  const idx = productImages.findIndex(img => mainImg.src.includes(img));
  openLightbox(idx >= 0 ? idx : 0);
});
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrevImg);
lightboxNext.addEventListener('click', showNextImg);
lightbox.addEventListener('click', function(e) {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', function(e) {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevImg();
    if (e.key === 'ArrowRight') showNextImg();
  }
});
