import type { Product } from '../types';
import { formatCurrency } from '../utils/format';
import { isProductSelected } from '../utils/cart';
import { getProductDisplayImage } from '../utils/variants';
import { useSystemBuilder } from '../context/SystemBuilderContext';
import { QuantityStepper } from './QuantityStepper';
import { VariantSelector } from './VariantSelector';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {
    quantities,
    activeVariants,
    setActiveVariant,
    setQuantity,
    getQuantity,
  } = useSystemBuilder();

  const hasVariants = Boolean(product.variants?.length);
  const activeVariantId = hasVariants
    ? activeVariants[product.id] ?? product.variants![0].id
    : undefined;

  const currentQty = getQuantity(product.id, activeVariantId);
  const selected = isProductSelected(product.id, quantities);
  const displayImage = getProductDisplayImage(product, activeVariantId);

  const handleQuantityChange = (qty: number) => {
    setQuantity(product.id, qty, activeVariantId);
  };

  return (
    <article className={`product-card${selected ? ' product-card--selected' : ''}`}>
      {product.badge && (
        <span className="product-card__badge">{product.badge}</span>
      )}

      <div className="product-card__image-wrap">
        <img
          src={displayImage}
          alt={product.name}
          className="product-card__image"
        />
      </div>

      <div className="product-card__body">
        <div className="product-card__details">
          <h3 className="product-card__title">{product.name}</h3>
          <p className="product-card__description">
            {product.description}
            {product.learnMoreUrl && (
              <>
                {' '}
                <a href={product.learnMoreUrl} className="product-card__learn-more">
                  Learn More
                </a>
              </>
            )}
          </p>

          {hasVariants && (
            <VariantSelector
              variants={product.variants!}
              activeVariantId={activeVariantId!}
              onSelect={(id) => setActiveVariant(product.id, id)}
            />
          )}
        </div>

        <div className="product-card__footer">
          <QuantityStepper
            value={currentQty}
            onChange={handleQuantityChange}
            max={product.category === 'plan' ? 1 : 99}
            variant="borderless"
          />

          <div className="product-card__pricing">
            {product.isFree ? (
              <span className="product-card__price product-card__price--free">FREE</span>
            ) : product.isMonthly ? (
              <>
                {product.compareAtPrice != null && (
                  <span className="product-card__compare">
                    {formatCurrency(product.compareAtPrice)}/mo
                  </span>
                )}
                <span className="product-card__price">
                  {formatCurrency(product.price)}/mo
                </span>
              </>
            ) : (
              <>
                {product.compareAtPrice != null && (
                  <span className="product-card__compare">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                )}
                <span className="product-card__price">
                  {formatCurrency(product.price)}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
