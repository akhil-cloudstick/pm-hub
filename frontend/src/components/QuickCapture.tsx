import { useEffect, useState } from 'react';
import { Button } from './Button';
import { Select } from './Select';
import { useToast } from './Toast';
import { useAppData } from '../data/store/AppDataProvider';
import { useRole } from '../theme/RoleProvider';
import { MEMBERS } from '../data/members';
import './QuickCapture.css';

type Tab = 'todo' | 'task' | 'bug';

export function QuickCapture() {
  const { show } = useToast();
  const { user } = useRole();
  const { addTask, addBug, todos, addTodo, toggleTodo, deleteTodo, convertTodoToTask } = useAppData();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('todo');

  const [todoText, setTodoText] = useState('');
  const [convertingId, setConvertingId] = useState<string | null>(null);
  const [convertAssignee, setConvertAssignee] = useState('');

  const [taskTitle, setTaskTitle] = useState('');
  const [bugTitle, setBugTitle] = useState('');
  const [bugDesc, setBugDesc] = useState('');

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setTab('todo');
        setOpen(true);
      }
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function submitTodo() {
    const t = todoText.trim();
    if (!t) return;
    addTodo(t);
    setTodoText('');
  }

  function startConvert(id: string) {
    setConvertingId(id);
    setConvertAssignee('');
  }
  function confirmConvert(todo: (typeof todos)[number]) {
    convertTodoToTask(todo, convertAssignee);
    show(`Task created from "${todo.text}"`);
    setConvertingId(null);
  }

  function submitTask() {
    const t = taskTitle.trim();
    if (!t) {
      show('Give it a title first');
      return;
    }
    addTask({ level: 1, name: `Task — ${t}`, assignee: 'Unassigned', status: 'not-started', percent: 0, updated: 'just now' });
    show(`Task added — "${t}"`);
    setTaskTitle('');
    setOpen(false);
  }

  function submitBug() {
    const t = bugTitle.trim();
    if (!t) {
      show('Give it a title first');
      return;
    }
    addBug({
      number: '#new',
      title: t,
      subtitle: bugDesc || `Reported by ${user.name}`,
      module: 'billing',
      status: 'open',
      reporter: user.name,
      attachments: [],
    });
    show(`Bug added — "${t}"`);
    setBugTitle('');
    setBugDesc('');
    setOpen(false);
  }

  return (
    <>
      <button
        className="th-quick-fab"
        onClick={() => setOpen(true)}
        title="Quick capture (Ctrl/Cmd+Shift+N): todos, tasks, bugs"
        aria-label="Quick add"
      >
        +
      </button>

      {open && (
        <div className="th-quick-overlay" onClick={() => setOpen(false)}>
          <div className="th-quick-panel" onClick={(e) => e.stopPropagation()}>
            <div className="th-quick-tabs">
              <button className={tab === 'todo' ? 'active' : ''} onClick={() => setTab('todo')}>
                Todo
              </button>
              <button className={tab === 'task' ? 'active' : ''} onClick={() => setTab('task')}>
                Task
              </button>
              <button className={tab === 'bug' ? 'active' : ''} onClick={() => setTab('bug')}>
                Bug
              </button>
              <button className="th-quick-close" onClick={() => setOpen(false)} aria-label="Close">
                Close
              </button>
            </div>

            {tab === 'todo' && (
              <div className="th-quick-todo">
                <p className="th-quick-hint">
                  A quick personal note — not a task until you convert it. Press Ctrl/Cmd+Shift+N anywhere to open this.
                </p>
                <div className="th-todo-add">
                  <input
                    autoFocus
                    placeholder="New todo…"
                    value={todoText}
                    onChange={(e) => setTodoText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && submitTodo()}
                  />
                  <Button variant="small-good" onClick={submitTodo}>
                    Add
                  </Button>
                </div>
                <div className="th-todo-list">
                  {todos.length === 0 && <p className="th-todo-empty">No todos yet — add one above.</p>}
                  {todos.map((t) => (
                    <div className="th-todo-item" key={t.id}>
                      <label className="th-todo-check">
                        <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
                        <span className={t.done ? 'th-todo-done' : ''}>{t.text}</span>
                      </label>
                      <div className="th-todo-actions">
                        <Button variant="ghost" onClick={() => startConvert(t.id)}>
                          Convert to task
                        </Button>
                        <Button variant="small-bad" onClick={() => deleteTodo(t.id)}>
                          Delete
                        </Button>
                      </div>
                      {convertingId === t.id && (
                        <div className="th-todo-convert">
                          <Select value={convertAssignee} onChange={(e) => setConvertAssignee(e.target.value)}>
                            <option value="">Assign to…</option>
                            {MEMBERS.map((m) => (
                              <option key={m.id} value={m.name}>
                                {m.name}
                              </option>
                            ))}
                          </Select>
                          <Button variant="ghost" onClick={() => setConvertingId(null)}>
                            Cancel
                          </Button>
                          <Button variant="primary" onClick={() => confirmConvert(t)}>
                            Create task
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'task' && (
              <div className="th-quick-form">
                <p className="th-quick-hint">Add a task without navigating into a project first.</p>
                <input
                  autoFocus
                  placeholder="Task title"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                />
                <div className="th-quick-actions">
                  <Button variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={submitTask}>
                    Add task
                  </Button>
                </div>
              </div>
            )}

            {tab === 'bug' && (
              <div className="th-quick-form">
                <p className="th-quick-hint">Add a bug without navigating into a project first.</p>
                <input autoFocus placeholder="Bug title" value={bugTitle} onChange={(e) => setBugTitle(e.target.value)} />
                <textarea
                  placeholder="Optional one-line description"
                  value={bugDesc}
                  onChange={(e) => setBugDesc(e.target.value)}
                />
                <div className="th-quick-actions">
                  <Button variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={submitBug}>
                    Add bug
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
