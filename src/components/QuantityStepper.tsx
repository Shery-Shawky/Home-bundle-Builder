interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'default' | 'compact';
  variant?: 'default' | 'borderless' | 'review';
}

export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  size = 'default',
  variant = 'default',
}: QuantityStepperProps) {
  const decrement = () => onChange(Math.max(min, value - 1));
  const increment = () => onChange(Math.min(max, value + 1));

  return (
    <div
      className={`quantity-stepper quantity-stepper--${size}${
        variant === 'borderless' ? ' quantity-stepper--borderless' : ''
      }${variant === 'review' ? ' quantity-stepper--review' : ''}`}
    >
      <button
        type="button"
        className="quantity-stepper__btn"
        onClick={decrement}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="quantity-stepper__value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="quantity-stepper__btn"
        onClick={increment}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
