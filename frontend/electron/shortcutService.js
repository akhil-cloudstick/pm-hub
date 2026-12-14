import { globalShortcut } from 'electron';
import { openStickyNote } from './mainWindow.js';

const STICKY_NOTE_SHORTCUT = 'CommandOrControl+Shift+N';

export function registerGlobalShortcuts(currentDir) {
  globalShortcut.register(STICKY_NOTE_SHORTCUT, () => openStickyNote(currentDir));
}

export function unregisterShortcuts() {
  globalShortcut.unregisterAll();
}
