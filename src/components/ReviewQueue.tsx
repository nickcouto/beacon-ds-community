import { ReviewStatus, type ReviewState } from './ReviewStatus';

export interface QueueItem {
  id: string;
  title: string;
  state: ReviewState;
}

interface ReviewQueueProps {
  items: readonly QueueItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function ReviewQueue({ items, selectedId, onSelect }: ReviewQueueProps) {
  if (!items.length) return <p className="beacon-muted">No requests to review.</p>;

  return (
    <ul className="beacon-queue">
      {items.map(item => (
        <li key={item.id}>
          <button type="button" aria-pressed={item.id === selectedId} onClick={() => onSelect(item.id)}>
            <span className="beacon-item-label">
              <small>{item.id}</small>
              <strong>{item.title}</strong>
            </span>
            <ReviewStatus state={item.state} />
          </button>
        </li>
      ))}
    </ul>
  );
}
