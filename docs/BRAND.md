# The Proof

AxiomResearch’s symbol uses a pair of 60° slopes and a split inner A. The diagonal opening through the center separates the two shapes even in monochrome. Keep the open base and the diagonal cut clear.

## In the app

Import `AxiomLogo` from `src/components/AxiomLogo.tsx`. The size is the symbol’s square in CSS pixels. The wordmark scales with it. The component uses the small-size drawing at 20px and below.

```tsx
<AxiomLogo size={76} animation="loop" decorative />
<AxiomLogo size={26} variant="wordmark" animation="intro" />
<AxiomLogo size={32} theme="dark" monochrome />
```

| Property | Options | Default |
| --- | --- | --- |
| size | Number in CSS pixels | 32 |
| variant | symbol, wordmark | symbol |
| theme | light or dark background | light |
| animation | static, intro, loop | static |
| monochrome | Omit the blue stroke | false |
| decorative | Hide a redundant mark from assistive technology | false |
| className | Extra layout classes | Empty |

Let the component supply its accessible name when used alone. Use `decorative` alongside a visible label. Keep the wordmark on one line. Its system typeface uses a heavier Axiom and a lighter Research.

## Motion

Reserve the repeating animation for the homepage. The frame draws from the apex, the center settles into place, and a blue stroke travels from foot to foot. Each 3.6-second cycle ends with a short pause on the right slope. The 46-unit dash and 206-unit gap repeat exactly after 252 units. Navigation gets one introductory pass and a short response on hover or keyboard focus. Reduced motion shows the finished mark immediately.

## Files

Use the SVGs under `public/brand` for standalone artwork. Light and dark refer to the background behind the logo. The SVG wordmarks use live system text. Use the 1200 × 630 PNG for social sharing when exact text rendering is required. The 180 × 180 Apple touch icon includes a white background. The browser uses the small-size SVG with a dark-mode override and a 32 × 32 PNG fallback.

When changing the geometry, update both the component and exported artwork. Check 16, 24, 32, 64 and 160px on both backgrounds. Keep the frame and core in #1D1D1F on white or #F5F5F7, and white on dark surfaces. The trace uses #0071E3.
