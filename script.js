const API_URL = "http://localhost:3000";
let currentUser = null;
let isSignup = false;

// 📢 1. Custom Center Pop-up Logic
function showAlert(message) {
    const toast = document.getElementById('customAlert');
    const msgSpan = document.getElementById('alertMsg');
    
    if (toast && msgSpan) {
        msgSpan.innerText = message;
        toast.style.display = 'block';

        // 1.5 seconds apram automatic-aa close aagum
        setTimeout(() => {
            toast.style.display = 'none';
        }, 1500);
    } else {
        alert(message);
    }
}

// 🔄 2. Toggle Login/Signup UI
function toggleAuth() {
    isSignup = !isSignup;
    document.getElementById('regName').style.display = isSignup ? 'block' : 'none';
    document.getElementById('authTitle').innerText = isSignup ? 'Join Focus Mode ✨' : 'Focus Mode Login 🛡️';
    document.getElementById('authBtn').innerText = isSignup ? 'Sign Up' : 'Login';
}

// 🔐 3. Authentication (Login/Signup) Logic
document.getElementById('authBtn').addEventListener('click', async () => {
    const email = document.getElementById('authEmail').value.trim();
    const pass = document.getElementById('authPass').value.trim();
    const name = document.getElementById('regName').value.trim();

    if (!email || !pass || (isSignup && !name)) {
        return showAlert("Ellaa fields-aiyum fill pannunga! ⚠️");
    }

    const endpoint = isSignup ? '/signup' : '/login';
    const body = isSignup ? { name, email, password: pass } : { email, password: pass };

    try {
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        const data = await res.json();

        if (data.success) {
            if (isSignup) {
                // ✅ SIGNUP SUCCESS Logic
                showAlert("Signup Successful! Switching to Login... 🔄");
                
                // 1.5 Second kaatittu apram Login page-ku pogum
                setTimeout(() => {
                    toggleAuth();
                }, 1500);
                
            } else {
                // ✅ LOGIN SUCCESS Logic
                currentUser = email;
                showAlert(`Logging you in, ${data.name}... 🚀`);
                
                // 1 Second kaatittu apram App kulla pogum
                setTimeout(() => {
                    document.getElementById('authOverlay').style.display = 'none';
                    document.getElementById('mainApp').style.display = 'block';
                    updateUI(data.sites || []);
                }, 1000);
            }
        } else {
            showAlert(data.message);
        }
    } catch (err) {
        showAlert("Backend server connect aagala! ❌");
    }
});

// ➕ 4. Add Site
document.getElementById('focusBtn').addEventListener('click', async () => {
    const site = document.getElementById('siteInput').value.trim();
    if (!site) return showAlert("Website name type pannunga!");

    try {
        const res = await fetch(`${API_URL}/add-site`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: currentUser, site })
        });
        const data = await res.json();
        if (data.success) {
            showAlert(`${site} added! 🎯`);
            updateUI(data.sites);
            document.getElementById('siteInput').value = ""; 
        }
    } catch (err) {
        showAlert("Error adding site!");
    }
});

// ❌ 5. Remove Site
async function removeSite(site) {
    try {
        const res = await fetch(`${API_URL}/remove-site`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: currentUser, site })
        });
        const data = await res.json();
        if (data.success) {
            showAlert("Site removed! 🗑️");
            updateUI(data.sites);
        }
    } catch (err) {
        showAlert("Error removing site!");
    }
}

// 🖼️ 6. Update UI List
function updateUI(sites) {
    const list = document.getElementById('siteList');
    list.innerHTML = "";
    sites.forEach(s => {
        list.innerHTML += `
            <div class="site-item">
                <span>${s}</span>
                <span class="remove-btn" onclick="removeSite('${s}')">Remove</span>
            </div>
        `;
    });
}