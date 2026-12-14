const { app, BrowserWindow, Tray, Menu, globalShortcut, screen } = require('electron');
const path = require('path');

const DEV_URL = 'http://localhost:5180';
const isDev = !app.isPackaged;

let mainWindow = null;
let stickyWindow = null;
let tray = null;

function loadRoute(win, route) {
  if (isDev) {
    win.loadURL(`${DEV_URL}${route}`);
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'), { hash: route });
  }
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 640,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  loadRoute(mainWindow, '/');
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function toggleMainWindow() {
  if (mainWindow) {
    mainWindow.show();
    mainWindow.focus();
  } else {
    createMainWindow();
  }
}

function openStickyNote() {
  if (stickyWindow) {
    stickyWindow.show();
    stickyWindow.focus();
    return;
  }
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  stickyWindow = new BrowserWindow({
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
    },
  });
  loadRoute(stickyWindow, '/sticky-note');
  stickyWindow.on('closed', () => {
    stickyWindow = null;
  });
}

app.whenReady().then(() => {
  createMainWindow();

  tray = new Tray(path.join(__dirname, 'icon.png'));
  tray.setToolTip('Team Hub');
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: 'Show App', click: toggleMainWindow },
      { label: 'Quick Note', click: openStickyNote },
      { type: 'separator' },
      { label: 'Quit', click: () => app.quit() },
    ])
  );
  tray.on('click', toggleMainWindow);

  globalShortcut.register('CommandOrControl+Shift+N', openStickyNote);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
