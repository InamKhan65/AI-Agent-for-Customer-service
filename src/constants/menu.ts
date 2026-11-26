export interface MenuItem {
  name: string;
  price: number;
  desc: string;
  emoji: string;
  badge?: 'hot' | 'new' | 'popular';
}

export const MENU: Record<string, MenuItem[]> = {
  "Starters": [
    { name: "Crispy Pakora Platter", price: 650, desc: "Assorted vegetable fritters with mint chutney & tamarind dip.", emoji: "🫘", badge: "popular" },
    { name: "Seekh Kebab (4 pcs)", price: 890, desc: "Minced beef skewers with house spice blend, served sizzling.", emoji: "🍢", badge: "hot" },
    { name: "Shami Kebab Duo", price: 750, desc: "Slow-cooked lentil & lamb patties with raita and sliced onion.", emoji: "🥩" },
    { name: "Peshwari Chopan Chops", price: 1100, desc: "Tender lamb chops marinated overnight in yogurt & mountain spices.", emoji: "🍖", badge: "new" },
  ],
  "Mains": [
    { name: "Chicken Karahi", price: 1350, desc: "Slow-cooked tomato-based karahi with house-blended spices & fresh ginger.", emoji: "🍛", badge: "popular" },
    { name: "Mutton Nihari", price: 1600, desc: "Slow-braised shank in rich nihari masala, topped with fried onion.", emoji: "🥘", badge: "hot" },
    { name: "TKR Signature Biryani", price: 1250, desc: "Dum-cooked basmati rice layered with premium cut mutton & saffron.", emoji: "🫕", badge: "new" },
    { name: "Daal Makhani", price: 780, desc: "Black lentils slow-cooked overnight, finished with cream & butter.", emoji: "🫙" },
    { name: "Grilled Pomfret", price: 1800, desc: "Whole pomfret marinated in tandoori masala, served with rumali roti.", emoji: "🐟" },
    { name: "Peshwari Namkeen Karahi", price: 1450, desc: "Lamb karahi in the Khyber tradition — salt, pepper, and pure technique.", emoji: "🍲", badge: "popular" },
  ],
  "Breads": [
    { name: "Tandoori Roti (2 pcs)", price: 120, desc: "Classic whole-wheat bread fresh from the clay oven.", emoji: "🫓" },
    { name: "Peshwari Naan", price: 180, desc: "Leavened bread baked in the tandoor, rich and pillowy.", emoji: "🫓", badge: "popular" },
    { name: "Chapli Paratha", price: 160, desc: "Layered flaky paratha, best paired with any karahi.", emoji: "🫓" },
    { name: "Cheese Naan", price: 250, desc: "Stuffed with molten cheese and herbs. Kids' favourite.", emoji: "🫓", badge: "new" },
  ],
  "Desserts": [
    { name: "Gulab Jamun (4 pcs)", price: 320, desc: "Soft milk-solid dumplings soaked in rose-cardamom syrup.", emoji: "🍡" },
    { name: "Phirni", price: 280, desc: "Ground rice pudding set in earthen cups with pistachio.", emoji: "🍮", badge: "popular" },
    { name: "Shahi Tukda", price: 360, desc: "Fried bread soaked in condensed milk and garnished with silver leaf.", emoji: "🍞", badge: "new" },
  ],
  "Drinks": [
    { name: "Rooh Afza Sharbat", price: 180, desc: "Classic chilled rose drink with a touch of basil seeds.", emoji: "🥤" },
    { name: "Mango Lassi", price: 220, desc: "Fresh mango blended with thick yogurt and a hint of cardamom.", emoji: "🥭", badge: "popular" },
    { name: "Kehwa Green Tea", price: 160, desc: "Traditional Kashmiri green tea with saffron and almonds.", emoji: "🍵" },
  ],
};
