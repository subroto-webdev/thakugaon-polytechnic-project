
function submitOpinion() {
    const name = document.getElementById('studentName').value.trim();
    const dept = document.getElementById('studentDept').value;
    const opinion = document.getElementById('studentOpinion').value.trim();
    const display = document.getElementById('displayOpinion');

    if (!opinion) {
        alert('অনুগ্রহ করে আপনার মতামত লিখুন!');
        return;
    }

    let msg = '✅ ধন্যবাদ';
    if (name) msg += `, ${name}`;
    msg += '! আপনার মন্তব্য: "' + opinion + '"';
    if (dept) msg += ` (${dept})`;

    display.textContent = msg;
    display.style.display = 'block';

    document.getElementById('studentName').value = '';
    document.getElementById('studentDept').value = '';
    document.getElementById('studentOpinion').value = '';
}

// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
            document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
        }
    });
});
