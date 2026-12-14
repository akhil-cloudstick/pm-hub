import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { useToast } from '../../components/Toast';
import { useAppData } from '../../data/store/AppDataProvider';
import { useRole } from '../../theme/RoleProvider';
import { usePermissions } from '../../theme/PermissionsProvider';
import type { IntakeNote } from '../../data/intake';
import './IntakeNotes.css';

export function IntakeNotes() {
  const { show } = useToast();
  const { user } = useRole();
  const { canEdit } = usePermissions();
  const { notes, addNote, convertNoteToTask, dismissNote } = useAppData();
  const [showLogForm, setShowLogForm] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [project, setProject] = useState('CloudHouse ERP');

  const canDecide = canEdit('intake', user.role);

  function convertToTask(note: IntakeNote) {
    convertNoteToTask(note);
    show(`Task created from note: "${note.title}"`);
  }
  function dismiss(note: IntakeNote) {
    dismissNote(note);
    show('Note dismissed — no task created');
  }

  function submitNote() {
    const t = title.trim();
    if (!t) {
      show('Give the note a title first');
      return;
    }
    addNote({ title: t, body: body.trim() || t, from: `${user.name} (${user.role})`, project, time: 'just now' });
    show('Note added');
    setTitle('');
    setBody('');
    setShowLogForm(false);
  }

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Intake Notes</h2>
          <p>Urgent requests and fix asks land here first — only a PM or Admin turns one into a task</p>
        </div>
        <div className="th-toolbar">
          <Badge tone="warn">{notes.length} unread</Badge>
          <Button variant="primary" onClick={() => setShowLogForm((v) => !v)}>
            + Log a note
          </Button>
        </div>
      </div>

      {showLogForm && (
        <Panel title="Log a new intake note">
          <div className="th-note-form">
            <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <textarea placeholder="Details" value={body} onChange={(e) => setBody(e.target.value)} />
            <input placeholder="Project" value={project} onChange={(e) => setProject(e.target.value)} />
            <div className="th-note-form-actions">
              <Button variant="ghost" onClick={() => setShowLogForm(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={submitNote}>
                Save note
              </Button>
            </div>
          </div>
        </Panel>
      )}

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
              {canDecide && (
                <div className="th-note-actions">
                  <Button variant="ghost" onClick={() => dismiss(note)}>
                    Dismiss
                  </Button>
                  <Button variant="primary" onClick={() => convertToTask(note)}>
                    Convert to task
                  </Button>
                </div>
              )}
            </div>
          ))}
          {notes.length === 0 && <p className="th-note-empty">No intake notes right now.</p>}
        </div>
      </Panel>
    </>
  );
}
