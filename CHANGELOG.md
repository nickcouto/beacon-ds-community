# Changelog

## Unreleased · Draft · 2026-12-05

- Updated the [README](README.md) with a direct route into the demo and a guide to component contracts, state ownership, and accessibility checks.
- Paired [TypeScript 7 and 6](package.json) so the TypeScript 7 checker and Storybook's component metadata can run together. The [gallery story](src/stories/GalleryReview.stories.tsx) starts a fresh session when its initial role changes in Controls. A [browser test](tests/review.spec.ts) covers both role changes. Component exports, props, and behavior outside Storybook are unchanged. Revert this change to restore the prior toolchain and story.

## Unreleased · Draft · 2026-12-04

- Added the [MIT License](LICENSE) for original Community code and accompanying documentation. The repository and npm package remain private.
- [Gallery review](src/examples/GalleryReview.tsx) sends keyboard focus to a confirmation heading containing the recorded outcome. Choosing a previously reviewed item keeps focus on the queue. The form and example keep their existing props and require no migration.
- The [decision form](src/components/ReviewDecisionForm.tsx) uses a stronger light-theme border for the select and note. Contrast against the panel rose from 2.23:1 to 3.24:1. The dark theme measures 4.83:1.
- TypeScript, the static Storybook build, and all six Chromium tests passed. Safari with VoiceOver enabled exposed the correct focused heading after both outcomes. The spoken output could not be independently captured. Nic approved the visuals for `166b940` on 2026-12-04. Revert the accessibility patch to return to `7ba4bd2`.

## 0.1.0 · Draft · 2026-12-04

- Created the independent starter edition with a fresh Git history.
- Added [BeaconSurface](src/components/BeaconSurface.tsx), [ReviewStatus](src/components/ReviewStatus.tsx), [SourceCitation](src/components/SourceCitation.tsx), [ReviewQueue](src/components/ReviewQueue.tsx), and [ReviewDecisionForm](src/components/ReviewDecisionForm.tsx). This is a new source API and has no migration contract with earlier prototypes.
- Added semantic light and dark colors and a [fictional gallery review](src/examples/GalleryReview.tsx) with editor and reviewer views.
- Added install, dependency audit, TypeScript, Storybook build, and browser checks in GitHub Actions. The [browser suite](tests/review.spec.ts) covers decision validation, keyboard navigation, responsive layouts, and automated accessibility checks.
- The edition is private and its UI is pending visual acceptance. A redistribution license and manual accessibility review are pending. The root commit is the first revision for future rollback.
