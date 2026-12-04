import type { SourceExcerpt } from '../components/SourceCitation';

export interface LabelRequest {
  id: string;
  title: string;
  proposal: string;
  evidence: SourceExcerpt;
}

// All entries, documents and identifiers in this example were invented for Beacon.
export const requests = [
  {
    id: 'GL-017',
    title: 'Credit the two printmakers',
    proposal: 'Folded Tide, 2024. Riverpress Studio.',
    evidence: {
      title: 'Gallery label handbook',
      section: '§ 3 · Credits',
      excerpt: 'List each printmaker by name. Put the studio after the individual credits.',
    },
  },
  {
    id: 'GL-018',
    title: 'Check the display material',
    proposal: 'Wind Pocket, 2025. Ink on cotton paper.',
    evidence: {
      title: 'Loan worksheet',
      section: 'Item L-24 · Medium',
      excerpt: 'The artwork is printed with water-based ink on uncoated cotton paper.',
    },
  },
  {
    id: 'GL-019',
    title: 'Clarify the edition size',
    proposal: 'Quiet Bridge, 2023. Print 8 of 25.',
    evidence: {
      title: 'Print register',
      section: 'Entry P-09 · Edition',
      excerpt: 'The displayed work is numbered 8 of an edition of 20.',
    },
  },
] as const satisfies readonly [LabelRequest, ...LabelRequest[]];
