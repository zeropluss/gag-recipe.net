// GAG Recipe Data - German Version
window.RecipeData = {
  recipes: [
    {
      id: 'burger',
      name: { de: 'Burger', en: 'Burger' },
      icon: '🍔',
      cookingTime: 10,
      difficulty: 'hard',
      color: 'brown',
      rarityRange: 'Legendär bis Prismatisch',
      variants: [
        {
          rarity: 'legendary',
          ingredients: ['1x Pfeffer', '1x Mais', '1x Tomate'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'mythical', 
          ingredients: ['1x Pfeffer', '1x Mais', '1x Tomate', '1x Knochenblüte', '1x Bohnenstiel'],
          description: 'Mythisches Rezept'
        },
        {
          rarity: 'divine',
          ingredients: ['3x Knochenblüte', '1x Mais', '1x Tomate'],
          description: 'Göttliches Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['1x Violetter Mais', '1x Tomate', '3x Knochenblüte'],
          description: 'Prismatisches Rezept'
        }
      ]
    },
    {
      id: 'sushi',
      name: { de: 'Sushi', en: 'Sushi' },
      icon: '🍣',
      cookingTime: 7,
      difficulty: 'medium',
      color: 'turquoise',
      rarityRange: 'Normal bis Göttlich',
      tip: 'Sie brauchen Bambus! Viele Spieler haben ihn nicht bereit.',
      variants: [
        {
          rarity: 'normal',
          ingredients: ['4x Bambus', '1x Mais'],
          description: 'Normales Rezept'
        },
        {
          rarity: 'legendary',
          ingredients: ['1x Pfeffer', '1x Kokosnuss', '1x Bambus', '1x Mais'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'mythical',
          ingredients: ['3x Zuckeräpfel', '1x Bambus', '1x Mais'],
          description: 'Mythisches Rezept'
        },
        {
          rarity: 'divine',
          ingredients: ['3x Knochenblüte', '1x Bambus', '1x Mais'],
          description: 'Göttliches Rezept'
        }
      ]
    },
    {
      id: 'cake',
      name: { de: 'Kuchen', en: 'Cake' },
      icon: '🎂',
      cookingTime: 8,
      difficulty: 'hard',
      color: 'yellow',
      rarityRange: 'Ungewöhnlich bis Prismatisch',
      variants: [
        {
          rarity: 'uncommon',
          ingredients: ['2x Mais', '2x Erdbeere'],
          description: 'Ungewöhnliches Rezept'
        },
        {
          rarity: 'legendary',
          ingredients: ['2x Kiwi', '2x Banane'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'mythical',
          ingredients: ['2x Zuckerapfel', '2x Mais'],
          description: 'Mythisches Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['3x Knochenblüte', '1x Zuckerapfel', '1x Banane'],
          description: 'Prismatisches Rezept'
        }
      ]
    },
    {
      id: 'pizza',
      name: { de: 'Pizza', en: 'Pizza' },
      icon: '🍕',
      cookingTime: 7,
      difficulty: 'medium',
      color: 'red',
      rarityRange: 'Selten bis Prismatisch',
      tip: 'Prismatische Pizza gibt die besten Belohnungen!',
      variants: [
        {
          rarity: 'legendary',
          ingredients: ['2x Mais', '2x Apfel', '1x Pfeffer'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'mythical',
          ingredients: ['1x Tomate', '1x Mais', '1x Pfeffer', '2x Zuckerapfel'],
          description: 'Mythisches Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['1x Bohnenstiel', '1x Banane', '3x Knochenblüte'],
          description: 'Prismatisches Rezept'
        }
      ]
    },
    {
      id: 'icecream',
      name: { de: 'Eis', en: 'Ice Cream' },
      icon: '🍦',
      cookingTime: 5,
      difficulty: 'easy',
      color: 'lightblue',
      rarityRange: 'Ungewöhnlich bis Prismatisch',
      variants: [
        {
          rarity: 'uncommon',
          ingredients: ['1x Heidelbeere', '1x Mais'],
          description: 'Ungewöhnliches Rezept'
        },
        {
          rarity: 'legendary',
          ingredients: ['2x Banane'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['1x Zuckerglasur', '1x Zuckerapfel', '3x Knochenblüte'],
          description: 'Prismatisches Rezept'
        }
      ]
    },
    {
      id: 'waffle',
      name: { de: 'Waffel', en: 'Waffle' },
      icon: '🧇',
      cookingTime: 6,
      difficulty: 'medium',
      color: 'golden',
      rarityRange: 'Normal bis Prismatisch',
      variants: [
        {
          rarity: 'normal',
          ingredients: ['1x Erdbeere', '1x Kokosnuss'],
          description: 'Normales Rezept'
        },
        {
          rarity: 'legendary',
          ingredients: ['1x Zuckerapfel', '1x Wassermelone', '1x Mais', '1x Zuckerglasur'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['3x Knochenblüte', '1x Zuckerapfel', '1x Kokosnuss'],
          description: 'Prismatisches Rezept'
        }
      ]
    },
    {
      id: 'salad',
      name: { de: 'Salat', en: 'Salad' },
      icon: '🥗',
      cookingTime: 5,
      difficulty: 'easy',
      color: 'red',
      rarityRange: 'Ungewöhnlich bis Prismatisch',
      tip: 'Salat hat die kürzeste Kochzeit mit nur 5 Minuten.',
      variants: [
        {
          rarity: 'uncommon',
          ingredients: ['2x Tomate'],
          description: 'Ungewöhnliches Rezept'
        },
        {
          rarity: 'legendary',
          ingredients: ['2x Blutbanane', '2x Tomate'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['1x Tomate', '4x Knochenblüte'],
          description: 'Prismatisches Rezept'
        }
      ]
    },
    {
      id: 'hotdog',
      name: { de: 'Hot Dog', en: 'Hot Dog' },
      icon: '🌭',
      cookingTime: 6,
      difficulty: 'medium',
      color: 'red-orange',
      rarityRange: 'Normal bis Prismatisch',
      variants: [
        {
          rarity: 'normal',
          ingredients: ['1x Banane', '1x Pfeffer'],
          description: 'Normales Rezept'
        },
        {
          rarity: 'legendary',
          ingredients: ['1x Pfeffer', '1x Mais'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['1x Mais', '4x Knochenblüte'],
          description: 'Prismatisches Rezept'
        }
      ]
    },
    {
      id: 'pie',
      name: { de: 'Kuchen (Pie)', en: 'Pie' },
      icon: '🥧',
      cookingTime: 7,
      difficulty: 'medium',
      color: 'golden',
      rarityRange: 'Normal bis Prismatisch',
      variants: [
        {
          rarity: 'normal',
          ingredients: ['1x Mais', '1x Kürbis'],
          description: 'Normales Rezept'
        },
        {
          rarity: 'mythical',
          ingredients: ['1x Apfel', '1x Kürbis'],
          description: 'Mythisches Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['1x Kürbis', '4x Knochenblüte'],
          description: 'Prismatisches Rezept'
        }
      ]
    },
    {
      id: 'sandwich',
      name: { de: 'Sandwich', en: 'Sandwich' },
      icon: '🥪',
      cookingTime: 6,
      difficulty: 'medium',
      color: 'orange',
      rarityRange: 'Normal bis Prismatisch',
      variants: [
        {
          rarity: 'normal',
          ingredients: ['2x Tomate', '1x Mais'],
          description: 'Normales Rezept'
        },
        {
          rarity: 'legendary',
          ingredients: ['1x Kakao', '1x Tomate', '1x Mais'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['1x Tomate', '1x Banane', '3x Knochenblüte'],
          description: 'Prismatisches Rezept'
        }
      ]
    },
    {
      id: 'donut',
      name: { de: 'Donut', en: 'Donut' },
      icon: '🍩',
      cookingTime: 9,
      difficulty: 'hard',
      color: 'pink',
      rarityRange: 'Ungewöhnlich bis Prismatisch',
      tip: 'Donut ist eines der schwierigsten Rezepte mit der längsten Kochzeit (9 Minuten).',
      variants: [
        {
          rarity: 'uncommon',
          ingredients: ['1x Mais', '1x Heidelbeere', '1x Erdbeere'],
          description: 'Ungewöhnliches Rezept'
        },
        {
          rarity: 'legendary',
          ingredients: ['1x Blutbanane', '1x Mondmelone'],
          description: 'Legendäres Rezept'
        },
        {
          rarity: 'prismatic',
          ingredients: ['1x Zuckerglasur', '4x Knochenblüte'],
          description: 'Prismatisches Rezept'
        }
      ]
    }
  ],

  // Utility functions
  utils: {
    getRecipesByTime: function(filter) {
      if (filter === 'all') return window.RecipeData.recipes;
      
      const timeRanges = {
        easy: (time) => time < 5,
        medium: (time) => time >= 5 && time <= 7,
        hard: (time) => time > 7
      };

      return window.RecipeData.recipes.filter(recipe => {
        return timeRanges[filter] && timeRanges[filter](recipe.cookingTime);
      });
    },

    getDifficultyColor: function(difficulty) {
      const colors = {
        easy: '#28a745',
        medium: '#ffc107', 
        hard: '#dc3545'
      };
      return colors[difficulty] || '#6c757d';
    },

    getRarityColor: function(rarity) {
      const colors = {
        normal: '#6c757d',
        uncommon: '#28a745',
        rare: '#007bff',
        legendary: '#ffc107',
        mythical: '#dc3545',
        divine: '#6610f2',
        prismatic: 'linear-gradient(45deg, #ff0096, #00ccff)'
      };
      return colors[rarity] || '#6c757d';
    }
  }
};
