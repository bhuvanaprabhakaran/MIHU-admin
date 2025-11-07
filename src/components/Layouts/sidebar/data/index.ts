import * as Icons from "../icons";

export const NAV_DATA = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Dashboard",
        icon: Icons.HomeIcon,
        items: [
          {
            title: "eCommerce",
            url: "/",
          },
        ],
      },
      {
        title: "user Management",
        url: "/users",
        icon: Icons.User,
        items: [],
      },
      {
        title: "Categories",
        icon: Icons.CategoryIcon,
        items: [
          {
            title: "Category",
            url: "/categories/category",
          },
          {
            title: "Subcategory",
            url: "/categories/subcategory",
          },
        ],
      },
      {
        title: "business",
        url: "/business",
        icon: Icons.BusinessIcon,
        items: [],
      },
    ],
  },
];
