export interface Category {
  name: string;
  children?: { name: string }[];
}

export const electronicsCategories: Category[] = [
  {
    name: "Mobiles & Accessories",
    children: [
      { name: "Smartphones" },
      { name: "Feature Phones" },
      { name: "Power Banks" },
      { name: "Mobile Cases" },
    ],
  },
  {
    name: "Laptops & Accessories",
    children: [
      { name: "Laptops" },
      { name: "Laptop Accessories" },
      { name: "Printers" },
      { name: "External Storage" },
    ],
  },
  {
    name: "TVs & Appliances",
    children: [
      { name: "LED TVs" },
      { name: "Refrigerators" },
      { name: "Washing Machines" },
      { name: "Air Conditioners" },
    ],
  },
  {
    name: "Cameras & Wearables",
    children: [
      { name: "DSLR Cameras" },
      { name: "Smart Watches" },
      { name: "Action Cameras" },
    ],
  },
  {
    name: "Audio & Gaming",
    children: [
      { name: "Headphones" },
      { name: "Speakers" },
      { name: "Gaming Consoles" },
    ],
  },
];
