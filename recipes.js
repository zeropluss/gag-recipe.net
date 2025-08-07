/**
 * GAG Recipes - UI Components Module (German Version)
 * UI-Komponenten-Modul: Verwaltung gemeinsamer UI-Elemente und Interaktionen
 */

class UIComponents {
  constructor() {
    this.modals = new Map();
    this.tooltips = new Map();
    this.animations = new Map();
    
    // Methoden binden
    this.init = this.init.bind(this);
    this.handleIntersection = this.handleIntersection.bind(this);
    this.handleKeyboard = this.handleKeyboard.bind(this);
  }

  /**
   * UI-Komponenten initialisieren
   */
  async init() {
    try {
      this.setupIntersectionObserver();
      this.setupTooltips();
      this.setupModals();
      this.setupKeyboardNavigation();
      this.setupAccessibility();
      this.setupThemeToggle();
      this.setupScrollToTop();
      this.initializeAnimations();
      this.setupLanguageSettings();
      console.log('UIComponents erfolgreich initialisiert');
    } catch (error) {
      console.error('Fehler beim Initialisieren der UIComponents:', error);
    }
  }

  /**
   * Intersection Observer einrichten (für Scroll-Animationen)
   */
  setupIntersectionObserver() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: Alle Elemente sofort anzeigen
      document.querySelectorAll('.scroll-reveal').forEach(element => {
        element.classList.add('revealed');
      });
      return;
    }

    this.intersectionObserver = new IntersectionObserver(
      this.handleIntersection,
      {
        threshold: [0.1, 0.3, 0.5],
        rootMargin: '0px 0px -50px 0px'
      }
    );

    // Überwachte Elemente registrieren
    document.querySelectorAll('.scroll-reveal').forEach(element => {
      this.intersectionObserver.observe(element);
    });
  }

  /**
   * Intersection-Events verarbeiten
   */
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        
        // Animationsklasse hinzufügen
        element.classList.add('revealed');
        
        // Beobachtung stoppen
        this.intersectionObserver.unobserve(element);
        
        // Benutzerdefinierte Animationen ausführen
        const animationType = element.dataset.animation;
        if (animationType && this.animations.has(animationType)) {
          this.animations.get(animationType)(element);
        }
      }
    });
  }

  /**
   * Tooltips einrichten
   */
  setupTooltips() {
    // Tooltip-Container erstellen
    this.createTooltipContainer();

    // Tooltip-Events zu Elementen hinzufügen
    document.querySelectorAll('[data-tooltip]').forEach(element => {
      this.addTooltipEvents(element);
    });
  }

  /**
   * Tooltip-Container erstellen
   */
  createTooltipContainer() {
    if (document.getElementById('tooltip-container')) return;

    const container = document.createElement('div');
    container.id = 'tooltip-container';
    container.className = 'tooltip-container';
    container.style.cssText = `
      position: absolute;
      z-index: var(--z-tooltip, 10000);
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;

    document.body.appendChild(backdrop);
    
    // Modal anzeigen
    modal.style.display = 'flex';
    modal.style.zIndex = 'var(--z-modal, 9999)';
    modal.classList.add('modal-open');
    
    // Animation
    requestAnimationFrame(() => {
      backdrop.style.opacity = '1';
      modal.querySelector('.modal-content')?.classList.add('scale-in');
    });

    // Scrollen deaktivieren
    document.body.style.overflow = 'hidden';
    
    // Fokus-Management
    this.trapFocus(modal);
    
    this.modals.set(modalId, { modal, backdrop });
  }

  /**
   * Alle Modals schließen
   */
  closeAllModals() {
    this.modals.forEach((modalData, modalId) => {
      this.closeModal(modalId);
    });
  }

  /**
   * Bestimmtes Modal schließen
   */
  closeModal(modalId) {
    const modalData = this.modals.get(modalId);
    if (!modalData) return;

    const { modal, backdrop } = modalData;

    // Animation
    backdrop.style.opacity = '0';
    modal.querySelector('.modal-content')?.classList.remove('scale-in');

    setTimeout(() => {
      modal.style.display = 'none';
      modal.classList.remove('modal-open');
      backdrop.remove();
      document.body.style.overflow = '';
    }, 300);

    this.modals.delete(modalId);
  }

  /**
   * Fokus-Falle für Barrierefreiheit
   */
  trapFocus(container) {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    firstElement.focus();

    container.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    });
  }

  /**
   * Tastaturnavigation einrichten
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', this.handleKeyboard);
  }

  /**
   * Tastatur-Events verarbeiten
   */
  handleKeyboard(event) {
    switch (event.key) {
      case 'Escape':
        this.closeAllModals();
        break;
      
      case 'ArrowUp':
      case 'ArrowDown':
        if (event.target.matches('.nav-link, .recipe-card, .guide-card')) {
          event.preventDefault();
          this.navigateVertically(event.target, event.key === 'ArrowDown');
        }
        break;
      
      case 'Home':
        if (event.ctrlKey) {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        break;
      
      case 'End':
        if (event.ctrlKey) {
          event.preventDefault();
          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
        break;
    }
  }

  /**
   * Vertikale Navigation
   */
  navigateVertically(currentElement, moveDown) {
    const container = currentElement.closest('.nav-list, .recipes-grid, .guide-grid, .tips-grid');
    if (!container) return;

    const focusableElements = Array.from(container.querySelectorAll('.nav-link, .recipe-card, .guide-card, .tip-card'));
    const currentIndex = focusableElements.indexOf(currentElement);
    
    if (currentIndex === -1) return;

    let nextIndex;
    if (moveDown) {
      nextIndex = currentIndex + 1;
      if (nextIndex >= focusableElements.length) nextIndex = 0;
    } else {
      nextIndex = currentIndex - 1;
      if (nextIndex < 0) nextIndex = focusableElements.length - 1;
    }

    focusableElements[nextIndex].focus();
  }

  /**
   * Barrierefreiheit einrichten
   */
  setupAccessibility() {
    // Hoher Kontrast erkennen
    if (window.matchMedia && window.matchMedia('(prefers-contrast: high)').matches) {
      document.documentElement.classList.add('high-contrast');
    }

    // Bewegung reduzieren erkennen
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('reduced-motion');
    }

    // Fokus-Management verbessern
    this.setupFocusManagement();

    // Live-Bereiche für Screenreader
    this.setupLiveRegions();
  }

  /**
   * Fokus-Management einrichten
   */
  setupFocusManagement() {
    // Fokus-Ring bei Mausbenutzung ausblenden
    document.addEventListener('mousedown', () => {
      document.body.classList.add('using-mouse');
    });

    // Fokus-Ring bei Tastaturnutzung anzeigen
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.remove('using-mouse');
      }
    });
  }

  /**
   * Live-Bereiche einrichten
   */
  setupLiveRegions() {
    // Live-Bereich erstellen falls nicht vorhanden
    if (!document.getElementById('live-region')) {
      const liveRegion = document.createElement('div');
      liveRegion.id = 'live-region';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      liveRegion.style.cssText = `
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      `;
      document.body.appendChild(liveRegion);
    }
  }

  /**
   * Nachricht an Screenreader senden
   */
  announceToScreenReader(message) {
    const liveRegion = document.getElementById('live-region');
    if (liveRegion) {
      liveRegion.textContent = message;
      
      // Nachricht nach kurzer Zeit löschen
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 1000);
    }
  }

  /**
   * Design-Umschalter einrichten
   */
  setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('gag-recipes-theme', newTheme);
      
      // Barrierefreiheit-Benachrichtigung
      const themeText = newTheme === 'dark' ? 'Dunkler Modus' : 'Heller Modus';
      this.announceToScreenReader(`Design zu ${themeText} geändert`);
      
      // Button-Text aktualisieren
      themeToggle.textContent = newTheme === 'dark' ? '☀️ Hell' : '🌙 Dunkel';
      themeToggle.setAttribute('aria-label', `Zu ${newTheme === 'dark' ? 'hellem' : 'dunklem'} Design wechseln`);
    });

    // Initialen Button-Text setzen
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    themeToggle.textContent = currentTheme === 'dark' ? '☀️ Hell' : '🌙 Dunkel';
  }

  /**
   * Nach-oben-scrollen Button einrichten
   */
  setupScrollToTop() {
    // Button erstellen
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.id = 'scroll-to-top';
    scrollToTopBtn.className = 'scroll-to-top-btn';
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.setAttribute('aria-label', 'Zum Seitenanfang scrollen');
    scrollToTopBtn.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 50px;
      height: 50px;
      border: none;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-size: 20px;
      font-weight: bold;
      cursor: pointer;
      z-index: var(--z-fixed, 1000);
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;

    scrollToTopBtn.addEventListener('mouseover', () => {
      scrollToTopBtn.style.transform = 'scale(1.1)';
    });

    scrollToTopBtn.addEventListener('mouseout', () => {
      scrollToTopBtn.style.transform = 'scale(1)';
    });

    document.body.appendChild(scrollToTopBtn);

    // Scroll-Event für Anzeige/Ausblendung
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
      } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
      }
    });

    // Klick-Event
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      this.announceToScreenReader('Zum Seitenanfang gescrollt');
    });
  }

  /**
   * Spracheinstellungen einrichten
   */
  setupLanguageSettings() {
    // Deutsche Lokalisierung für Datum/Zeit
    const germanLocale = {
      months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 
               'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
      monthsShort: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 
                    'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
      weekdays: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
      weekdaysShort: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
    };

    // HTML lang Attribut setzen
    document.documentElement.lang = 'de-DE';

    // Zahlenformatierung für Deutschland
    this.numberFormatter = new Intl.NumberFormat('de-DE');
    this.currencyFormatter = new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    });

    // Datums-Formatter
    this.dateFormatter = new Intl.DateTimeFormat('de-DE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    this.timeFormatter = new Intl.DateTimeFormat('de-DE', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /**
   * Animationen initialisieren
   */
  initializeAnimations() {
    // Benutzerdefinierte Animationen registrieren
    this.animations.set('countUp', this.createCountUpAnimation.bind(this));
    this.animations.set('typewriter', this.createTypewriterAnimation.bind(this));
    this.animations.set('parallax', this.createParallaxAnimation.bind(this));

    // Elemente für Zähl-Animation finden
    document.querySelectorAll('[data-animation="countUp"]').forEach(element => {
      this.intersectionObserver?.observe(element);
    });
  }

  /**
   * Zähl-Animation erstellen
   */
  createCountUpAnimation(element) {
    const target = parseInt(element.textContent) || 0;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const animate = () => {
      current += step;
      if (current >= target) {
        element.textContent = this.numberFormatter.format(target);
        return;
      }
      element.textContent = this.numberFormatter.format(Math.floor(current));
      requestAnimationFrame(animate);
    };

    animate();
  }

  /**
   * Schreibmaschinen-Animation erstellen
   */
  createTypewriterAnimation(element) {
    const text = element.textContent;
    const speed = 50;
    let i = 0;

    element.textContent = '';
    element.style.borderRight = '2px solid var(--color-accent-primary, #667eea)';

    const type = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        // Cursor-Blink-Effekt
        setInterval(() => {
          element.style.borderRight = element.style.borderRight === 'none' 
            ? '2px solid var(--color-accent-primary, #667eea)' 
            : 'none';
        }, 500);
      }
    };

    type();
  }

  /**
   * Parallax-Animation erstellen
   */
  createParallaxAnimation(element) {
    const speed = parseFloat(element.dataset.speed) || 0.5;
    
    const updateParallax = () => {
      const scrolled = window.pageYOffset;
      const parallax = scrolled * speed;
      element.style.transform = `translateY(${parallax}px)`;
    };

    window.addEventListener('scroll', updateParallax);
    updateParallax(); // Initial ausführen
  }

  /**
   * Benachrichtigung anzeigen
   */
  showNotification(message, type = 'info', duration = 4000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <span class="notification-message">${message}</span>
      <button class="notification-close" aria-label="Benachrichtigung schließen">&times;</button>
    `;
    
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 20px;
      border-radius: 8px;
      color: white;
      z-index: var(--z-tooltip, 10000);
      transform: translateX(100%);
      transition: transform 0.3s ease;
      max-width: 400px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
    `;

    // Typ-spezifische Styles (Deutsche Farben)
    switch (type) {
      case 'success':
        notification.style.background = '#16a085'; // Deutscher Erfolgston
        break;
      case 'error':
        notification.style.background = '#c0392b'; // Deutscher Fehler-Ton
        break;
      case 'warning':
        notification.style.background = '#f39c12'; // Deutscher Warn-Ton
        break;
      default:
        notification.style.background = '#2980b9'; // Deutscher Info-Ton
    }

    document.body.appendChild(notification);

    // Animation
    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
    });

    // Schließen-Event
    notification.querySelector('.notification-close').addEventListener('click', () => {
      this.hideNotification(notification);
    });

    // Automatisches Schließen
    setTimeout(() => {
      this.hideNotification(notification);
    }, duration);

    // Screenreader-Ansage
    this.announceToScreenReader(message);

    return notification;
  }

  /**
   * Benachrichtigung ausblenden
   */
  hideNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }

  /**
   * Ladezustand anzeigen
   */
  showLoading(container, message = 'Wird geladen...') {
    const loadingElement = document.createElement('div');
    loadingElement.className = 'loading-state';
    loadingElement.innerHTML = `
      <div class="loading-spinner"></div>
      <p>${message}</p>
    `;
    
    loadingElement.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px 20px;
      text-align: center;
      color: var(--color-text-secondary, #666);
    `;
    
    container.innerHTML = '';
    container.appendChild(loadingElement);

    this.announceToScreenReader(message);
  }

  /**
   * Fehlerzustand anzeigen
   */
  showError(container, message = 'Ein Fehler ist aufgetreten') {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-state';
    errorElement.innerHTML = `
      <div class="error-icon" style="font-size: 48px; margin-bottom: 16px;">⚠️</div>
      <h3 style="margin-bottom: 12px;">Fehler</h3>
      <p style="margin-bottom: 20px;">${message}</p>
      <button class="btn btn-primary retry-btn">Erneut versuchen</button>
    `;
    
    errorElement.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px 20px;
      text-align: center;
      color: var(--color-text, #333);
    `;
    
    container.innerHTML = '';
    container.appendChild(errorElement);
    
    this.announceToScreenReader(`Fehler: ${message}`);
    
    return errorElement.querySelector('.retry-btn');
  }

  /**
   * Leerer Zustand anzeigen
   */
  showEmpty(container, message = 'Keine Daten verfügbar', icon = '📭') {
    const emptyElement = document.createElement('div');
    emptyElement.className = 'empty-state';
    emptyElement.innerHTML = `
      <div class="empty-icon" style="font-size: 48px; margin-bottom: 16px;">${icon}</div>
      <h3 style="margin-bottom: 12px;">Keine Daten</h3>
      <p>${message}</p>
    `;
    
    emptyElement.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px 20px;
      text-align: center;
      color: var(--color-text-secondary, #666);
    `;
    
    container.innerHTML = '';
    container.appendChild(emptyElement);

    this.announceToScreenReader(message);
  }

  /**
   * Datum formatieren (deutsch)
   */
  formatDate(date) {
    return this.dateFormatter.format(date);
  }

  /**
   * Zeit formatieren (deutsch)
   */
  formatTime(date) {
    return this.timeFormatter.format(date);
  }

  /**
   * Zahl formatieren (deutsch)
   */
  formatNumber(number) {
    return this.numberFormatter.format(number);
  }

  /**
   * Währung formatieren (deutsch/Euro)
   */
  formatCurrency(amount) {
    return this.currencyFormatter.format(amount);
  }

  /**
   * Ressourcen freigeben
   */
  destroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    
    document.removeEventListener('keydown', this.handleKeyboard);
    
    this.modals.clear();
    this.tooltips.clear();
    this.animations.clear();
  }
}

// Modul im globalen Scope registrieren
window.UIComponents = UIComponents;: opacity 0.2s ease;
      background: #1f2937;
      color: white;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 14px;
      max-width: 200px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    document.body.appendChild(container);
  }

  /**
   * Tooltip-Events zu Element hinzufügen
   */
  addTooltipEvents(element) {
    let tooltipTimeout;

    element.addEventListener('mouseenter', (e) => {
      tooltipTimeout = setTimeout(() => {
        this.showTooltip(e.target, e.target.dataset.tooltip);
      }, 500);
    });

    element.addEventListener('mouseleave', () => {
      clearTimeout(tooltipTimeout);
      this.hideTooltip();
    });

    element.addEventListener('mousemove', (e) => {
      this.updateTooltipPosition(e);
    });

    // Tastaturunterstützung
    element.addEventListener('focus', (e) => {
      this.showTooltip(e.target, e.target.dataset.tooltip);
    });

    element.addEventListener('blur', () => {
      this.hideTooltip();
    });
  }

  /**
   * Tooltip anzeigen
   */
  showTooltip(element, text) {
    const container = document.getElementById('tooltip-container');
    if (!container || !text) return;

    container.innerHTML = `<div class="tooltip-content">${text}</div>`;
    container.style.opacity = '1';
    
    // Position anpassen
    this.positionTooltip(container, element);
  }

  /**
   * Tooltip ausblenden
   */
  hideTooltip() {
    const container = document.getElementById('tooltip-container');
    if (container) {
      container.style.opacity = '0';
    }
  }

  /**
   * Tooltip-Position aktualisieren
   */
  updateTooltipPosition(event) {
    const container = document.getElementById('tooltip-container');
    if (!container || container.style.opacity === '0') return;

    container.style.left = `${event.pageX + 10}px`;
    container.style.top = `${event.pageY - 30}px`;
  }

  /**
   * Tooltip positionieren
   */
  positionTooltip(container, element) {
    const rect = element.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    
    let left = rect.left + (rect.width / 2) - (containerRect.width / 2);
    let top = rect.top - containerRect.height - 10;

    // Bildschirmgrenzen berücksichtigen
    if (left < 10) left = 10;
    if (left + containerRect.width > window.innerWidth - 10) {
      left = window.innerWidth - containerRect.width - 10;
    }
    if (top < 10) {
      top = rect.bottom + 10;
    }

    container.style.left = `${left}px`;
    container.style.top = `${top}px`;
  }

  /**
   * Modals einrichten
   */
  setupModals() {
    // Modal-Trigger Events hinzufügen
    document.querySelectorAll('[data-modal]').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = trigger.dataset.modal;
        this.openModal(modalId);
      });
    });

    // Modal-Schließen Events
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-close') || 
          e.target.classList.contains('modal-backdrop')) {
        this.closeAllModals();
      }
    });
  }

  /**
   * Modal öffnen
   */
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
      console.warn(`Modal mit ID "${modalId}" nicht gefunden`);
      return;
    }

    // Hintergrund erstellen
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      z-index: var(--z-modal-backdrop, 9998);
      opacity: 0;
      transition
