/**
 * GAG Recipes - Main Application Script (German Version)
 * Haupt-Anwendungseingang, verantwortlich für Initialisierung und Koordination aller Module
 */

class GAGRecipeApp {
  constructor() {
    this.isInitialized = false;
    this.modules = {};
    this.config = {
      animationDelay: 100,
      scrollOffset: 100,
      debounceDelay: 300,
      language: 'de-DE',
      currency: 'EUR',
      dateFormat: 'DD.MM.YYYY'
    };
    
    // Methodenkontext binden
    this.init = this.init.bind(this);
    this.handleScroll = this.handleScroll.bind(this);
    this.handleResize = this.handleResize.bind(this);
  }

  /**
   * Anwendung initialisieren
   */
  async init() {
    if (this.isInitialized) return;
    
    try {
      // Ladebildschirm anzeigen
      this.showLoadingState();
      
      // Kernfunktionen initialisieren
      await this.initializeCore();
      
      // Module initialisieren
      await this.initializeModules();
      
      // Event-Listener einrichten
      this.setupEventListeners();
      
      // Animationen initialisieren
      this.initializeAnimations();
      
      // Deutsche Lokalisierung anwenden
      this.applyGermanLocalization();
      
      // Ladebildschirm ausblenden
      this.hideLoadingState();
      
      this.isInitialized = true;
      console.log('GAG Recipe App erfolgreich initialisiert');
      
      // Willkommensnachricht
      this.showWelcomeMessage();
      
    } catch (error) {
      console.error('Fehler beim Initialisieren der GAG Recipe App:', error);
      this.showErrorState(error.message);
    }
  }

  /**
   * Kernfunktionen initialisieren
   */
  async initializeCore() {
    // Browser-Kompatibilität prüfen
    this.checkBrowserCompatibility();
    
    // Design einrichten
    this.initializeTheme();
    
    // Navigation initialisieren
    this.initializeNavigation();
    
    // Weiches Scrollen einrichten
    this.setupSmoothScroll();
    
    // Leistungsoptimierungen
    this.setupPerformanceOptimizations();
  }

  /**
   * Module initialisieren
   */
  async initializeModules() {
    // Warten bis Module geladen sind
    await this.waitForModules();
    
    // Module-Instanzen erstellen
    if (window.RecipeCalculator) {
      this.modules.calculator = new RecipeCalculator();
    }
    
    if (window.RecipeDatabase) {
      this.modules.database = new RecipeDatabase();
    }
    
    if (window.UIComponents) {
      this.modules.ui = new UIComponents();
    }
    
    // Alle Module initialisieren
    for (const [name, module] of Object.entries(this.modules)) {
      if (module && typeof module.init === 'function') {
        await module.init();
        console.log(`Modul ${name} initialisiert`);
      }
    }
  }

  /**
   * Auf Module-Laden warten
   */
  waitForModules() {
    return new Promise((resolve) => {
      const checkModules = () => {
        if (window.RecipeCalculator && window.RecipeDatabase && window.UIComponents) {
          resolve();
        } else {
          setTimeout(checkModules, 50);
        }
      };
      checkModules();
    });
  }

  /**
   * Browser-Kompatibilität prüfen
   */
  checkBrowserCompatibility() {
    const requiredFeatures = [
      'fetch',
      'Promise',
      'localStorage',
      'addEventListener',
      'querySelector'
    ];
    
    const missingFeatures = requiredFeatures.filter(feature => !window[feature]);
    
    if (missingFeatures.length > 0) {
      throw new Error(`Ihr Browser unterstützt nicht alle erforderlichen Funktionen: ${missingFeatures.join(', ')}`);
    }

    // IE-Erkennung und Warnung
    if (window.navigator.userAgent.indexOf('MSIE') !== -1 || 
        window.navigator.appVersion.indexOf('Trident/') > -1) {
      this.showBrowserWarning();
    }
  }

  /**
   * Browser-Warnung anzeigen
   */
  showBrowserWarning() {
    const warning = document.createElement('div');
    warning.className = 'browser-warning';
    warning.innerHTML = `
      <div class="warning-content">
        <h3>⚠️ Veralteter Browser erkannt</h3>
        <p>Für die beste Erfahrung empfehlen wir einen modernen Browser wie Chrome, Firefox oder Edge.</p>
        <button class="dismiss-warning">Verstanden</button>
      </div>
    `;
    warning.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      background: #f39c12;
      color: white;
      padding: 16px;
      z-index: 10001;
      text-align: center;
    `;

    document.body.insertBefore(warning, document.body.firstChild);

    warning.querySelector('.dismiss-warning').addEventListener('click', () => {
      warning.remove();
    });
  }

  /**
   * Design initialisieren
   */
  initializeTheme() {
    // Design aus localStorage lesen
    const savedTheme = localStorage.getItem('gag-recipes-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Deutsche Design-Präferenzen
    document.documentElement.style.setProperty('--font-family-primary', 
      '"Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif');
  }

  /**
   * Navigation initialisieren
   */
  initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Deutsche Aria-Labels
        navToggle.setAttribute('aria-label', 
          isExpanded ? 'Menü öffnen' : 'Menü schließen');
      });
      
      // Menüpunkte nach Klick schließen
      navMenu.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link')) {
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.classList.remove('active');
          navMenu.classList.remove('active');
          navToggle.setAttribute('aria-label', 'Menü öffnen');
        }
      });

      // Außerhalb klicken zum Schließen
      document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.classList.remove('active');
          navMenu.classList.remove('active');
        }
      });
    }
  }

  /**
   * Weiches Scrollen einrichten
   */
  setupSmoothScroll() {
    // Für alle internen Links weiches Scrollen aktivieren
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const header = document.querySelector('.header');
          const headerHeight = header ? header.offsetHeight : 0;
          const targetPosition = targetElement.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Fokus für Barrierefreiheit setzen
          targetElement.focus();
        }
      });
    });
  }

  /**
   * Leistungsoptimierungen einrichten
   */
  setupPerformanceOptimizations() {
    // Lazy Loading für Bilder
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
          }
        });
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }

    // Preload wichtiger Ressourcen
    this.preloadCriticalResources();
  }

  /**
   * Kritische Ressourcen vorladen
   */
  preloadCriticalResources() {
    const criticalResources = [
      '/css/main.css',
      '/js/modules/recipe-calculator.js',
      '/js/modules/recipe-database.js'
    ];

    criticalResources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = resource;
      link.as = resource.endsWith('.css') ? 'style' : 'script';
      document.head.appendChild(link);
    });
  }

  /**
   * Event-Listener einrichten
   */
  setupEventListeners() {
    // Scroll-Events
    window.addEventListener('scroll', this.throttle(this.handleScroll, 16));
    
    // Größenänderungs-Events
    window.addEventListener('resize', this.debounce(this.handleResize, 250));
    
    // FAQ-Funktionalität
    this.setupFAQHandlers();
    
    // Formular-Behandlung
    this.setupFormHandlers();
    
    // Tastaturnavigation
    this.setupKeyboardNavigation();
    
    // Offline/Online-Events
    this.setupConnectionHandlers();
  }

  /**
   * Scroll-Events verarbeiten
   */
  handleScroll() {
    const scrollY = window.scrollY;
    
    // Navigationsleiste bei Scroll aktualisieren
    this.updateNavigationOnScroll(scrollY);
    
    // Scroll-Reveal-Animationen
    this.handleScrollReveal(scrollY);
    
    // Aktive Navigation aktualisieren
    this.updateActiveNavigation(scrollY);
    
    // Parallax-Effekte
    this.handleParallaxEffects(scrollY);
  }

  /**
   * Navigationsleiste bei Scroll aktualisieren
   */
  updateNavigationOnScroll(scrollY) {
    const header = document.querySelector('.header');
    if (header) {
      if (scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }

  /**
   * Scroll-Reveal-Animationen verarbeiten
   */
  handleScrollReveal(scrollY) {
    const elements = document.querySelectorAll('.scroll-reveal:not(.revealed)');
    
    elements.forEach(element => {
      const elementTop = element.offsetTop;
      const elementHeight = element.offsetHeight;
      const windowHeight = window.innerHeight;
      
      if (scrollY + windowHeight > elementTop + elementHeight / 4) {
        element.classList.add('revealed');
        
        // Zähl-Animation starten falls vorhanden
        if (element.dataset.animation === 'countUp') {
          this.startCountUpAnimation(element);
        }
      }
    });
  }

  /**
   * Aktive Navigation aktualisieren
   */
  updateActiveNavigation(scrollY) {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 200;
      const sectionHeight = section.offsetHeight;
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  /**
   * Parallax-Effekte verarbeiten
   */
  handleParallaxEffects(scrollY) {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    parallaxElements.forEach(element => {
      const speed = parseFloat(element.dataset.parallax) || 0.5;
      const yPos = -(scrollY * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  }

  /**
   * Zähl-Animation starten
   */
  startCountUpAnimation(element) {
    const finalValue = parseInt(element.textContent) || 0;
    const duration = 2000;
    const increment = finalValue / (duration / 16);
    let currentValue = 0;

    const counter = () => {
      currentValue += increment;
      if (currentValue >= finalValue) {
        element.textContent = finalValue.toLocaleString('de-DE');
        return;
      }
      element.textContent = Math.floor(currentValue).toLocaleString('de-DE');
      requestAnimationFrame(counter);
    };

    counter();
  }

  /**
   * Größenänderung verarbeiten
   */
  handleResize() {
    // Layout neu berechnen
    this.recalculateLayout();
    
    // Mobile Menü-Status aktualisieren
    this.updateMobileMenuState();
    
    // Responsive Typografie anpassen
    this.adjustResponsiveTypography();
  }

  /**
   * Layout neu berechnen
   */
  recalculateLayout() {
    // Benutzerdefiniertes Event für Layout-Neuberechnung
    window.dispatchEvent(new CustomEvent('layoutRecalculate'));
  }

  /**
   * Mobile Menü-Status aktualisieren
   */
  updateMobileMenuState() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (window.innerWidth > 768) {
      navToggle?.classList.remove('active');
      navMenu?.classList.remove('active');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  }

  /**
   * Responsive Typografie anpassen
   */
  adjustResponsiveTypography() {
    const viewportWidth = window.innerWidth;
    const root = document.documentElement;
    
    if (viewportWidth < 480) {
      root.style.setProperty('--font-size-base', '14px');
    } else if (viewportWidth < 768) {
      root.style.setProperty('--font-size-base', '15px');
    } else {
      root.style.setProperty('--font-size-base', '16px');
    }
  }

  /**
   * FAQ-Handler einrichten
   */
  setupFAQHandlers() {
    document.querySelectorAll('.faq-question').forEach(button => {
      button.addEventListener('click', () => {
        const isExpanded = button.getAttribute('aria-expanded') === 'true';
        const answer = button.nextElementSibling;
        
        // Andere FAQ-Elemente schließen
        document.querySelectorAll('.faq-question').forEach(otherButton => {
          if (otherButton !== button) {
            otherButton.setAttribute('aria-expanded', 'false');
            const otherAnswer = otherButton.nextElementSibling;
            if (otherAnswer) {
              otherAnswer.style.maxHeight = '0px';
              otherAnswer.style.opacity = '0';
            }
          }
        });
        
        // Aktuelles FAQ-Element umschalten
        button.setAttribute('aria-expanded', !isExpanded);
        
        if (answer) {
          if (!isExpanded) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
            answer.style.opacity = '1';
          } else {
            answer.style.maxHeight = '0px';
            answer.style.opacity = '0';
          }
        }
      });
    });
  }

  /**
   * Formular-Handler einrichten
   */
  setupFormHandlers() {
    // Such-Eingabe-Handler
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', this.debounce((e) => {
        const query = e.target.value.toLowerCase().trim();
        this.handleSearch(query);
      }, this.config.debounceDelay));

      // Placeholder-Text auf Deutsch
      searchInput.placeholder = 'Rezepte durchsuchen...';
    }
    
    // Filter-Handler
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
      select.addEventListener('change', () => {
        this.handleFilterChange();
      });
    });

    // Formular-Validierung
    this.setupFormValidation();
  }

  /**
   * Formular-Validierung einrichten
   */
  setupFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        if (!this.validateForm(form)) {
          e.preventDefault();
        }
      });

      // Echtzeit-Validierung
      form.querySelectorAll('input, textarea, select').forEach(field => {
        field.addEventListener('blur', () => {
          this.validateField(field);
        });
      });
    });
  }

  /**
   * Formular validieren
   */
  validateForm(form) {
    let isValid = true;
    const fields = form.querySelectorAll('input, textarea, select');
    
    fields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });

    return isValid;
  }

  /**
   * Feld validieren
   */
  validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const required = field.hasAttribute('required');
    let isValid = true;
    let errorMessage = '';

    // Pflichtfeld-Validierung
    if (required && !value) {
      isValid = false;
      errorMessage = 'Dieses Feld ist erforderlich.';
    }

    // E-Mail-Validierung
    if (type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      isValid = false;
      errorMessage = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
    }

    // Passwort-Validierung
    if (type === 'password' && value && value.length < 8) {
      isValid = false;
      errorMessage = 'Das Passwort muss mindestens 8 Zeichen lang sein.';
    }

    // Fehleranzeige aktualisieren
    this.updateFieldError(field, isValid, errorMessage);

    return isValid;
  }

  /**
   * Feld-Fehlermeldung aktualisieren
   */
  updateFieldError(field, isValid, errorMessage) {
    let errorElement = field.parentElement.querySelector('.field-error');
    
    if (!isValid) {
      if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.style.cssText = `
          color: #c0392b;
          font-size: 14px;
          margin-top: 4px;
          display: block;
        `;
        field.parentElement.appendChild(errorElement);
      }
      errorElement.textContent = errorMessage;
      field.classList.add('error');
    } else {
      if (errorElement) {
        errorElement.remove();
      }
      field.classList.remove('error');
    }
  }

  /**
   * Suche verarbeiten
   */
  handleSearch(query) {
    if (this.modules.database && typeof this.modules.database.search === 'function') {
      this.modules.database.search(query);
    }
  }

  /**
   * Filteränderung verarbeiten
   */
  handleFilterChange() {
    const categoryFilter = document.getElementById('category-filter')?.value;
    const difficultyFilter = document.getElementById('difficulty-filter')?.value;
    
    if (this.modules.database && typeof this.modules.database.filter === 'function') {
      this.modules.database.filter({
        category: categoryFilter,
        difficulty: difficultyFilter
      });
    }
  }

  /**
   * Tastaturnavigation einrichten
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // ESC zum Schließen von Modals/Menüs
      if (e.key === 'Escape') {
        this.closeAllModals();
        this.closeMobileMenu();
      }
      
      // Strg+K für Suche
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
          searchInput.focus();
        }
      }
    });
  }

  /**
   * Verbindungs-Handler einrichten
   */
  setupConnectionHandlers() {
    window.addEventListener('online', () => {
      this.showConnectionStatus('online');
    });

    window.addEventListener('offline', () => {
      this.showConnectionStatus('offline');
    });
  }

  /**
   * Verbindungsstatus anzeigen
   */
  showConnectionStatus(status) {
    const message = status === 'online' 
      ? 'Verbindung wiederhergestellt' 
      : 'Keine Internetverbindung';
    
    const type = status === 'online' ? 'success' : 'warning';
    
    if (this.modules.ui) {
      this.modules.ui.showNotification(message, type);
    }
  }

  /**
   * Alle Modals schließen
   */
  closeAllModals() {
    if (this.modules.ui && typeof this.modules.ui.closeAllModals === 'function') {
      this.modules.ui.closeAllModals();
    }
  }

  /**
   * Mobile Menü schließen
   */
  closeMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navMenu?.classList.contains('active')) {
      navToggle?.setAttribute('aria-expanded', 'false');
      navToggle?.classList.remove('active');
      navMenu?.classList.remove('active');
    }
  }

  /**
   * Animationen initialisieren
   */
  initializeAnimations() {
    // Animation-Klassen zu Elementen hinzufügen
    this.addAnimationClasses();
    
    // Intersection Observer für Scroll-Animationen
    this.setupIntersectionObserver();
    
    // CSS-Animationen optimieren
    this.optimizeAnimations();
  }

  /**
   * Animation-Klassen hinzufügen
   */
  addAnimationClasses() {
    // Gestaffelte Animationen für Kartengrids
    const cardGrids = document.querySelectorAll('.recipes-grid, .guide-grid, .tips-grid');
    cardGrids.forEach(grid => {
      grid.classList.add('stagger-animation');
    });
    
    // Scroll-Reveal für verschiedene Elemente
    const scrollElements = document.querySelectorAll('.recipe-card, .guide-card, .tip-card, .faq-item, .stat-card');
    scrollElements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.animationDelay = `${index * 0.1}s`;
    });
  }

  /**
   * Intersection Observer einrichten
   */
  setupIntersectionObserver() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });
      
      document.querySelectorAll('.scroll-reveal').forEach(element => {
        observer.observe(element);
      });
    }
  }

  /**
   * Animationen optimieren
   */
  optimizeAnimations() {
    // Bewegung reduzieren wenn vom Benutzer gewünscht
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.style.setProperty('--animation-duration', '0.01ms');
      document.documentElement.style.setProperty('--transition-duration', '0.01ms');
    }
  }

  /**
   * Deutsche Lokalisierung anwenden
   */
  applyGermanLocalization() {
    // HTML-Sprache setzen
    document.documentElement.lang = 'de-DE';
    
    // Meta-Tags für deutsche Lokalisierung
    this.updateMetaTags();
    
    // Zahlformate anpassen
    this.setupGermanNumberFormats();
    
    // Datumsformate anpassen
    this.setupGermanDateFormats();
  }

  /**
   * Meta-Tags aktualisieren
   */
  updateMetaTags() {
    // Beschreibung auf Deutsch
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = 'GAG Rezepte - Entdecken Sie köstliche Rezepte, berechnen Sie Zutatenwerte und sammeln Sie Ihre Lieblingsgerichte.';
    
    // Keywords auf Deutsch
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.content = 'rezepte, kochen, zutaten, rechner, deutsche küche, gag recipes';
  }

  /**
   * Deutsche Zahlenformate einrichten
   */
  setupGermanNumberFormats() {
    window.formatNumber = (number) => {
      return new Intl.NumberFormat('de-DE').format(number);
    };
    
    window.formatCurrency = (amount) => {
      return new Intl.NumberFormat('de-DE', {
        style: 'currency',
        currency: 'EUR'
      }).format(amount);
    };
  }

  /**
   * Deutsche Datumsformate einrichten
   */
  setupGermanDateFormats() {
    window.formatDate = (date) => {
      return new Intl.DateTimeFormat('de-DE').format(date);
    };
    
    window.formatDateTime = (date) => {
      return new Intl.DateTimeFormat('de-DE', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    };
  }

  /**
   * Willkommensnachricht anzeigen
   */
  showWelcomeMessage() {
    // Prüfen ob bereits besucht
    const hasVisited = localStorage.getItem('gag-recipes-visited');
    
    if (!hasVisited) {
      localStorage.setItem('gag-recipes-visited', 'true');
      
      setTimeout(() => {
        if (this.modules.ui) {
          this.modules.ui.showNotification(
            'Willkommen bei GAG Rezepte! Entdecken Sie köstliche Rezepte und berechnen Sie Zutatenwerte.',
            'info',
            6000
          );
        }
      }, 2000);
    }
  }

  /**
   * Ladebildschirm anzeigen
   */
  showLoadingState() {
    const loadingElement = document.createElement('div');
    loadingElement.id = 'app-loading';
    loadingElement.innerHTML = `
      <div class="loading-overlay">
        <div class="loading-spinner"></div>
        <p>GAG Rezepte werden geladen...</p>
        <div class="loading-progress">
          <div class="progress-bar"></div>
        </div>
      </div>
    `;
    loadingElement.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      color: white;
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      .loading-overlay {
        text-align: center;
        max-width: 400px;
        padding: 40px;
      }
      .loading-spinner {
        width: 60px;
        height: 60px;
        border: 4px solid rgba(255, 255, 255, 0.3);
        border-top: 4px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px;
      }
      .loading-progress {
        width: 100%;
        height: 4px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 2px;
        overflow: hidden;
        margin-top: 20px;
      }
      .progress-bar {
        height: 100%;
        background: white;
        width: 0%;
        animation: progress 3s ease-in-out;
      }
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes progress {
        0% { width: 0%; }
        100% { width: 100%; }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(loadingElement);
  }

  /**
   * Ladebildschirm ausblenden
   */
  hideLoadingState() {
    const loadingElement = document.getElementById('app-loading');
    if (loadingElement) {
      loadingElement.style.opacity = '0';
      setTimeout(() => {
        loadingElement.remove();
      }, 500);
    }
  }

  /**
   * Fehlerzustand anzeigen
   */
  showErrorState(message) {
    const errorElement = document.createElement('div');
    errorElement.className = 'app-error';
    errorElement.innerHTML = `
      <div class="error-container">
        <div class="error-icon">⚠️</div>
        <h2>Anwendungsfehler</h2>
        <p>Entschuldigung, beim Laden der Anwendung ist ein Fehler aufgetreten:</p>
        <div class="error-message">${message}</div>
        <button class="btn btn-primary" onclick="window.location.reload()">
          Seite neu laden
        </button>
      </div>
    `;
    
    errorElement.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #f8f9fa;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10001;
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
    `;

    document.body.appendChild(errorElement);
  }

  /**
   * Service Worker registrieren
   */
  registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('Service Worker registriert:', registration);
        })
        .catch(error => {
          console.log('Service Worker Registrierung fehlgeschlagen:', error);
        });
    }
  }

  /**
   * Hilfsfunktion: Debounce
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Hilfsfunktion: Throttle
   */
  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  /**
   * Ressourcen freigeben
   */
  destroy() {
    // Event-Listener entfernen
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('resize', this.handleResize);
    
    // Module zerstören
    Object.values(this.modules).forEach(module => {
      if (module && typeof module.destroy === 'function') {
        module.destroy();
      }
    });
    
    this.modules = {};
    this.isInitialized = false;
  }
}

// Anwendung initialisieren
document.addEventListener('DOMContentLoaded', () => {
  window.gagApp = new GAGRecipeApp();
  window.gagApp.init();
  
  // Service Worker registrieren
  window.gagApp.registerServiceWorker();
});

// Für andere Skripte im globalen Scope verfügbar machen
window.GAGRecipeApp = GAGRecipeApp;
