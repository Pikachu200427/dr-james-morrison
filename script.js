document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // HEADER SCROLL EFFECT & MOBILE MENU
  // ==========================================
  const header = document.querySelector('.header');
  const navMenu = document.querySelector('.nav-menu');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Add scrolled class to navbar on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    highlightNavLink();
  });
  
  // Toggle mobile menu
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      // Change icon
      const isOpen = navMenu.classList.contains('active');
      navToggle.innerHTML = isOpen 
        ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });
  }
  
  // Close menu when link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      if (navToggle) {
        navToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
      }
    });
  });

  // Highlight active link based on scroll position
  const sections = document.querySelectorAll('section, hero');
  function highlightNavLink() {
    let scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        const id = section.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // ==========================================
  // TIMELINE ACTIVE HOVER INTERSECTION OBSERVER
  // ==========================================
  const timelineItems = document.querySelectorAll('.timeline-item');
  if (timelineItems.length > 0) {
    const observerOptions = {
      root: null,
      threshold: 0.6,
      rootMargin: "0px 0px -10% 0px"
    };

    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          timelineItems.forEach(item => item.classList.remove('active'));
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    timelineItems.forEach(item => timelineObserver.observe(item));
  }

  // ==========================================
  // INTERACTIVE ABC METHOD TABS
  // ==========================================
  const tabBtns = document.querySelectorAll('.abc-tab-btn');
  const panes = document.querySelectorAll('.abc-pane');
  const abcDisplay = document.querySelector('.abc-display');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      
      // Toggle tab buttons active status
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Toggle display panes active status
      panes.forEach(p => p.classList.remove('active'));
      const activePane = document.getElementById(`pane-${targetTab}`);
      if (activePane) activePane.classList.add('active');
      
      // Swap display background color gradients
      if (abcDisplay) {
        abcDisplay.className = 'abc-display'; // Reset
        abcDisplay.classList.add(`active-${targetTab}`);
      }
    });
  });

  // ==========================================
  // BEFORE/AFTER IMAGE SLIDER
  // ==========================================
  const sliderInput = document.querySelector('.slider-input');
  const imgBefore = document.querySelector('.img-before');
  const sliderBar = document.querySelector('.slider-bar');
  const sliderButton = document.querySelector('.slider-button');
  
  if (sliderInput && imgBefore && sliderBar && sliderButton) {
    const moveSlider = (value) => {
      // clipPath: inset(top right bottom left) -> we clip from right side
      imgBefore.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
      sliderBar.style.left = `${value}%`;
      sliderButton.style.left = `${value}%`;
    };
    
    sliderInput.addEventListener('input', (e) => {
      moveSlider(e.target.value);
    });
    
    // Set initial middle position
    moveSlider(50);
  }

  // ==========================================
  // FINANCE 0% APR CALCULATOR
  // ==========================================
  const costSlider = document.getElementById('calc-cost');
  const termSlider = document.getElementById('calc-term');
  
  const costValDisplay = document.getElementById('cost-val');
  const termValDisplay = document.getElementById('term-val');
  
  const monthlyPaymentText = document.getElementById('monthly-payment');
  const totalCostText = document.getElementById('total-cost');
  
  if (costSlider && termSlider) {
    const updateCalculator = () => {
      const cost = parseInt(costSlider.value);
      const term = parseInt(termSlider.value);
      
      // 0% Finance formula
      const monthlyPayment = (cost / term).toFixed(2);
      
      // Update readouts
      costValDisplay.textContent = `£${cost.toLocaleString()}`;
      termValDisplay.textContent = `${term} months`;
      
      monthlyPaymentText.textContent = `£${parseFloat(monthlyPayment).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
      totalCostText.textContent = `£${cost.toLocaleString()}`;
    };
    
    costSlider.addEventListener('input', updateCalculator);
    termSlider.addEventListener('input', updateCalculator);
    
    // Initial calculation trigger
    updateCalculator();
  }

  // ==========================================
  // CONSULTATION BOOKING FORM VALIDATION
  // ==========================================
  const bookingForm = document.getElementById('bookingForm');
  const formStatus = document.getElementById('formStatus');
  
  if (bookingForm && formStatus) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const treatment = document.getElementById('treatment').value;
      const message = document.getElementById('message').value.trim();
      
      // Simple validation
      if (!name || !email || !phone || !treatment) {
        showStatus('Please fill in all required fields.', 'error');
        return;
      }
      
      if (!validateEmail(email)) {
        showStatus('Please enter a valid email address.', 'error');
        return;
      }
      
      // Simulate booking submission
      showStatus('Sending request...', 'info');
      
      setTimeout(() => {
        showStatus(`Thank you, ${name}! Your cosmetic smile consultation request has been received. Dr. James Morrison's clinical coordinator from Charlton Park Dental will contact you within 24 hours at ${phone} or ${email}.`, 'success');
        bookingForm.reset();
      }, 1500);
    });
    
    function validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    }
    
    function showStatus(msg, type) {
      formStatus.textContent = msg;
      formStatus.className = 'form-status'; // Reset
      
      if (type === 'success') {
        formStatus.classList.add('success');
      } else if (type === 'error') {
        formStatus.classList.add('error');
      } else {
        formStatus.style.display = 'block';
        formStatus.style.background = 'rgba(255,255,255,0.05)';
        formStatus.style.border = '1px solid rgba(255,255,255,0.1)';
        formStatus.style.color = '#fff';
      }
    }
  }
});
