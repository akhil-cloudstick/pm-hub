import { BrowserWindow, screen } from 'electron';
import path from 'path';

let win = null;
let stickyWin = null;

// The app uses HashRouter so the same "#/route" addressing works whether
// loaded from the Vite dev server or from a packaged file:// index.html.
function loadRoute(target, currentDir, route) {
  const startUrl = process.env.ELECTRON_START_URL;
  if (startUrl) {
    target.loadURL(`${startUrl}/#${route}`);
  } else {
    target.loadFile(path.join(currentDir, '..', 'dist', 'index.html'), { hash: route });
  }
}

export function createMainWindow(currentDir) {
  if (win) return win;
  win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: '#07080a',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  loadRoute(win, currentDir, '/');

  win.on('closed', () => {
    win = null;
  });

  return win;
}

export function openStickyNote(currentDir) {
  if (stickyWin) {
    stickyWin.show();
    stickyWin.focus();
    return stickyWin;
  }
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  stickyWin = new BrowserWindow({
    width: 320,
    height: 220,
    x: width - 340,
    y: height - 260,
    frame: false,
    resizable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  loadRoute(stickyWin, currentDir, '/sticky-note');

  stickyWin.on('closed', () => {
    stickyWin = null;
  });

  return stickyWin;
}
