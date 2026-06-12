// Loading Screen
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.visibility = 'hidden';
      document.querySelectorAll('.reveal-text').forEach(el => el.classList.add('active'));
    }, 800);
  }, 1500);
});

// Countdown
const timerEl = document.getElementById('countdown-timer');
let hours = 24, minutes = 0, seconds = 0;
setInterval(() => {
  if (seconds > 0) seconds--;
  else {
    if (minutes > 0) { minutes--; seconds = 59; }
    else {
      if (hours > 0) { hours--; minutes = 59; seconds = 59; }
    }
  }
  timerEl.innerText = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}, 1000);

// Navbar Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Theme Toggle
const themeBtn = document.getElementById('theme-btn');
const htmlEl = document.documentElement;
themeBtn.addEventListener('click', () => {
  const currentTheme = htmlEl.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', newTheme);
  themeBtn.innerHTML = newTheme === 'dark' ? '<i class="fa-regular fa-moon"></i>' : '<i class="fa-regular fa-sun"></i>';
});

// Parallax Effect
const heroVideo = document.querySelector('.hero-video-wrapper');
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  if (scrollPos < window.innerHeight) {
    heroVideo.style.transform = `translateY(${scrollPos * 0.5}px)`;
  }
});

// Mock Products using src images
const products = [
  { id: 1, name: "Oversized Black Hoodie", price: 120, img1: "src/1.jpeg", img2: "src/2.jpeg" },
  { id: 2, name: "Techwear Cargo Pants", price: 150, img1: "src/3.jpeg", img2: "src/4.jpeg", oldPrice: 180 },
  { id: 3, name: "Graphic Heavy Tee", price: 65, img1: "src/5.jpeg", img2: "src/6.jpeg" },
  { id: 4, name: "Street Puffer Jacket", price: 250, img1: "src/7.jpeg", img2: "src/8.jpeg" },
  { id: 5, name: "Distressed Denim", price: 110, img1: "src/9.jpeg", img2: "src/10.jpeg" },
  { id: 6, name: "Utility Vest", price: 95, img1: "src/11.jpeg", img2: "src/12.jpeg", oldPrice: 120 },
  { id: 7, name: "Acid Wash Crewneck", price: 85, img1: "src/13.jpeg", img2: "src/14.jpeg" },
  { id: 8, name: "Oversized Flannel", price: 75, img1: "src/15.jpeg", img2: "src/16.jpeg" }
];

const grid = document.getElementById('product-grid');

products.forEach(p => {
  const card = document.createElement('div');
  card.className = 'product-card reveal-card';
  card.innerHTML = `
    <div class="product-image-container">
      <img src="${p.img1}" alt="${p.name}" class="product-image" data-img1="${p.img1}" data-img2="${p.img2}">
      <div class="product-actions">
        <button class="action-btn qv-btn" data-id="${p.id}"><i class="fa-regular fa-eye"></i></button>
        <button class="action-btn wishlist-btn"><i class="fa-regular fa-heart"></i></button>
      </div>
      ${p.oldPrice ? '<div class="sale-badge">SALE</div>' : ''}
    </div>
    <div class="product-info">
      <h3 class="product-name">${p.name}</h3>
      <div class="product-price">
        ${p.oldPrice ? `<span class="old-price">$${p.oldPrice}</span>` : ''}
        <span class="current-price">$${p.price}</span>
      </div>
    </div>
  `;
  grid.appendChild(card);
});

// Reveal Cards on Scroll
const revealCards = document.querySelectorAll('.reveal-card');
const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealCards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < windowHeight - 50) {
      card.classList.add('show');
    }
  });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Image Swap on Hover
document.querySelectorAll('.product-image').forEach(img => {
  img.addEventListener('mouseenter', () => img.src = img.getAttribute('data-img2'));
  img.addEventListener('mouseleave', () => img.src = img.getAttribute('data-img1'));
});

// Wishlist Toggle
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    if (btn.classList.contains('active')) {
      icon.classList.remove('fa-regular');
      icon.classList.add('fa-solid');
    } else {
      icon.classList.remove('fa-solid');
      icon.classList.add('fa-regular');
    }
  });
});

// Quick View Modal
const modal = document.getElementById('quick-view-modal-backdrop');
const closeModalBtn = document.getElementById('close-modal-btn');
const qvImg = document.getElementById('qv-img');
const qvName = document.getElementById('qv-name');
const qvPrice = document.getElementById('qv-price');

document.querySelectorAll('.qv-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const productId = parseInt(btn.getAttribute('data-id'));
    const product = products.find(p => p.id === productId);
    
    qvImg.src = product.img1;
    qvName.innerText = product.name;
    qvPrice.innerText = `$${product.price}`;
    
    modal.classList.remove('hidden');
  });
});

closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});

// Instagram Feed
const instaFeed = document.getElementById('insta-feed');
[1, 3, 5, 7, 9, 11].forEach(num => {
  const div = document.createElement('div');
  div.className = 'feed-item';
  div.innerHTML = `<img src="src/${num}.jpeg" alt="Instagram Feed">`;
  instaFeed.appendChild(div);
});
