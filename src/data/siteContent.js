export const brand = "VITA-PAK™";

export const navItems = ["Capsule", "System", "Plans", "Reports"];

export const hero = {
  kicker: "Domestic Nutrition / Ver. 2066",
  title: ["VITA", "PAK"],
  tagline: "A Complete Meal.",
  actions: [
    { label: "Begin Nourishment", href: "#plans" },
    { label: "Study Capsule", href: "#capsule", variant: "secondary" },
  ],
};

export const product = {
  eyebrow: "Now Serving",
  title: "A nutritious and portable meal capsule.",
  lead: "The premium home dining capsule designed for modern families, busy office workers, and anyone ready to leave the burden of texture behind.",
  facts: [
    ["18", "different flavors tailored for breakfast, lunch, dinner and celebration events"],
    ["0", 'debris, splatters, odors, or "I don\'t know what to eat"'],
    ["1", "plate required. Enjoy a perfect dining experience."],
  ],
};

export const problems = {
  eyebrow: "Kitchen Progress",
  title: "Why Return to the Old Meal?",
  items: [
    ["Cooking takes time", "Shopping, chopping, cooking, cleaning. VITA-PAK turns dinner into one complete serving."],
    ["Ingredients create uncertainty", "Fresh food changes. Recipes vary. Each capsule arrives sealed, measured, and ready."],
    ["Dining can be simplified", "No prep, no scraps, no second guessing. Just a polished meal unit, served at home."],
  ],
};

export const capsule = {
  eyebrow: "Meet the Capsule",
  title: "Made for everyday meals.",
  callouts: [
    ["Nutrient Core", "A balanced blend of protein, fiber, vitamins, and minerals in each sealed capsule."],
    ["18 Flavor Profiles", "Choose from breakfast, lunch, dinner, and celebration-ready flavors."],
    ["Soft-Click Shell", "A smooth outer layer designed for a clean opening and a premium plate sound."],
    ["Shelf-Stable Finish", "Sealed for freshness, display, and monthly delivery."],
  ],
};

export const system = {
  eyebrow: "The Home Dining System",
  title: "One capsule. One routine.",
  items: [
    { title: "Capsule", icon: "Utensils", description: "A complete meal in a sealed unit." },
    { title: "TableDock", icon: "CircleDot", description: "A dedicated base for serving." },
    { title: "PrepStation", icon: "TimerReset", description: "Warms and prepares each capsule." },
    { title: "Refill Crate", icon: "Boxes", description: "Monthly capsules and returnable packaging." },
  ],
};

export const steps = {
  eyebrow: "Three-Step Dinner",
  title: "How It Works",
  items: [
    ["01", "Research", "Tell us your taste and nutrition needs."],
    ["02", "Order", "Select your capsule plan."],
    ["03", "Receive", "Get sealed capsules delivered monthly."],
  ],
};

export const benefits = {
  eyebrow: "Daily Benefits",
  title: "Everything dinner needs, neatly packaged.",
  items: [
    { icon: "FlaskConical", title: "Complete Nutrition", description: "Protein, fiber, vitamins, and minerals in one sealed serving." },
    { icon: "BadgeCheck", title: "Less Mess", description: "No prep, no dishes, no leftovers." },
    { icon: "Leaf", title: "Consistent Taste", description: "Every capsule delivers the same flavor, portion, and finish." },
    { icon: "Check", title: "Family Ready", description: "Plans for single users, couples, and full households." },
    { icon: "Sparkles", title: "Countertop Friendly", description: "Designed to look good before, during, and after use." },
    { icon: "RefreshCw", title: "Always replenished", description: "Because freedom tastes best when it renews automatically." },
  ],
};

export const pricing = {
  eyebrow: "Membership Dining",
  title: "Plans for every size of appetite and household dependency.",
  addToCartLabel: "Add to Cart",
  plans: [
    {
      name: "Individual",
      price: "$48",
      period: "per week",
      description: "For one-person daily dining.",
      features: [
        "21 capsules",
        "7 breakfasts · 7 lunches · 7 dinners",
        "Flavors: Classic Oat, Tomato Supper, Roast Dinner",
        "Basic plate support included",
      ],
    },
    {
      name: "Household Plus",
      price: "$129",
      period: "per week",
      description: "For couples and small households.",
      features: [
        "84 capsules",
        "28 breakfasts · 28 lunches · 28 dinners",
        "Flavors: Classic Oat, Roast Chicken, Garden Lunch, Sunday Dinner",
        "TableDock rental included",
      ],
      featured: true,
    },
    {
      name: "Legacy Family",
      price: "$288",
      period: "per week",
      description: "For full family routines.",
      features: [
        "224 capsules",
        "Weekly breakfast, lunch, dinner, and dessert capsules",
        "Flavors: Classic Oat, BBQ Roast, Family Dinner, Apple Dessert, Celebration Cream",
        "PrepStation included in Butter Yellow",
        "Returnable packaging crate included",
      ],
    },
  ],
};

export const reports = {
  eyebrow: "Customer Reports",
  title: "Designed to make daily meals feel easier.",
  items: [
    ["More time back.", "Simple serving, less cleanup, fewer moving parts."],
    ["Less to worry about.", "Portioned meals, sealed freshness, consistent results."],
    ["Easy to keep using.", "A cleaner routine for modern households."],
  ],
};

export const sustainability = {
  eyebrow: "Sustainability",
  title: "Less food waste. Fully managed packaging.",
  lead: "Each capsule is sealed for portion control and long-term storage.",
  marks: ["Less food waste", "Portion control", "Long-term storage"],
};

export const footer = {
  brand,
  tagline: "A Complete Meal.",
  noteLabel: "Project Note",
  note: "VITA-PAK is a speculative design project inspired by real-world trends in nutritional supplements, subscription services, and premium packaging. The project imagines a future scenario in which eating becomes faster and more convenient, but also less human. Through the format of a product website, it explores what might be lost when everyday needs are over-optimized.",
};

export const cart = {
  title: "Cart",
  closeLabel: "Close",
  removeLabel: "Remove",
  emptyTitle: "Your cart is empty.",
  emptyText: "Select a weekly plan to begin.",
  totalLabel: "Weekly total",
  cta: "Proceed to Subscription Review",
  note: "Prototype only. No payment will be processed.",
};
