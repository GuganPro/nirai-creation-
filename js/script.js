document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Page Loader
  // ==========================================
  const loader = document.getElementById('loader-wrapper');
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (loader) {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }
    }, 500); // Small delay to let the animations load
  });

  // Fallback in case load event takes too long
  setTimeout(() => {
    if (loader && loader.style.opacity !== '0') {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }
  }, 3000);

  // ==========================================
  // 2. Dark / Light Mode Toggle
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    if (themeIcon) {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      let newTheme = 'light';
      
      if (currentTheme === 'light') {
        newTheme = 'dark';
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      }
      
      localStorage.setItem('theme', newTheme);
    });
  }

  // ==========================================
  // 3. Scroll Progress Bar & Sticky Header
  // ==========================================
  const scrollProgress = document.getElementById('scroll-progress');
  const header = document.getElementById('main-header');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Progress Bar
    if (scrollProgress && scrollHeight > 0) {
      const scrollPercentage = (scrollTop / scrollHeight) * 100;
      scrollProgress.style.width = scrollPercentage + '%';
    }

    // Sticky Header
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('shadow-md', 'py-3');
        header.classList.remove('py-5');
      } else {
        header.classList.remove('shadow-md', 'py-3');
        header.classList.add('py-5');
      }
    }

    // Back to Top Button
    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // 4. Mobile Menu Drawer Toggle
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileDrawerOverlay = document.getElementById('mobile-drawer-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileDrawer = () => {
    if (mobileDrawer && mobileDrawerOverlay) {
      mobileDrawer.classList.toggle('translate-x-0');
      mobileDrawer.classList.toggle('translate-x-full');
      mobileDrawerOverlay.classList.toggle('opacity-0');
      mobileDrawerOverlay.classList.toggle('opacity-50');
      mobileDrawerOverlay.classList.toggle('pointer-events-none');
    }
  };

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileDrawer);
  if (mobileMenuCloseBtn) mobileMenuCloseBtn.addEventListener('click', toggleMobileDrawer);
  if (mobileDrawerOverlay) mobileDrawerOverlay.addEventListener('click', toggleMobileDrawer);
  
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', toggleMobileDrawer);
  });

  // ==========================================
  // 5. Animated Counters (Intersection Observer)
  // ==========================================
  const counterElements = document.querySelectorAll('.counter-number');
  
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000; // 2 seconds animation
    const stepTime = Math.abs(Math.floor(duration / target));
    let current = 0;
    
    // Smooth counting up
    const timer = setInterval(() => {
      current += Math.ceil(target / (duration / 30)); // larger jumps for smooth render
      if (current >= target) {
        el.textContent = target + (el.getAttribute('data-suffix') || '');
        clearInterval(timer);
      } else {
        el.textContent = current + (el.getAttribute('data-suffix') || '');
      }
    }, 30);
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(el => {
    counterObserver.observe(el);
  });

  // ==========================================
  // 6. Dynamic Gallery Data & Filtering
  // ==========================================
  const galleryData = [
    // Aari Work
    { src: "images/IMG_20260702_222329.jpg", category: "aari", title: "Intricate Aari Sleeve Work", desc: "Premium golden embroidery with pink bead detailing." },
    { src: "images/IMG_20260702_222347.jpg", category: "aari", title: "Luxury Neckline Embroidery", desc: "Delicate bead and stone stitching on bridal silk." },
    { src: "images/IMG_20260702_222403.jpg", category: "aari", title: "Blue Silk Bridal Blouse", desc: "Heavy sleeve work with symmetrical motifs." },
    { src: "images/file_000000006d78720883dd6198d2e53885.png", category: "aari", title: "Aari Work Program Syllabus", desc: "Detailed brochure listing our Aari training modules." },

    // Mehendi
    { src: "images/IMG_20260702_222424.jpg", category: "mehendi", title: "Full Arm Bridal Henna", desc: "Intricate traditional peacock and mandala patterns." },
    { src: "images/IMG_20260702_222442.jpg", category: "mehendi", title: "Lotus Motif Palm Mehendi", desc: "Clean palm work featuring lotus contours." },
    { src: "images/file_0000000025b87208aeafa077edc52fdb.png", category: "mehendi", title: "Mehendi Classes Brochure", desc: "Explore our professional Mehendi Art training modules." },

    // Thread Jewellery
    { src: "images/IMG_20260702_222510.jpg", category: "jewellery", title: "Hair Accessories & Pins", desc: "Beautifully handcrafted hair pins matching your outfit." },
    { src: "images/IMG_20260702_222526.jpg", category: "jewellery", title: "Beaded Heart Bracelets", desc: "Handmade letter and heart beaded bracelets." },
    { src: "images/IMG_20260702_222544.jpg", category: "jewellery", title: "Handcrafted Stone Hairclips", desc: "Luxury green and pink stone hair clips." },
    { src: "images/file_00000000f2e072089d8c98925e720b03.png", category: "jewellery", title: "Jewellery Making Syllabus", desc: "Brochure for our Silk Thread Jewellery Academy classes." },

    // Saree Draping
    { src: "images/file_00000000c1187208b12f0803a106b814.png", category: "saree", title: "Professional Saree Draping", desc: "A summary of our saree pre-pleating and draping solutions." },

    // Customized Gifts
    { src: "images/IMG-20260201-WA0003.jpg", category: "gifts", title: "Pink Rose Bouquet", desc: "Fresh pink rose flower wrapping for birthdays and anniversaries." },
    { src: "images/IMG-20260201-WA0004.jpg", category: "gifts", title: "Chocolates & Roses Bouquet", desc: "Luxury red roses and Dairy Milk chocolate bouquet." },
    { src: "images/IMG-20260201-WA0007.jpg", category: "gifts", title: "Elegant Baby Pink Bouquet", desc: "Delicate pink roses wrapped with white ribbon." },
    { src: "images/IMG-20260201-WA0009.jpg", category: "gifts", title: "Heart Chocolate Hamper", desc: "Heart shaped KitKat and Dairy Milk chocolate design setup." },

    // Training
    { src: "images/Screenshot_2026-07-02-22-31-09-953_com.instagram.android.jpg", category: "training", title: "Student Henna Work", desc: "Arm mehendi detail drawn by one of our academy graduates." },

    // Certificates & Achievements
    { src: "images/Screenshot_2026-07-02-22-28-55-617_com.whatsapp.jpg", category: "cert", title: "Happy Client Feedback", desc: "WhatsApp feedback on custom bead bracelets." },
    { src: "images/Screenshot_2026-07-02-22-29-25-117_com.whatsapp.jpg", category: "cert", title: "Verified Customer Review", desc: "WhatsApp discussion on custom panda bracelets." },
    { src: "images/Screenshot_2026-07-02-22-08-23-647_com.instagram.android.jpg", category: "cert", title: "Instagram Feedback Story", desc: "Customer review shared on Instagram for custom orders." },
    { src: "images/Screenshot_2026-07-02-20-58-31-159_com.instagram.android.jpg", category: "cert", title: "Instagram Profile Scan", desc: "Official scan QR code for Nirai Creations." }
  ];

  const galleryGrid = document.getElementById('gallery-grid');
  let lightbox = null;

  // Initialize GLightbox
  const initLightbox = () => {
    if (typeof GLightbox !== 'undefined') {
      lightbox = GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        autoplayVideos: true
      });
    }
  };

  // Render dynamic gallery items
  const renderGallery = () => {
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = galleryData.map(item => `
      <div class="gallery-item rounded-2xl overflow-hidden glass-card p-2 bg-white/70 group" data-category="${item.category}">
        <a href="${item.src}" class="glightbox" data-gallery="nirai-gallery" data-title="${item.title}" data-description="${item.desc}">
          <div class="relative overflow-hidden rounded-xl aspect-[4/3] bg-gray-100 dark:bg-neutral-800">
            <img src="${item.src}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <i class="fa-solid fa-magnifying-glass-plus text-white text-2xl"></i>
            </div>
          </div>
        </a>
      </div>
    `).join('');
  };

  // Run dynamic gallery load and start lightbox
  renderGallery();
  initLightbox();

  // Filter Buttons Action
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const filterValue = e.target.getAttribute('data-filter');
      const activeItems = document.querySelectorAll('.gallery-item');
      
      // Update active button classes
      filterButtons.forEach(button => {
        button.classList.remove('bg-gold-gradient', 'text-white');
        button.classList.add('bg-white', 'text-gray-600', 'dark:bg-gray-800', 'dark:text-gray-300');
      });
      e.target.classList.add('bg-gold-gradient', 'text-white');
      e.target.classList.remove('bg-white', 'text-gray-600', 'dark:bg-gray-800', 'dark:text-gray-300');

      // Filter gallery items
      activeItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden');
          item.classList.add('visible');
          
          // Re-enable lightbox class for filtered items
          const link = item.querySelector('a');
          if (link) {
            link.classList.add('glightbox');
          }
        } else {
          item.classList.remove('visible');
          item.classList.add('hidden');
          
          // Disable lightbox class for hidden items
          const link = item.querySelector('a');
          if (link) {
            link.classList.remove('glightbox');
          }
        }
      });

      // Reload Lightbox for active items only
      if (lightbox) {
        lightbox.destroy();
      }
      initLightbox();
    });
  });

  // ==========================================
  // 7. Swiper Slider (Testimonials)
  // ==========================================
  if (typeof Swiper !== 'undefined') {
    new Swiper('.testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        }
      }
    });
  }

  // ==========================================
  // 8. FAQ Accordion Toggle
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all items
      faqItems.forEach(i => {
        i.classList.remove('active');
      });
      
      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // ==========================================
  // 9. Floating WhatsApp Widget & Action Trigger
  // ==========================================
  const whatsappToggle = document.getElementById('whatsapp-toggle');
  const whatsappChatBox = document.getElementById('whatsapp-chat-box');
  const whatsappClose = document.getElementById('whatsapp-close');
  const whatsappSend = document.getElementById('whatsapp-send-btn');
  const whatsappInput = document.getElementById('whatsapp-chat-input');

  if (whatsappToggle && whatsappChatBox) {
    whatsappToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      whatsappChatBox.classList.toggle('show');
    });

    if (whatsappClose) {
      whatsappClose.addEventListener('click', (e) => {
        e.stopPropagation();
        whatsappChatBox.classList.remove('show');
      });
    }

    // Close chatbox when clicking outside
    document.addEventListener('click', (e) => {
      if (!whatsappChatBox.contains(e.target) && e.target !== whatsappToggle) {
        whatsappChatBox.classList.remove('show');
      }
    });
  }

  // Send WhatsApp message from widget
  const sendWidgetWhatsApp = () => {
    const text = whatsappInput.value.trim();
    if (text) {
      const phoneNumber = '916369207992'; // Country code 91 + phone number
      const encodedText = encodeURIComponent(`Hi Nirai Creations, ${text}`);
      const url = `https://wa.me/${phoneNumber}?text=${encodedText}`;
      window.open(url, '_blank');
      whatsappInput.value = '';
      whatsappChatBox.classList.remove('show');
    }
  };

  if (whatsappSend) {
    whatsappSend.addEventListener('click', sendWidgetWhatsApp);
  }

  if (whatsappInput) {
    whatsappInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendWidgetWhatsApp();
      }
    });
  }

  // ==========================================
  // 10. Contact Form validation & Redirection
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const whatsappFormBtn = document.getElementById('form-whatsapp-btn');

  const getFormDataString = () => {
    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const service = document.getElementById('form-service').value;
    const message = document.getElementById('form-message').value.trim();
    
    if (!name || !phone) {
      alert('Please fill in your Name and Phone Number.');
      return null;
    }

    return `Name: ${name}\nPhone: ${phone}\nEmail: ${email || 'N/A'}\nService: ${service}\nMessage: ${message || 'N/A'}`;
  };

  if (contactForm) {
    // Normal Send Enquiry (Form submit)
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formDataText = getFormDataString();
      if (formDataText) {
        showLuxuryAlert('Thank you for your inquiry! We will contact you shortly.', 'success');
        contactForm.reset();
      }
    });
  }

  if (whatsappFormBtn) {
    whatsappFormBtn.addEventListener('click', () => {
      const formDataText = getFormDataString();
      if (formDataText) {
        const phoneNumber = '916369207992';
        const formattedMsg = `Hi Nirai Creations, I would like to make an enquiry:\n\n${formDataText}`;
        const encodedText = encodeURIComponent(formattedMsg);
        const url = `https://wa.me/${phoneNumber}?text=${encodedText}`;
        window.open(url, '_blank');
      }
    });
  }

  // ==========================================
  // 11. Custom Luxury Alert Notification
  // ==========================================
  function showLuxuryAlert(message, type = 'success') {
    const alertContainer = document.createElement('div');
    alertContainer.className = 'fixed top-24 left-1/2 transform -translate-x-1/2 z-[99999] w-[90%] max-w-md p-4 rounded-xl shadow-2xl glassmorphism border-2 flex items-center gap-3 transition-all duration-500 opacity-0 translate-y-[-20px]';
    
    if (type === 'success') {
      alertContainer.style.borderColor = 'var(--accent-gold)';
      alertContainer.innerHTML = `
        <div class="flex items-center justify-center w-10 h-10 rounded-full bg-pink-100 dark:bg-pink-900/30 text-amber-600">
          <i class="fa-solid fa-circle-check text-xl"></i>
        </div>
        <div class="flex-1">
          <h4 class="font-heading font-bold text-gray-800 dark:text-white">Enquiry Received</h4>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">${message}</p>
        </div>
      `;
    }

    document.body.appendChild(alertContainer);
    
    // Trigger transition
    setTimeout(() => {
      alertContainer.classList.remove('opacity-0', 'translate-y-[-20px]');
      alertContainer.classList.add('opacity-100', 'translate-y-0');
    }, 50);

    // Remove after 4 seconds
    setTimeout(() => {
      alertContainer.classList.add('opacity-0', 'translate-y-[-20px]');
      alertContainer.classList.remove('opacity-100', 'translate-y-0');
      setTimeout(() => {
        alertContainer.remove();
      }, 500);
    }, 4000);
  }

  // ==========================================
  // 12. Learn More Modals logic
  // ==========================================
  const modalTriggers = document.querySelectorAll('.service-learn-more');
  const serviceModal = document.getElementById('service-detail-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-service-title');
  const modalDesc = document.getElementById('modal-service-desc');
  const modalImg = document.getElementById('modal-service-img');
  const modalFeatures = document.getElementById('modal-service-features');

  const serviceData = {
    aari: {
      title: "Customized Aari Work",
      desc: "Transform your outfits with our exquisite handcrafted Aari embroidery. We design bespoke bridal blouses, elegant designer blouses, sarees, and customized gowns tailored to perfection. Every stitch showcases intricate details using premium threads, zardosi, beads, and stones, customized precisely to match your event theme and style.",
      img: "images/file_000000006d78720883dd6198d2e53885.png",
      features: ["Bridal Blouses with custom motifs", "Intricate designer blouses for special events", "Elegant Saree border embroidery", "Personalized ethnic dresses", "Fine Zardosi & Stone detailing"]
    },
    mehendi: {
      title: "Professional Mehendi Art",
      desc: "Adorn your hands with stunning designs using our 100% natural, chemical-free henna. We specialize in bridal, engagement, festival, traditional Indian, intricate Arabic, and modern minimalist designs. Our artists ensure deep dark stains and beautiful geometric symmetry tailored to capture your special memories.",
      img: "images/file_0000000025b87208aeafa077edc52fdb.png",
      features: ["Traditional & Modern Bridal Mehendi", "Engagement & Pre-wedding packages", "Festive Mehendi (Diwali, Eid, Karwa Chauth)", "Arabic and Mandala styles", "Custom portrait henna designs"]
    },
    jewellery: {
      title: "Handmade Thread Jewellery",
      desc: "Accessorize elegantly with our premium handcrafted silk thread jewellery sets. Individually designed to coordinate with your outfit, we craft gorgeous necklaces, custom bangles, jhumkas, and full bridal sets. Our designs use top-grade base materials and wrapped premium silk threads for durabilty and shine.",
      img: "images/file_00000000f2e072089d8c98925e720b03.png",
      features: ["Customized silk thread bangles", "Matching necklace sets for ethnic wear", "Intricate statement earrings & jhumkas", "Complete bridal thread sets", "Color matching for all outfit shades"]
    },
    saree: {
      title: "Professional Saree Draping",
      desc: "Walk with confidence and elegance on your special day. We provide expert saree draping services for brides, party guests, and family photoshoots. Specializing in traditional South Indian draping, North Indian styles, modern pleating, and pre-pleating services, we ensure a lightweight, secure, and perfectly tailored look that lasts all day.",
      img: "images/file_00000000c1187208b12f0803a106b814.png",
      features: ["Elegant Bridal Saree draping", "Party wear & modern fusion draping styles", "Saree Pre-pleating & folding services", "Traditional Madisar and regional styles", "Comfortable, long-lasting secure fitting"]
    },
    gifts: {
      title: "Customized Handmade Gifts",
      desc: "Gift your loved ones something truly unique and meaningful. We design customized handmade scrapbooks, explosion boxes, photo frames, greeting cards, and baby shower hampers. Created with love, attention to detail, and personalized messages, our gifts turn simple memories into lasting, gorgeous keepsakes.",
      img: "images/IMG-20260201-WA0004.jpg",
      features: ["Handmade Scrapbooks & Photo Albums", "Explosion Boxes for birthdays & anniversaries", "Personalized Saree/Gift packing plates", "Baby shower & wedding trays", "Custom theme greeting cards"]
    }
  };

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-service');
      const data = serviceData[key];
      
      if (data && serviceModal) {
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        modalImg.src = data.img;
        modalImg.alt = data.title;
        
        // Populate features list
        modalFeatures.innerHTML = '';
        data.features.forEach(feat => {
          const li = document.createElement('li');
          li.className = 'flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300';
          li.innerHTML = `<i class="fa-solid fa-circle-check text-amber-500"></i> <span>${feat}</span>`;
          modalFeatures.appendChild(li);
        });

        // Open Modal
        serviceModal.classList.remove('opacity-0', 'pointer-events-none');
        document.body.style.overflow = 'hidden'; // Stop page scrolling
      }
    });
  });

  const closeModal = () => {
    if (serviceModal) {
      serviceModal.classList.add('opacity-0', 'pointer-events-none');
      document.body.style.overflow = ''; // Resume scrolling
    }
  };

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (serviceModal) {
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) {
        closeModal();
      }
    });
  }

  // Escape key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });

  // ==========================================
  // 13. AOS Scroll Animation Initializer
  // ==========================================
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 120,
      easing: 'ease-out-cubic'
    });
  }
});
