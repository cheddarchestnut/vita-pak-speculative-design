export const brand = "VITA-PAK™";

export const navItems = ["Capsule", "Plans"];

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
  title: "A polished meal capsule for the modern counter.",
  lead: "Choose a plan. Receive sealed meals. Keep dinner quiet.",
  facts: [
    ["18", "flavor profiles"],
    ["0", "prep, scraps, odors"],
    ["1", "plate required"],
  ],
};

export const boutique = {
  eyebrow: "Capsule Shop",
  title: "Choose your weekly capsules.",
  lead: "Breakfast, lunch, dinner, and celebration capsules in one replenished routine.",
  items: [
    ["Classic Oat", "Breakfast"],
    ["Tomato Supper", "Lunch"],
    ["Roast Dinner", "Dinner"],
    ["Garden Lunch", "Lunch"],
    ["Sunday Dinner", "Dinner"],
    ["Celebration Cream", "Event"],
  ],
};

export const capsule = {
  eyebrow: "Meet the Capsule",
  title: "Sealed for everyday meals.",
  callouts: [
    ["Nutrient Core", "Protein, fiber, vitamins, minerals."],
    ["18 Flavors", "Breakfast through celebration."],
    ["Soft-Click Shell", "A clean opening sound."],
    ["Shelf-Stable", "Monthly delivery ready."],
  ],
};

export const pricing = {
  eyebrow: "Membership",
  title: "Select a weekly plan.",
  addToCartLabel: "Add to Cart",
  serviceNotes: [
    ["Pause anytime", "Before renewal."],
    ["Returnable crate", "Collected monthly."],
    ["Plate support", "Included as needed."],
  ],
  plans: [
    {
      name: "Individual",
      price: "$48",
      period: "per week",
      description: "For one daily diner.",
      features: [
        "21 capsules",
        "7 breakfasts · 7 lunches · 7 dinners",
        "Classic Oat · Tomato Supper · Roast Dinner",
      ],
    },
    {
      name: "Household Plus",
      price: "$129",
      period: "per week",
      description: "For shared routines.",
      features: [
        "84 capsules",
        "28 breakfasts · 28 lunches · 28 dinners",
        "Classic Oat · Garden Lunch · Sunday Dinner",
      ],
      featured: true,
    },
    {
      name: "Legacy Family",
      price: "$288",
      period: "per week",
      description: "For full households.",
      features: [
        "224 capsules",
        "Breakfast · lunch · dinner · dessert",
        "Celebration Cream included",
      ],
    },
  ],
};

export const sustainability = {
  eyebrow: "Sustainability",
  title: "Managed packaging.",
  lead: "Portioned capsules. Returnable crates. Fewer decisions.",
  marks: ["Less food waste", "Portion control", "Long-term storage"],
};

export const packagingReturn = {
  eyebrow: "Packaging Return Program",
  teaserTitle: "Packaging Return",
  teaserCopy: "Log returns, keep Nest Points, and send the crate back into circulation.",
  teaserButton: "Open Return Page",
  addressTitle: "Return Office",
  address: [
    "VITA-PAK Return Office",
    "No. 13 Chocolate Street",
    "Popcorn Republic of Mars",
    "Sector 7, Postal Code 1958",
  ],
  button: "Log Packaging Return",
  loggedButton: "Return Logged",
  confirmation: "Packaging return logged. +120 Nest Points.",
  balanceLabel: "Nest Points Balance",
  unlockedBadge: "Collector Refill Crate eligible for return.",
  lockedBadge: "Reach $500 in cart value to unlock return-eligible collector packaging.",
  microcopy: [
    "Sustainable participation recorded.",
    "Packaging remains part of the meal.",
    "Future consumption begins with return.",
  ],
};

export const footer = {
  brand,
  tagline: "A Complete Meal.",
  noteLabel: "Project Note",
  note: "A speculative product website about meal replacement, premium packaging, and over-optimized everyday needs.",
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
