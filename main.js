const { app, BrowserWindow, Menu } = require('electron');

let mainWindow;

app.on('ready', () => {
  // Create the main application window
  mainWindow = new BrowserWindow({
    width: 800, // Fixed width of the window
    height: 600, // Fixed height of the window
    resizable: false, // Prevent resizing
    center: true, // Center the window on the screen
    webPreferences: {
      nodeIntegration: true, // Enable Node.js integration
      contextIsolation: false, // Disable context isolation (if needed for compatibility)
    },
  });

  // Load the main HTML file
  mainWindow.loadURL(`file://${__dirname}/index.html`);

  // Disable the default menu
  Menu.setApplicationMenu(null);

  // Optional: Handle the window close event
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
});

// Quit the app when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Re-create a window in the app when the dock icon is clicked (macOS)
app.on('activate', () => {
  if (mainWindow === null) {
    app.emit('ready');
  }
});