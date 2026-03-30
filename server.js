const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let users = {}; // Database maari data inga store aagum

// 🚀 1. SIGNUP
app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;
    if (users[email]) return res.status(400).json({ success: false, message: "Already registered!" });
    
    users[email] = { name, password, sites: [] }; // Oru empty sites array create panrom
    res.json({ success: true, message: "Signup Success!" });
});

// 🔑 2. LOGIN
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (users[email] && users[email].password === password) {
        res.json({ success: true, name: users[email].name, sites: users[email].sites });
    } else {
        res.status(401).json({ success: false, message: "Invalid login!" });
    }
});

// ➕ 3. ADD SITE (Backend storage)
app.post('/add-site', (req, res) => {
    const { email, site } = req.body;
    if (users[email]) {
        users[email].sites.push(site);
        res.json({ success: true, sites: users[email].sites });
    }
});

// ❌ 4. REMOVE SITE
app.post('/remove-site', (req, res) => {
    const { email, site } = req.body;
    if (users[email]) {
        users[email].sites = users[email].sites.filter(s => s !== site);
        res.json({ success: true, sites: users[email].sites });
    }
});

app.listen(3000, () => console.log('🚀 Backend running on port 3000'));