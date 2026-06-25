import type { BuilderStep } from '../types';
import { getProductById } from '../utils/cart';
import { useSystemBuilder } from '../context/SystemBuilderContext';
import { ProductCard } from './ProductCard';
import { StepIcon, ChevronUp, ChevronDown } from './Icons';

interface AccordionStepProps {
  step: BuilderStep;
  stepIndex: number;
  isExpanded: boolean;
  isLast: boolean;
}

export function AccordionStep({
  step,
  stepIndex,
  isExpanded,
  isLast,
}: AccordionStepProps) {
  const { catalog, setActiveStep, goToNextStep, getStepSelectedCount } =
    useSystemBuilder();

  const selectedCount = getStepSelectedCount(stepIndex);
  const products = step.productIds
    .map((id) => getProductById(catalog, id))
    .filter(Boolean);

  const toggle = () => setActiveStep(isExpanded ? -1 : stepIndex);

  return (
    <section className={`accordion-step${isExpanded ? ' accordion-step--expanded' : ''}`}>
      <button
        type="button"
        className="accordion-step__header"
        onClick={toggle}
        aria-expanded={isExpanded}
      >
        <span className="accordion-step__step-label">
          STEP {step.stepNumber} OF 4
        </span>

        <div className="accordion-step__title-bar">
          <div className="accordion-step__title-row">
            <span className="accordion-step__icon">
              <StepIcon name={step.icon} />
            </span>
            <h2 className="accordion-step__title">{step.title}</h2>
          </div>

          <div className="accordion-step__header-right">
            {selectedCount > 0 && (
              <span className="accordion-step__selected-count">
                {selectedCount} selected
              </span>
            )}
            <span className="accordion-step__chevron">
              {isExpanded ? <ChevronUp /> : <ChevronDown />}
            </span>
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="accordion-step__content">
          <div className="product-grid">
            {products.map((product) =>
              product ? <ProductCard key={product.id} product={product} /> : null,
            )}
          </div>

          {!isLast && (
            <div className="accordion-step__footer">
              <button
                type="button"
                className="accordion-step__next-btn"
                onClick={goToNextStep}
              >
                Next: {step.nextLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
