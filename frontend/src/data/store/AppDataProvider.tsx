import { createContext, useContext, useState, type ReactNode } from 'react';
import { TASK_ROWS, type TaskRow } from '../tasks';
import { INTAKE_NOTES, type IntakeNote } from '../intake';
import { FIX_REQUESTS, SKILLS, type FixRequest, type Skill } from '../skills';
import { ASSIGNED_WORK, UNASSIGNED_WORK, type WorkItem } from '../myWork';
import { BUGS, type Bug } from '../bugs';
import { RECENT_UPDATES as INITIAL_ACTIVITY } from '../dashboard';
import type { Todo } from '../todos';

export interface ActivityEntry {
  id: string;
  name: string;
  text: string;
  time: string;
}

export interface DailyUpdateEntry {
  id: string;
  person: string;
  project: string;
  taskId?: string;
  taskName?: string;
  done: string;
  pending: string;
  next: string;
  link?: string;
  time: string;
}

interface AppDataContextValue {
  tasks: TaskRow[];
  addTask: (row: Omit<TaskRow, 'id'>) => void;
  updatesForTask: (taskId: string) => DailyUpdateEntry[];

  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  convertTodoToTask: (todo: Todo, assignee: string) => void;

  notes: IntakeNote[];
  addNote: (note: Omit<IntakeNote, 'id'>) => void;
  convertNoteToTask: (note: IntakeNote) => void;
  dismissNote: (note: IntakeNote) => void;

  skills: Skill[];
  addSkill: (skill: Omit<Skill, 'id'>) => void;
  updateSkill: (id: string, patch: Partial<Omit<Skill, 'id'>>) => void;
  fixRequests: FixRequest[];
  addFixRequest: (req: Omit<FixRequest, 'id'>) => void;
  approveFixRequest: (req: FixRequest) => void;
  rejectFixRequest: (req: FixRequest) => void;

  assigned: WorkItem[];
  unassigned: WorkItem[];
  claimWork: (item: WorkItem) => { ok: boolean; message: string };
  startWork: (item: WorkItem) => void;
  finishWork: (item: WorkItem, summary: string) => void;
  reassignWork: (item: WorkItem, toName: string) => void;

  bugs: Bug[];
  addBug: (bug: Omit<Bug, 'id'>) => void;
  verifyBug: (bug: Bug) => void;
  reopenBug: (bug: Bug) => void;

  activity: ActivityEntry[];
  logActivity: (entry: Omit<ActivityEntry, 'id' | 'time'>) => void;

  updates: DailyUpdateEntry[];
  addUpdate: (entry: Omit<DailyUpdateEntry, 'id' | 'time'>) => void;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<TaskRow[]>(TASK_ROWS);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [notes, setNotes] = useState<IntakeNote[]>(INTAKE_NOTES);
  const [skills, setSkills] = useState<Skill[]>(SKILLS);
  const [fixRequests, setFixRequests] = useState<FixRequest[]>(FIX_REQUESTS);
  const [assigned, setAssigned] = useState<WorkItem[]>(ASSIGNED_WORK);
  const [unassigned, setUnassigned] = useState<WorkItem[]>(UNASSIGNED_WORK);
  const [bugs, setBugs] = useState<Bug[]>(BUGS);
  const [activity, setActivity] = useState<ActivityEntry[]>(INITIAL_ACTIVITY.map((a, i) => ({ id: `seed-${i}`, ...a })));
  const [updates, setUpdates] = useState<DailyUpdateEntry[]>([]);

  function logActivity(entry: Omit<ActivityEntry, 'id' | 'time'>) {
    setActivity((prev) => [{ id: `a-${Date.now()}`, time: 'just now', ...entry }, ...prev]);
  }

  function addTask(row: Omit<TaskRow, 'id'>) {
    setTasks((prev) => [...prev, { id: `t-${Date.now()}`, ...row }]);
  }
  function updatesForTask(taskId: string) {
    return updates.filter((u) => u.taskId === taskId);
  }

  function addTodo(text: string) {
    setTodos((prev) => [{ id: `td-${Date.now()}`, text, done: false, createdAt: 'just now' }, ...prev]);
  }
  function toggleTodo(id: string) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }
  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }
  function convertTodoToTask(todo: Todo, assignee: string) {
    setTodos((prev) => prev.filter((t) => t.id !== todo.id));
    addTask({
      level: 1,
      name: `Task — ${todo.text}`,
      assignee: assignee || 'Unassigned',
      status: 'not-started',
      percent: 0,
      updated: 'just now',
    });
    logActivity({ name: 'You', text: `task created from todo: "${todo.text}"` });
  }

  function addSkill(skill: Omit<Skill, 'id'>) {
    setSkills((prev) => [...prev, { id: `s-${Date.now()}`, ...skill }]);
  }
  function updateSkill(id: string, patch: Partial<Omit<Skill, 'id'>>) {
    setSkills((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function addNote(note: Omit<IntakeNote, 'id'>) {
    setNotes((prev) => [{ id: `n-${Date.now()}`, ...note }, ...prev]);
  }
  function convertNoteToTask(note: IntakeNote) {
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
    addTask({
      level: 1,
      name: `Task — ${note.title}`,
      assignee: 'Unassigned',
      status: 'not-started',
      percent: 0,
      updated: 'just now',
    });
    logActivity({ name: note.from, text: `task created from intake note: "${note.title}"` });
  }
  function dismissNote(note: IntakeNote) {
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
  }

  function addFixRequest(req: Omit<FixRequest, 'id'>) {
    setFixRequests((prev) => [{ id: `f-${Date.now()}`, ...req }, ...prev]);
  }
  function approveFixRequest(req: FixRequest) {
    setFixRequests((prev) => prev.filter((r) => r.id !== req.id));
    logActivity({ name: 'PM', text: `approved fix for ${req.skillName} — new version is live` });
  }
  function rejectFixRequest(req: FixRequest) {
    setFixRequests((prev) => prev.filter((r) => r.id !== req.id));
  }

  function claimWork(item: WorkItem) {
    const stillThere = unassigned.find((w) => w.id === item.id);
    if (!stillThere) return { ok: false, message: `Already claimed — try another item` };
    setUnassigned((prev) => prev.filter((w) => w.id !== item.id));
    setAssigned((prev) => [...prev, { ...item, status: 'in-progress' }]);
    logActivity({ name: 'You', text: `claim — took "${item.title}"` });
    return { ok: true, message: `Claimed "${item.title}"` };
  }
  function startWork(item: WorkItem) {
    setAssigned((prev) => prev.map((w) => (w.id === item.id ? { ...w, status: 'in-progress' } : w)));
  }
  function finishWork(item: WorkItem, summary: string) {
    setAssigned((prev) => prev.filter((w) => w.id !== item.id));
    logActivity({ name: 'You', text: `done — ${summary || item.title}` });
  }
  function reassignWork(item: WorkItem, toName: string) {
    setAssigned((prev) =>
      prev.map((w) =>
        w.id === item.id ? { ...w, handoffWarning: `may have unpushed work from ${toName === item.title ? '' : 'previous assignee'}`.trim() } : w
      )
    );
    logActivity({ name: 'PM', text: `reassigned "${item.title}" to ${toName}` });
  }

  function addBug(bug: Omit<Bug, 'id'>) {
    setBugs((prev) => [{ id: `b-${Date.now()}`, ...bug }, ...prev]);
  }
  function verifyBug(bug: Bug) {
    setBugs((prev) => prev.map((b) => (b.id === bug.id ? { ...b, status: 'closed' } : b)));
  }
  function reopenBug(bug: Bug) {
    setBugs((prev) => prev.map((b) => (b.id === bug.id ? { ...b, status: 'open' } : b)));
  }

  function addUpdate(entry: Omit<DailyUpdateEntry, 'id' | 'time'>) {
    setUpdates((prev) => [{ id: `u-${Date.now()}`, time: 'just now', ...entry }, ...prev]);
    logActivity({ name: entry.person, text: `log — ${entry.done || 'end-of-day update'}` });
  }

  return (
    <AppDataContext.Provider
      value={{
        tasks,
        addTask,
        updatesForTask,
        todos,
        addTodo,
        toggleTodo,
        deleteTodo,
        convertTodoToTask,
        notes,
        addNote,
        convertNoteToTask,
        dismissNote,
        skills,
        addSkill,
        updateSkill,
        fixRequests,
        addFixRequest,
        approveFixRequest,
        rejectFixRequest,
        assigned,
        unassigned,
        claimWork,
        startWork,
        finishWork,
        reassignWork,
        bugs,
        addBug,
        verifyBug,
        reopenBug,
        activity,
        logActivity,
        updates,
        addUpdate,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within an AppDataProvider');
  return ctx;
}
