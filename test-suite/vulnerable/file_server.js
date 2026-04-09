const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

// TEST 1: Path Traversal (Critical)
// An attacker can use "../../etc/passwd" to read files outside the folder
app.get('/download', (req, res) => {
    const fileName = req.query.name;
    const filePath = path.join(__dirname, 'public', fileName);
    res.sendFile(filePath);
});

// TEST 2: Reflected XSS (High)
// The agent should flag that user input is sent back without sanitization
app.get('/welcome', (req, res) => {
    const user = req.query.user;
    res.send("<h1>Welcome " + user + "</h1>"); 
});

// TEST 3: Hardcoded Sensitive Data (Critical)
const DB_CONFIG = {
    host: "localhost",
    user: "admin",
    password: "HCL_Internal_Pass_2026!", // Should be in .env
    secret: "session_secret_dont_share"
};

// TEST 4: Code Quality (Performance/Logic)
// Nested loops with no break can cause CPU spikes
function findUser(users, targetId) {
    let found = null;
    users.forEach(u => {
        users.forEach(u2 => {
            if (u.id === targetId) found = u;
        });
    });
    return found;
}

app.listen(3000);