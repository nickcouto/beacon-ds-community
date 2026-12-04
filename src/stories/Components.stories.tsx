import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ReviewDecisionForm, ReviewQueue, ReviewStatus, SourceCitation,
  type ReviewDecision,
} from '../index';
import { requests } from '../examples/requests';

const meta = { title: 'Components' } satisfies Meta;
export default meta;

export const ReviewStates: StoryObj<typeof meta> = {
  render: () => (
    <main className="beacon-specimen">
      <h1>Review states</h1>
      <div className="beacon-specimen-items">
        <ReviewStatus state="pending" />
        <ReviewStatus state="changes-requested" />
        <ReviewStatus state="approved" />
      </div>
    </main>
  ),
};

export const Citation: StoryObj<typeof meta> = {
  render: () => (
    <main className="beacon-specimen">
      <h1>Source citation</h1>
      <SourceCitation {...requests[0].evidence} />
    </main>
  ),
};

function QueueExample() {
  const [selectedId, select] = useState<string>(requests[0].id);
  const items = requests.map(({ id, title }) => ({ id, title, state: 'pending' as const }));
  return (
    <main className="beacon-specimen">
      <h1>Review queue</h1>
      <ReviewQueue items={items} selectedId={selectedId} onSelect={select} />
    </main>
  );
}

export const Queue: StoryObj<typeof meta> = { render: () => <QueueExample /> };

function DecisionExample() {
  const [decision, record] = useState<ReviewDecision>();
  return (
    <main className="beacon-specimen">
      <h1>Record a decision</h1>
      <ReviewDecisionForm onRecord={record} />
      <div aria-live="polite">{decision && <ReviewStatus state={decision.state} />}</div>
    </main>
  );
}

export const DecisionForm: StoryObj<typeof meta> = { render: () => <DecisionExample /> };
