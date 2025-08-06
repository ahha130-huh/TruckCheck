const { app, BrowserWindow } = require('electron');
const path = require('path');
const url = require('url');

const isDev = process.env.NODE_ENV !== 'production';

function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  if (isDev) {
    // In development, load the Next.js development server
    mainWindow.loadURL('http://localhost:9002');
    // Open the DevTools.
    mainWindow.webContents.openDevTools();
  } else {
    // In production, load the built Next.js app
    const serverPath = path.join(__dirname, '.next/server/app/index.html');
     mainWindow.loadURL(`file://${path.join(__dirname, '.next/server/app/index.html')}`);
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
