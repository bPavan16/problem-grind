const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    getQuestions: () => ipcRenderer.invoke('get-questions'),
    toggleSolved: (data) => ipcRenderer.invoke('toggle-solved', data),
    addQuestion: (data) => ipcRenderer.invoke('add-question', data),
    deleteQuestion: (data) => ipcRenderer.invoke('delete-question', data),
    getCalendarData: () => ipcRenderer.invoke('get-calendar-data')
});
