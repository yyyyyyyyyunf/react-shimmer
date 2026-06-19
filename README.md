# @fly4react/shimmer

A React shimmer skeleton component that derives placeholder blocks from your real component layout at runtime. Zero manual skeleton maintenance.

## Installation

```bash
pnpm add @fly4react/shimmer
```

Requires React `^18.0.0 || ^19.0.0`.

## Why

Traditional skeleton libraries ask you to hand-craft a second component that mirrors your real UI. Every layout change risks desynchronising the skeleton. `@fly4react/shimmer` takes the opposite approach: it renders your actual component with mock data, measures the DOM, and overlays shimmer blocks on top of every visible leaf element. Change the CSS, add a field, or reorder items — the shimmer follows automatically.

## Quick start

```tsx
import { Shimmer } from '@fly4react/shimmer';

function UserCard({ user }: { user?: User | null }) {
  return (
    <div className="card">
      <img src={user?.avatar} alt={user?.name} />
      <h2>{user?.name}</h2>
      <p>{user?.role}</p>
    </div>
  );
}

function App() {
  const { data: user, isLoading } = useUser();

  return (
    <Shimmer loading={isLoading} templateProps={{ user: mockUser }}>
      <UserCard user={user} />
    </Shimmer>
  );
}
```

## Children rules

`<Shimmer>` accepts any React children, including a single element, a Fragment, or multiple elements.

- `templateProps` is only injected into a **single, non-Fragment React element child** via `cloneElement`.
- If you need `templateProps` for a more complex structure, wrap it in a single component:

```tsx
<Shimmer loading={isLoading} templateProps={{ user: mockUser }}>
  <UserSection user={user} />
</Shimmer>
```

## Props

| Prop                   | Type            | Default                                                | Description                                                                            |
| ---------------------- | --------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `loading`              | `boolean`       | required                                               | Whether to show the shimmer skeleton.                                                  |
| `children`             | `ReactNode`     | required                                               | Content to render and measure.                                                         |
| `templateProps`        | `object`        | `undefined`                                            | Mock props injected while loading. Only works for a single non-Fragment element child. |
| `leafSelector`         | `string`        | `img, svg, h1, h2, h3, h4, h5, h6, p, span, button, a` | Selector for visible elements to measure.                                              |
| `backgroundColor`      | `string`        | `rgba(255, 255, 255, 0.08)`                            | Background color of shimmer blocks.                                                    |
| `shimmerColor`         | `string`        | `rgba(255, 255, 255, 0.15)`                            | Color of the sweeping shimmer wave.                                                    |
| `duration`             | `number`        | `1.5`                                                  | Animation duration in seconds.                                                         |
| `fallbackBorderRadius` | `number`        | `4`                                                    | Border radius in px for text elements without a CSS border-radius.                     |
| `className`            | `string`        | `''`                                                   | Additional class on the shimmer container.                                             |
| `style`                | `CSSProperties` | `undefined`                                            | Additional inline styles on the shimmer container.                                     |

## Global configuration

Use `ShimmerProvider` to share defaults across your app:

```tsx
import { ShimmerProvider } from '@fly4react/shimmer';

<ShimmerProvider config={{ duration: 2, fallbackBorderRadius: 8 }}>
  <App />
</ShimmerProvider>;
```

Component props always override provider config.

## CSS variables

Each shimmer container exposes CSS variables you can override from your own stylesheet:

```css
.my-shimmer {
  --shimmer-background-color: rgba(255, 255, 255, 0.05);
  --shimmer-wave-color: rgba(255, 255, 255, 0.25);
  --shimmer-duration: 2s;
  --shimmer-fallback-radius: 8px;
}
```

## Skipping elements

Add `data-shimmer-ignore` to any element that should not produce a shimmer block:

```tsx
<button data-shimmer-ignore>Refresh</button>
```

## Edge cases

- **Block-level text**: headings and paragraphs often stretch to full width. If you want the shimmer to match text width, set `width: fit-content` in your CSS.
- **Images without dimensions**: `<img>` tags without explicit width/height may collapse to 0×0 before loading. Provide dimensions in CSS or use a placeholder image in `templateProps`.
- **Async charts**: components that render asynchronously (e.g. Recharts `ResponsiveContainer`) may not have measurable content on first paint. Give their container explicit dimensions.
- **Window resize**: measurements are refreshed with `ResizeObserver` while `loading` is true.
- **Reduced motion**: the sweep animation is disabled when the user prefers reduced motion.

## Development

```bash
pnpm install
pnpm dev        # start the demo
pnpm test       # run tests
pnpm lint       # run oxlint
pnpm format     # run prettier
pnpm build      # build the library
pnpm build:demo # build the demo
```

## License

MIT
