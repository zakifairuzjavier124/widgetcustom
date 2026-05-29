function showContent(id) {
    document.querySelectorAll('.content').forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

function updateClock() {
    const now = new Date();
    document.getElementById('clock').textContent = 
        String(now.getHours()).padStart(2, '0') + "." +
        String(now.getMinutes()).padStart(2, '0') + "." +
        String(now.getSeconds()).padStart(2, '0');
}

setInterval(updateClock, 1000);
updateClock();