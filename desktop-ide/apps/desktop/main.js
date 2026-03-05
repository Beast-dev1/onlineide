const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

const isDev = process.env.NODE_ENV !== 'production';
const PORT = process.env.PORT || 3000;
const WEB_URL_DEV = `http://localhost:${PORT}`;

let nextProcess = null;

function createWindow(url) {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });
  win.loadURL(url);
  win.on('closed', () => {
    if (nextProcess && !isDev) {
      nextProcess.kill();
      nextProcess = null;
    }
  });
}

function startNextStandalone() {
  const webDir = path.join(__dirname, '..', 'web');
  const standalonePath = path.join(webDir, '.next', 'standalone');
  const serverPath = path.join(standalonePath, 'server.js');
  return new Promise((resolve, reject) => {
    nextProcess = spawn('node', [serverPath], {
      cwd: path.join(standalonePath),
      env: { ...process.env, PORT: String(PORT) },
      stdio: 'pipe',
    });
    nextProcess.stdout.on('data', (d) => process.stdout.write(d));
    nextProcess.stderr.on('data', (d) => process.stderr.write(d));
    nextProcess.on('error', reject);
    nextProcess.on('exit', (code) => {
      nextProcess = null;
      if (code !== 0 && code !== null) reject(new Error(`Next exited ${code}`));
    });
    setTimeout(() => resolve(), 2000);
  });
}

app.whenReady().then(async () => {
  let url = WEB_URL_DEV;
  if (!isDev) {
    try {
      await startNextStandalone();
      url = WEB_URL_DEV;
    } catch (e) {
      console.error('Failed to start Next.js standalone', e);
      url = WEB_URL_DEV;
    }
  }
  createWindow(url);
});

app.on('window-all-closed', () => {
  if (nextProcess) {
    nextProcess.kill();
    nextProcess = null;
  }
  app.quit();
});
