const toggle = document.getElementById('navbar-toggle');
const links = document.getElementById('navbar-links');
toggle.addEventListener('click', () => {
  links.classList.toggle('open');
});
// Optional: Close menu when clicking a link (on mobile)
document.querySelectorAll('.navbar-links a').forEach(link => {
  link.addEventListener('click', () => {
    if(window.innerWidth <= 900) {
      links.classList.remove('open');
    }
  });
});
// Dropdown toggle for mobile
document.querySelectorAll('.dropdown .dropbtn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    if(window.innerWidth <= 900) {
      e.preventDefault();
      const dropdown = this.parentElement;
      const content = dropdown.querySelector('.dropdown-content');
      content.style.display = content.style.display === 'flex' ? 'none' : 'flex';
    }
  });
});
// Submenu toggle for mobile
document.querySelectorAll('.submenu-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    if(window.innerWidth <= 900) {
      e.preventDefault();
      const submenu = this.parentElement;
      submenu.classList.toggle('open');
    }
  });
});
// Register modal logic
const registerBtn = document.getElementById('registerBtn');
const registerModal = document.getElementById('registerModal');
const closeModal = document.getElementById('closeModal');
const registerForm = document.getElementById('registerForm');
const registerSuccess = document.getElementById('registerSuccess');
registerBtn.addEventListener('click', function(e) {
  e.preventDefault();
  registerModal.style.display = 'flex';
});
closeModal.addEventListener('click', function() {
  registerModal.style.display = 'none';
  registerForm.style.display = 'flex';
  registerSuccess.style.display = 'none';
  registerForm.reset();
});
window.onclick = function(event) {
  if (event.target == registerModal) {
    registerModal.style.display = 'none';
    registerForm.style.display = 'flex';
    registerSuccess.style.display = 'none';
    registerForm.reset();
  }
}
registerForm.addEventListener('submit', function(e) {
  e.preventDefault();
  registerForm.style.display = 'none';
  registerSuccess.style.display = 'block';
});
// Background Carousel Logic
const bgSlides = document.querySelectorAll('.bg-slide');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
let currentSlide = 0;
let carouselInterval;

function showSlide(index) {
  bgSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}
function nextSlide() {
  currentSlide = (currentSlide + 1) % bgSlides.length;
  showSlide(currentSlide);
}
function prevSlide() {
  currentSlide = (currentSlide - 1 + bgSlides.length) % bgSlides.length;
  showSlide(currentSlide);
}
function startCarousel() {
  carouselInterval = setInterval(nextSlide, 4000);
}
function stopCarousel() {
  clearInterval(carouselInterval);
}
nextBtn.addEventListener('click', () => {
  stopCarousel();
  nextSlide();
  startCarousel();
});
prevBtn.addEventListener('click', () => {
  stopCarousel();
  prevSlide();
  startCarousel();
});
showSlide(currentSlide);
startCarousel(); 
// navbarP.js

// Function to check login before opening protected pages
function protectLink(selector) {
  document.querySelectorAll(selector).forEach(link => {
    link.addEventListener('click', function (event) {
      // Check if user is logged in
      const loggedIn = localStorage.getItem("customerLoggedIn");

      if (!loggedIn) {
        event.preventDefault(); // Stop link from opening
        // Save the page they wanted
        localStorage.setItem("redirectAfterLogin", this.getAttribute("href"));
        // Go to login page
        window.location.href = "login.html";
      }
    });
  });
}

// Apply protection to these links
protectLink('a[href="./MtechProjects.html"]');
protectLink('a[href="./MCA.html"]');
protectLink('a[href="./Intership.html"]'); // ← fix typo in your link name if needed




document.addEventListener("DOMContentLoaded", function () {
  const authContainer = document.getElementById("navbar-links-auth");

  const loggedIn = localStorage.getItem("customerLoggedIn") === "true";
  const customerName = localStorage.getItem("customerName");

  if (loggedIn && customerName) {
    showUserUI(customerName);
  }

  function showUserUI(name) {
    authContainer.innerHTML = `
      <span class="me-2">Welcome, ${name}</span>
      <button class="btn btn-danger" id="logoutBtn">Logout</button>
    `;

    document.getElementById("logoutBtn").addEventListener("click", function () {
      localStorage.removeItem("customerLoggedIn");
      localStorage.removeItem("customerName");
      location.reload();
    });
  }
});

