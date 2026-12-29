// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.menu-toggle');
    const links = document.querySelector('.nav-links');
    if (toggle) {
        toggle.addEventListener('click', () => links.classList.toggle('active'));
    }

    // Active nav link
    const current = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => {
        if (a.getAttribute('href') === current) a.classList.add('active');
    });
});

// LocalStorage helpers
const DB = {
    get: (key) => JSON.parse(localStorage.getItem(key) || '[]'),
    set: (key, data) => localStorage.setItem(key, JSON.stringify(data))
};

// Player Registration
function registerPlayer(e) {
    e.preventDefault();
    const player = {
        id: Date.now(),
        name: document.getElementById('name').value,
        age: document.getElementById('age').value,
        role: document.getElementById('role').value,
        batting: document.getElementById('batting').value,
        bowling: document.getElementById('bowling').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        date: new Date().toLocaleDateString()
    };
    const players = DB.get('players');
    players.push(player);
    DB.set('players', players);
    alert('✅ Registration successful! Welcome to the club.');
    e.target.reset();
    loadPlayers();
}

function loadPlayers() {
    const tbody = document.getElementById('playersTable');
    if (!tbody) return;
    const players = DB.get('players');
    tbody.innerHTML = players.map(p => `
        <tr>
            <td>${p.name}</td>
            <td>${p.age}</td>
            <td>${p.role}</td>
            <td>${p.batting}/${p.bowling}</td>
            <td>${p.phone}</td>
            <td>${p.date}</td>
            <td><button class="btn" style="padding:4px 10px;font-size:0.8rem" onclick="deletePlayer(${p.id})">Delete</button></td>
        </tr>
    `).join('') || '<tr><td colspan="7" style="text-align:center">No players registered yet</td></tr>';
}

function deletePlayer(id) {
    if (!confirm('Delete this player?')) return;
    DB.set('players', DB.get('players').filter(p => p.id !== id));
    loadPlayers();
}

// Fees Management
function addFee(e) {
    e.preventDefault();
    const fee = {
        id: Date.now(),
        player: document.getElementById('feePlayer').value,
        amount: document.getElementById('feeAmount').value,
        month: document.getElementById('feeMonth').value,
        status: document.getElementById('feeStatus').value,
        date: new Date().toLocaleDateString()
    };
    const fees = DB.get('fees');
    fees.push(fee);
    DB.set('fees', fees);
    alert('✅ Fee record added!');
    e.target.reset();
    loadFees();
}

function loadFees() {
    const tbody = document.getElementById('feesTable');
    if (!tbody) return;
    const fees = DB.get('fees');
    tbody.innerHTML = fees.map(f => {
        const statusClass = f.status === 'Paid' ? 'badge-success' : f.status === 'Pending' ? 'badge-warning' : 'badge-danger';
        return `<tr>
            <td>${f.player}</td>
            <td>₹${f.amount}</td>
            <td>${f.month}</td>
            <td><span class="badge ${statusClass}">${f.status}</span></td>
            <td>${f.date}</td>
        </tr>`;
    }).join('') || '<tr><td colspan="5" style="text-align:center">No fee records</td></tr>';
}

// Admin login
function adminLogin(e) {
    e.preventDefault();
    const user = document.getElementById('adminUser').value;
    const pass = document.getElementById('adminPass').value;
    if (user === 'admin' && pass === 'admin123') {
        document.getElementById('loginBox').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        loadAdminStats();
    } else {
        alert('❌ Invalid credentials. Use admin / admin123');
    }
}

function loadAdminStats() {
    const players = DB.get('players').length;
    const fees = DB.get('fees');
    const paid = fees.filter(f => f.status === 'Paid').reduce((s, f) => s + Number(f.amount), 0);
    const pending = fees.filter(f => f.status !== 'Paid').reduce((s, f) => s + Number(f.amount), 0);
    document.getElementById('statPlayers').textContent = players;
    document.getElementById('statPaid').textContent = '₹' + paid;
    document.getElementById('statPending').textContent = '₹' + pending;
    document.getElementById('statFees').textContent = fees.length;
}

// Initialize pages
if (document.getElementById('playersTable')) loadPlayers();
if (document.getElementById('feesTable')) loadFees();