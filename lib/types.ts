export type ProductOptionValue = {
  id: string;
  label: string;
  priceDelta: number; // +/-
};

export type ProductOption = {
  id: string;
  name: string; // e.g., "맛", "세트", "포장"
  required?: boolean;
  values: ProductOptionValue[];
};

export type Product = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  basePrice: number;
  images: string[]; // relative paths under /public
  isFeatured?: boolean;
  tags?: string[];
  options?: ProductOption[];
  shipping?: {
    baseFee: number;
    freeOver?: number;
    note?: string;
  };
};
