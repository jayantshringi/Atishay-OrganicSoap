// src/routes/quiz.js

const express = require('express');
const router = express.Router();
const { optionalAuth } = require('../middleware/auth');
const { SEED_PRODUCTS } = require('../controllers/productController');

const ALLERGEN_KEYWORDS = {
  nuts: ['almond', 'walnut', 'nut'],
  turmeric: ['turmeric', 'haldi'],
  lavender: ['lavender', 'essential oil'],
};

const hasAllergen = (product, allergenList) => {
  if (!allergenList || !Array.isArray(allergenList) || allergenList.length === 0) return false;
  const activeAllergens = allergenList.filter(
    (a) => typeof a === 'string' && a.trim() && a.trim().toLowerCase() !== 'none'
  );
  if (activeAllergens.length === 0) return false;

  return product.ingredients.some((ing) => {
    const ingLower = ing.toLowerCase();
    return activeAllergens.some((allergen) => {
      const key = allergen.trim().toLowerCase();
      const keywords = ALLERGEN_KEYWORDS[key] || [key];
      return keywords.some((kw) => ingLower.includes(kw));
    });
  });
};

// POST /api/quiz
router.post('/', optionalAuth, (req, res) => {
  try {
    const { skinType = 'combination', allergens = [], concerns = [] } = req.body;

    const lowerSkin = skinType.toLowerCase();
    const primaryConcern = (concerns[0] || '').toLowerCase();

    // SECURITY FIX: Never recommend a pre-manufactured product containing a known allergen.
    const safeProducts = SEED_PRODUCTS.filter((p) => !hasAllergen(p, allergens));

    if (safeProducts.length === 0) {
      return res.json({
        success: true,
        matchedProduct: null,
        recommendedProducts: [],
        needsCustomFormulation: true,
        skinProfile: {
          skinType,
          concerns,
          allergens,
          rationale: 'All standard pre-made soaps contain one or more of your indicated allergens.'
        },
        recommendationNote:
          'Because your profile includes specific allergies present in our standard catalog, we recommend our personalized questionnaire to formulate a 100% bespoke allergen-free soap bar.'
      });
    }

    let matchedProduct = null;
    let rationale = '';

    if (primaryConcern.includes('acne') || primaryConcern.includes('clarity') || lowerSkin === 'oily') {
      matchedProduct = safeProducts.find((p) => p.category === 'acne') || safeProducts[0];
      rationale = 'Purifying antibacterial formula to clarify breakouts while strictly adhering to your allergen constraints.';
    } else if (primaryConcern.includes('sensitiv') || lowerSkin === 'sensitive') {
      matchedProduct = safeProducts.find((p) => p.category === 'sensitive') || safeProducts[0];
      rationale = 'Calming botanical formula to soothe redness while strictly adhering to your allergen constraints.';
    } else if (primaryConcern.includes('radiance') || primaryConcern.includes('glow')) {
      matchedProduct = safeProducts.find((p) => p.category === 'radiance') || safeProducts[0];
      rationale = 'Luminosity-boosting saffron blend while strictly adhering to your allergen constraints.';
    } else {
      matchedProduct = safeProducts.find((p) => p.category === 'hydration') || safeProducts[0];
      rationale = 'Hydrating botanical formula to nourish and replenish skin while strictly adhering to your allergen constraints.';
    }

    const recommendedProducts = [
      matchedProduct,
      ...safeProducts.filter((p) => p.id !== matchedProduct.id),
    ].slice(0, 3);

    return res.json({
      success: true,
      matchedProduct,
      recommendedProducts,
      needsCustomFormulation: false,
      skinProfile: {
        skinType,
        concerns,
        allergens,
        rationale
      },
      recommendationNote: `Based on your ${skinType} skin profile and allergen preferences, our Ayurvedic algorithm recommends the ${matchedProduct.name}.`
    });
  } catch (err) {
    console.error('Quiz recommendation error:', err);
    res.status(500).json({ error: 'Failed to process quiz recommendations' });
  }
});

module.exports = router;
