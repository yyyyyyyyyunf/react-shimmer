import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { Shimmer } from '../src/Shimmer';
import { ShimmerProvider } from '../src/ShimmerProvider';

function PlainCard() {
  return (
    <div>
      <h2>Title</h2>
      <p>Description</p>
    </div>
  );
}

describe('ShimmerProvider', () => {
  const originalResizeObserver = global.ResizeObserver;

  beforeEach(() => {
    global.ResizeObserver = vi.fn().mockImplementation(() => ({
      observe: vi.fn(),
      disconnect: vi.fn(),
      unobserve: vi.fn(),
    }));

    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      left: 0,
      width: 100,
      height: 20,
    } as DOMRect);

    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      borderRadius: '0px',
    } as CSSStyleDeclaration);
  });

  afterEach(() => {
    global.ResizeObserver = originalResizeObserver;
    vi.restoreAllMocks();
  });

  it('applies global config to nested Shimmer components', () => {
    render(
      <ShimmerProvider config={{ duration: 3, fallbackBorderRadius: 8 }}>
        <Shimmer loading={true}>
          <PlainCard />
        </Shimmer>
      </ShimmerProvider>
    );

    const shimmerContainer = screen.getByRole('status');
    expect(shimmerContainer).toBeInTheDocument();
    expect(shimmerContainer.style.getPropertyValue('--shimmer-duration')).toBe('3s');
    expect(shimmerContainer.style.getPropertyValue('--shimmer-fallback-radius')).toBe('8px');
  });

  it('lets component props override provider config', () => {
    render(
      <ShimmerProvider config={{ duration: 3 }}>
        <Shimmer loading={true} duration={0.5}>
          <PlainCard />
        </Shimmer>
      </ShimmerProvider>
    );

    const shimmerContainer = screen.getByRole('status');
    expect(shimmerContainer.style.getPropertyValue('--shimmer-duration')).toBe('0.5s');
  });
});
