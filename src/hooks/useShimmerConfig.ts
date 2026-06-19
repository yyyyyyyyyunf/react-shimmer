import { createContext, useContext } from 'react';
import type { ShimmerConfig } from '../types';

export const defaultShimmerConfig: Required<ShimmerConfig> = {
  backgroundColor: '#e5e7eb',
  shimmerColor: 'rgba(255, 255, 255, 0.6)',
  duration: 1.5,
  fallbackBorderRadius: 4,
};

export const ShimmerConfigContext = createContext<ShimmerConfig>(defaultShimmerConfig);

export function useShimmerConfig(): Required<ShimmerConfig> {
  const config = useContext(ShimmerConfigContext);
  return { ...defaultShimmerConfig, ...config };
}
