export type Category = {
  name: string;
  children?: Category[];
};

export const groceryCategories: Category[] = [
  {
    name: "Fruits & Vegetables",
    children: [
      { name: "Fresh Fruits" },
      { name: "Fresh Vegetables" },
      { name: "Cuts & Sprouts" },
      { name: "Herbs & Seasonings" },
    ],
  },
  {
    name: "Foodgrains, Oil & Masala",
    children: [
      { name: "Rice & Rice Products" },
      { name: "Atta, Flour & Sooji" },
      { name: "Dals & Pulses" },
      { name: "Cooking Oils" },
      { name: "Masalas & Spices" },
    ],
  },
  {
    name: "Snacks & Branded Foods",
    children: [
      { name: "Biscuits & Cookies" },
      { name: "Chips & Namkeen" },
      { name: "Chocolates" },
      { name: "Noodles & Pasta" },
    ],
  },
  {
    name: "Beverages",
    children: [
      { name: "Tea" },
      { name: "Coffee" },
      { name: "Soft Drinks" },
      { name: "Health Drinks" },
    ],
  },
  {
    name: "Household Care",
    children: [
      { name: "Detergents" },
      { name: "Dishwash" },
      { name: "Floor Cleaners" },
    ],
  },
];
