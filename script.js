// Tab Switching System UI Engine
function switchTab(tabName) {
    const liveTab = document.getElementById('tab-live');
    const systemTab = document.getElementById('tab-system');
    const menuItems = document.querySelectorAll('.nav li');

    menuItems.forEach(item => item.classList.remove('active'));

    if (tabName === 'live') {
        liveTab.style.display = 'block';
        systemTab.style.display = 'none';
        menuItems[0].classList.add('active');
    } else {
        liveTab.style.display = 'none';
        systemTab.style.display = 'block';
        menuItems[1].classList.add('active');
    }
}

// Normal Baseline Vitals Target States
function goNormal() {
    const statusLabel = document.getElementById('status');
    statusLabel.innerText = "NORMAL / SECURE";
    statusLabel.className = "status-good";
    document.getElementById('alert-banner').style.display = "none";
    
    document.getElementById('spo2').innerText = "98";
    document.getElementById('pulse').innerText = "72";
    document.getElementById('temp').innerText = "36.5";
    document.getElementById('motion').innerText = "Stable Position";

    document.getElementById('card-spo2').classList.remove('danger');
    document.getElementById('card-pulse').classList.remove('danger');
}

// Emergency Anomaly Injection Simulation
function goAlert() {
    const statusLabel = document.getElementById('status');
    statusLabel.innerText = "CRITICAL DISTRESS DETECTED";
    statusLabel.className = "status-bad";
    document.getElementById('alert-banner').style.display = "block";
    
    document.getElementById('spo2').innerText = "84";
    document.getElementById('pulse').innerText = "135";
    document.getElementById('temp').innerText = "38.9";
    document.getElementById('motion').innerText = "Abrupt Shift / Fall Alert";

    document.getElementById('card-spo2').classList.add('danger');
    document.getElementById('card-pulse').classList.add('danger');
}
