import type { LeafMeasurement } from '../types';

const DEFAULT_LEAF_SELECTOR = 'img, svg, h1, h2, h3, h4, h5, h6, p, span, button, a';

const TEXT_TAGS = new Set(['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN']);

export interface MeasureOptions {
  selector?: string;
  fallbackBorderRadius?: number;
}

export function measureLeafElements(
  container: Element,
  options: MeasureOptions = {}
): LeafMeasurement[] {
  const { selector = DEFAULT_LEAF_SELECTOR, fallbackBorderRadius = 4 } = options;
  const elements = Array.from(container.querySelectorAll(selector));
  const containerRect = container.getBoundingClientRect();

  return elements
    .map((el) => {
      if (el.hasAttribute('data-shimmer-ignore')) {
        return null;
      }

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return null;
      }

      const computed = getComputedStyle(el);
      const parsedRadius = parseFloat(computed.borderRadius);
      const isTextElement = TEXT_TAGS.has(el.tagName);
      const borderRadius =
        Number.isFinite(parsedRadius) && parsedRadius > 0
          ? parsedRadius
          : isTextElement
            ? fallbackBorderRadius
            : 0;

      return {
        top: rect.top - containerRect.top,
        left: rect.left - containerRect.left,
        width: rect.width,
        height: rect.height,
        borderRadius,
      };
    })
    .filter((item): item is LeafMeasurement => item !== null);
}

export { DEFAULT_LEAF_SELECTOR };
