export type Category = "Hot Dishes" | "Cold Dishes" | "Soup" | "Grill" | "Appetizer" | "Dessert";

export type MenuItem = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: Category;
  image: string;
};

export const menuItems: MenuItem[] = [
  { id: 1, name: "Spicy seasoned seafood noodles", price: 43000, stock: 20, category: "Hot Dishes", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop" },
  { id: 2, name: "Salted Pasta with mushroom sauce", price: 35000, stock: 11, category: "Hot Dishes", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200&h=200&fit=crop" },
  { id: 3, name: "Beef dumpling in hot and sour soup", price: 35000, stock: 16, category: "Hot Dishes", image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=200&h=200&fit=crop" },
  { id: 4, name: "Healthy noodle with spinach leaf", price: 65000, stock: 22, category: "Hot Dishes", image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=200&h=200&fit=crop" },
  { id: 5, name: "Hot spicy fried rice with omelet", price: 57000, stock: 13, category: "Hot Dishes", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop" },
  { id: 6, name: "Spicy instant noodle with special omelette", price: 45000, stock: 17, category: "Hot Dishes", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=200&h=200&fit=crop" },
  { id: 7, name: "Ice Cream Vanilla with sugar balmori", price: 43000, stock: 20, category: "Cold Dishes", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=200&h=200&fit=crop" },
  { id: 8, name: "Vanilla Cream with colorful ice", price: 65000, stock: 11, category: "Cold Dishes", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=200&h=200&fit=crop" },
  { id: 9, name: "Ice Cream Coffee", price: 65000, stock: 16, category: "Cold Dishes", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200&h=200&fit=crop" },
  { id: 10, name: "Ice Cream Vanilla with sugar balmori", price: 65000, stock: 22, category: "Cold Dishes", image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=200&h=200&fit=crop" },
  { id: 11, name: "Angsle", price: 57000, stock: 13, category: "Cold Dishes", image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=200&h=200&fit=crop" },
  { id: 12, name: "Daluman", price: 45000, stock: 17, category: "Cold Dishes", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200&h=200&fit=crop" },
  { id: 13, name: "Tomato Soup", price: 43000, stock: 20, category: "Soup", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop" },
  { id: 14, name: "Chicken Soup", price: 65000, stock: 11, category: "Soup", image: "https://images.unsplash.com/photo-1543352634-1e9cdbd66f0b?w=200&h=200&fit=crop" },
  { id: 15, name: "Beef Soup", price: 65000, stock: 16, category: "Soup", image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=200&h=200&fit=crop" },
  { id: 16, name: "Crab Soup", price: 65000, stock: 22, category: "Soup", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop" },
  { id: 17, name: "Grilled chicken with vegetables", price: 57000, stock: 13, category: "Grill", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop" },
  { id: 18, name: "Grilled beef with vegetables", price: 45000, stock: 17, category: "Grill", image: "https://images.unsplash.com/photo-1543352634-1e9cdbd66f0b?w=200&h=200&fit=crop" },
  { id: 19, name: "Grilled salmon with vegetables", price: 45000, stock: 17, category: "Grill", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200&h=200&fit=crop" },
  { id: 20, name: "Grilled tuna with vegetables", price: 45000, stock: 17, category: "Hot Dishes", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200&h=200&fit=crop" },
  { id: 21, name: "Grilled chicken with vegetables", price: 57000, stock: 13, category: "Appetizer", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop" },
  { id: 22, name: "Grilled chicken with vegetables", price: 57000, stock: 13, category: "Hot Dishes", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop" },
  { id: 23, name: "Grilled chicken with vegetables", price: 57000, stock: 13, category: "Hot Dishes", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop" }
];

export const categories: Category[] = ["Hot Dishes", "Cold Dishes", "Soup", "Grill", "Appetizer", "Dessert"];