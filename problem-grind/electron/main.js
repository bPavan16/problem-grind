const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const db = require('../db/database');

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    // Load Vite dev server in development
    mainWindow.loadURL('http://localhost:5173');

    // Open DevTools in development
    mainWindow.webContents.openDevTools();

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

// IPC Handlers
ipcMain.handle('get-questions', () => {
    try {
        return db.prepare('SELECT * FROM questions ORDER BY id').all();
    } catch (error) {
        console.error('Error fetching questions:', error);
        return [];
    }
});

ipcMain.handle('toggle-solved', (_, { id, solved }) => {
    try {
        db.prepare('UPDATE questions SET solved=? WHERE id=?').run(solved, id);

        if (solved) {
            const today = new Date().toISOString().split('T')[0];
            db.prepare(
                'INSERT INTO solved_log (question_id, solved_date) VALUES (?, ?)'
            ).run(id, today);
        } else {
            // Remove from log if unchecked
            const today = new Date().toISOString().split('T')[0];
            db.prepare(
                'DELETE FROM solved_log WHERE question_id=? AND solved_date=?'
            ).run(id, today);
        }

        return { success: true };
    } catch (error) {
        console.error('Error toggling solved:', error);
        return { success: false, error: error.message };
    }
});

ipcMain.handle('add-question', (_, { title, difficulty, topic }) => {
    try {
        const result = db.prepare(
            'INSERT INTO questions (title, difficulty, topic) VALUES (?, ?, ?)'
        ).run(title, difficulty, topic);

        return {
            success: true,
            id: result.lastInsertRowid
        };
    } catch (error) {
        console.error('Error adding question:', error);
        return { success: false, error: error.message };
    }
});

ipcMain.handle('delete-question', (_, { id }) => {
    try {
        db.prepare('DELETE FROM solved_log WHERE question_id=?').run(id);
        db.prepare('DELETE FROM questions WHERE id=?').run(id);
        return { success: true };
    } catch (error) {
        console.error('Error deleting question:', error);
        return { success: false, error: error.message };
    }
});

ipcMain.handle('get-calendar-data', () => {
    try {
        const data = db.prepare(`
      SELECT solved_date, COUNT(*) as count
      FROM solved_log
      GROUP BY solved_date
    `).all();

        return data;
    } catch (error) {
        console.error('Error fetching calendar data:', error);
        return [];
    }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});
