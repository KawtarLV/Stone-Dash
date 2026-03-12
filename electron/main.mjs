import { app, BrowserWindow } from 'electron';
import path from 'node:path'; // ✅ Correct import for ES Modules
import { fileURLToPath } from 'node:url'; // ✅ Fix __dirname issue


// Fix __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const createWindow = () => {
  const win = new BrowserWindow({
    width: 600,
    height: 700,
    icon: path.join(__dirname, '../icons/app-icon.icns'), // ✅ Use the correct path
    webPreferences: {
      nodeIntegration: true,
    },
  });

  win.loadURL('http://localhost:5173'); // Loads Vite dev server
};

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
