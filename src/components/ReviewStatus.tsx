export type ReviewState = 'pending' | 'changes-requested' | 'approved';

const states: Record<ReviewState, { label: string; symbol: string }> = {
  pending: { label: 'Awaiting review', symbol: '○' },
  'changes-requested': { label: 'Changes requested', symbol: '↺' },
  approved: { label: 'Approved', symbol: '✓' },
};

export function ReviewStatus({ state }: { state: ReviewState }) {
  const { label, symbol } = states[state];
  return (
    <span className="beacon-status" data-state={state}>
      <span aria-hidden="true">{symbol}</span>
      {label}
    </span>
  );
}
