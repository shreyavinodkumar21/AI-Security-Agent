const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();


app.get('/download', (req, res) => {
    const fileName = req.query.name;

    // Prevent path traversal: resolve the full path and confirm it stays
    // within the intended public directory before serving the file.
    const baseDir = path.resolve(__dirname, 'public');
    const filePath = path.resolve(baseDir, fileName);

    if (!filePath.startsWith(baseDir + path.sep)) {
        return res.status(403).send('Access denied.');
    }

    res.sendFile(filePath);
});


app.get('/welcome', (req, res) => {
    const user = req.query.user;

    // Escape HTML special characters to prevent reflected XSS.
    const escapeHtml = (str) => String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;');

    res.send(`<h1>Welcome ${escapeHtml(user)}</h1>`);
});


// Load all secrets from environment variables — never hardcode credentials.
const DB_CONFIG = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    secret: process.env.SESSION_SECRET
};


// Single-pass O(n) lookup — the previous O(n²) nested loop was a
// potential DoS vector against large user arrays.
function findUser(users, targetId) {
    return users.find(u => u.id === targetId) || null;
}

app.listen(3000);




