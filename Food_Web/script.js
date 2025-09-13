console.log('🔧 Foodie App Starting...');

// Initialize AOS
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 800,
    once: true,
    offset: 50,
    easing: 'ease-out-cubic'
  });
}

// ===== GLOBAL VARIABLES =====
let cart = [];

// Updated menu data with all 14 items
const menuData = [
  'Classic Burger', 'Chocolate Pancakes', 'Creamy Lasagna', 'Chicken Ramen',
  'Salmon Sushi Roll', 'BBQ Turkey Sandwich', 'Chocolate Brownie', 'Strawberry Cheesecake',
  'Vanilla Milkshake', 'Strawberry Smoothie', 'Chocolate Oreo Shake', 'Mango Lassi',
  'Classic Tiramisu', 'Banana Split'
];

// ===== UTILITY FUNCTIONS =====
function safeExecute(fn, context = 'Unknown') {
  try {
    fn();
  } catch (error) {
    console.error(`❌ Error in ${context}:`, error);
  }
}

function safeQuery(selector) {
  const element = document.querySelector(selector);
  if (!element) {
    console.warn(`⚠️ Element not found: ${selector}`);
  }
  return element;
}

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle?.addEventListener('click', () => {
  safeExecute(() => {
    navMenu.classList.toggle('nav-mobile');
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('nav-mobile')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  }, 'Mobile Menu Toggle');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (navMenu && !navMenu.contains(e.target) && !menuToggle?.contains(e.target)) {
    navMenu.classList.remove('nav-mobile');
    const icon = menuToggle?.querySelector('i');
    if (icon) {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  }
});

// ===== SMOOTH SCROLLING =====
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Smooth scrolling for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    scrollToSection(targetId);
    
    // Close mobile menu after clicking
    if (navMenu) {
      navMenu.classList.remove('nav-mobile');
    }
    const icon = menuToggle?.querySelector('i');
    if (icon) {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
});

// ===== HERO ICONS ROTATION =====
const iconCircles = document.querySelectorAll('.icon-circle');
let activeIndex = 0;

function rotateIcons() {
  iconCircles.forEach(circle => circle.classList.remove('active'));
  if (iconCircles[activeIndex]) {
    iconCircles[activeIndex].classList.add('active');
  }
  activeIndex = (activeIndex + 1) % iconCircles.length;
}

let iconInterval;
if (iconCircles.length > 0) {
  iconInterval = setInterval(rotateIcons, 2500);
}

iconCircles.forEach((circle, index) => {
  circle.addEventListener('click', () => {
    safeExecute(() => {
      if (iconInterval) {
        clearInterval(iconInterval);
      }
      iconCircles.forEach(c => c.classList.remove('active'));
      circle.classList.add('active');
      activeIndex = index;
      
      setTimeout(() => {
        iconInterval = setInterval(rotateIcons, 2500);
      }, 5000);
    }, 'Hero Icon Click');
  });
});

// ===== MENU FILTERING =====
const filterTabs = document.querySelectorAll('.filter-tab');
const menuItems = document.querySelectorAll('.menu-item');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    safeExecute(() => {
      // Update active tab
      filterTabs.forEach(t => {
        t.classList.remove('active');
        t.style.transform = 'scale(1)';
      });
      tab.classList.add('active');
      tab.style.transform = 'scale(1.05)';
      
      setTimeout(() => {
        tab.style.transform = 'scale(1)';
      }, 150);
      
      // Filter items
      const filter = tab.dataset.filter;
      let visibleCount = 0;
      
      menuItems.forEach((item) => {
        const category = item.dataset.category;
        
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
          }, visibleCount * 100);
          visibleCount++;
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px) scale(0.95)';
          setTimeout(() => {
            if (item.style.opacity === '0') {
              item.style.display = 'none';
            }
          }, 300);
        }
      });
    }, 'Menu Filter');
  });
});

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.getElementById('menu-search');
const searchSuggestions = document.getElementById('search-suggestions');

searchInput?.addEventListener('input', (e) => {
  safeExecute(() => {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    if (searchTerm.length === 0) {
      menuItems.forEach(item => {
        item.style.display = 'block';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0) scale(1)';
      });
      if (searchSuggestions) {
        searchSuggestions.style.display = 'none';
      }
      return;
    }
    
    // Filter menu items
    let visibleCount = 0;
    menuItems.forEach(item => {
      const itemName = item.querySelector('.menu-item-name')?.textContent?.toLowerCase() || '';
      const itemDesc = item.querySelector('.menu-item-desc')?.textContent?.toLowerCase() || '';
      
      if (itemName.includes(searchTerm) || itemDesc.includes(searchTerm)) {
        item.style.display = 'block';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0) scale(1)';
        }, visibleCount * 50);
        visibleCount++;
      } else {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px) scale(0.95)';
        setTimeout(() => {
          if (item.style.opacity === '0') {
            item.style.display = 'none';
          }
        }, 300);
      }
    });
    
    // Show suggestions
    if (searchTerm.length > 1 && searchSuggestions) {
      const suggestions = menuData.filter(item => 
        item.toLowerCase().includes(searchTerm)
      ).slice(0, 5);
      
      if (suggestions.length > 0) {
        searchSuggestions.innerHTML = suggestions.map(suggestion => 
          `<div class="suggestion-item">${suggestion}</div>`
        ).join('');
        searchSuggestions.style.display = 'block';
      } else {
        searchSuggestions.innerHTML = '<div class="suggestion-item">No items found</div>';
        searchSuggestions.style.display = 'block';
      }
    } else if (searchSuggestions) {
      searchSuggestions.style.display = 'none';
    }
  }, 'Search Function');
});

// Handle suggestion clicks
searchSuggestions?.addEventListener('click', (e) => {
  if (e.target.classList.contains('suggestion-item')) {
    searchInput.value = e.target.textContent;
    searchSuggestions.style.display = 'none';
    searchInput.dispatchEvent(new Event('input'));
  }
});

// Hide suggestions when clicking outside
document.addEventListener('click', (e) => {
  if (searchInput && searchSuggestions && 
      !searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
    searchSuggestions.style.display = 'none';
  }
});

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
  safeExecute(() => {
    let notification = document.getElementById('success-notification');
    let notificationText = document.getElementById('notification-text');
    
    if (!notification || !notificationText) {
      createNotificationElement();
      notification = document.getElementById('success-notification');
      notificationText = document.getElementById('notification-text');
    }
    
    if (notification && notificationText) {
      notificationText.textContent = message;
      notification.className = `success-notification show ${type}`;
      
      setTimeout(() => {
        notification.classList.remove('show');
      }, 3000);
    }
  }, 'Show Notification');
}

function createNotificationElement() {
  if (document.getElementById('success-notification')) return;
  
  const notification = document.createElement('div');
  notification.id = 'success-notification';
  notification.className = 'success-notification';
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-check-circle"></i>
      <span id="notification-text">Item added to cart!</span>
    </div>
  `;
  document.body.appendChild(notification);
}

// ===== CART FUNCTIONALITY =====
function updateCartUI() {
  safeExecute(() => {
    const cartBadge = document.getElementById('cart-badge');
    const floatingCount = document.getElementById('floating-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update badges
    if (cartBadge) {
      cartBadge.textContent = itemCount;
    }
    
    if (floatingCount) {
      floatingCount.textContent = itemCount;
    }
    
    // Show/hide floating cart
    const floatingCart = document.getElementById('floating-cart');
    if (floatingCart) {
      floatingCart.style.display = itemCount > 0 ? 'flex' : 'none';
    }
    
    // Update cart items
    if (cartItems) {
      if (cart.length === 0) {
        cartItems.innerHTML = `
          <div class="empty-cart">
            <i class="fas fa-shopping-cart"></i>
            <p>Your cart is empty</p>
            <small>Add some delicious items!</small>
          </div>
        `;
      } else {
        cartItems.innerHTML = cart.map((item, index) => `
          <div class="cart-item">
            <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-details">
                <span class="cart-item-qty">Qty: ${item.quantity}</span>
                <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
            <div class="cart-item-actions">
              <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
              <span class="qty-display">${item.quantity}</span>
              <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
              <button class="cart-item-remove" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        `).join('');
      }
    }
    
    // Update total
    if (cartTotal) {
      cartTotal.textContent = `$${total.toFixed(2)}`;
    }
  }, 'Update Cart UI');
}

function addToCart(id, name, price) {
  safeExecute(() => {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
      existingItem.quantity += 1;
      showNotification(`${name} quantity updated! (${existingItem.quantity})`);
    } else {
      cart.push({ id, name, price, quantity: 1 });
      showNotification(`${name} added to cart!`);
    }
    
    // Add success animation to button
    const buttons = document.querySelectorAll(`[onclick*="addToCart(${id}"]`);
    buttons.forEach(btn => {
      btn.classList.add('success');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i><span>Added!</span>';
      
      setTimeout(() => {
        btn.classList.remove('success');
        btn.innerHTML = originalHTML;
      }, 1500);
    });
    
    updateCartUI();
  }, 'Add to Cart');
}

function changeQuantity(index, change) {
  safeExecute(() => {
    if (cart[index]) {
      cart[index].quantity += change;
      
      if (cart[index].quantity <= 0) {
        const removedItem = cart[index];
        cart.splice(index, 1);
        showNotification(`${removedItem.name} removed from cart`);
      } else {
        showNotification(`Quantity updated: ${cart[index].name} (${cart[index].quantity})`);
      }
      
      updateCartUI();
    }
  }, 'Change Quantity');
}

function removeFromCart(index) {
  safeExecute(() => {
    if (cart[index]) {
      const item = cart[index];
      cart.splice(index, 1);
      updateCartUI();
      showNotification(`${item.name} removed from cart`);
    }
  }, 'Remove from Cart');
}

// ===== CART MODAL CONTROLS =====
const cartToggle = document.getElementById('cart-toggle');
const floatingCart = document.getElementById('floating-cart');
const cartModal = document.getElementById('cart-modal');
const cartClose = document.getElementById('cart-close');

function openCartModal() {
  if (cartModal) {
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCartModal() {
  if (cartModal) {
    cartModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

cartToggle?.addEventListener('click', openCartModal);
floatingCart?.addEventListener('click', openCartModal);
cartClose?.addEventListener('click', closeCartModal);

cartModal?.addEventListener('click', (e) => {
  if (e.target === cartModal) {
    closeCartModal();
  }
});

// ===== CHECKOUT =====
const checkoutBtn = document.getElementById('checkout-btn');

checkoutBtn?.addEventListener('click', () => {
  safeExecute(() => {
    if (cart.length === 0) {
      showNotification('Your cart is empty!', 'error');
      return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    closeCartModal();
    
    const successModal = document.getElementById('success-modal');
    if (successModal) {
      successModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    
    cart = [];
    updateCartUI();
    
    showNotification(`Order placed! ${itemCount} items for $${total.toFixed(2)}`);
  }, 'Checkout');
});

// ===== SUCCESS MODAL =====
const successModal = document.getElementById('success-modal');
const successOk = document.getElementById('success-ok');

successOk?.addEventListener('click', () => {
  if (successModal) {
    successModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});

// ===== ACTION BUTTONS FUNCTIONALITY =====
document.addEventListener('click', (e) => {
  safeExecute(() => {
    // Handle favorite buttons
    if (e.target.classList.contains('favorite-btn') || 
        (e.target.classList.contains('action-btn') && e.target.classList.contains('favorite'))) {
      e.stopPropagation();
      
      const btn = e.target;
      btn.classList.toggle('favorited');
      
      if (btn.classList.contains('favorited')) {
        btn.style.color = '#ff6b9d';
        btn.style.transform = 'scale(1.2)';
        showNotification('Added to favorites! ❤️');
      } else {
        btn.style.color = '';
        btn.style.transform = 'scale(1)';
        showNotification('Removed from favorites');
      }
      
      setTimeout(() => {
        btn.style.transform = 'scale(1)';
      }, 200);
    }
    
    // Handle quick view buttons
    if (e.target.classList.contains('quick-view') || 
        (e.target.classList.contains('action-btn') && e.target.classList.contains('quick-view'))) {
      e.stopPropagation();
      showNotification('Quick view coming soon!');
    }
    
    // Handle share buttons
    if (e.target.classList.contains('action-btn') && e.target.classList.contains('share')) {
      e.stopPropagation();
      
      const menuItem = e.target.closest('.menu-item') || e.target.closest('.card');
      const itemName = menuItem?.querySelector('.menu-item-name, .card-name')?.textContent || 'this item';
      
      if (navigator.share) {
        navigator.share({
          title: `Check out this delicious ${itemName}!`,
          text: `I found this amazing ${itemName} at Foodie restaurant!`,
          url: window.location.href
        });
      } else {
        navigator.clipboard?.writeText(`Check out this delicious ${itemName} at ${window.location.href}`);
        showNotification('Link copied to clipboard!');
      }
    }
  }, 'Action Buttons');
});

// ===== NEWSLETTER FORM =====
const signupForm = document.getElementById('signup-form');
const emailInput = document.getElementById('email-input');
const formMessage = document.getElementById('form-message');

signupForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  
  safeExecute(() => {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailRegex.test(email)) {
      if (formMessage) {
        formMessage.textContent = '✅ Successfully subscribed!';
        formMessage.style.color = '#10b981';
      }
      emailInput.value = '';
      showNotification('Successfully subscribed to newsletter!');
      
      const submitBtn = signupForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.style.background = '#10b981';
        submitBtn.innerHTML = '<i class="fas fa-check"></i>';
        
        setTimeout(() => {
          submitBtn.style.background = '';
          submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
        }, 2000);
      }
    } else {
      if (formMessage) {
        formMessage.textContent = '❌ Please enter a valid email address';
        formMessage.style.color = '#ef4444';
      }
      showNotification('Please enter a valid email address', 'error');
    }
    
    setTimeout(() => {
      if (formMessage) {
        formMessage.textContent = '';
      }
    }, 3000);
  }, 'Newsletter Signup');
});

// ===== BUTTON EFFECTS =====
document.addEventListener('DOMContentLoaded', function() {
  safeExecute(() => {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.add-to-cart-btn, .menu-add-btn, .card-btn');
    
    buttons.forEach(button => {
      button.addEventListener('click', function(e) {
        let ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);
        
        const rect = this.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;
        
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        setTimeout(() => {
          if (ripple.parentNode) {
            ripple.remove();
          }
        }, 600);
      });
    });
    
    // Initialize popular glow effect
    const firstCard = document.querySelector('.card');
    if (firstCard) {
      firstCard.classList.add('popular-glow');
    }
  }, 'Button Effects');
});

// ===== PARALLAX EFFECTS =====
window.addEventListener('scroll', () => {
  safeExecute(() => {
    const scrolled = window.pageYOffset;
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (scrolled > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.borderBottom = '1px solid #e2e8f0';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
      } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.borderBottom = '1px solid #edf2f7';
        navbar.style.boxShadow = 'none';
      }
    }
    
    // Floating elements parallax
    const floatingElements = document.querySelectorAll('.floating-food-icon');
    floatingElements.forEach((element, index) => {
      const speed = 0.2 + (index * 0.1);
      element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
  }, 'Scroll Effects');
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  safeExecute(() => {
    // Escape key to close modals
    if (e.key === 'Escape') {
      closeCartModal();
      if (successModal) {
        successModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    }
    
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    }
  }, 'Keyboard Shortcuts');
});

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
  safeExecute(() => {
    console.log('🍔 Foodie App Initialized Successfully!');
    
    // Initialize cart
    updateCartUI();
    
    // Create notification element
    createNotificationElement();
    
    // Add loading animation to images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      img.addEventListener('load', () => {
        img.style.opacity = '1';
      });
      
      img.addEventListener('error', () => {
        img.style.opacity = '1';
      });
    });
    
    console.log('✅ All 14 menu items loaded and ready!');
    console.log('📊 Menu breakdown:', {
      'Burgers': 2,
      'Desserts': 5, 
      'Shakes': 4,
      'Pasta': 2,
      'Sushi': 1,
      'Total': 14
    });
  }, 'Initialization');
});

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
  console.error('JavaScript Error:', e.error);
  showNotification('Something went wrong. Please refresh the page.', 'error');
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled Promise Rejection:', e.reason);
});

console.log('✅ Foodie App Script Loaded Successfully with 14 Menu Items!');
