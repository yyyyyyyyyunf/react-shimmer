# ADR 0001: Runtime measurement over template skeletons

## Status

Accepted

## Context

Skeleton screens are a common loading pattern. Most React projects implement them as hand-written placeholder components that approximate the layout of the real component (`UserCardSkeleton` paired with `UserCard`). This creates a maintenance burden: every change to spacing, typography, or structure must be duplicated in the skeleton.

Existing libraries improve the developer experience by providing configurable skeleton primitives, but they still require the developer to describe the skeleton shape independently from the real UI.

## Decision

We will derive shimmer skeletons from the real component at runtime. The approach:

1. Render the actual component with mock data while `loading` is true.
2. Hide only the text via `color: transparent` and disable pointer events.
3. Use `useLayoutEffect` to measure visible leaf elements (`<img>`, `<svg>`, text elements, buttons, links) with `getBoundingClientRect()`.
4. Overlay absolutely-positioned shimmer blocks that match each measured element's position, size, and border radius.
5. Re-measure with `ResizeObserver` while loading in case the layout changes.

## Consequences

- **No skeleton maintenance**: changing the real component automatically updates the shimmer.
- **Mock data is still required**: `templateProps` must provide data with roughly the same shape and array lengths as real data so the layout is representative.
- **Runtime cost**: DOM measurement happens synchronously on the client. For dashboards with many independent shimmer regions, the cost should be profiled.
- **SSR-safe**: measurement only runs in the browser; we use `useIsomorphicLayoutEffect` to avoid React SSR warnings.
- **Limitations**: async-rendered content and zero-dimension elements cannot be measured.
