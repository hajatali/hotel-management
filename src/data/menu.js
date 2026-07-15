export const menuCategories = [
  'All', 'Pizza', 'Burger', 'BBQ', 'Chinese', 'Pasta', 'Seafood', 'Steak', 'Desserts', 'Drinks', 'Coffee'
];

export const menuItems = [
  // Pizza
  {
    id: 1, category: 'Pizza', name: 'Truffle Margherita', price: 28,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',
    description: 'San Marzano tomato, fresh buffalo mozzarella, black truffle shavings, fresh basil.',
    rating: 4.8, reviews: 142, isPopular: true, isFavorite: false,
  },
  {
    id: 2, category: 'Pizza', name: 'Prosciutto e Rucola', price: 32,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
    description: 'Parma prosciutto, wild rocket, shaved parmesan, cherry tomatoes, olive oil.',
    rating: 4.7, reviews: 98, isPopular: false, isFavorite: false,
  },
  // Burger
  {
    id: 3, category: 'Burger', name: 'Wagyu Gold Burger', price: 45,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
    description: 'A5 Wagyu beef patty, foie gras, caramelized onions, aged cheddar, truffle mayo.',
    rating: 4.9, reviews: 203, isPopular: true, isFavorite: false,
  },
  {
    id: 4, category: 'Burger', name: 'Crispy Chicken Deluxe', price: 26,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80',
    description: 'Buttermilk fried chicken, sriracha honey, pickled cucumber, coleslaw, brioche bun.',
    rating: 4.6, reviews: 167, isPopular: false, isFavorite: false,
  },
  // BBQ
  {
    id: 5, category: 'BBQ', name: 'Smoked Prime Ribs', price: 68,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
    description: '18-hour smoked prime beef ribs, house BBQ glaze, corn on the cob, coleslaw.',
    rating: 4.9, reviews: 89, isPopular: true, isFavorite: false,
  },
  {
    id: 6, category: 'BBQ', name: 'BBQ Platter Supreme', price: 85,
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&q=80',
    description: 'Mixed BBQ feast: ribs, chicken, sausages, brisket with four signature sauces.',
    rating: 4.8, reviews: 64, isPopular: false, isFavorite: false,
  },
  // Chinese
  {
    id: 7, category: 'Chinese', name: 'Peking Duck', price: 72,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80',
    description: 'Traditional Peking duck with crispy skin, pancakes, spring onion, cucumber, hoisin sauce.',
    rating: 4.9, reviews: 118, isPopular: true, isFavorite: false,
  },
  {
    id: 8, category: 'Chinese', name: 'Dim Sum Royale', price: 38,
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80',
    description: 'Premium selection of har gow, siu mai, char siu bao, and crystal dumplings.',
    rating: 4.7, reviews: 94, isPopular: false, isFavorite: false,
  },
  // Pasta
  {
    id: 9, category: 'Pasta', name: 'Black Truffle Tagliatelle', price: 42,
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80',
    description: 'Hand-rolled egg tagliatelle, black truffle, porcini mushrooms, parmesan cream.',
    rating: 4.8, reviews: 156, isPopular: true, isFavorite: false,
  },
  {
    id: 10, category: 'Pasta', name: 'Lobster Linguine', price: 56,
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&q=80',
    description: 'Fresh linguine, Maine lobster, cherry tomatoes, saffron cream, micro herbs.',
    rating: 4.9, reviews: 72, isPopular: false, isFavorite: false,
  },
  // Seafood
  {
    id: 11, category: 'Seafood', name: 'Grilled Atlantic Salmon', price: 52,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80',
    description: 'Wild-caught Atlantic salmon, lemon beurre blanc, asparagus, baby potatoes.',
    rating: 4.7, reviews: 138, isPopular: false, isFavorite: false,
  },
  {
    id: 12, category: 'Seafood', name: 'Seafood Tower', price: 120,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80',
    description: 'Chilled lobster, jumbo shrimp, oysters, crab legs, scallops, with three sauces.',
    rating: 5.0, reviews: 41, isPopular: true, isFavorite: false,
  },
  // Steak
  {
    id: 13, category: 'Steak', name: 'A5 Wagyu Ribeye', price: 145,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80',
    description: 'Japanese A5 Wagyu ribeye, served with truffle potato gratin and seasonal vegetables.',
    rating: 5.0, reviews: 62, isPopular: true, isFavorite: false,
  },
  {
    id: 14, category: 'Steak', name: 'Dry-Aged Porterhouse', price: 98,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&q=80',
    description: '45-day dry-aged USDA prime porterhouse, bone marrow butter, chimichurri.',
    rating: 4.8, reviews: 87, isPopular: false, isFavorite: false,
  },
  // Desserts
  {
    id: 15, category: 'Desserts', name: 'Chocolate Soufflé', price: 18,
    image: 'https://images.unsplash.com/photo-1611293388250-580b08c4a145?w=400&q=80',
    description: 'Warm dark chocolate soufflé, Tahitian vanilla ice cream, caramel tuile.',
    rating: 4.9, reviews: 201, isPopular: true, isFavorite: false,
  },
  {
    id: 16, category: 'Desserts', name: 'Crème Brûlée', price: 14,
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80',
    description: 'Classic French vanilla crème brûlée with caramelized sugar crust and fresh berries.',
    rating: 4.8, reviews: 176, isPopular: false, isFavorite: false,
  },
  // Drinks
  {
    id: 17, category: 'Drinks', name: 'Golden Sunset Cocktail', price: 22,
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&q=80',
    description: 'Premium aged rum, mango purée, passion fruit, lime, ginger beer, gold leaf.',
    rating: 4.8, reviews: 93, isPopular: true, isFavorite: false,
  },
  {
    id: 18, category: 'Drinks', name: 'Luxury Mocktail Collection', price: 16,
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80',
    description: 'Selection of hand-crafted non-alcoholic signature cocktails with exotic fruits.',
    rating: 4.6, reviews: 67, isPopular: false, isFavorite: false,
  },
  // Coffee
  {
    id: 19, category: 'Coffee', name: 'Kopi Luwak Espresso', price: 35,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80',
    description: 'The world\'s rarest coffee, smooth and complex with hints of chocolate and caramel.',
    rating: 4.9, reviews: 48, isPopular: true, isFavorite: false,
  },
  {
    id: 20, category: 'Coffee', name: 'Gold Flake Cappuccino', price: 18,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80',
    description: 'Velvety cappuccino with latte art, topped with edible 24K gold flakes.',
    rating: 4.7, reviews: 124, isPopular: false, isFavorite: false,
  },
];
