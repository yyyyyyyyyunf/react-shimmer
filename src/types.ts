import type { CSSProperties, ReactNode } from 'react';

export interface ShimmerConfig {
  /** Background color of shimmer blocks. */
  backgroundColor?: string;
  /** Color of the sweeping shimmer wave. */
  shimmerColor?: string;
  /** Animation duration in seconds. */
  duration?: number;
  /** Border radius (px) used when a measured element has no CSS border-radius. */
  fallbackBorderRadius?: number;
}

export interface LeafMeasurement {
  top: number;
  left: number;
  width: number;
  height: number;
  borderRadius: number;
}

export interface ShimmerProps<TChildProps = Record<string, unknown>> extends ShimmerConfig {
  /** Whether to show the shimmer skeleton. */
  loading: boolean;
  /** Content to render/measure. May be a single element, Fragment, or multiple children. */
  children: ReactNode;
  /** Mock props injected while loading so the child can render its full structure. Only works for a single non-Fragment React element child. */
  templateProps?: TChildProps;
  /** CSS selector for leaf elements to measure. Defaults to img, svg, headings, paragraphs, spans, buttons and links. */
  leafSelector?: string;
  /** Additional class for the shimmer container. */
  className?: string;
  /** Additional inline styles for the shimmer container. */
  style?: CSSProperties;
}

export interface ShimmerProviderProps {
  /** Default configuration for all nested Shimmer components. */
  config?: ShimmerConfig;
  children: ReactNode;
}
