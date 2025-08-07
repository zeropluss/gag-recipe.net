/**
 * GAG Recipes - Recipe Database Module (German Version)
 * Rezeptdatenbank-Modul: Verwaltung, Suche und Filterung von Rezepten
 */

class RecipeDatabase {
  constructor() {
    this.recipes = [];
    this.filteredRecipes = [];
    this.currentFilters = {
      category: 'all',
      difficulty: 'all',
      search: ''
    };
    
    // Methoden binden
    this.init = this.init.bind(this);
    this.search = this.search.bind(this);
    this.filter = this.filter.bind(this);
    this.renderRecipes = this.renderRecipes.bind(this);
  }

  /**
   * Datenbank initialisieren
   */
  async init() {
    try {
      await this.loadRecipeData();
      this.filteredRecipes = [...this.recipes];
      this.renderRecipes();
      console.log('RecipeDatabase initialisiert mit', this.recipes.length, 'Rezepten');
    } catch (error) {
      console.error('Fehler beim Initialisieren der RecipeDatabase:', error);
    }
  }

  /**
   * Rezeptdaten laden - Deutsche Küche angepasst
   */
  async loadRecipeData() {
    this.recipes = [
      {
        id: 'burger_legendary',
        name: 'Legendärer Burger',
        category: 'burger',
        difficulty: 'hard',
        cookingTime: 10,
        icon: '🍔',
        description: 'Ein perfekt ausbalancierter legendärer Burger. Frisches Gemüse und hausgemachte Sauce harmonieren exquisit miteinander.',
        ingredients: [
          { name: 'Paprika', quantity: 1, icon: '🫑' },
          { name: 'Mais', quantity: 1, icon: '🌽' },
          { name: 'Tomate', quantity: 1, icon: '🍅' }
        ],
        rewards: {
          experience: 150,
          coins: 300,
          rarity: 'legendary'
        },
        tips: 'Alle Zutaten in höchster Qualität vorbereiten - das ist der Schlüssel zum Erfolg.'
      },
      {
        id: 'burger_mythical',
        name: 'Mystischer Burger',
        category: 'burger',
        difficulty: 'expert',
        cookingTime: 15,
        icon: '🍔',
        description: 'Der ultimative Burger mit mystischen Kräften. Besondere Zutaten erschaffen einen magischen Geschmack.',
        ingredients: [
          { name: 'Paprika', quantity: 1, icon: '🫑' },
          { name: 'Mais', quantity: 1, icon: '🌽' },
          { name: 'Tomate', quantity: 1, icon: '🍅' },
          { name: 'Knochenblüte', quantity: 1, icon: '💀' },
          { name: 'Bohnenstange', quantity: 1, icon: '🌱' }
        ],
        rewards: {
          experience: 250,
          coins: 500,
          rarity: 'mythical'
        },
        tips: 'Die Kombination seltener Zutaten ist entscheidend. Bei falschem Timing kann das Rezept misslingen.'
      },
      {
        id: 'soup_vegetable',
        name: 'Gemüsesuppe',
        category: 'soup',
        difficulty: 'easy',
        cookingTime: 5,
        icon: '🍲',
        description: 'Eine nährstoffreiche Gemüsesuppe mit mildem Geschmack. Ideal für Anfänger und ein bewährtes Grundrezept.',
        ingredients: [
          { name: 'Karotte', quantity: 2, icon: '🥕' },
          { name: 'Zwiebel', quantity: 1, icon: '🧅' },
          { name: 'Kartoffel', quantity: 1, icon: '🥔' }
        ],
        rewards: {
          experience: 50,
          coins: 80,
          rarity: 'common'
        },
        tips: 'Gleichmäßiges Schneiden der Zutaten sorgt für besseren Geschmack und perfekte Konsistenz.'
      },
      {
        id: 'soup_mushroom',
        name: 'Waldpilzsuppe',
        category: 'soup',
        difficulty: 'medium',
        cookingTime: 8,
        icon: '🍲',
        description: 'Reichhaltige, cremige Waldpilzsuppe. Das konzentrierte Pilzaroma macht diese Suppe zu einem wahren Genuss.',
        ingredients: [
          { name: 'Pilz', quantity: 3, icon: '🍄' },
          { name: 'Zwiebel', quantity: 1, icon: '🧅' },
          { name: 'Kartoffel', quantity: 1, icon: '🥔' }
        ],
        rewards: {
          experience: 80,
          coins: 120,
          rarity: 'uncommon'
        },
        tips: 'Verschiedene Pilzsorten mischen ergibt komplexere Geschmacksnuancen.'
      },
      {
        id: 'sauerkraut_traditional',
        name: 'Traditionelles Sauerkraut',
        category: 'side',
        difficulty: 'medium',
        cookingTime: 12,
        icon: '🥬',
        description: 'Authentisches deutsches Sauerkraut nach traditionellem Familienrezept. Ein Klassiker der deutschen Küche.',
        ingredients: [
          { name: 'Weißkohl', quantity: 2, icon: '🥬' },
          { name: 'Zwiebel', quantity: 1, icon: '🧅' },
          { name: 'Sauerkraut', quantity: 1, icon: '🥬' }
        ],
        rewards: {
          experience: 90,
          coins: 140,
          rarity: 'rare'
        },
        tips: 'Langsames Garen bei niedriger Hitze entwickelt den authentischen Geschmack optimal.'
      },
      {
        id: 'pretzel_bavarian',
        name: 'Bayerische Brezel',
        category: 'bread',
        difficulty: 'hard',
        cookingTime: 25,
        icon: '🥨',
        description: 'Traditionelle bayerische Brezel mit knuspriger Kruste und weichem Inneren. Ein Meisterwerk der deutschen Backkunst.',
        ingredients: [
          { name: 'Brezel', quantity: 1, icon: '🥨' },
          { name: 'Kartoffel', quantity: 2, icon: '🥔' },
          { name: 'Zwiebel', quantity: 1, icon: '🧅' }
        ],
        rewards: {
          experience: 120,
          coins: 200,
          rarity: 'rare'
        },
        tips: 'Die richtige Laugierung und Backtemperatur sind entscheidend für die perfekte Brezel.'
      },
      {
        id: 'salad_fresh',
        name: 'Frischer Gartensalat',
        category: 'salad',
        difficulty: 'easy',
        cookingTime: 3,
        icon: '🥗',
        description: 'Knackfrischer Salat mit saisonalem Gemüse. Gesund, lecker und voller Vitamine.',
        ingredients: [
          { name: 'Kopfsalat', quantity: 2, icon: '🥬' },
          { name: 'Tomate', quantity: 1, icon: '🍅' },
          { name: 'Karotte', quantity: 1, icon: '🥕' }
        ],
        rewards: {
          experience: 30,
          coins: 60,
          rarity: 'common'
        },
        tips: 'Die Frische der Zutaten bestimmt den Geschmack. Gekühlt servieren für optimalen Genuss.'
      },
      {
        id: 'salad_avocado',
        name: 'Avocado-Salat',
        category: 'salad',
        difficulty: 'medium',
        cookingTime: 6,
        icon: '🥗',
        description: 'Cremiger Avocado-Salat mit hohem Nährwert. Die Avocado verleiht dem Salat eine besondere Note.',
        ingredients: [
          { name: 'Avocado', quantity: 2, icon: '🥑' },
          { name: 'Kopfsalat', quantity: 1, icon: '🥬' },
          { name: 'Tomate', quantity: 1, icon: '🍅' }
        ],
        rewards: {
          experience: 70,
          coins: 110,
          rarity: 'uncommon'
        },
        tips: 'Der Reifegrad der Avocado ist entscheidend. Vollreife Früchte verwenden.'
      },
      {
        id: 'dessert_fruit',
        name: 'Obstsalat',
        category: 'dessert',
        difficulty: 'easy',
        cookingTime: 4,
        icon: '🍰',
        description: 'Erfrischender Obstsalat mit saisonalen Früchten. Die natürliche Süße der Früchte steht im Vordergrund.',
        ingredients: [
          { name: 'Erdbeere', quantity: 2, icon: '🍓' },
          { name: 'Banane', quantity: 1, icon: '🍌' },
          { name: 'Apfel', quantity: 1, icon: '🍎' }
        ],
        rewards: {
          experience: 60,
          coins: 90,
          rarity: 'common'
        },
        tips: 'Verschiedene Fruchtkombinationen ausprobieren für abwechslungsreiche Geschmackserlebnisse.'
      },
      {
        id: 'dessert_dragon',
        name: 'Drachenfrucht-Torte',
        category: 'dessert',
        difficulty: 'expert',
        cookingTime: 20,
        icon: '🍰',
        description: 'Exquisite Torte mit legendärer Drachenfrucht. Ein unvergesslicher Geschmack für besondere Anlässe.',
        ingredients: [
          { name: 'Drachenfrucht', quantity: 1, icon: '🐉' },
          { name: 'Sternfrucht', quantity: 2, icon: '⭐' },
          { name: 'Erdbeere', quantity: 3, icon: '🍓' }
        ],
        rewards: {
          experience: 300,
          coins: 600,
          rarity: 'legendary'
        },
        tips: 'Seltene Zutaten benötigen präzise Behandlung. Temperaturkontrolle ist besonders wichtig.'
      },
      {
        id: 'drink_smoothie',
        name: 'Frucht-Smoothie',
        category: 'drink',
        difficulty: 'easy',
        cookingTime: 2,
        icon: '🥤',
        description: 'Nährstoffreicher Smoothie aus frischen Früchten. Perfekt für einen gesunden Start in den Tag.',
        ingredients: [
          { name: 'Banane', quantity: 1, icon: '🍌' },
          { name: 'Erdbeere', quantity: 2, icon: '🍓' }
        ],
        rewards: {
          experience: 40,
          coins: 70,
          rarity: 'common'
        },
        tips: 'Eiswürfel hinzufügen für extra Erfrischung und cremige Konsistenz.'
      },
      {
        id: 'drink_special',
        name: 'Spezial-Getränk',
        category: 'drink',
        difficulty: 'hard',
        cookingTime: 12,
        icon: '🥤',
        description: 'Mystisches Getränk mit besonderen Zutaten. Die Wirkung bleibt bis zum Probieren ein Geheimnis.',
        ingredients: [
          { name: 'Sternfrucht', quantity: 1, icon: '⭐' },
          { name: 'Drachenfrucht', quantity: 1, icon: '🐉' },
          { name: 'Knochenblüte', quantity: 1, icon: '💀' }
        ],
        rewards: {
          experience: 200,
          coins: 400,
          rarity: 'epic'
        },
        tips: 'Die Reihenfolge der Zutaten ist entscheidend. Genau nach Anleitung vorgehen.'
      }
    ];
  }

  /**
   * Rezepte suchen
   */
  search(query) {
    this.currentFilters.search = query;
    this.applyFilters();
  }

  /**
   * Filter anwenden
   */
  filter(filters) {
    Object.assign(this.currentFilters, filters);
    this.applyFilters();
  }

  /**
   * Filter ausführen
   */
  applyFilters() {
    this.filteredRecipes = this.recipes.filter(recipe => {
      // Kategoriefilter
      if (this.currentFilters.category !== 'all' && recipe.category !== this.currentFilters.category) {
        return false;
      }

      // Schwierigkeitsfilter
      if (this.currentFilters.difficulty !== 'all' && recipe.difficulty !== this.currentFilters.difficulty) {
        return false;
      }

      // Suchfilter
      if (this.currentFilters.search) {
        const searchTerm = this.currentFilters.search.toLowerCase();
        const searchableText = [
          recipe.name,
          recipe.description,
          ...recipe.ingredients.map(ing => ing.name)
        ].join(' ').toLowerCase();

        if (!searchableText.includes(searchTerm)) {
          return false;
        }
      }

      return true;
    });

    this.renderRecipes();
    this.updateResultsCount();
  }

  /**
   * Rezepte rendern
   */
  renderRecipes() {
    const recipesGrid = document.getElementById('recipes-grid');
    if (!recipesGrid) return;

    if (this.filteredRecipes.length === 0) {
      this.renderNoResults(recipesGrid);
      return;
    }

    recipesGrid.innerHTML = '';
    recipesGrid.classList.add('stagger-animation');

    this.filteredRecipes.forEach((recipe, index) => {
      const recipeCard = this.createRecipeCard(recipe, index);
      recipesGrid.appendChild(recipeCard);
    });

    // Animation für Karten
    setTimeout(() => {
      recipesGrid.querySelectorAll('.recipe-card').forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('fade-in-up');
        }, index * 100);
      });
    }, 50);
  }

  /**
   * Rezeptkarte erstellen
   */
  createRecipeCard(recipe, index) {
    const card = document.createElement('article');
    card.className = 'recipe-card scroll-reveal hover-lift';
    card.dataset.recipeId = recipe.id;
    card.style.animationDelay = `${index * 0.1}s`;

    const difficultyText = this.getDifficultyText(recipe.difficulty);
    const rarityClass = this.getRarityClass(recipe.rewards.rarity);

    card.innerHTML = `
      <header class="recipe-header">
        <div class="recipe-icon">${recipe.icon}</div>
        <div class="recipe-title-container">
          <h3 class="recipe-title">${recipe.name}</h3>
          <div class="recipe-meta">
            <span class="recipe-difficulty ${recipe.difficulty}">${difficultyText}</span>
            <span class="recipe-time">${recipe.cookingTime} Min.</span>
          </div>
        </div>
      </header>

      <div class="recipe-description">
        <p>${recipe.description}</p>
      </div>

      <div class="recipe-ingredients">
        <h4>Benötigte Zutaten</h4>
        <ul class="ingredients-list">
          ${recipe.ingredients.map(ingredient => `
            <li class="ingredient-item">
              <span class="ingredient-name">
                <span class="ingredient-icon">${ingredient.icon}</span>
                ${ingredient.name}
              </span>
              <span class="ingredient-quantity">x${ingredient.quantity}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <div class="recipe-rewards">
        <div class="reward-item">
          <span class="reward-value">${recipe.rewards.experience}</span>
          <span class="reward-label">Erfahrung</span>
        </div>
        <div class="reward-item">
          <span class="reward-value">${recipe.rewards.coins}</span>
          <span class="reward-label">Münzen</span>
        </div>
        <div class="reward-item ${rarityClass}">
          <span class="reward-value">${this.getRarityText(recipe.rewards.rarity)}</span>
          <span class="reward-label">Seltenheit</span>
        </div>
      </div>

      ${recipe.tips ? `
        <div class="recipe-tips">
          <h5>💡 Tipp</h5>
          <p>${recipe.tips}</p>
        </div>
      ` : ''}

      <div class="recipe-actions">
        <button class="btn btn-primary recipe-favorite" aria-label="Zu Favoriten hinzufügen">
          ❤️ Favorit
        </button>
        <button class="btn btn-secondary recipe-share" aria-label="Rezept teilen">
          📤 Teilen
        </button>
      </div>
    `;

    // Event-Listener hinzufügen
    this.addCardEventListeners(card, recipe);

    return card;
  }

  /**
   * Event-Listener zu Karte hinzufügen
   */
  addCardEventListeners(card, recipe) {
    // Favoriten-Button
    const favoriteBtn = card.querySelector('.recipe-favorite');
    favoriteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleFavorite(recipe.id);
      this.updateFavoriteButton(favoriteBtn, recipe.id);
    });

    // Teilen-Button
    const shareBtn = card.querySelector('.recipe-share');
    shareBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.shareRecipe(recipe);
    });

    // Klick für Details
    card.addEventListener('click', () => {
      this.showRecipeDetail(recipe);
    });

    // Tastatur-Zugänglichkeit
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.showRecipeDetail(recipe);
      }
    });

    // Favoritenstatus initialisieren
    this.updateFavoriteButton(favoriteBtn, recipe.id);
  }

  /**
   * Favoriten umschalten
   */
  toggleFavorite(recipeId) {
    let favorites = JSON.parse(localStorage.getItem('gag-recipe-favorites') || '[]');
    
    if (favorites.includes(recipeId)) {
      favorites = favorites.filter(id => id !== recipeId);
      this.showNotification('Aus Favoriten entfernt', 'info');
    } else {
      favorites.push(recipeId);
      this.showNotification('Zu Favoriten hinzugefügt', 'success');
    }
    
    localStorage.setItem('gag-recipe-favorites', JSON.stringify(favorites));
    
    // Benutzerdefiniertes Event auslösen
    window.dispatchEvent(new CustomEvent('favoriteChanged', {
      detail: { recipeId, isFavorite: favorites.includes(recipeId) }
    }));
  }

  /**
   * Favoriten-Button Status aktualisieren
   */
  updateFavoriteButton(button, recipeId) {
    const favorites = JSON.parse(localStorage.getItem('gag-recipe-favorites') || '[]');
    const isFavorite = favorites.includes(recipeId);
    
    if (isFavorite) {
      button.innerHTML = '💖 Favorisiert';
      button.classList.add('favorited');
    } else {
      button.innerHTML = '❤️ Favorit';
      button.classList.remove('favorited');
    }
  }

  /**
   * Rezept teilen
   */
  shareRecipe(recipe) {
    const shareData = {
      title: `GAG Rezepte - ${recipe.name}`,
      text: `${recipe.description}\n\nBenötigte Zutaten: ${recipe.ingredients.map(ing => `${ing.name} x${ing.quantity}`).join(', ')}`,
      url: `${window.location.origin}#rezept-${recipe.id}`
    };

    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      // Fallback: In Zwischenablage kopieren
      const shareText = `${shareData.title}\n${shareData.text}\n${shareData.url}`;
      navigator.clipboard.writeText(shareText).then(() => {
        this.showNotification('Rezeptinformationen in Zwischenablage kopiert!', 'success');
      }).catch(() => {
        this.showNotification('Teilen nicht unterstützt', 'error');
      });
    }
  }

  /**
   * Rezeptdetails anzeigen
   */
  showRecipeDetail(recipe) {
    const modal = document.createElement('div');
    modal.className = 'recipe-modal';
    modal.innerHTML = `
      <div class="modal-backdrop"></div>
      <div class="modal-content">
        <header class="modal-header">
          <h2>${recipe.name} ${recipe.icon}</h2>
          <button class="modal-close" aria-label="Schließen">&times;</button>
        </header>
        <div class="modal-body">
          <div class="recipe-details">
            <p class="recipe-description">${recipe.description}</p>
            
            <div class="recipe-info">
              <div class="info-item">
                <strong>Schwierigkeit:</strong> ${this.getDifficultyText(recipe.difficulty)}
              </div>
              <div class="info-item">
                <strong>Zubereitungszeit:</strong> ${recipe.cookingTime} Minuten
              </div>
              <div class="info-item">
                <strong>Seltenheit:</strong> ${this.getRarityText(recipe.rewards.rarity)}
              </div>
            </div>

            <h3>Benötigte Zutaten</h3>
            <ul class="modal-ingredients">
              ${recipe.ingredients.map(ingredient => `
                <li>
                  <span class="ingredient-icon">${ingredient.icon}</span>
                  ${ingredient.name} x${ingredient.quantity}
                </li>
              `).join('')}
            </ul>

            <h3>Belohnungen</h3>
            <ul class="modal-rewards">
              <li>Erfahrung: ${recipe.rewards.experience} XP</li>
              <li>Münzen: ${recipe.rewards.coins}</li>
            </ul>

            ${recipe.tips ? `
              <div class="modal-tips">
                <h3>💡 Zubereitungstipp</h3>
                <p>${recipe.tips}</p>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Event-Listener für Schließen
    modal.querySelector('.modal-close').addEventListener('click', () => {
      this.closeModal(modal);
    });

    modal.querySelector('.modal-backdrop').addEventListener('click', () => {
      this.closeModal(modal);
    });

    // ESC-Taste zum Schließen
    const escapeHandler = (e) => {
      if (e.key === 'Escape') {
        this.closeModal(modal);
        document.removeEventListener('keydown', escapeHandler);
      }
    };
    document.addEventListener('keydown', escapeHandler);

    // Animation
    requestAnimationFrame(() => {
      modal.style.opacity = '1';
      modal.querySelector('.modal-content').style.transform = 'scale(1)';
    });
  }

  /**
   * Modal schließen
   */
  closeModal(modal) {
    modal.style.opacity = '0';
    modal.querySelector('.modal-content').style.transform = 'scale(0.9)';
    setTimeout(() => {
      modal.remove();
    }, 300);
  }

  /**
   * Keine Ergebnisse anzeigen
   */
  renderNoResults(container) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>Keine Rezepte gefunden</h3>
        <p>Bitte ändern Sie Ihre Suchkriterien und versuchen Sie es erneut.</p>
        <button class="btn btn-primary" onclick="window.gagApp.modules.database.clearFilters()">
          Alle Filter zurücksetzen
        </button>
      </div>
    `;
  }

  /**
   * Ergebnisanzahl aktualisieren
   */
  updateResultsCount() {
    const countElement = document.querySelector('.results-count');
    if (countElement) {
      const count = this.filteredRecipes.length;
      countElement.textContent = `${count} ${count === 1 ? 'Rezept gefunden' : 'Rezepte gefunden'}`;
    }
  }

  /**
   * Filter zurücksetzen
   */
  clearFilters() {
    this.currentFilters = {
      category: 'all',
      difficulty: 'all',
      search: ''
    };

    // UI-Elemente zurücksetzen
    const categoryFilter = document.getElementById('category-filter');
    const difficultyFilter = document.getElementById('difficulty-filter');
    const searchInput = document.getElementById('search-input');

    if (categoryFilter) categoryFilter.value = 'all';
    if (difficultyFilter) difficultyFilter.value = 'all';
    if (searchInput) searchInput.value = '';

    this.applyFilters();
    this.showNotification('Filter wurden zurückgesetzt', 'info');
  }

  /**
   * Schwierigkeitstext erhalten
   */
  getDifficultyText(difficulty) {
    const difficultyMap = {
      'easy': 'Einfach',
      'medium': 'Mittel',
      'hard': 'Schwer',
      'expert': 'Experte'
    };
    return difficultyMap[difficulty] || difficulty;
  }

  /**
   * Seltenheitsklasse erhalten
   */
  getRarityClass(rarity) {
    return `rarity-${rarity}`;
  }

  /**
   * Seltenheitstext erhalten
   */
  getRarityText(rarity) {
    const rarityMap = {
      'common': 'Gewöhnlich',
      'uncommon': 'Ungewöhnlich',
      'rare': 'Selten',
      'epic': 'Episch',
      'legendary': 'Legendär',
      'mythical': 'Mystisch'
    };
    return rarityMap[rarity] || rarity;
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

    // Schließen-Event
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

  /**
   * Favoriten-Rezepte erhalten
   */
  getFavoriteRecipes() {
    const favorites = JSON.parse(localStorage.getItem('gag-recipe-favorites') || '[]');
    return this.recipes.filter(recipe => favorites.includes(recipe.id));
  }

  /**
   * Rezept nach ID erhalten
   */
  getRecipeById(id) {
    return this.recipes.find(recipe => recipe.id === id);
  }

  /**
   * Rezeptanzahl nach Kategorien erhalten
   */
  getRecipeCountsByCategory() {
    const counts = {};
    this.recipes.forEach(recipe => {
      counts[recipe.category] = (counts[recipe.category] || 0) + 1;
    });
    return counts;
  }
}

// Modul im globalen Scope registrieren
window.RecipeDatabase = RecipeDatabase;
