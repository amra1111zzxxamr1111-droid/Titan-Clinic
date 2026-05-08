export const notify = {
    show: (message, type = 'success') => {
        const container = document.getElementById('notification-container') || createContainer();
        const toast = document.createElement('div');
        
        toast.className = `toast fade-in-up`;
        toast.style.cssText = `
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white; padding: 12px 25px; border-radius: 12px;
            margin-bottom: 10px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.4);
            display: flex; align-items: center; gap: 10px; font-weight: 600;
        `;
        
        toast.innerHTML = `<span>${type === 'success' ? '✅' : '❌'}</span> ${message}`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
};

function createContainer() {
    const div = document.createElement('div');
    div.id = 'notification-container';
    div.style.cssText = 'position: fixed; bottom: 30px; left: 30px; z-index: 9999;';
    document.body.appendChild(div);
    return div;
}