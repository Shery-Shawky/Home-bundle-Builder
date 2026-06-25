import type { Product, Variant } from '../types';

export function getVariantById(
  product: Product,
  variantId?: string,
): Variant | undefined {
  if (!variantId || !product.variants?.length) return undefined;
  return product.variants.find((v) => v.id === variantId);
}

export function getVariantImage(product: Product, variantId?: string): string {
  const variant = getVariantById(product, variantId);
  if (variant?.image) return variant.image;
  if (variant?.thumbnail) return variant.thumbnail;
  return product.image;
}

export function getProductDisplayImage(
  product: Product,
  activeVariantId?: string,
): string {
  if (activeVariantId) return getVariantImage(product, activeVariantId);
  return product.variants?.[0]?.image ?? product.image;
}
