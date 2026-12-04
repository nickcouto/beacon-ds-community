# Changelog

## 0.1.0 · Draft · 2026-12-04

- Created the independent starter edition with a fresh Git history.
- Added [BeaconSurface](src/components/BeaconSurface.tsx), [ReviewStatus](src/components/ReviewStatus.tsx), [SourceCitation](src/components/SourceCitation.tsx), [ReviewQueue](src/components/ReviewQueue.tsx), and [ReviewDecisionForm](src/components/ReviewDecisionForm.tsx). This is a new source API and has no migration contract with earlier prototypes.
- Added semantic light and dark colors and a [fictional gallery review](src/examples/GalleryReview.tsx) with editor and reviewer views.
- Added install, dependency audit, TypeScript, Storybook build, and browser checks in GitHub Actions. The [browser suite](tests/review.spec.ts) covers decision validation, keyboard navigation, responsive layouts, and automated accessibility checks.
- The edition is private and its UI is pending visual acceptance. A redistribution license and manual accessibility review are pending. The root commit is the first revision for future rollback.
