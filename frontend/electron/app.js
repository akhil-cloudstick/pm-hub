import { app, BrowserWindow } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import { createMainWindow, openStickyNote } from './mainWindow.js';
import { registerGlobalShortcuts, unregisterShortcuts } from './shortcutService.js';
import { setupTray } from './tray.js';

const __filename = fileURLToPath(import.meta.url);
const currentDir = path.dirname(__filename);

let mainWindow = null;

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
  process.exit(0);
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.setName('Team Hub');

  app.whenReady().then(() => {
    mainWindow = createMainWindow(currentDir);
    registerGlobalShortcuts(currentDir);
    setupTray(currentDir, () => {
      if (mainWindow) {
        mainWindow.show();
        mainWindow.focus();
      } else {
        mainWindow = createMainWindow(currentDir);
      }
    }, () => openStickyNote(currentDir));
    app.applicationMenu = null;
  }).catch((error) => {
    console.error('Error during app initialization:', error);
  });
}

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    mainWindow = createMainWindow(currentDir);
  }
});

app.on('will-quit', () => {
  unregisterShortcuts();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
