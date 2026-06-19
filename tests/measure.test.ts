import { describe, expect, it, vi } from 'vitest';
import { measureLeafElements } from '../src/utils/measure';

describe('measureLeafElements', () => {
  it('returns empty array when container has no matching leaf elements', () => {
    const container = document.createElement('div');
    container.innerHTML = '<div>ignored container</div>';
    document.body.appendChild(container);

    const result = measureLeafElements(container);

    expect(result).toEqual([]);
    document.body.removeChild(container);
  });

  it('measures positions relative to container and skips zero-size elements', () => {
    const container = document.createElement('div');
    container.innerHTML =
      '<p>text</p><span style="width:0;height:0">hidden</span><img src="x.jpg" />';
    document.body.appendChild(container);

    const paragraph = container.querySelector('p')!;
    const image = container.querySelector('img')!;

    const rects = new Map<Element, DOMRect>();
    rects.set(container, { top: 10, left: 10, width: 200, height: 100 } as DOMRect);
    rects.set(paragraph, { top: 20, left: 20, width: 100, height: 16 } as DOMRect);
    rects.set(image, { top: 50, left: 20, width: 40, height: 40 } as DOMRect);

    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: Element
    ) {
      return rects.get(this) ?? ({ width: 0, height: 0 } as DOMRect);
    });

    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      borderRadius: '0px',
    } as CSSStyleDeclaration);

    const result = measureLeafElements(container, { fallbackBorderRadius: 4 });

    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({
      top: 10,
      left: 10,
      width: 100,
      height: 16,
      borderRadius: 4,
    });
    expect(result[1]).toEqual({
      top: 40,
      left: 10,
      width: 40,
      height: 40,
      borderRadius: 0,
    });

    document.body.removeChild(container);
  });

  it('skips elements with data-shimmer-ignore', () => {
    const container = document.createElement('div');
    container.innerHTML = '<p>keep</p><p data-shimmer-ignore>ignore</p>';
    document.body.appendChild(container);

    const keep = container.querySelector('p:not([data-shimmer-ignore])')!;

    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: Element
    ) {
      if (this === container) return { top: 0, left: 0, width: 200, height: 100 } as DOMRect;
      if (this === keep) return { top: 10, left: 10, width: 50, height: 16 } as DOMRect;
      return { width: 50, height: 16 } as DOMRect;
    });

    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      borderRadius: '0px',
    } as CSSStyleDeclaration);

    const result = measureLeafElements(container);

    expect(result).toHaveLength(1);
    expect(result[0].top).toBe(10);

    document.body.removeChild(container);
  });

  it('uses computed border-radius when available', () => {
    const container = document.createElement('div');
    container.innerHTML = '<button>Save</button>';
    document.body.appendChild(container);

    const button = container.querySelector('button')!;

    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: Element
    ) {
      if (this === container) return { top: 0, left: 0, width: 100, height: 50 } as DOMRect;
      if (this === button) return { top: 5, left: 5, width: 80, height: 40 } as DOMRect;
      return { width: 0, height: 0 } as DOMRect;
    });

    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      borderRadius: '8px',
    } as CSSStyleDeclaration);

    const result = measureLeafElements(container);

    expect(result[0].borderRadius).toBe(8);

    document.body.removeChild(container);
  });
});
