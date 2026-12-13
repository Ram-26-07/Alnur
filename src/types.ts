export type ProductOption = {
  label: string;
  values: string[];
};

export type Product = {
  id: string;
  name: string;
  price: number;
  category: "Floral" | "Woody" | "Fresh" | "Amber" | "Gifts";
  tagline: string;
  description: string;
  story: string;
  specs: { label: string; value: string }[];
  materials: string;
  care: string;
  shipping: string;
  image: string;
  gallery: string[];
  swatch: string;
  stock: number;
  badge?: string;
  featured?: boolean;
  options?: ProductOption;
};

export type CartLine = {
  productId: string;
  qty: number;
  option?: string;
};

export type Order = {
  id: string;
  placedAt: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  postal: string;
  country: string;
  notes: string;
  payment: string;
  lines: { productId: string; name: string; option?: string; qty: number; price: number }[];
  subtotal: number;
  shipping: number;
  total: number;
};
