const userRole = "guide"; // get from login/session

document.querySelectorAll('.card').forEach(card => {
    card.style.display = 'none'; // hide all first
});

if(userRole === 'visitor') {
    document.querySelectorAll('.visitor-card').forEach(c => c.style.display = 'block');
} else if(userRole === 'blogger') {
    document.querySelectorAll('.blogger-card').forEach(c => c.style.display = 'block');
} else if(userRole === 'guide') {
    document.querySelectorAll('.guide-card').forEach(c => c.style.display = 'block');
}
