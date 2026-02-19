/* ========================================
   FITCOACH APP - JAVASCRIPT OPTIMIZADO
   MEJORAS DE RENDIMIENTO PARA PCs DE BAJOS RECURSOS
   ======================================== */

const FitCoachApp = {

  // Inicialización principal
  init() {
    this.setupLoader();
    this.setupMenu();
    this.setupProgressBar();
    this.setupCounters();
    this.setupScrollAnimations();
    this.setupSmoothScroll();
    this.setupFAQ();
    this.setupParallaxOptimized(); // ← OPTIMIZADO
    this.setupFormValidation();
    this.setupReviewForm();
    this.setupBackToTop();
    this.setupCookieBanner();
    this.setupPlanButtons();
    this.setupSmoothScrolling();
    this.setupDragScroll(); // ← Drag to scroll
  },

  /* ========================================
     LOADING SPINNER
     ======================================== */
  setupLoader() {
    window.addEventListener('load', () => {
      const loader = document.getElementById('loader');
      if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => {
          loader.style.display = 'none';
        }, 500);
      }
    });
  },

  /* ========================================
     MENÚ DE NAVEGACIÓN
     ======================================== */
  setupMenu() {
    const menu = document.getElementById('menu');
    const toggle = document.querySelector('.menu-toggle');

    if (!menu || !toggle) {
      console.error('Menu elements not found');
      return;
    }

    // Función para toggle del menú
    const handleToggle = () => {
      menu.classList.toggle('active');
      const isExpanded = menu.classList.contains('active');
      toggle.setAttribute('aria-expanded', isExpanded);
    };

    // Event listeners para el toggle
    toggle.addEventListener('click', handleToggle);
    
    // Soporte de teclado mejorado
    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleToggle();
      }
    });

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('#menu a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
      if (menu.classList.contains('active') &&
        !menu.contains(e.target) &&
        e.target !== toggle) {
        menu.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  },

  /* ========================================
     BARRA DE PROGRESO - OPTIMIZADA CON THROTTLE
     ======================================== */
  setupProgressBar() {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const documentElement = document.documentElement;
          const scrollTop = documentElement.scrollTop;
          const scrollHeight = documentElement.scrollHeight;
          const clientHeight = documentElement.clientHeight;
          const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;

          const progressBar = document.getElementById('progress-bar');
          if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  },

  /* ========================================
     CONTADORES ANIMADOS
     ======================================== */
  setupCounters() {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target);
      let count = 0;
      const increment = target / 60;

      const updateCounter = () => {
        if (count < target) {
          count += increment;
          counter.innerText = Math.ceil(count);
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target;
        }
      };

      updateCounter();
    });
  },

  /* ========================================
     ANIMACIONES AL HACER SCROLL - OPTIMIZADAS
     ======================================== */
  setupScrollAnimations() {
    // Detectar si es dispositivo táctil
    const isTouchDevice = ('ontouchstart' in window) || 
                         (navigator.maxTouchPoints > 0) || 
                         (navigator.msMaxTouchPoints > 0);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const delay = entry.target.dataset.delay || 0;

          if (entry.isIntersecting) {
            // Si es táctil y es una tarjeta de metodología, activar sin animación
            if (isTouchDevice && entry.target.classList.contains('metodo-card')) {
              entry.target.classList.add('active');
              entry.target.style.transition = 'none'; // Sin transición
              entry.target.style.transitionDelay = '0ms';
            } else {
              // Comportamiento normal para otros elementos
              setTimeout(() => {
                entry.target.classList.add('active');
                entry.target.style.transitionDelay = delay + 'ms';
              }, delay);
            }
          }
          // OPTIMIZACIÓN: No quitar la clase 'active' para evitar re-animaciones
        });
      },
      {
        threshold: 0.15, // Reducido para activar antes
        rootMargin: '0px 0px -50px 0px'
      }
    );

    // En móvil/tablet, las tarjetas de metodología están en scroll horizontal
    // y el IntersectionObserver no las detecta porque están fuera del viewport.
    // Activarlas todas de inmediato cuando el contenedor usa scroll horizontal.
    const metodoGrid = document.querySelector('.metodologia-grid');
    if (metodoGrid) {
      const gridStyle = window.getComputedStyle(metodoGrid);
      const isHorizontalScroll = gridStyle.overflowX === 'scroll' || gridStyle.overflowX === 'auto';
      if (isHorizontalScroll) {
        document.querySelectorAll('.metodo-card.reveal').forEach(card => {
          card.classList.add('active');
          card.style.transition = 'none';
          card.style.transitionDelay = '0ms';
        });
      }
    }

    document.querySelectorAll('.reveal').forEach(el => {
      observer.observe(el);
    });
  },

  /* ========================================
     SCROLL SUAVE CON OFFSET DEL HEADER - OPTIMIZADO
     ======================================== */
  setupSmoothScroll() {
    const headerOffset = 70;

    const smoothScrollTo = (element) => {
      if (!element) return;

      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      // OPTIMIZACIÓN: Desactivar parallax durante el scroll
      this.parallaxEnabled = false;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Reactivar parallax después del scroll
      setTimeout(() => {
        this.parallaxEnabled = true;
      }, 1000);
    };

    // Aplicar a todos los enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        smoothScrollTo(targetElement);
      });
    });

    // Event delegation para botones con data-action
    document.addEventListener('click', (e) => {
      const scrollButton = e.target.closest('[data-action="scroll-to-contact"]');
      if (scrollButton) {
        e.preventDefault();
        const contacto = document.getElementById('contacto');
        smoothScrollTo(contacto);
      }
    });
  },

  /* ========================================
     FAQ ACORDEÓN
     ======================================== */
  setupFAQ() {
    document.querySelectorAll('.faq-question').forEach(button => {
      button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        const isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';

        // Cerrar todas las respuestas y quitar clase active
        document.querySelectorAll('.faq-answer').forEach(a => {
          a.style.maxHeight = null;
        });
        document.querySelectorAll('.faq-question').forEach(q => {
          q.classList.remove('active');
        });

        // Abrir la respuesta clickeada si estaba cerrada
        if (!isOpen) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
          button.classList.add('active');
        }
      });
    });
  },

  /* ========================================
     EFECTO PARALLAX OPTIMIZADO - SOLO EN DISPOSITIVOS POTENTES
     ======================================== */
  setupParallaxOptimized() {
    // Detectar si es un dispositivo de bajos recursos
    const isLowEnd = this.detectLowEndDevice();

    if (isLowEnd) {
      console.log('🚀 Parallax desactivado para mejor rendimiento');
      return; // No aplicar parallax en dispositivos de bajos recursos
    }

    this.parallaxEnabled = true;
    let ticking = false;
    let lastScrollY = 0;

    window.addEventListener('scroll', () => {
      lastScrollY = window.scrollY;

      if (!ticking && this.parallaxEnabled) {
        window.requestAnimationFrame(() => {
          const hero = document.querySelector('.hero');
          if (hero && lastScrollY < 800) { // Solo aplicar en la parte superior
            const scrollY = lastScrollY;
            // OPTIMIZACIÓN: Usar will-change solo cuando sea necesario
            hero.style.willChange = 'transform';
            hero.style.backgroundPositionY = -(scrollY * 0.3) + 'px';
            hero.style.transform = `scale(${1 + scrollY / 10000})`;

            // Quitar will-change después de la animación
            setTimeout(() => {
              hero.style.willChange = 'auto';
            }, 500);
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  },

  /* ========================================
     DETECTAR DISPOSITIVO DE BAJOS RECURSOS
     ======================================== */
  detectLowEndDevice() {
    try {
      // Detectar basado en cores de CPU y memoria
      const cores = navigator.hardwareConcurrency || 2;
      const memory = navigator.deviceMemory || 4;

      // Si tiene 2 o menos cores o 4GB o menos de RAM
      if (cores <= 2 || memory <= 4) {
        return true;
      }

      // Detectar si es móvil
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      if (isMobile) {
        return true;
      }

      return false;
    } catch (error) {
      console.warn('Error detecting device capabilities:', error);
      return false; // Asumir dispositivo potente en caso de error
    }
  },

  /* ========================================
     VALIDACIÓN Y ENVÍO DE FORMULARIO (FORMSPREE)
     ======================================== */
  setupFormValidation() {
    const form = document.getElementById('contact-form');

    if (form) {
      this.setupScheduleSelector();

      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nombre = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const horario = document.getElementById('selected-schedule').value;

        if (!nombre || !email) {
          this.showMessage('Por favor, completa todos los campos requeridos.', 'error');
          return;
        }

        if (!this.isValidEmail(email)) {
          this.showMessage('Por favor, introduce un email válido.', 'error');
          return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'ENVIANDO...';
        submitBtn.disabled = true;

        try {
          const formData = new FormData(form);

          const response = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: {
              'Accept': 'application/json'
            }
          });

          if (response.ok) {
            this.showMessage('¡Mensaje enviado! Te contactaremos pronto.', 'success');
            form.reset();
            document.getElementById('selected-schedule').value = '';
            document.querySelectorAll('.day-btn, .time-btn').forEach(btn => {
              btn.classList.remove('selected');
            });
          } else {
            this.showMessage('Hubo un problema. Inténtalo de nuevo.', 'error');
          }
        } catch (error) {
          this.showMessage('Error de conexión. Verifica tu internet.', 'error');
        } finally {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
      });
    }
  },

  setupScheduleSelector() {
    const dayButtons = document.querySelectorAll('.day-btn');
    const timeButtons = document.querySelectorAll('.time-btn');
    const hiddenInput = document.getElementById('selected-schedule');

    let selectedDay = '';
    let selectedTime = '';

    const updateHiddenInput = () => {
      if (selectedDay && selectedTime) {
        hiddenInput.value = `${selectedDay} - ${selectedTime}`;
      } else {
        hiddenInput.value = '';
      }
    };

    dayButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        dayButtons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedDay = btn.dataset.day;
        updateHiddenInput();
      });
    });

    timeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        timeButtons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedTime = btn.dataset.time;
        updateHiddenInput();
      });
    });
  },

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: ${type === 'success' ? '#4caf50' : '#f44336'};
      color: white;
      padding: 1rem 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      z-index: 10000;
      animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(messageDiv);

    setTimeout(() => {
      messageDiv.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
  },

  /* ========================================
     FORMULARIO DE RESEÑAS
     ======================================== */
  setupReviewForm() {
    const reviewForm = document.getElementById('review-form');

    if (reviewForm) {
      reviewForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nombre = reviewForm.querySelector('input[name="nombre"]').value;
        const email = reviewForm.querySelector('input[name="email"]').value;
        const rating = reviewForm.querySelector('input[name="rating"]:checked');
        const comentario = reviewForm.querySelector('textarea[name="comentario"]').value;

        if (!nombre || !email || !rating || !comentario) {
          this.showMessage('Por favor, completa todos los campos de la reseña.', 'error');
          return;
        }

        if (!this.isValidEmail(email)) {
          this.showMessage('Por favor, introduce un email válido.', 'error');
          return;
        }

        const submitBtn = reviewForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'ENVIANDO...';
        submitBtn.disabled = true;

        try {
          const formData = new FormData(reviewForm);

          const response = await fetch(reviewForm.action, {
            method: 'POST',
            body: formData,
            headers: {
              'Accept': 'application/json'
            }
          });

          if (response.ok) {
            this.showReviewSuccess();
            reviewForm.reset();
            document.querySelectorAll('.star-rating input').forEach(input => {
              input.checked = false;
            });
          } else {
            this.showMessage('Hubo un problema al enviar tu reseña. Inténtalo de nuevo.', 'error');
          }
        } catch (error) {
          this.showMessage('Error de conexión. Por favor, verifica tu internet.', 'error');
        } finally {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
      });
    }
  },

  showReviewSuccess() {
    const message = document.createElement('div');

    message.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: white;
      color: #222;
      padding: 3rem;
      border-radius: 20px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
      z-index: 10000;
      max-width: 90%;
      width: 500px;
      text-align: center;
      animation: scaleIn 0.3s ease;
    `;

    message.innerHTML = `
      <h3 style="color: #ff6b35; margin-bottom: 1rem; font-size: 1.8rem;">¡Reseña Enviada!</h3>
      <p style="color: #666; line-height: 1.6; margin-bottom: 1.5rem;">
        Gracias por compartir tu experiencia. Tu reseña será publicada después de su verificación.
      </p>
      <button onclick="this.parentElement.remove()" style="
        background: #ff6b35;
        color: white;
        border: none;
        padding: 0.8rem 2rem;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        font-size: 1rem;
      ">CERRAR</button>
    `;

    document.body.appendChild(message);

    setTimeout(() => {
      if (message.parentElement) {
        message.style.animation = 'scaleOut 0.3s ease';
        setTimeout(() => message.remove(), 300);
      }
    }, 5000);
  },

  /* ========================================
     BOTÓN VOLVER ARRIBA - OPTIMIZADO
     ======================================== */
  setupBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
      let ticking = false;

      window.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            if (window.scrollY > 300) {
              backToTopBtn.classList.add('visible');
            } else {
              backToTopBtn.classList.remove('visible');
            }
            ticking = false;
          });
          ticking = true;
        }
      });

      // OPTIMIZACIÓN: Desactivar parallax durante el scroll al inicio
      backToTopBtn.addEventListener('click', () => {
        this.parallaxEnabled = false;

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

        // Reactivar parallax después del scroll
        setTimeout(() => {
          this.parallaxEnabled = true;
        }, 1000);
      });
    }
  },

  /* ========================================
     BANNER DE COOKIES
     ======================================== */
  setupCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('cookie-accept');
    const rejectBtn = document.getElementById('cookie-reject');

    if (!banner) {
      console.error('❌ Banner de cookies no encontrado en el HTML');
      return;
    }

    const cookieConsent = localStorage.getItem('cookieConsent');

    if (!cookieConsent) {
      console.log('🍪 No hay preferencia de cookies guardada. Mostrando banner...');
      setTimeout(() => {
        banner.classList.add('show');
        console.log('✅ Banner de cookies mostrado');
      }, 1000);
    } else {
      console.log('✅ Preferencia de cookies ya guardada:', cookieConsent);
    }

    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'accepted');
        banner.classList.remove('show');
        console.log('✅ Cookies aceptadas');
      });
    }

    if (rejectBtn) {
      rejectBtn.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'rejected');
        banner.classList.remove('show');
        console.log('❌ Cookies rechazadas');
      });
    }

    window.resetCookieConsent = () => {
      localStorage.removeItem('cookieConsent');
      console.log('🔄 Preferencias de cookies reseteadas. Recarga la página.');
      location.reload();
    };
  },

  /* ========================================
     CONSULTAR PLAN ESPECÍFICO
     ======================================== */
  setupPlanButtons() {
    window.consultarPlan = (planNombre) => {
      const contacto = document.getElementById('contacto');
      const headerOffset = 70;
      const elementPosition = contacto.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      // Desactivar parallax durante el scroll
      this.parallaxEnabled = false;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Reactivar parallax
      setTimeout(() => {
        this.parallaxEnabled = true;
      }, 1000);

      setTimeout(() => {
        const messageField = document.getElementById('message');
        if (messageField) {
          messageField.value = `Hola, me interesa el ${planNombre}. ¿Podrías darme más información y disponibilidad?`;
          messageField.focus();

          messageField.style.backgroundColor = '#fff3e0';
          setTimeout(() => {
            messageField.style.transition = 'background-color 1s ease';
            messageField.style.backgroundColor = 'white';
          }, 500);
        }
      }, 800);
    };
  },

  /* ========================================
     SCROLL HORIZONTAL MÓVIL - OPTIMIZADO
     ======================================== */
  setupSmoothScrolling() {
    const containers = document.querySelectorAll('.metodologia-grid, .plans-grid');

    containers.forEach(container => {
      container.style.scrollBehavior = 'auto';
      container.style.webkitOverflowScrolling = 'touch';
    });
  },

  /* ========================================
     CARRUSEL TÁCTIL - AUTO-SCROLL + SCROLL LIBRE
     Estilo Fuertafit: scroll infinito automático,
     al tocar se para, scroll libre izq/der,
     al soltar retoma desde donde quedó.
     ======================================== */
  setupDragScroll() {
    const carouselWrappers = document.querySelectorAll('.carousel-wrapper');
    const carousels = [];
    const speed = window.innerWidth <= 768 ? 0.5 : 0.25;

    carouselWrappers.forEach(wrapper => {
      const carousel = wrapper.querySelector('.carousel-infinite');
      if (!carousel) return;

      // Desactivar animación CSS - usaremos JS para todo
      carousel.style.animation = 'none';
      carousel.style.transform = 'none';

      // Hacer el wrapper scrollable (scroll nativo = fluido en móvil)
      wrapper.style.overflowX = 'auto';
      wrapper.style.WebkitOverflowScrolling = 'touch';
      wrapper.style.scrollbarWidth = 'none';
      wrapper.style.msOverflowStyle = 'none';
      wrapper.style.willChange = 'scroll-position';

      const isReverse = carousel.classList.contains('carousel-reverse');
      const state = {
        wrapper,
        isReverse,
        isInteracting: false,
        accumulated: 0,
        resumeTimeout: null
      };

      if (isReverse) {
        wrapper.scrollLeft = wrapper.scrollWidth - wrapper.clientWidth;
      }

      // === TOUCH (móvil) - scroll nativo del navegador ===
      wrapper.addEventListener('touchstart', () => {
        state.isInteracting = true;
        if (state.resumeTimeout) clearTimeout(state.resumeTimeout);
      }, { passive: true });

      wrapper.addEventListener('touchend', () => {
        if (state.resumeTimeout) clearTimeout(state.resumeTimeout);
        state.resumeTimeout = setTimeout(() => {
          state.isInteracting = false;
        }, 2500);
      }, { passive: true });

      // === MOUSE DRAG (desktop) ===
      let isDragging = false;
      let startX = 0;
      let scrollLeft = 0;

      wrapper.addEventListener('mousedown', (e) => {
        isDragging = true;
        state.isInteracting = true;
        if (state.resumeTimeout) clearTimeout(state.resumeTimeout);
        startX = e.pageX;
        scrollLeft = wrapper.scrollLeft;
        wrapper.style.cursor = 'grabbing';
        wrapper.style.userSelect = 'none';
      });

      wrapper.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const walk = (startX - e.pageX) * 1.5;
        wrapper.scrollLeft = scrollLeft + walk;
      });

      wrapper.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        wrapper.style.cursor = 'grab';
        wrapper.style.userSelect = '';
        if (state.resumeTimeout) clearTimeout(state.resumeTimeout);
        state.resumeTimeout = setTimeout(() => {
          state.isInteracting = false;
        }, 2500);
      });

      wrapper.addEventListener('mouseleave', () => {
        if (isDragging) {
          isDragging = false;
          wrapper.style.cursor = 'grab';
          wrapper.style.userSelect = '';
          if (state.resumeTimeout) clearTimeout(state.resumeTimeout);
          state.resumeTimeout = setTimeout(() => {
            state.isInteracting = false;
          }, 2500);
        } else {
          if (state.resumeTimeout) clearTimeout(state.resumeTimeout);
          state.resumeTimeout = setTimeout(() => {
            state.isInteracting = false;
          }, 500);
        }
      });

      // === HOVER pause (desktop) ===
      wrapper.addEventListener('mouseenter', () => {
        if (!isDragging) {
          state.isInteracting = true;
          if (state.resumeTimeout) clearTimeout(state.resumeTimeout);
        }
      });

      wrapper.style.cursor = 'grab';
      carousels.push(state);
    });

    // UN SOLO requestAnimationFrame loop global para todos los carruseles
    const step = () => {
      carousels.forEach(c => {
        if (c.isInteracting) return;
        c.accumulated += speed;
        if (c.accumulated >= 1) {
          const px = Math.floor(c.accumulated);
          c.accumulated -= px;
          if (c.isReverse) {
            c.wrapper.scrollLeft -= px;
          } else {
            c.wrapper.scrollLeft += px;
          }
        }
        const maxScroll = c.wrapper.scrollWidth - c.wrapper.clientWidth;
        if (!c.isReverse && c.wrapper.scrollLeft >= maxScroll - 1) {
          c.wrapper.scrollLeft = 0;
        } else if (c.isReverse && c.wrapper.scrollLeft <= 1) {
          c.wrapper.scrollLeft = maxScroll;
        }
      });
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
};

/* ========================================
   INICIALIZACIÓN CUANDO EL DOM ESTÉ LISTO
   ======================================== */
document.addEventListener('DOMContentLoaded', () => {
  FitCoachApp.init();
  
  // Prevenir scroll horizontal en body
  document.body.style.overflowX = 'hidden';
  document.documentElement.style.overflowX = 'hidden';

  // Duplicar tarjetas de TODOS los carruseles para efecto infinito
  const carousels = document.querySelectorAll('.carousel-infinite');

  carousels.forEach((carouselInfinite, index) => {
    const cards = Array.from(carouselInfinite.children);

    // Duplicar cada tarjeta
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      carouselInfinite.appendChild(clone);
    });
  });
});