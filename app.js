// المايسترو - إدارة الواجهة العامة
document.addEventListener('DOMContentLoaded', () => {
    // 1. تحديث الساعة في الهيدر
    const clockEl = document.getElementById('clock');
    if (clockEl) {
        setInterval(() => {
            const now = new Date();
            clockEl.innerText = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        }, 1000);
    }

    // 2. تمييز الرابط النشط في القائمة الجانبية
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('.sidebar nav a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // 3. تأثيرات ظهور العناصر (Animations)
    const fadeElements = document.querySelectorAll('.stat-card, .table-container');
    fadeElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add('fade-in-up');
    });
});

// دالة تسجيل الخروج العامة
window.logoutUser = () => {
    if (confirm("هل أنت متأكد من تسجيل الخروج؟")) {
        // هنا سيتم مسح الـ session والتوجه للوجن
        window.location.href = 'login.html';
    }
};