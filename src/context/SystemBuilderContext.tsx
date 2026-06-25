import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import catalogData from '../data/catalog.json';
import type { CartLineItem, Catalog, SavedState } from '../types';
import {
  buildCartLineItems,
  calculateTotals,
  cartKey,
  countSelectedProductsInStep,
  getInitialState,
  getVariantQuantity,
  type OrderTotals,
} from '../utils/cart';

const STORAGE_KEY = 'wyze-security-system-config';

interface CatalogWithInitial extends Catalog {
  initialState?: SavedState;
}

const catalog = catalogData as CatalogWithInitial;

function loadSavedState(): SavedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedState;
  } catch {
    return null;
  }
}

interface SystemBuilderContextValue {
  catalog: Catalog;
  quantities: Record<string, number>;
  activeVariants: Record<string, string>;
  activeStep: number;
  lineItems: CartLineItem[];
  totals: OrderTotals;
  savedMessage: string | null;
  setActiveStep: (step: number) => void;
  goToNextStep: () => void;
  setActiveVariant: (productId: string, variantId: string) => void;
  setQuantity: (productId: string, quantity: number, variantId?: string) => void;
  getQuantity: (productId: string, variantId?: string) => number;
  getStepSelectedCount: (stepIndex: number) => number;
  saveForLater: () => void;
  clearSavedMessage: () => void;
}

const SystemBuilderContext = createContext<SystemBuilderContextValue | null>(null);

export function SystemBuilderProvider({ children }: { children: ReactNode }) {
  const defaultState = getInitialState(catalog);
  const savedState = loadSavedState();

  const [quantities, setQuantities] = useState<Record<string, number>>(
    () => savedState?.quantities ?? defaultState.quantities,
  );
  const [activeVariants, setActiveVariants] = useState<Record<string, string>>(
    () => savedState?.activeVariants ?? defaultState.activeVariants,
  );
  const [activeStep, setActiveStep] = useState(0);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const lineItems = useMemo(
    () => buildCartLineItems(catalog, quantities),
    [quantities],
  );

  const totals = useMemo(
    () => calculateTotals(catalog, quantities),
    [quantities],
  );

  const setActiveVariant = useCallback((productId: string, variantId: string) => {
    setActiveVariants((prev) => ({ ...prev, [productId]: variantId }));
  }, []);

  const setQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      const product = catalog.products.find((p) => p.id === productId);
      const key = cartKey(productId, variantId);

      setQuantities((prev) => {
        const next = { ...prev };

        if (product?.category === 'plan' && quantity > 0) {
          for (const plan of catalog.products.filter((p) => p.category === 'plan')) {
            if (plan.id !== productId) delete next[plan.id];
          }
        }

        if (quantity <= 0) {
          delete next[key];
        } else {
          next[key] = quantity;
        }
        return next;
      });
    },
    [],
  );

  const getQuantity = useCallback(
    (productId: string, variantId?: string) =>
      getVariantQuantity(quantities, productId, variantId),
    [quantities],
  );

  const getStepSelectedCount = useCallback(
    (stepIndex: number) => {
      const step = catalog.steps[stepIndex];
      if (!step) return 0;
      return countSelectedProductsInStep(step.productIds, quantities);
    },
    [quantities],
  );

  const goToNextStep = useCallback(() => {
    setActiveStep((prev) => Math.min(prev + 1, catalog.steps.length - 1));
  }, []);

  const saveForLater = useCallback(() => {
    const state: SavedState = { quantities, activeVariants, activeStep: 0 };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    setSavedMessage('Your system has been saved! It will be restored when you return.');
  }, [quantities, activeVariants]);

  const clearSavedMessage = useCallback(() => setSavedMessage(null), []);

  const value: SystemBuilderContextValue = {
    catalog,
    quantities,
    activeVariants,
    activeStep,
    lineItems,
    totals,
    savedMessage,
    setActiveStep,
    goToNextStep,
    setActiveVariant,
    setQuantity,
    getQuantity,
    getStepSelectedCount,
    saveForLater,
    clearSavedMessage,
  };

  return (
    <SystemBuilderContext.Provider value={value}>
      {children}
    </SystemBuilderContext.Provider>
  );
}

export function useSystemBuilder(): SystemBuilderContextValue {
  const ctx = useContext(SystemBuilderContext);
  if (!ctx) {
    throw new Error('useSystemBuilder must be used within SystemBuilderProvider');
  }
  return ctx;
}
