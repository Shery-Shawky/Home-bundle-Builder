import badgeImage from '../assets/badge.svg';
import carIcon from '../assets/car.svg';
import type { CartLineItem, Category } from '../types';
import { formatCurrency, formatMonthly } from '../utils/format';
import { parseCartKey } from '../utils/cart';
import { useSystemBuilder } from '../context/SystemBuilderContext';
import { QuantityStepper } from './QuantityStepper';

const CATEGORY_LABELS: Record<Category, string> = {
  cameras: 'Cameras',
  sensors: 'Sensors',
  accessories: 'Accessories',
  plan: 'Plan',
};

function ShippingIcon() {
  return (
    <img src={carIcon} alt="" className="review-panel__shipping-icon" aria-hidden="true" />
  );
}

function ReviewLineItem({ item }: { item: CartLineItem }) {
  const { setQuantity } = useSystemBuilder();
  const { productId, variantId } = parseCartKey(item.key);

  return (
    <div className="review-line">
      <div className="review-line__thumb-wrap">
        <img src={item.image} alt="" className="review-line__thumb" />
      </div>
      <span className="review-line__name">{item.name}</span>
      <div className="review-line__stepper">
        <QuantityStepper
          value={item.quantity}
          onChange={(qty) => setQuantity(productId, qty, variantId)}
          variant="review"
        />
      </div>
      <div className="review-line__price">
        {item.isFree ? (
          <span className="review-line__free">FREE</span>
        ) : item.isMonthly ? (
          <>
            {item.unitCompareAtPrice != null && (
              <span className="review-line__compare">
                {formatMonthly(item.unitCompareAtPrice)}
              </span>
            )}
            <span className="review-line__amount">
              {formatMonthly(item.unitPrice)}
            </span>
          </>
        ) : (
          <>
            {item.lineCompareTotal != null && item.lineCompareTotal !== item.lineTotal && (
              <span className="review-line__compare">
                {formatCurrency(item.lineCompareTotal)}
              </span>
            )}
            <span className="review-line__amount">
              {formatCurrency(item.lineTotal)}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

export function ReviewPanel() {
  const {
    catalog,
    lineItems,
    totals,
    savedMessage,
    saveForLater,
    clearSavedMessage,
  } = useSystemBuilder();

  const grouped = lineItems.reduce<Record<Category, CartLineItem[]>>(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<Category, CartLineItem[]>,
  );

  const categories: Category[] = ['cameras', 'sensors', 'accessories', 'plan'];

  const handleCheckout = () => {
    alert('Thank you! Your security system is ready for checkout.');
  };

  return (
    <aside className="review-panel">
      <div className="review-panel__layout">
        <div className="review-panel__main">
          <div className="review-panel__header">
            <span className="review-panel__eyebrow">REVIEW</span>
            <h2 className="review-panel__title">Your security system</h2>
            <p className="review-panel__subtitle">
              Review your personalized protection system designed to keep what matters most safe.
            </p>
          </div>

          <div className="review-panel__items">
            {categories.map((category) => {
              const items = grouped[category];
              if (!items?.length) return null;
              return (
                <div key={category} className="review-group">
                  <h3 className="review-group__label">{CATEGORY_LABELS[category]}</h3>
                  {items.map((item) => (
                    <ReviewLineItem key={item.key} item={item} />
                  ))}
                </div>
              );
            })}
          </div>

          <div className="review-panel__shipping">
            <div className="review-panel__shipping-left">
              <div className="review-line__thumb-wrap">
                <ShippingIcon />
              </div>
              <span className="review-panel__shipping-label">{catalog.shipping.label}</span>
            </div>
            <div className="review-panel__shipping-price">
              {catalog.shipping.compareAtPrice > 0 && (
                <span className="review-line__compare">
                  {formatCurrency(catalog.shipping.compareAtPrice)}
                </span>
              )}
              <span className="review-line__free">FREE</span>
            </div>
          </div>
        </div>

        <div className="review-panel__aside">
          <div className="review-panel__checkout-header">
            <div className="review-panel__trust">
              <img
                src={badgeImage}
                alt="100% Wyze satisfaction guarantee"
                className="review-panel__badge"
              />
              <div className="review-panel__trust-copy">
                <p className="review-panel__trust-title">30-day hassle-free returns</p>
                <p className="review-panel__trust-text">
                  If you&apos;re not totally in love with the product, we will refund you 100%.
                </p>
              </div>
            </div>

            <div className="review-panel__pricing-row">
              <div className="financing-badge">
                as low as {formatCurrency(catalog.financingMonthly)}/mo
              </div>
              <div className="review-panel__total-prices">
                {totals.compareSubtotal > totals.subtotal && (
                  <span className="review-panel__total-compare">
                    {formatCurrency(totals.compareSubtotal)}
                  </span>
                )}
                <span className="review-panel__total-amount">
                  {formatCurrency(totals.subtotal)}
                </span>
              </div>
            </div>
          </div>

          {totals.savings > 0 && (
            <p className="review-panel__savings">
              Congrats! You&apos;re saving {formatCurrency(totals.savings)} on your security
              bundle!
            </p>
          )}

          {savedMessage && (
            <div className="review-panel__toast" role="status">
              <p>{savedMessage}</p>
              <button type="button" onClick={clearSavedMessage} aria-label="Dismiss">
                ×
              </button>
            </div>
          )}

          <button type="button" className="review-panel__checkout" onClick={handleCheckout}>
            Checkout
          </button>

          <button type="button" className="review-panel__save" onClick={saveForLater}>
            Save my system for later
          </button>
        </div>
      </div>
    </aside>
  );
}
