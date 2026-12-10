const { spawn } = require('child_process');

const child = spawn(
    "cmd.exe",
    ["/c", "start", "Terminale virtuale creato 09_12_2026", "powershell.exe", "-NoExit"],

    {
        cwd: process.cwd(),
        detached: true,
        stdio: 'ignore',
        windowsHide: true
    }
);

child.on('error', (err) => {
    console.error('Errore durante lavvio del processo figlio:', err);
});

child.unref();