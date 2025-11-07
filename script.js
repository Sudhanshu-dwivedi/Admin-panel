var mockUsers = [
    {
        id: 1,
        name: "Shubham Sharma",
        email: "shubham@example.com",
        phone: "+91-9876543210",
        vehicle: { model: "Maruti Swift", plate: "UP70 AB 1234" },
        emergencyContacts: [
            { name: "Father", phone: "+91-9876543211" },
            { name: "Hospital", phone: "102" },
        ]
    },
    {
        id: 2,
        name: "Utkarsh Malviya",
        email: "utkarsh@example.com",
        phone: "+91-9876543212",
        vehicle: { model: "Hyundai i20", plate: "UP70 CD 5678" },
        emergencyContacts: [
            { name: "Mother", phone: "+91-9876543213" },
        ]
    },
    {
        id: 3,
        name: "Sudhanshu Shekhar",
        email: "sudhanshu@example.com",
        phone: "+91-9876543214",
        vehicle: { model: "Tata Nexon", plate: "UP70 EF 9012" },
        emergencyContacts: [
            { name: "Brother", phone: "+91-9876543215" },
            { name: "Police", phone: "100" },
        ]
    },
    {
        id: 4,
        name: "Aadarsh Srivastava",
        email: "aadarsh@example.com",
        phone: "+91-9876543216",
        vehicle: { model: "Kia Seltos", plate: "UP70 GH 3456" },
        emergencyContacts: [
            { name: "Friend", phone: "+91-9876543217" },
        ]
    }
];

var mockAlerts = [
    {
        id: 101,
        userId: 2,
        type: "accident",
        location: { lat: 25.3176, lng: 82.9739, address: "Civil Lines, Prayagraj" },
        time: new Date(Date.now() - 1000 * 60 * 5),
        status: "active"
    },
    {
        id: 102,
        userId: 4,
        type: "theft",
        location: { lat: 25.4358, lng: 81.8463, address: "Naini, Prayagraj" },
        time: new Date(Date.now() - 1000 * 60 * 30),
        status: "active"
    },
    {
        id: 103,
        userId: 1,
        type: "accident",
        location: { lat: 25.4748, lng: 81.8433, address: "Jhalwa, Prayagraj" },
        time: new Date(Date.now() - 1000 * 60 * 120),
        status: "resolved"
    }
];

function getUserById(id) {
    const foundUser = mockUsers.find(user => user.id === id) ; 
    return foundUser;
}

function formatSimpleTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
 
const navLinks = document.querySelectorAll('.nav-link');
const contentSections = document.querySelectorAll('.content-section');
const headerPageName = document.getElementById('header-page-name');

const activeLinkClasses = ['bg-blue-600', 'text-white', 'font-medium'];
const inactiveLinkClasses = ['text-slate-600', 'hover:bg-slate-50', 'hover:text-blue-600'];

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.id.split('-')[1];
        
        headerPageName.textContent = link.textContent.trim();

        navLinks.forEach(nav => {
            nav.classList.remove(...activeLinkClasses);
            nav.classList.add(...inactiveLinkClasses);
        });
        link.classList.add(...activeLinkClasses);
        link.classList.remove(...inactiveLinkClasses);

        contentSections.forEach(section => {
            if (section.id === `page-${targetId}`) {
                section.classList.remove('hidden');
            } else {
                section.classList.add('hidden');
            }
        });
    });
});
 
function renderDashboard() {
    var activeAlerts = mockAlerts.filter(alert => alert.status === 'active');
    
    document.getElementById('stat-total-users').textContent = mockUsers.length;
    document.getElementById('stat-total-vehicles').textContent = mockUsers.length;
    document.getElementById('stat-active-alerts').textContent = activeAlerts.length;

    const alertsTable = document.getElementById('dashboard-alerts-table');
    alertsTable.innerHTML = '';
    
    if (activeAlerts.length === 0) {
        alertsTable.innerHTML = '<tr><td colspan="4" class="p-4 text-center text-slate-500">No active alerts.</td></tr>';
        return;
    }

    for (let i = 0; i < activeAlerts.length; i++) {
        let alert = activeAlerts[i];
        let user = getUserById(alert.userId) ;
        
        const row = document.createElement('tr');
        row.className = 'border-b hover:bg-slate-50';
        
        row.innerHTML = `
            <td class="p-3 text-slate-800 font-medium">${user.name}</td>
            <td class="p-3">
                <span class="px-2 py-1 text-xs font-medium rounded-full ${
                    alert.type === 'accident' 
                    ? 'bg-red-100 text-red-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }">
                    ${alert.type.charAt(0).toUpperCase() + alert.type.slice(1)}
                </span>
            </td>
            <td class="p-3 text-slate-700">${alert.location.address}</td>
            <td class="p-3 text-slate-700">${formatSimpleTime(alert.time)}</td>
        `;
        alertsTable.appendChild(row);
    }
}


function renderUsersPage() {
    const usersTableBody = document.getElementById('users-table-body');
    usersTableBody.innerHTML = '';

    mockUsers.forEach(user => {
        const row = document.createElement('tr');
        row.className = 'border-b hover:bg-slate-50';
        row.innerHTML = `
            <td class="p-3 text-slate-800 font-medium">${user.name}</td>
            <td class="p-3 text-slate-700">${user.email}</td>
            <td class="p-3 text-slate-700">${user.phone}</td>
            <td class="p-3 text-slate-700">${user.vehicle.plate} (${user.vehicle.model})</td>
            <td class="p-3">
                <button class="view-user-btn text-blue-600 hover:text-blue-800 font-medium" data-user-id="${user.id}">
                    View Details
                </button>
            </td>
        `;
        usersTableBody.appendChild(row);
    });

    document.querySelectorAll('.view-user-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const userId = parseInt(btn.getAttribute('data-user-id'));
            openUserModal(userId);
        });
    });
}

function renderReportsPage() {
    const accidentTable = document.getElementById('accident-reports-table');
    const theftTable = document.getElementById('theft-reports-table');
    accidentTable.innerHTML = '';
    theftTable.innerHTML = '';

    const activeAlerts = mockAlerts.filter(a => a.status === 'active');
    
    const accidentAlerts = activeAlerts.filter(a => a.type === 'accident');
    const theftAlerts = activeAlerts.filter(a => a.type === 'theft');

    if (accidentAlerts.length === 0) {
        accidentTable.innerHTML = '<tr><td colspan="5" class="p-4 text-center text-slate-500">No active accident reports.</td></tr>';
    } else {
        accidentAlerts.forEach(alert => {
            const user = getUserById(alert.userId);
            const row = document.createElement('tr');
            row.className = 'border-b hover:bg-slate-50';
            row.innerHTML = `
                <td class="p-3 text-slate-800 font-medium">${user.name}</td>
                <td class="p-3 text-slate-700">${user.vehicle.plate}</td>
                <td class="p-3 text-slate-700">${alert.location.address}</td>
                <td class="p-3 text-slate-700">${formatSimpleTime(alert.time)}</td>
                <td class="p-3">
                    <button class="resolve-btn bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-1 px-3 rounded-full" data-alert-id="${alert.id}">
                        Resolve
                    </button>
                </td>
            `;
            accidentTable.appendChild(row);
        });
    }

    if (theftAlerts.length === 0) {
        theftTable.innerHTML = '<tr><td colspan="5" class="p-4 text-center text-slate-500">No active theft reports.</td></tr>';
    } else {
        theftAlerts.forEach(alert => {
            const user = getUserById(alert.userId);
            const row = document.createElement('tr');
            row.className = 'border-b hover:bg-slate-50';
            row.innerHTML = `
                <td class="p-3 text-slate-800 font-medium">${user.name}</td>
                <td class="p-3 text-slate-700">${user.vehicle.plate}</td>
                <td class="p-3 text-slate-700">${alert.location.address}</td>
                <td class="p-3 text-slate-700">${formatSimpleTime(alert.time)}</td>
                <td class="p-3">
                    <button class="resolve-btn bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-1 px-3 rounded-full" data-alert-id="${alert.id}">
                        Resolve
                    </button>
                </td>
            `;
            theftTable.appendChild(row);
        });
    }

    document.querySelectorAll('.resolve-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const alertId = parseInt(btn.getAttribute('data-alert-id'));
            resolveAlert(alertId);
        });
    });
}

const userModal = document.getElementById('user-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');

function openUserModal(userId) {
    const user = getUserById(userId);
    if (!user) return;

    document.getElementById('modal-user-name').textContent = user.name;
    document.getElementById('modal-user-email').textContent = user.email;
    document.getElementById('modal-user-phone').textContent = user.phone;
    document.getElementById('modal-user-vehicle-model').textContent = user.vehicle.model;
    document.getElementById('modal-user-vehicle-plate').textContent = user.vehicle.plate;

    const contactsList = document.getElementById('modal-user-contacts');
    contactsList.innerHTML = '';
    if (user.emergencyContacts.length === 0) {
        contactsList.innerHTML = '<li class="text-slate-500">No emergency contacts added.</li>';
    } else {
        user.emergencyContacts.forEach(contact => {
            contactsList.innerHTML += `
                <li class="p-3 bg-slate-50 rounded-lg flex justify-between items-center">
                    <span class="font-medium text-slate-800">${contact.name}</span>
                    <span class="text-slate-600">${contact.phone}</span>
                </li>
            `;
        });
    }
    
    userModal.classList.remove('hidden');
}

function closeModal() {
    userModal.classList.add('hidden');
}
 
modalCloseBtn.addEventListener('click', closeModal);
userModal.addEventListener('click', (e) => {
    if (e.target === userModal) {
        closeModal();
    }
});

function resolveAlert(alertId) {
    const alert = mockAlerts.find(a => a.id === alertId);
    if (alert) {
        alert.status = 'resolved';
        renderDashboard();
        renderReportsPage();
    }
}


function initializeAdminPanel() {
    renderDashboard();
    renderUsersPage();
    renderReportsPage();
}

document.addEventListener('DOMContentLoaded', initializeAdminPanel);