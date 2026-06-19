import { ShimmerConfigContext } from '../hooks/useShimmerConfig';
import type { ShimmerProviderProps } from '../types';

export function ShimmerProvider({ config, children }: ShimmerProviderProps) {
  return (
    <ShimmerConfigContext.Provider value={config ?? {}}>{children}</ShimmerConfigContext.Provider>
  );
}
