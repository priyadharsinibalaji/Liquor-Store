/* Scroll Effect */
window.addEventListener('scroll', function() {
  const navbarContainer = document.getElementById('navbar-container');
  const header = document.getElementById('header');

  if (window.scrollY > 50) {
    navbarContainer.classList.add('scrolled');
    header.style.top = '-40px';
  } else {
    navbarContainer.classList.remove('scrolled');
    header.style.top = '0';
  }
});

/* Dropdown toggles */
const productLink = document.getElementById('product-link');
const dropdown = document.getElementById('product-dropdown');
productLink.addEventListener('click', function(e) {
  e.preventDefault();
  dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
});

const cartIcon = document.getElementById('cart-icon');
const cartDropdown = document.getElementById('cart-dropdown');

// Cart icon click functionality
cartIcon.addEventListener('click', function(e) {
  e.preventDefault();
  e.stopPropagation();
  
  // Toggle cart dropdown
  if (cartDropdown.style.display === 'block') {
    cartDropdown.style.display = 'none';
    cartDropdown.classList.remove('show');
  } else {
    cartDropdown.style.display = 'block';
    cartDropdown.classList.add('show');
  }
});

/* Click outside to close */
document.addEventListener('click', function(e) {
  if (!productLink.contains(e.target) && !dropdown.contains(e.target)) {
    dropdown.style.display = 'none';
  }
  if (!cartIcon.contains(e.target) && !cartDropdown.contains(e.target)) {
    cartDropdown.style.display = 'none';
    cartDropdown.classList.remove('show');
  }
  if (!mobileCartIcon.contains(e.target) && !mobileCartDropdown.contains(e.target)) {
    mobileCartDropdown.style.display = 'none';
    mobileCartDropdown.classList.remove('show');
  }
});

/* Cart Animation */
cartIcon.addEventListener('click', function() {
  // Add animation class
  this.classList.add('cart-clicked');
  
  // Remove animation class after animation completes
  setTimeout(() => {
    this.classList.remove('cart-clicked');
  }, 300);
});

/* Demo functionality for cart items */
function addToCart(productName, price, image) {
  // This function would typically add items to cart
  // For demo purposes, we'll just show an alert
  alert(`Added ${productName} to cart! Price: $${price}`);
  
  // Update cart count
  const cartCounts = document.querySelectorAll('.cart-count');
  cartCounts.forEach(cartCount => {
    let count = parseInt(cartCount.textContent);
    cartCount.textContent = count + 1;
  });
  
  // Show cart dropdown
  cartDropdown.style.display = 'block';
  cartDropdown.classList.add('show');
}

/* Mobile Menu Functionality */
const hamburgerMenu = document.querySelector('.hamburger-menu');
const mobileMenu = document.querySelector('.mobile-menu');
const overlay = document.querySelector('.overlay');
const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');
const mobileCartIcon = document.getElementById('mobile-cart-icon');
const mobileCartDropdown = document.getElementById('mobile-cart-dropdown');

// Toggle mobile menu
hamburgerMenu.addEventListener('click', function() {
  this.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  overlay.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking overlay
overlay.addEventListener('click', function() {
  hamburgerMenu.classList.remove('active');
  mobileMenu.classList.remove('active');
  this.classList.remove('active');
  document.body.style.overflow = '';
});

// Mobile dropdown functionality
mobileDropdowns.forEach(dropdown => {
  const toggle = dropdown.querySelector('.mobile-dropdown-toggle');
  toggle.addEventListener('click', function(e) {
    e.preventDefault();
    dropdown.classList.toggle('active');
  });
});

// Mobile cart icon functionality - Show separate cart dropdown
mobileCartIcon.addEventListener('click', function(e) {
  e.preventDefault();
  e.stopPropagation();
  
  // Close mobile menu if open
  hamburgerMenu.classList.remove('active');
  mobileMenu.classList.remove('active');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  
  // Toggle mobile cart dropdown
  if (mobileCartDropdown.style.display === 'block') {
    mobileCartDropdown.style.display = 'none';
    mobileCartDropdown.classList.remove('show');
  } else {
    mobileCartDropdown.style.display = 'block';
    mobileCartDropdown.classList.add('show');
  }
});

// Close mobile menu when clicking a link (except dropdown toggles)
mobileMenu.addEventListener('click', function(e) {
  if (!e.target.classList.contains('mobile-dropdown-toggle') && 
      !e.target.closest('.mobile-dropdown-toggle')) {
    hamburgerMenu.classList.remove('active');
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Close cart dropdown when clicking on view all
const viewAllLinks = document.querySelectorAll('.view-all');
viewAllLinks.forEach(viewAllLink => {
  viewAllLink.addEventListener('click', function(e) {
    e.preventDefault();
    cartDropdown.style.display = 'none';
    cartDropdown.classList.remove('show');
    mobileCartDropdown.style.display = 'none';
    mobileCartDropdown.classList.remove('show');
    // Here you would typically redirect to cart page
    alert('Redirecting to cart page...');
  });
});


// Demo: Add some sample products that can be added to cart
document.addEventListener('DOMContentLoaded', function() {
  // You can add this functionality to your product buttons
  const shopNowBtn = document.querySelector('.btn1');
  if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function(e) {
      e.preventDefault();
      addToCart('Sample Product', '19.99', 'sample.jpg');
    });
  }
});


//  number counter script 
    
    // Simple, smooth counter using requestAnimationFrame
    (function() {
      const el = document.getElementById('counter');
      if (!el) return;

      const target = parseInt(el.getAttribute('data-target')) || 0;
      const duration = 1500; 
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        // easing (easeOutQuad)
        const eased = 1 - (1 - progress) * (1 - progress);
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString(); // comma-separated formatting
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toLocaleString(); // ensure exact end value
        }
      }

      requestAnimationFrame(step);
    })();
  
    // Testimonal script
  const carouselElement = document.querySelector('#clientCarousel');
  const carousel = new bootstrap.Carousel(carouselElement, {
    interval: 2000, // 2 seconds
    ride: 'carousel'
  });


  // Counter 4 number script
      $(document).ready(function(){
      $('.counter-area1 .count-num1').each(function () {
        let $this = $(this),
            countTo = $this.attr('data-target');

        $({ countNum: 0 }).animate({
          countNum: countTo
        },
        {
          duration: 3000,
          easing: 'swing',
          step: function () {
            $this.text(Math.ceil(this.countNum));
          },
          complete: function () {
            $this.text(this.countNum);
          }
        });
      });
    });

// Number decrese and increase script
    document.addEventListener("DOMContentLoaded", function() {

    var quantity = document.getElementById("quantity");
    var minusBtn = document.querySelector(".quantity-left-minus");
    var plusBtn = document.querySelector(".quantity-right-plus");

    // Decrease button
    minusBtn.addEventListener("click", function () {
        var currentVal = parseInt(quantity.value);
        if (currentVal > 0) {
            quantity.value = currentVal - 1;
        }
    });

    // Increase button
    plusBtn.addEventListener("click", function () {
        var currentVal = parseInt(quantity.value);
        quantity.value = currentVal + 1;
    });

});