const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desk', { drag: (name, data) => ipcRenderer.send('drag', name, data), update: (url, sha) => ipcRenderer.invoke('update', url, sha), onUpdate: f => { ipcRenderer.removeAllListeners('update-pc'); ipcRenderer.on('update-pc', (e, p) => f(p)); } });
