import { Tray, Menu, app, nativeImage } from 'electron';
import path from 'path';

let tray = null;

export function setupTray(currentDir, onShowApp, onQuickNote) {
  const iconPath = path.join(currentDir, 'icon.png');
  tray = new Tray(nativeImage.createFromPath(iconPath));
  tray.setToolTip('Team Hub');
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: 'Show App', click: onShowApp },
      { label: 'Quick Note', click: onQuickNote },
      { type: 'separator' },
      { label: 'Quit', click: () => app.quit() },
    ])
  );
  tray.on('click', onShowApp);
  return tray;
}
