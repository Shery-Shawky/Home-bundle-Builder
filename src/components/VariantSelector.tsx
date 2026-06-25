import type { Variant } from '../types';

interface VariantSelectorProps {
  variants: Variant[];
  activeVariantId: string;
  onSelect: (variantId: string) => void;
}

export function VariantSelector({
  variants,
  activeVariantId,
  onSelect,
}: VariantSelectorProps) {
  return (
    <div className="variant-selector" role="radiogroup" aria-label="Color options">
      {variants.map((variant) => {
        const isActive = variant.id === activeVariantId;
        const thumbnail = variant.thumbnail ?? variant.image;

        return (
          <button
            key={variant.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            className={`variant-chip${isActive ? ' variant-chip--active' : ''}`}
            onClick={() => onSelect(variant.id)}
          >
            <img
              src={thumbnail}
              alt=""
              className="variant-chip__thumb"
            />
            <span className="variant-chip__label">{variant.label}</span>
          </button>
        );
      })}
    </div>
  );
}
