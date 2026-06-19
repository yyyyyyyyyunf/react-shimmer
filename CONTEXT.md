# react-shimmer

A React component library that derives shimmer skeletons from the real component layout at runtime, instead of maintaining hand-written skeleton approximations.

## Language

**Shimmer**:
The sweeping-gradient loading animation rendered over placeholder blocks.
_Avoid_: skeleton (when referring specifically to the animation effect)

**Skeleton**:
The placeholder UI shown while content is loading. In this project the skeleton is derived from the real component, not hand-written.
_Avoid_: loader, placeholder (without qualification), spinner

**Template props**:
Mock data injected into the wrapped component during loading so it can render its full layout and be measured.
_Avoid_: mock props, fake props, loading props

**Leaf element**:
A visible content element inside the wrapped component that is measured to produce a shimmer block. Examples: `<img>`, `<h1>`–`<h6>`, `<p>`, `<span>`, `<button>`, `<a>`, `<svg>`.
_Avoid_: child element, target element

**Measurement**:
The process of querying the DOM for leaf elements and recording each element's position, dimensions, and border radius relative to the shimmer container.
_Avoid_: layout calculation, DOM scan

**Shimmer block**:
A single absolutely-positioned overlay rectangle that matches one measured leaf element.
_Avoid_: skeleton item, placeholder bar
