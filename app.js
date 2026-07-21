/* ==========================================================================
   Dr. Ramya's Dentistry - Application JavaScript Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLiveStatus();
  initMobileNav();
  initFaqAccordion();
  initServiceFilter();
  initModalBooking();
  initGalleryLightbox();
  initSlider();
  initHeroVideoSlides();
});

/* 1. Live Open/Closed Status Clock */
function initLiveStatus() {
  const statusElement = document.getElementById('liveStatus');
  if (!statusElement) return;

  function updateStatus() {
    const now = new Date();
    // Convert to IST offset (UTC+5.30)
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istTime = new Date(utcTime + (360 * 60000));
    
    const hours = istTime.getHours(); // 0 - 23
    const isOpen = hours >= 10 && hours < 21; // 10 AM to 9 PM IST

    if (isOpen) {
      statusElement.innerHTML = `
        <span class="status-dot"></span>
        <span>Open Now • Closes at 9:00 PM</span>
      `;
    } else {
      statusElement.innerHTML = `
        <span class="status-dot" style="background-color: #FF5252; box-shadow: 0 0 8px #FF5252;"></span>
        <span style="color: #FF8A8A;">Closed Now • Opens Tomorrow 10:00 AM</span>
      `;
    }
  }

  updateStatus();
  setInterval(updateStatus, 60000);
}

/* 2. Mobile Navigation Toggle */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.className = navLinks.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
      }
    });

    // Close mobile nav when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = toggleBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }
}

/* 3. FAQ Accordion Toggle */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(otherItem => otherItem.classList.remove('active'));

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* 4. Service Filtering and Search */
function initServiceFilter() {
  const tabBtns = document.querySelectorAll('.filter-tabs .tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');
  const searchInput = document.getElementById('serviceSearchInput');

  let currentCategory = 'all';
  let searchQuery = '';

  function filterServices() {
    serviceCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const title = card.querySelector('h4').textContent.toLowerCase();
      const desc = card.querySelector('p').textContent.toLowerCase();

      const matchesCategory = currentCategory === 'all' || category === currentCategory;
      const matchesSearch = title.includes(searchQuery) || desc.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter');
      filterServices();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterServices();
    });
  }
}

/* 5. Booking Modal & WhatsApp Pre-fill */
function initModalBooking() {
  const modalOverlay = document.getElementById('bookingModal');
  const openBtns = document.querySelectorAll('.open-booking-modal');
  const closeBtn = document.getElementById('closeModal');
  const bookingForm = document.getElementById('bookingForm');
  const serviceSelect = document.getElementById('bookingService');

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const preselect = btn.getAttribute('data-service');
      if (preselect && serviceSelect) {
        serviceSelect.value = preselect;
      }
      modalOverlay.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('patientName').value.trim();
      const phone = document.getElementById('patientPhone').value.trim();
      const service = document.getElementById('bookingService').value;
      const date = document.getElementById('bookingDate').value;
      const notes = document.getElementById('bookingNotes').value.trim();
      const preferWhatsApp = document.getElementById('preferWhatsApp').checked;

      if (!name || !phone || !service || !date) {
        showToast('Please fill out all required fields.');
        return;
      }

      if (preferWhatsApp) {
        const text = `Hello Dr. Ramya's Dentistry!%0A%0AI would like to book an appointment.%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Service:* ${encodeURIComponent(service)}%0A*Preferred Date:* ${encodeURIComponent(date)}%0A*Notes:* ${encodeURIComponent(notes || 'N/A')}`;
        window.open(`https://wa.me/919894060873?text=${text}`, '_blank');
      }

      showToast(`Thank you, ${name}! Your appointment request for ${service} on ${date} has been submitted.`);
      bookingForm.reset();
      modalOverlay.classList.remove('active');
    });
  }
}

/* 6. Gallery Lightbox */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');

  if (!lightboxModal || !lightboxImg) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.querySelector('img').src;
      lightboxImg.src = imgSrc;
      lightboxModal.classList.add('active');
    });
  });

  lightboxModal.addEventListener('click', () => {
    lightboxModal.classList.remove('active');
  });
}

/* Helper Toast Notification */
function showToast(message) {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="fas fa-check-circle" style="color: #02C39A; font-size: 1.2rem;"></i>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 100);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

/* 7. Seamless Full-Bleed Automated Slider */
function initSlider() {
  const track = document.getElementById('seamlessTrack');
  const slides = document.querySelectorAll('.seamless-slide');
  const dots = document.querySelectorAll('#seamlessDots .dot');
  const prevBtn = document.getElementById('seamlessPrev');
  const nextBtn = document.getElementById('seamlessNext');
  const container = document.querySelector('.seamless-slider-container');

  if (!track || !slides.length) return;

  let currentIndex = 0;
  let autoSlideTimer = null;

  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(nextSlide, 3500);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoSlide();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-slide'));
      currentIndex = idx;
      updateSlider();
      startAutoSlide();
    });
  });

  if (container) {
    container.addEventListener('mouseenter', stopAutoSlide);
    container.addEventListener('mouseleave', startAutoSlide);
  }

  startAutoSlide();
}

/* 8. Hero Background Video Slide Motion */
function initHeroVideoSlides() {
  const slides = document.querySelectorAll('.hero-v-slide');
  if (slides.length <= 1) return;

  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
}
