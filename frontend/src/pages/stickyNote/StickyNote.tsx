import { useState } from 'react';
import { useAppData } from '../../data/store/AppDataProvider';
import './StickyNote.css';

export function StickyNote() {
  const { addNote } = useAppData();
  const [text, setText] = useState('');

  function save() {
    const t = text.trim();
    if (t) {
      addNote({ title: t.slice(0, 60), body: t, from: 'Quick note', project: 'Unassigned', time: 'just now' });
    }
    closeWindow();
  }

  function closeWindow() {
    window.close();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') closeWindow();
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) save();
  }

  return (
    <div className="th-sticky">
      <textarea
        autoFocus
        placeholder="Quick note or todo… (Ctrl/Cmd+Enter to save, Esc to cancel)"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <div className="th-sticky-actions">
        <button onClick={closeWindow}>Cancel</button>
        <button className="primary" onClick={save}>
          Save
        </button>
      </div>
    </div>
  );
}
