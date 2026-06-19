import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useShimmerConfig } from '../hooks/useShimmerConfig';
import { DEFAULT_LEAF_SELECTOR, measureLeafElements } from '../utils/measure';
import type { LeafMeasurement, ShimmerProps } from '../types';
import styles from './Shimmer.module.css';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : () => {};

function injectTemplateProps<T>(children: ReactNode, templateProps?: T): ReactNode {
  if (templateProps === undefined) {
    return children;
  }

  const childArray = Children.toArray(children);
  if (childArray.length !== 1) {
    return children;
  }

  const onlyChild = childArray[0];
  if (!isValidElement(onlyChild) || onlyChild.type === Fragment) {
    return children;
  }

  return cloneElement(onlyChild, templateProps as Record<string, unknown>);
}

export function Shimmer<TChildProps = Record<string, unknown>>({
  loading,
  children,
  templateProps,
  leafSelector = DEFAULT_LEAF_SELECTOR,
  backgroundColor,
  shimmerColor,
  duration,
  fallbackBorderRadius,
  className = '',
  style,
}: ShimmerProps<TChildProps>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [measurements, setMeasurements] = useState<LeafMeasurement[]>([]);
  const config = useShimmerConfig();

  const resolvedConfig = useMemo(
    () => ({
      backgroundColor: backgroundColor ?? config.backgroundColor,
      shimmerColor: shimmerColor ?? config.shimmerColor,
      duration: duration ?? config.duration,
      fallbackBorderRadius: fallbackBorderRadius ?? config.fallbackBorderRadius,
    }),
    [backgroundColor, shimmerColor, duration, fallbackBorderRadius, config]
  );

  const measure = useCallback(() => {
    if (!containerRef.current || !loading) {
      return;
    }
    const rects = measureLeafElements(containerRef.current, {
      selector: leafSelector,
      fallbackBorderRadius: resolvedConfig.fallbackBorderRadius,
    });
    setMeasurements(rects);
  }, [loading, leafSelector, resolvedConfig.fallbackBorderRadius]);

  useIsomorphicLayoutEffect(() => {
    measure();
  }, [measure]);

  useIsomorphicLayoutEffect(() => {
    if (!loading || typeof window === 'undefined') {
      return;
    }

    const container = containerRef.current;
    if (!container) {
      return;
    }

    const resizeObserver = new ResizeObserver(() => {
      measure();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
    };
  }, [loading, measure]);

  if (!loading) {
    return <>{children}</>;
  }

  const content = injectTemplateProps(children, templateProps);

  const containerStyle: CSSProperties = {
    ...style,
    position: 'relative',
    ['--shimmer-background-color' as string]: resolvedConfig.backgroundColor,
    ['--shimmer-wave-color' as string]: resolvedConfig.shimmerColor,
    ['--shimmer-duration' as string]: `${resolvedConfig.duration}s`,
    ['--shimmer-fallback-radius' as string]: `${resolvedConfig.fallbackBorderRadius}px`,
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.shimmerContainer} ${className}`.trim()}
      style={containerStyle}
      aria-busy="true"
      aria-live="polite"
      role="status"
    >
      <div className={styles.shimmerLayer}>{content}</div>
      {measurements.map((rect, index) => (
        <div
          key={index}
          className={styles.shimmerBlock}
          style={{
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
            borderRadius: rect.borderRadius,
          }}
        />
      ))}
    </div>
  );
}
