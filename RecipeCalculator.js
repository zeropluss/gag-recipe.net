/**
 * GAG Recipes - Recipe Calculator Module (German Version)
 * Rezeptrechner-Modul: Berechnet Werte basierend auf Zutaten und Mutationseffekten
 */

class RecipeCalculator {
  constructor() {
    this.selectedIngredients = new Map();
    this.mutations = {
      growth: 'default',
      temperature: 'default',
      environmental: []
    };
    this.multipliers = {
      growth: { default: 1, golden: 20, rainbow: 50 },
      temperature: { default: 0, wet: 1, chilled: 1, frozen: 9 },
      environmental: {
        choc: 1, moonlit: 1, pollinated: 2, bloodlit: 3,
        burnt: 3, plasma: 4, honey_glazed: 4, heavenly: 4,
        cooked: 9, zombified: 24, molten: 24, shocked: 99,
        celestial: 119, disco: 124, meteoric: 124,
        voidtouched: 134, dawnbound: 149
      }
    };
    
    // Methoden binden
    this.init = this.init.bind(this);
    this.calculate = this.calculate.bind(this);
    this.updateDisplay = this.updateDisplay.bind(this);
  }

  /**
   * Rechner initialisieren
   */
  async init() {
    try {
      await this.loadIngredientData();
      this.setupEventListeners();
      this.renderIngredientSelector();
      this.updateDisplay();
      console.log('RecipeCalculator erfolgreich initialisiert');
    } catch (error) {
      console.error('Fehler beim Initialisieren des RecipeCalculators:', error);
    }
  }

  /**
   * Zutatendaten laden
   */
  async loadIngredientData() {
    // Grundlegende Zutatendaten (deutsche Namen und deutsche Küche angepasst)
    this.ingredientData = [
      { id: 'tomato', name: 'Tomate', baseValue: 10, icon: '🍅', rarity: 'common' },
      { id: 'bell_pepper', name: 'Paprika', baseValue: 12, icon: '🫑', rarity: 'common' },
      { id: 'corn', name: 'Mais', baseValue: 15, icon: '🌽', rarity: 'common' },
      { id: 'carrot', name: 'Karotte', baseValue: 8, icon: '🥕', rarity: 'common' },
      { id: 'potato', name: 'Kartoffel', baseValue: 6, icon: '🥔', rarity: 'common' },
      { id: 'onion', name: 'Zwiebel', baseValue: 9, icon: '🧅', rarity: 'common' },
      { id: 'lettuce', name: 'Kopfsalat', baseValue: 7, icon: '🥬', rarity: 'common' },
      { id: 'cabbage', name: 'Weißkohl', baseValue: 8, icon: '🥬', rarity: 'common' },
      { id: 'mushroom', name: 'Pilz', baseValue: 14, icon: '🍄', rarity: 'uncommon' },
      { id: 'avocado', name: 'Avocado', baseValue: 25, icon: '🥑', rarity: 'uncommon' },
      { id: 'banana', name: 'Banane', baseValue: 18, icon: '🍌', rarity: 'uncommon' },
      { id: 'strawberry', name: 'Erdbeere', baseValue: 22, icon: '🍓', rarity: 'uncommon' },
      { id: 'apple', name: 'Apfel', baseValue: 20, icon: '🍎', rarity: 'uncommon' },
      { id: 'pretzel', name: 'Brezel', baseValue: 35, icon: '🥨', rarity: 'rare' },
      { id: 'sauerkraut', name: 'Sauerkraut', baseValue: 30, icon: '🥬', rarity: 'rare' },
      { id: 'dragon_fruit', name: 'Drachenfrucht', baseValue: 100, icon: '🐉', rarity: 'legendary' },
      { id: 'star_fruit', name: 'Sternfrucht', baseValue: 85, icon: '⭐', rarity: 'epic' },
      { id: 'bone_blossom', name: 'Knochenblüte', baseValue: 150, icon: '💀', rarity: 'mythical' },
      { id: 'beanstalk', name: 'Bohnenstange', baseValue: 120, icon: '🌱', rarity: 'legendary' }
    ];
  }

  /**
   * Event-Listener einrichten
   */
  setupEventListeners() {
    // Wachstumsmutationen auswählen
    document.querySelectorAll('input[name="growth"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.mutations.growth = e.target.value;
        this.calculate();
      });
    });

    // Temperaturmutationen auswählen
    document.querySelectorAll('input[name="temperature"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.mutations.temperature = e.target.value;
        this.calculate();
      });
    });

    // Umgebungsmutationen (für zukünftige Erweiterungen)
    document.addEventListener('environmentalMutationChange', (e) => {
      this.mutations.environmental = e.detail.selected;
      this.calculate();
    });

    // Layout-Neuberechnung
    window.addEventListener('layoutRecalculate', () => {
      this.updateDisplay();
    });
  }

  /**
   * Zutatenauswahl-UI rendern
   */
  renderIngredientSelector() {
    const ingredientGrid = document.getElementById('ingredient-grid');
    if (!ingredientGrid) return;

    ingredientGrid.innerHTML = '';

    this.ingredientData.forEach(ingredient => {
      const ingredientCard = this.createIngredientCard(ingredient);
      ingredientGrid.appendChild(ingredientCard);
    });
  }

  /**
   * Zutatenkarte erstellen
   */
  createIngredientCard(ingredient) {
    const card = document.createElement('div');
    card.className = `ingredient-card ${ingredient.rarity}`;
    card.dataset.ingredientId = ingredient.id;
    
    card.innerHTML = `
      <div class="ingredient-icon">${ingredient.icon}</div>
      <div class="ingredient-name">${ingredient.name}</div>
      <div class="ingredient-value">${ingredient.baseValue}</div>
      <div class="ingredient-controls">
        <button class="quantity-btn minus" data-action="decrease" aria-label="Menge verringern">-</button>
        <span class="quantity-display">0</span>
        <button class="quantity-btn plus" data-action="increase" aria-label="Menge erhöhen">+</button>
      </div>
    `;

    // Event-Listener hinzufügen
    const minusBtn = card.querySelector('.minus');
    const plusBtn = card.querySelector('.plus');
    const quantityDisplay = card.querySelector('.quantity-display');

    minusBtn.addEventListener('click', () => {
      this.updateIngredientQuantity(ingredient.id, -1);
      this.updateQuantityDisplay(card, ingredient.id);
    });

    plusBtn.addEventListener('click', () => {
      this.updateIngredientQuantity(ingredient.id, 1);
      this.updateQuantityDisplay(card, ingredient.id);
    });

    return card;
  }

  /**
   * Zutatenmenge aktualisieren
   */
  updateIngredientQuantity(ingredientId, change) {
    const currentQuantity = this.selectedIngredients.get(ingredientId) || 0;
    const newQuantity = Math.max(0, Math.min(99, currentQuantity + change));
    
    if (newQuantity === 0) {
      this.selectedIngredients.delete(ingredientId);
    } else {
      this.selectedIngredients.set(ingredientId, newQuantity);
    }

    this.calculate();
  }

  /**
   * Mengenanzeige aktualisieren
   */
  updateQuantityDisplay(card, ingredientId) {
    const quantityDisplay = card.querySelector('.quantity-display');
    const quantity = this.selectedIngredients.get(ingredientId) || 0;
    
    quantityDisplay.textContent = quantity;
    
    // Kartenstatus aktualisieren
    if (quantity > 0) {
      card.classList.add('selected');
    } else {
      card.classList.remove('selected');
    }
  }

  /**
   * Wert berechnen
   */
  calculate() {
    let totalValue = 0;
    let totalMultiplier = 1;

    // Grundwert berechnen
    for (const [ingredientId, quantity] of this.selectedIngredients) {
      const ingredient = this.ingredientData.find(i => i.id === ingredientId);
      if (ingredient) {
        totalValue += ingredient.baseValue * quantity;
      }
    }

    // Mutationseffekte anwenden
    totalMultiplier = this.calculateMultipliers();
    totalValue = Math.floor(totalValue * totalMultiplier);

    // Ergebnis speichern
    this.lastCalculation = {
      totalValue,
      totalMultiplier,
      ingredients: Array.from(this.selectedIngredients.entries()),
      mutations: { ...this.mutations }
    };

    // Anzeige aktualisieren
    this.updateDisplay();

    // Benutzerdefiniertes Event auslösen
    window.dispatchEvent(new CustomEvent('calculationUpdate', {
      detail: this.lastCalculation
    }));
  }

  /**
   * Mutationsmultiplikatoren berechnen
   */
  calculateMultipliers() {
    let multiplier = 1;

    // Wachstumsmutation
    multiplier *= this.multipliers.growth[this.mutations.growth] || 1;

    // Temperaturmutation (Addition)
    const tempBonus = this.multipliers.temperature[this.mutations.temperature] || 0;
    multiplier += tempBonus;

    // Umgebungsmutationen (für zukünftige Erweiterungen)
    this.mutations.environmental.forEach(env => {
      const envBonus = this.multipliers.environmental[env] || 0;
      multiplier += envBonus;
    });

    return Math.max(1, multiplier);
  }

  /**
   * Anzeige aktualisieren
   */
  updateDisplay() {
    if (!this.lastCalculation) {
      this.displayEmptyState();
      return;
    }

    this.updateValueDisplay();
    this.updateCalculationDetails();
  }

  /**
   * Wertanzeige aktualisieren
   */
  updateValueDisplay() {
    const totalValueElement = document.getElementById('total-value');
    const totalMultiplierElement = document.getElementById('total-multiplier');

    if (totalValueElement) {
      totalValueElement.textContent = this.formatNumber(this.lastCalculation.totalValue);
    }

    if (totalMultiplierElement) {
      totalMultiplierElement.textContent = this.lastCalculation.totalMultiplier.toFixed(2);
    }
  }

  /**
   * Berechnungsdetails aktualisieren
   */
  updateCalculationDetails() {
    const detailsElement = document.getElementById('calculation-details');
    if (!detailsElement) return;

    if (this.lastCalculation.ingredients.length === 0) {
      detailsElement.innerHTML = '<p class="no-ingredients">Bitte wählen Sie Zutaten aus</p>';
      return;
    }

    let detailsHTML = '<div class="calculation-breakdown">';
    detailsHTML += '<h4>Berechnungsdetails</h4>';
    detailsHTML += '<div class="ingredient-breakdown">';

    this.lastCalculation.ingredients.forEach(([ingredientId, quantity]) => {
      const ingredient = this.ingredientData.find(i => i.id === ingredientId);
      if (ingredient) {
        const itemValue = ingredient.baseValue * quantity;
        detailsHTML += `
          <div class="breakdown-item">
            <span class="item-name">${ingredient.icon} ${ingredient.name} x${quantity}</span>
            <span class="item-value">${this.formatNumber(itemValue)}</span>
          </div>
        `;
      }
    });

    detailsHTML += '</div>';

    // Mutationseffekte im Detail
    if (this.lastCalculation.totalMultiplier > 1) {
      detailsHTML += '<div class="mutation-breakdown">';
      detailsHTML += '<h5>Mutationseffekte</h5>';
      
      if (this.mutations.growth !== 'default') {
        const multiplier = this.multipliers.growth[this.mutations.growth];
        const growthText = this.getGrowthMutationText(this.mutations.growth);
        detailsHTML += `<div class="mutation-item">Wachstumsmutation (${growthText}): x${multiplier}</div>`;
      }
      
      if (this.mutations.temperature !== 'default') {
        const bonus = this.multipliers.temperature[this.mutations.temperature];
        const tempText = this.getTemperatureMutationText(this.mutations.temperature);
        detailsHTML += `<div class="mutation-item">Temperaturmutation (${tempText}): +${bonus}</div>`;
      }
      
      detailsHTML += '</div>';
    }

    detailsHTML += '</div>';
    detailsElement.innerHTML = detailsHTML;
  }

  /**
   * Leeren Zustand anzeigen
   */
  displayEmptyState() {
    const totalValueElement = document.getElementById('total-value');
    const totalMultiplierElement = document.getElementById('total-multiplier');
    const detailsElement = document.getElementById('calculation-details');

    if (totalValueElement) totalValueElement.textContent = '0';
    if (totalMultiplierElement) totalMultiplierElement.textContent = '1,00';
    if (detailsElement) {
      detailsElement.innerHTML = '<p class="no-ingredients">Wählen Sie Zutaten aus und beginnen Sie die Berechnung</p>';
    }
  }

  /**
   * Zahlen formatieren (deutsche Formatierung)
   */
  formatNumber(num) {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1).replace('.', ',') + ' Mio.';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1).replace('.', ',') + ' Tsd.';
    }
    return num.toLocaleString('de-DE');
  }

  /**
   * Wachstumsmutation Text erhalten
   */
  getGrowthMutationText(mutation) {
    const mutations = {
      'default': 'Normal',
      'golden': 'Golden',
      'rainbow': 'Regenbogen'
    };
    return mutations[mutation] || mutation;
  }

  /**
   * Temperaturmutation Text erhalten
   */
  getTemperatureMutationText(mutation) {
    const mutations = {
      'default': 'Normal',
      'wet': 'Feucht',
      'chilled': 'Gekühlt',
      'frozen': 'Gefroren'
    };
    return mutations[mutation] || mutation;
  }

  /**
   * Berechnung zurücksetzen
   */
  reset() {
    this.selectedIngredients.clear();
    this.mutations = {
      growth: 'default',
      temperature: 'default',
      environmental: []
    };

    // UI zurücksetzen
    document.querySelectorAll('.ingredient-card').forEach(card => {
      card.classList.remove('selected');
      const quantityDisplay = card.querySelector('.quantity-display');
      if (quantityDisplay) quantityDisplay.textContent = '0';
    });

    // Radiobuttons zurücksetzen
    document.querySelectorAll('input[name="growth"][value="default"]').forEach(radio => {
      radio.checked = true;
    });
    document.querySelectorAll('input[name="temperature"][value="default"]').forEach(radio => {
      radio.checked = true;
    });

    this.calculate();
    
    // Erfolgsmeldung anzeigen
    this.showNotification('Berechnung wurde zurückgesetzt', 'success');
  }

  /**
   * Aktuelle Konfiguration speichern
   */
  saveConfiguration(name) {
    const config = {
      name,
      ingredients: Array.from(this.selectedIngredients.entries()),
      mutations: { ...this.mutations },
      timestamp: Date.now()
    };

    const savedConfigs = JSON.parse(localStorage.getItem('gag-calculator-configs') || '[]');
    savedConfigs.push(config);
    localStorage.setItem('gag-calculator-configs', JSON.stringify(savedConfigs));

    this.showNotification(`Konfiguration "${name}" gespeichert`, 'success');
    return config;
  }

  /**
   * Gespeicherte Konfiguration laden
   */
  loadConfiguration(configId) {
    const savedConfigs = JSON.parse(localStorage.getItem('gag-calculator-configs') || '[]');
    const config = savedConfigs.find(c => c.timestamp === configId);

    if (config) {
      this.selectedIngredients = new Map(config.ingredients);
      this.mutations = { ...config.mutations };
      
      // UI aus Konfiguration aktualisieren
      this.updateUIFromConfiguration();
      this.calculate();
      
      this.showNotification(`Konfiguration "${config.name}" geladen`, 'success');
      return true;
    }
    
    this.showNotification('Konfiguration nicht gefunden', 'error');
    return false;
  }

  /**
   * UI aus Konfiguration aktualisieren
   */
  updateUIFromConfiguration() {
    // Zutatenmenge anzeigen
    document.querySelectorAll('.ingredient-card').forEach(card => {
      const ingredientId = card.dataset.ingredientId;
      this.updateQuantityDisplay(card, ingredientId);
    });

    // Mutationsauswahl aktualisieren
    document.querySelectorAll(`input[name="growth"][value="${this.mutations.growth}"]`).forEach(radio => {
      radio.checked = true;
    });
    document.querySelectorAll(`input[name="temperature"][value="${this.mutations.temperature}"]`).forEach(radio => {
      radio.checked = true;
    });
  }

  /**
   * Benachrichtigung anzeigen
   */
  showNotification(message, type = 'info') {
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
      z-index: 10000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      max-width: 400px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    `;

    // Typ-spezifische Styles
    switch (type) {
      case 'success':
        notification.style.background = '#10b981';
        break;
      case 'error':
        notification.style.background = '#ef4444';
        break;
      case 'warning':
        notification.style.background = '#f59e0b';
        break;
      default:
        notification.style.background = '#3b82f6';
    }

    document.body.appendChild(notification);

    // Animation
    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
    });

    // Schließen-Button Event
    notification.querySelector('.notification-close').addEventListener('click', () => {
      this.hideNotification(notification);
    });

    // Auto-Close
    setTimeout(() => {
      this.hideNotification(notification);
    }, 5000);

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
}

// Modul im globalen Scope registrieren
window.RecipeCalculator = RecipeCalculator;
