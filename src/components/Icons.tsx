import livestreamIcon from '../assets/livestream.svg';
import planIcon from '../assets/plan.svg';
import sensorsIcon from '../assets/sensors.svg';
import protectionIcon from '../assets/protection.svg';

type IconName = 'camera' | 'shield' | 'sensor' | 'grid';

const STEP_ICONS: Record<IconName, string> = {
  camera: livestreamIcon,
  shield: planIcon,
  sensor: sensorsIcon,
  grid: protectionIcon,
};

interface StepIconProps {
  name: IconName;
}

export function StepIcon({ name }: StepIconProps) {
  return (
    <img
      src={STEP_ICONS[name]}
      alt=""
      className="step-icon"
      aria-hidden="true"
    />
  );
}

export function ChevronUp() {
  return (
    <svg
      className="accordion-arrow"
      width="10"
      height="7"
      viewBox="0 0 10 7"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5 0L10 7H0L5 0Z" />
    </svg>
  );
}

export function ChevronDown() {
  return (
    <svg
      className="accordion-arrow"
      width="10"
      height="7"
      viewBox="0 0 10 7"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5 7L0 0H10L5 7Z" />
    </svg>
  );
}
