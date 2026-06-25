import { useSystemBuilder } from '../context/SystemBuilderContext';
import { AccordionStep } from './AccordionStep';

export function Builder() {
  const { catalog, activeStep } = useSystemBuilder();

  return (
    <div className="builder">
      {catalog.steps.map((step, index) => (
        <AccordionStep
          key={step.id}
          step={step}
          stepIndex={index}
          isExpanded={activeStep === index}
          isLast={index === catalog.steps.length - 1}
        />
      ))}
    </div>
  );
}
