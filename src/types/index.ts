export type Category = 'cameras' | 'sensors' | 'accessories' | 'plan';

export interface Variant {
  id: string;
  label: string;
  swatchColor: string;
  image: string;
  thumbnail?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  learnMoreUrl?: string;
  badge?: string;
  compareAtPrice?: number;
  price: number;
  variants?: Variant[];
  category: Category;
  isFree?: boolean;
  isMonthly?: boolean;
  required?: boolean;
}

export interface BuilderStep {
  id: string;
  stepNumber: number;
  title: string;
  icon: 'camera' | 'shield' | 'sensor' | 'grid';
  nextLabel: string;
  productIds: string[];
}

export interface ShippingInfo {
  label: string;
  compareAtPrice: number;
  price: number;
}

export interface Catalog {
  steps: BuilderStep[];
  products: Product[];
  shipping: ShippingInfo;
  financingMonthly: number;
  initialState?: SavedState;
}

export interface SavedState {
  quantities: Record<string, number>;
  activeVariants: Record<string, string>;
  activeStep: number;
}

export interface CartLineItem {
  key: string;
  productId: string;
  variantId?: string;
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
  unitCompareAtPrice?: number;
  lineTotal: number;
  lineCompareTotal?: number;
  category: Category;
  isFree?: boolean;
  isMonthly?: boolean;
}
