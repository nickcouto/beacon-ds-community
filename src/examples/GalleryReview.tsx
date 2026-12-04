import { useId, useLayoutEffect, useRef, useState } from 'react';
import {
  ReviewQueue, ReviewStatus, SourceCitation, ReviewDecisionForm,
  type ReviewDecision,
} from '../index';
import { requests, type LabelRequest } from './requests';

export type DemoRole = 'editor' | 'reviewer';

export function GalleryReview({ initialRole = 'reviewer' }: { initialRole?: DemoRole }) {
  const roleGroup = useId();
  const queueHeading = useId();
  const reviewHeading = useId();
  const [role, setRole] = useState<DemoRole>(initialRole);
  const [selected, setSelected] = useState<LabelRequest>(requests[0]);
  const [decisions, setDecisions] = useState<Record<string, ReviewDecision>>({});
  const decision = decisions[selected.id];
  const confirmationHeading = useRef<HTMLHeadingElement>(null);
  const focusOnRecord = useRef(false);

  useLayoutEffect(() => {
    if (!decision || !focusOnRecord.current) return;
    focusOnRecord.current = false;
    confirmationHeading.current?.focus();
  }, [decision]);

  function record(result: ReviewDecision) {
    focusOnRecord.current = true;
    setDecisions(previous => ({ ...previous, [selected.id]: result }));
  }

  return (
    <main className="beacon-workspace">
      <header className="beacon-workspace-header">
        <div>
          <p className="beacon-kicker">Beacon · Fictional example</p>
          <h1>Gallery label review</h1>
          <p className="beacon-intro">An editor proposes a label. A reviewer checks it against the source and records a decision.</p>
        </div>
        <fieldset className="beacon-roles">
          <legend>View as</legend>
          <label><input type="radio" name={roleGroup} checked={role === 'editor'} onChange={() => setRole('editor')} /> Editor</label>
          <label><input type="radio" name={roleGroup} checked={role === 'reviewer'} onChange={() => setRole('reviewer')} /> Reviewer</label>
        </fieldset>
      </header>

      <div className="beacon-layout">
        <section aria-labelledby={queueHeading}>
          <h2 id={queueHeading} className="beacon-section-title">Review queue</h2>
          <ReviewQueue
            items={requests.map(request => ({
              id: request.id,
              title: request.title,
              state: decisions[request.id]?.state ?? 'pending',
            }))}
            selectedId={selected.id}
            onSelect={id => {
              const request = requests.find(item => item.id === id);
              if (request) setSelected(request);
            }}
          />
        </section>

        <section className="beacon-review" aria-labelledby={reviewHeading}>
          <header className="beacon-review-heading">
            <div>
              <p className="beacon-kicker">{selected.id}</p>
              <h2 id={reviewHeading}>{selected.title}</h2>
            </div>
            <ReviewStatus state={decision?.state ?? 'pending'} />
          </header>

          <div className="beacon-review-evidence">
            <section className="beacon-proposal" aria-label="Proposed label">
              <h3>Proposed label</h3>
              <p>{selected.proposal}</p>
            </section>
            <SourceCitation {...selected.evidence} />
          </div>

          {decision && (
            <section className="beacon-result" aria-label="Recorded decision">
              <h3 ref={confirmationHeading} tabIndex={-1}>
                {decision.state === 'approved' ? 'Decision recorded: Approved' : 'Decision recorded: Changes requested'}
              </h3>
              {decision.note && <p>{decision.note}</p>}
              <p className="beacon-muted">Source: {selected.evidence.title}, {selected.evidence.section}.</p>
            </section>
          )}
          {!decision && (role === 'reviewer'
            ? <ReviewDecisionForm key={selected.id} onRecord={record} />
            : <p className="beacon-muted">Waiting for a reviewer’s decision.</p>)}
        </section>
      </div>
    </main>
  );
}
