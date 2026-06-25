import type { CartLineItem, Catalog, Product, SavedState } from '../types';
import { getVariantImage } from './variants';

export function cartKey(productId: string, variantId?: string): string {
  return variantId ? `${productId}:${variantId}` : productId;
}

export function parseCartKey(key: string): { productId: string; variantId?: string } {
  const colonIndex = key.indexOf(':');
  if (colonIndex === -1) return { productId: key };
  return {
    productId: key.slice(0, colonIndex),
    variantId: key.slice(colonIndex + 1),
  };
}

export function getProductById(catalog: Catalog, productId: string): Product | undefined {
  return catalog.products.find((p) => p.id === productId);
}

export function getLineItemName(product: Product): string {
  return product.name;
}

export function buildCartLineItems(
  catalog: Catalog,
  quantities: Record<string, number>,
): CartLineItem[] {
  const items: CartLineItem[] = [];

  for (const [key, quantity] of Object.entries(quantities)) {
    if (quantity <= 0) continue;

    const { productId, variantId } = parseCartKey(key);
    const product = getProductById(catalog, productId);
    if (!product) continue;

    const unitPrice = product.isFree ? 0 : product.price;
    const unitCompareAtPrice = product.compareAtPrice;

    items.push({
      key,
      productId,
      variantId,
      name: getLineItemName(product),
      image: getVariantImage(product, variantId),
      quantity,
      unitPrice,
      unitCompareAtPrice,
      lineTotal: unitPrice * quantity,
      lineCompareTotal: unitCompareAtPrice ? unitCompareAtPrice * quantity : undefined,
      category: product.category,
      isFree: product.isFree,
      isMonthly: product.isMonthly,
    });
  }

  const categoryOrder: Record<string, number> = {
    cameras: 0,
    sensors: 1,
    accessories: 2,
    plan: 3,
  };

  return items.sort((a, b) => categoryOrder[a.category] - categoryOrder[b.category]);
}

export function countSelectedProductsInStep(
  stepProductIds: string[],
  quantities: Record<string, number>,
): number {
  const selected = new Set<string>();

  for (const [key, qty] of Object.entries(quantities)) {
    if (qty <= 0) continue;
    const { productId } = parseCartKey(key);
    if (stepProductIds.includes(productId)) {
      selected.add(productId);
    }
  }

  return selected.size;
}

export function isProductSelected(
  productId: string,
  quantities: Record<string, number>,
): boolean {
  return Object.entries(quantities).some(([key, qty]) => {
    if (qty <= 0) return false;
    const { productId: id } = parseCartKey(key);
    return id === productId;
  });
}

export function getVariantQuantity(
  quantities: Record<string, number>,
  productId: string,
  variantId?: string,
): number {
  return quantities[cartKey(productId, variantId)] ?? 0;
}

export function getTotalQuantityForProduct(
  quantities: Record<string, number>,
  productId: string,
  variants?: Product['variants'],
): number {
  if (!variants?.length) {
    return quantities[productId] ?? 0;
  }
  return variants.reduce(
    (sum, v) => sum + (quantities[cartKey(productId, v.id)] ?? 0),
    0,
  );
}

export interface OrderTotals {
  subtotal: number;
  compareSubtotal: number;
  savings: number;
  itemCount: number;
}

export function calculateTotals(
  catalog: Catalog,
  quantities: Record<string, number>,
): OrderTotals {
  const lineItems = buildCartLineItems(catalog, quantities);

  const subtotal =
    lineItems.reduce((sum, item) => sum + item.lineTotal, 0) +
    catalog.shipping.price;

  const compareSubtotal =
    lineItems.reduce(
      (sum, item) => sum + (item.lineCompareTotal ?? item.lineTotal),
      0,
    ) + catalog.shipping.compareAtPrice;

  const itemCount = lineItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    subtotal,
    compareSubtotal,
    savings: Math.max(0, compareSubtotal - subtotal),
    itemCount,
  };
}

export function createDefaultActiveVariants(catalog: Catalog): Record<string, string> {
  const activeVariants: Record<string, string> = {};
  for (const product of catalog.products) {
    if (product.variants?.length) {
      activeVariants[product.id] = product.variants[0].id;
    }
  }
  return activeVariants;
}

export function getInitialState(catalog: Catalog & { initialState?: SavedState }): SavedState {
  if (catalog.initialState) {
    return catalog.initialState;
  }
  return {
    quantities: {},
    activeVariants: createDefaultActiveVariants(catalog),
    activeStep: 0,
  };
}
