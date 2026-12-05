# Beacon Community

Beacon is an experimental React and TypeScript design system for document review. Its gallery example follows one decision from a proposed label to a cited source and a recorded outcome. It includes five components, semantic color tokens, and a Storybook with light and dark modes.

## Run the demo

Use Node.js 24 (see [`.nvmrc`](.nvmrc)) and npm.

```sh
npm ci
npm run storybook
```

Open the [Gallery labels story](http://127.0.0.1:6006/?path=/story/examples-gallery-labels--reviewer). Choose a request, read its source, and approve it or request changes. Switch to Editor to see the outcome from the other side. The **Mode** toolbar changes the theme.

All documents and records in the demo are fictional. Editor and Reviewer are two views of local state. Decisions reset on reload.

## Read the implementation

- [`src/index.ts`](src/index.ts) exposes the components and their types. [`BeaconSurface`](src/components/BeaconSurface.tsx) scopes the [semantic tokens](src/beacon.css) to a theme.
- [`GalleryReview`](src/examples/GalleryReview.tsx) owns the selected request and recorded decisions. [`ReviewQueue`](src/components/ReviewQueue.tsx) takes the selection from its caller. [`ReviewDecisionForm`](src/components/ReviewDecisionForm.tsx) manages the draft and returns a typed decision.
- [`SourceCitation`](src/components/SourceCitation.tsx) keeps the evidence alongside the proposal. [`ReviewStatus`](src/components/ReviewStatus.tsx) pairs each state with a label and a symbol.
- After recording a decision, the [example](src/examples/GalleryReview.tsx) moves keyboard focus to the confirmation. The [browser tests](tests/review.spec.ts) cover both outcomes and check the handoff to the editor view.

## Use the components from source

From a file at the root of the checkout, import the styles and wrap the UI in `BeaconSurface`.

```tsx
import { BeaconSurface, ReviewStatus } from './src';
import './src/beacon.css';

export function Example() {
  return (
    <BeaconSurface mode="light">
      <ReviewStatus state="pending" />
    </BeaconSurface>
  );
}
```

## Run the checks

```sh
npx --no-install playwright install chromium
npm run check
npm audit --audit-level=low
```

`npm run check` runs the TypeScript check, builds Storybook into `storybook-static/`, and runs the Playwright suite. The suite exercises keyboard interaction, validation, focus after a decision, reflow at 320 and 1280 px, and automated accessibility checks in both themes. The automated checks cover the demo and do not establish WCAG conformance.

Beacon Community is a source example. The npm package is marked private. See [CONTRIBUTING](CONTRIBUTING.md) for changes, [CHANGELOG](CHANGELOG.md) for release notes, and [SECURITY](SECURITY.md) for private reporting.

## License

The original Community code and accompanying documentation are available under the [MIT License](LICENSE). Third-party dependencies retain their own licenses.
