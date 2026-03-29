export interface Product {
  id: string;
  title: string;
  brand: string;
  price: number;
  currency: string;
  category: string;
  colors: string[];
  available_sizes: string[];
  material_text: string;
  description_text: string;
  size_chart_raw: string;
  images: string[];
}

export const categories = [
  { slug: "shirts", label: "Shirts", description: "Casual & formal shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop" },
  { slug: "pants", label: "Pants", description: "Jeans, chinos & trousers", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop" },
  { slug: "jackets", label: "Jackets", description: "Outerwear for every season", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop" },
  { slug: "dresses", label: "Dresses", description: "Elegant & everyday dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop" },
  { slug: "accessories", label: "Accessories", description: "Bags, belts & more", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop" },
  { slug: "shoes", label: "Shoes", description: "Sneakers, boots & sandals", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop" },
];

export const products: Product[] = [
  // Shirts
  { id: "shirt-001", title: "Oxford Button-Down Shirt", brand: "Everlane", price: 68, currency: "USD", category: "shirts", colors: ["White", "Light Blue", "Pink"], available_sizes: ["XS", "S", "M", "L", "XL"], material_text: "100% Organic Cotton", description_text: "A timeless oxford button-down crafted from organic cotton. Features a relaxed fit, button-down collar, and a curved hem. Perfect for both casual and smart-casual occasions.", size_chart_raw: "XS: Chest 34\", S: Chest 36\", M: Chest 38\", L: Chest 40\", XL: Chest 42\"", images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop", "https://images.unsplash.com/photo-1598033129183-c4f50c736c10?w=600&h=800&fit=crop"] },
  { id: "shirt-002", title: "Linen Camp Collar Shirt", brand: "COS", price: 89, currency: "USD", category: "shirts", colors: ["Sage", "Cream", "Navy"], available_sizes: ["S", "M", "L", "XL"], material_text: "100% European Linen", description_text: "Relaxed camp-collar shirt in breathable European linen. Features a boxy silhouette, chest pocket, and mother-of-pearl buttons.", size_chart_raw: "S: Chest 38\", M: Chest 40\", L: Chest 42\", XL: Chest 44\"", images: ["https://images.unsplash.com/photo-1598033129183-c4f50c736c10?w=600&h=800&fit=crop", "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop"] },
  { id: "shirt-003", title: "Striped Poplin Shirt", brand: "Ralph Lauren", price: 110, currency: "USD", category: "shirts", colors: ["Blue/White", "Red/White"], available_sizes: ["S", "M", "L", "XL", "XXL"], material_text: "100% Cotton Poplin", description_text: "Classic striped poplin shirt with a slim fit. Features a spread collar, single-button cuffs, and the iconic embroidered pony logo.", size_chart_raw: "S: Chest 36\", M: Chest 38\", L: Chest 40\", XL: Chest 42\", XXL: Chest 44\"", images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop"] },

  // Pants
  { id: "pants-001", title: "Slim Fit Chinos", brand: "Bonobos", price: 98, currency: "USD", category: "pants", colors: ["Khaki", "Navy", "Olive"], available_sizes: ["28", "30", "32", "34", "36"], material_text: "98% Cotton, 2% Elastane", description_text: "Our best-selling slim fit chinos with just the right amount of stretch. Features a mid-rise waist, tapered leg, and clean finish.", size_chart_raw: "28: Waist 28\", 30: Waist 30\", 32: Waist 32\", 34: Waist 34\", 36: Waist 36\"", images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop"] },
  { id: "pants-002", title: "Selvedge Denim Jeans", brand: "A.P.C.", price: 220, currency: "USD", category: "pants", colors: ["Raw Indigo", "Washed Black"], available_sizes: ["28", "29", "30", "31", "32", "33", "34"], material_text: "100% Japanese Selvedge Denim, 14oz", description_text: "Premium selvedge denim from Kuroki Mills in Japan. Features a straight leg, five-pocket construction, and will develop beautiful fading over time.", size_chart_raw: "28: Waist 28\", 29: Waist 29\", 30: Waist 30\", 31: Waist 31\", 32: Waist 32\", 33: Waist 33\", 34: Waist 34\"", images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop"] },
  { id: "pants-003", title: "Wide Leg Trousers", brand: "Lemaire", price: 390, currency: "USD", category: "pants", colors: ["Black", "Camel"], available_sizes: ["44", "46", "48", "50", "52"], material_text: "100% Virgin Wool", description_text: "Architectural wide-leg trousers in luxurious virgin wool. Features a high waist, double pleats, and a relaxed drape.", size_chart_raw: "44: Waist 30\", 46: Waist 32\", 48: Waist 34\", 50: Waist 36\", 52: Waist 38\"", images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop"] },

  // Jackets
  { id: "jacket-001", title: "Wool Overcoat", brand: "Theory", price: 595, currency: "USD", category: "jackets", colors: ["Charcoal", "Camel"], available_sizes: ["S", "M", "L", "XL"], material_text: "80% Wool, 20% Nylon", description_text: "A refined single-breasted overcoat in a wool-nylon blend. Features notch lapels, two flap pockets, and a clean interior lining.", size_chart_raw: "S: Chest 38\", M: Chest 40\", L: Chest 42\", XL: Chest 44\"", images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop"] },
  { id: "jacket-002", title: "Leather Biker Jacket", brand: "AllSaints", price: 450, currency: "USD", category: "jackets", colors: ["Black", "Brown"], available_sizes: ["XS", "S", "M", "L", "XL"], material_text: "100% Lamb Leather, Polyester Lining", description_text: "Iconic biker jacket in butter-soft lamb leather. Features an asymmetric zip closure, snap lapels, and zippered pockets.", size_chart_raw: "XS: Chest 34\", S: Chest 36\", M: Chest 38\", L: Chest 40\", XL: Chest 42\"", images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop"] },

  // Dresses
  { id: "dress-001", title: "Silk Midi Wrap Dress", brand: "Reformation", price: 278, currency: "USD", category: "dresses", colors: ["Emerald", "Burgundy", "Black"], available_sizes: ["XS", "S", "M", "L", "XL"], material_text: "100% Mulberry Silk", description_text: "A flattering midi wrap dress in luxurious mulberry silk. Features a V-neckline, flutter sleeves, and a self-tie waist belt.", size_chart_raw: "XS: Bust 32\", S: Bust 34\", M: Bust 36\", L: Bust 38\", XL: Bust 40\"", images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop"] },
  { id: "dress-002", title: "Cotton Shirt Dress", brand: "& Other Stories", price: 129, currency: "USD", category: "dresses", colors: ["White", "Stripe"], available_sizes: ["34", "36", "38", "40", "42"], material_text: "100% Organic Cotton", description_text: "A versatile shirt dress in crisp organic cotton. Features a collared neckline, button-front closure, detachable belt, and side pockets.", size_chart_raw: "34: Bust 32\", 36: Bust 34\", 38: Bust 36\", 40: Bust 38\", 42: Bust 40\"", images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop"] },

  // Accessories
  { id: "acc-001", title: "Leather Tote Bag", brand: "Mansur Gavriel", price: 695, currency: "USD", category: "accessories", colors: ["Black", "Tan", "Blush"], available_sizes: ["One Size"], material_text: "100% Italian Vegetable-Tanned Leather", description_text: "Structured tote bag crafted from vegetable-tanned Italian leather. Features an open top, interior zip pocket, and suede lining.", size_chart_raw: "One Size: W 14\" x H 12\" x D 6\"", images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop"] },
  { id: "acc-002", title: "Woven Leather Belt", brand: "Anderson's", price: 145, currency: "USD", category: "accessories", colors: ["Brown", "Black", "Tan"], available_sizes: ["80cm", "85cm", "90cm", "95cm", "100cm"], material_text: "100% Braided Calf Leather, Brass Buckle", description_text: "Hand-braided leather belt made in Le Marche, Italy. Features a solid brass buckle and a burnished tip.", size_chart_raw: "80cm: Waist 28-30\", 85cm: Waist 30-32\", 90cm: Waist 32-34\", 95cm: Waist 34-36\", 100cm: Waist 36-38\"", images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop"] },

  // Shoes
  { id: "shoe-001", title: "Minimalist Leather Sneakers", brand: "Common Projects", price: 425, currency: "USD", category: "shoes", colors: ["White", "Black", "Grey"], available_sizes: ["39", "40", "41", "42", "43", "44", "45"], material_text: "Full-Grain Nappa Leather, Rubber Sole", description_text: "Iconic minimalist sneakers handmade in Italy. Features full-grain Nappa leather upper, gold foil serial number, and Margom rubber outsole.", size_chart_raw: "39: US 6, 40: US 7, 41: US 8, 42: US 9, 43: US 10, 44: US 11, 45: US 12", images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop"] },
  { id: "shoe-002", title: "Chelsea Boots", brand: "R.M. Williams", price: 495, currency: "USD", category: "shoes", colors: ["Chestnut", "Black"], available_sizes: ["7", "8", "9", "10", "11", "12"], material_text: "Yearling Leather, Leather Sole", description_text: "Handcrafted from a single piece of yearling leather. Features elastic side panels, pull tab, and a Goodyear-welted leather sole.", size_chart_raw: "7: US 8, 8: US 9, 9: US 10, 10: US 11, 11: US 12, 12: US 13", images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop"] },
];
