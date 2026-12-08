import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { useToast } from '../../components/Toast';
import { INTAKE_NOTES, type IntakeNote } from '../../data/intake';
import './IntakeNotes.css';

export function IntakeNotes() {
  const { show } = useToast();
  const [notes, setNotes] = useState<IntakeNote[]>(INTAKE_NOTES);

  // Single inline action, per the usability audit fix: note -> task is one
  // click, pre-filled, instead of a separate add-task flow.
  function convertToTask(note: IntakeNote) {
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
    show(`Task created from note: "${note.title}"`);
  }
  function dismiss(note: IntakeNote) {
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
    show('Note dismissed — no task created');
  }

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Intake Notes</h2>
          <p>Urgent requests and fix asks land here first — only a PM turns one into a task</p>
        </div>
        <div className="th-toolbar">
          <Badge tone="warn">{notes.length} unread</Badge>
        </div>
      </div>

      <Panel>
        <div className="th-row-list">
          {notes.map((note) => (
            <div className="th-note-card" key={note.id}>
              <div className="th-note-head">
                <b>{note.title}</b>
                <span>
                  {note.from} · {note.project} · {note.time}
                </span>
              </div>
              <p className="th-note-body">{note.body}</p>
              <div className="th-note-actions">
                <Button variant="ghost" onClick={() => dismiss(note)}>
                  Dismiss
                </Button>
                <Button variant="primary" onClick={() => convertToTask(note)}>
                  Convert to task
                </Button>
              </div>
            </div>
          ))}
          {notes.length === 0 && <p className="th-note-empty">No intake notes right now.</p>}
        </div>
      </Panel>
    </>
  );
}
