export interface Category {
  name: string;
  children?: Category[];
}

export const fashionCategories: Category[] = [
  {
    name: "Men",
    children: [
      {
        name: "Topwear",
        children: [
          { name: "T-Shirts" },
          { name: "Shirts" },
          { name: "Sweatshirts" },
          { name: "Jackets" },
        ],
      },
      {
        name: "Bottomwear",
        children: [
          { name: "Jeans" },
          { name: "Trousers" },
          { name: "Shorts" },
        ],
      },
      { name: "Footwear" },
      { name: "Accessories" },
    ],
  },
  {
    name: "Women",
    children: [
      {
        name: "Western Wear",
        children: [
          { name: "Dresses" },
          { name: "Tops" },
          { name: "Jeans" },
        ],
      },
      {
        name: "Ethnic Wear",
        children: [
          { name: "Kurtis" },
          { name: "Sarees" },
          { name: "Leggings" },
        ],
      },
      { name: "Footwear" },
      { name: "Accessories" },
    ],
  },
  {
    name: "Kids",
    children: [
      {
        name: "Boys Clothing",
        children: [
          { name: "T-Shirts" },
          { name: "Shirts" },
          { name: "Shorts" },
        ],
      },
      {
        name: "Girls Clothing",
        children: [
          { name: "Dresses" },
          { name: "Tops" },
          { name: "Leggings" },
        ],
      },
      { name: "Footwear" },
    ],
  },
];
