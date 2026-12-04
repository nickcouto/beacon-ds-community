# Beacon DS

Beacon is an experimental design system for document review. The starter edition shows a reviewer checking a proposed gallery label against a source, then approving it or requesting a change. Switch to the editor view to see the same request from the other side.

This edition is a self-contained React and TypeScript project with a fresh Git history. The gallery, source documents, identifiers, and proposed labels were written as fictional examples. Decisions live in memory and reset on reload.

## Run it from a checkout

Use Node.js 24 and npm. The same commands also work on Node.js 26.

```sh
npm ci
npm run storybook
```

Open Storybook at `http://127.0.0.1:6006`. Start with **Examples → Gallery labels**. The **Mode** toolbar switches between light and dark. The example itself switches between editor and reviewer.

## Use the source

Import the styles once. Wrap examples in `BeaconSurface` to supply the semantic CSS tokens. Adjust the tokens in `src/beacon.css`.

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

| Component | Use |
| --- | --- |
| [`BeaconSurface`](src/components/BeaconSurface.tsx) | Scope the styles and select light or dark mode |
| [`ReviewStatus`](src/components/ReviewStatus.tsx) | Show a text and symbol for the review state |
| [`SourceCitation`](src/components/SourceCitation.tsx) | Quote an excerpt with its document title and section |
| [`ReviewQueue`](src/components/ReviewQueue.tsx) | List requests and let the caller control the selection |
| [`ReviewDecisionForm`](src/components/ReviewDecisionForm.tsx) | Record an approval or request changes with a note |

The [gallery example](src/examples/GalleryReview.tsx) puts these pieces together. It runs without credentials, a database, or external services.

## Check a change

```sh
npx --no-install playwright install chromium
npm run check
npm audit --audit-level=low
```

`npm run check` checks TypeScript, builds the static Storybook, and runs Chromium interaction and automated accessibility tests. See [CONTRIBUTING](CONTRIBUTING.md) and [CHANGELOG](CHANGELOG.md).

## Project status

Private and experimental. The source is ready for local review and testing. The package is marked private. A passing automated accessibility check does not establish WCAG conformance.

## License

The original Community code and accompanying documentation are available under the [MIT License](LICENSE). Third-party dependencies retain their own licenses.
