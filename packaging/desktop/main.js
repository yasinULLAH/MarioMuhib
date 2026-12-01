// Electron shell for Super Muhib Bros.
// Loads the bundled www/ folder from disk, so the game is fully playable offline.
const { app, BrowserWindow } = require('electron');
const path = require('node:path');

// The game starts its audio on user interaction, but this avoids any chance of
// the audio context being blocked by Chromium's autoplay policy.
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

let win = null;

const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
}

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 640,
    minHeight: 400,
    fullscreen: true,
    backgroundColor: '#0b1120',
    autoHideMenuBar: true,
    title: 'Super Muhib Bros',
    icon: path.join(__dirname, 'www', 'icon-512.png'),
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      backgroundThrottling: false,
    },
  });

  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname, 'www', 'index.html'));

  win.once('ready-to-show', () => {
    win.show();
    win.focus();
    win.setFullScreen(true);
  });

  // Keep the game inside its own window; never open browsers or new windows.
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file://')) event.preventDefault();
  });

  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    const toggleFullscreen =
      input.key === 'F11' || (input.key === 'Enter' && (input.alt || input.meta));
    if (toggleFullscreen) {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    }
    if (input.key === 'F12') {
      win.webContents.toggleDevTools();
      event.preventDefault();
    }
  });

  win.on('closed', () => {
    win = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
