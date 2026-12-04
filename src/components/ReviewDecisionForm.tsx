import { useId, useState, type FormEvent } from 'react';
import type { ReviewState } from './ReviewStatus';

export interface ReviewDecision {
  state: Exclude<ReviewState, 'pending'>;
  note: string;
}

export function ReviewDecisionForm({ onRecord }: { onRecord: (decision: ReviewDecision) => void }) {
  const choiceId = useId();
  const noteId = useId();
  const errorId = useId();
  const [decision, setDecision] = useState<ReviewDecision['state']>('approved');
  const [note, setNote] = useState('');
  const [error, setError] = useState(false);

  function record(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = note.trim();
    if (decision === 'changes-requested' && !message) {
      setError(true);
      return;
    }
    onRecord({ state: decision, note: message });
  }

  return (
    <form className="beacon-decision" onSubmit={record}>
      <div className="beacon-field">
        <label htmlFor={choiceId}>Decision</label>
        <select id={choiceId} value={decision} onChange={event => {
          setDecision(event.target.value === 'approved' ? 'approved' : 'changes-requested');
          setError(false);
        }}>
          <option value="approved">Approve</option>
          <option value="changes-requested">Request changes</option>
        </select>
      </div>
      <div className="beacon-field">
        <label htmlFor={noteId}>{decision === 'changes-requested' ? 'Changes needed' : 'Note (optional)'}</label>
        <textarea
          id={noteId}
          rows={3}
          value={note}
          aria-required={decision === 'changes-requested'}
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={event => {
            setNote(event.target.value);
            if (error && event.target.value.trim()) setError(false);
          }}
        />
        {error && <p id={errorId} role="alert">Describe the change before recording this decision.</p>}
      </div>
      <button className="beacon-primary" type="submit">Record decision</button>
    </form>
  );
}
