import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { Shimmer } from '../src/Shimmer';

interface UserCardProps {
  user?: { name: string; role: string } | null;
}

function UserCard({ user }: UserCardProps) {
  return (
    <div data-testid="user-card">
      <h2>{user?.name ?? 'Unknown'}</h2>
      <p>{user?.role ?? 'Unknown role'}</p>
      <button type="button">Follow</button>
    </div>
  );
}

function PropReceiver({ user }: { user?: { name: string } }) {
  return (
    <div data-testid="prop-receiver" data-user={user?.name ?? 'none'}>
      Content
    </div>
  );
}

describe('Shimmer', () => {
  const originalResizeObserver = global.ResizeObserver;

  beforeEach(() => {
    global.ResizeObserver = vi.fn().mockImplementation(() => ({
      observe: vi.fn(),
      disconnect: vi.fn(),
      unobserve: vi.fn(),
    }));

    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: Element
    ) {
      if (this.tagName === 'DIV' && this.getAttribute('aria-busy') === 'true') {
        return { top: 0, left: 0, width: 300, height: 200 } as DOMRect;
      }
      return { top: 0, left: 0, width: 100, height: 20 } as DOMRect;
    });

    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      borderRadius: '0px',
    } as CSSStyleDeclaration);
  });

  afterEach(() => {
    global.ResizeObserver = originalResizeObserver;
    vi.restoreAllMocks();
  });

  it('renders real content when loading is false', () => {
    render(
      <Shimmer loading={false}>
        <UserCard user={{ name: 'Jane', role: 'Engineer' }} />
      </Shimmer>
    );

    expect(screen.getByTestId('user-card')).toBeInTheDocument();
    expect(screen.getByText('Jane')).toBeInTheDocument();
    expect(document.querySelectorAll('[class*="shimmerBlock"]')).toHaveLength(0);
  });

  it('renders shimmer container with aria-busy when loading is true', () => {
    render(
      <Shimmer loading={true}>
        <UserCard user={null} />
      </Shimmer>
    );

    expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true');
  });

  it('renders shimmer blocks for measured leaf elements', () => {
    const { container } = render(
      <Shimmer loading={true}>
        <UserCard user={null} />
      </Shimmer>
    );

    const blocks = container.querySelectorAll('[class*="shimmerBlock"]');
    expect(blocks.length).toBeGreaterThan(0);
  });

  it('injects templateProps into a single child element while loading', () => {
    render(
      <Shimmer loading={true} templateProps={{ user: { name: 'Mock', role: 'Mock role' } }}>
        <PropReceiver />
      </Shimmer>
    );

    expect(screen.getByTestId('prop-receiver')).toHaveAttribute('data-user', 'Mock');
  });

  it('does not inject templateProps into Fragment children', () => {
    render(
      <Shimmer loading={true} templateProps={{ user: { name: 'Mock', role: 'Mock role' } }}>
        <>
          <PropReceiver />
        </>
      </Shimmer>
    );

    expect(screen.getByTestId('prop-receiver')).toHaveAttribute('data-user', 'none');
  });

  it('respects a custom leafSelector', () => {
    function CustomCard() {
      return (
        <div>
          <h2>Title</h2>
          <time>2026-01-01</time>
        </div>
      );
    }

    const { container } = render(
      <Shimmer loading={true} leafSelector="h2, time">
        <CustomCard />
      </Shimmer>
    );

    const blocks = container.querySelectorAll('[class*="shimmerBlock"]');
    expect(blocks.length).toBe(2);
  });

  it('skips elements matching data-shimmer-ignore', () => {
    function CardWithIgnore() {
      return (
        <div>
          <h2>Title</h2>
          <p data-shimmer-ignore>Secret</p>
        </div>
      );
    }

    const { container } = render(
      <Shimmer loading={true}>
        <CardWithIgnore />
      </Shimmer>
    );

    const blocks = container.querySelectorAll('[class*="shimmerBlock"]');
    expect(blocks.length).toBe(1);
  });
});
