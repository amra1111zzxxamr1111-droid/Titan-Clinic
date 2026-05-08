export const UI = {
    toggleSidebar: () => {
        const sb = document.querySelector('.sidebar');
        sb.classList.toggle('collapsed');
    },
    setBtnLoading: (btnId, text) => {
        const btn = document.getElementById(btnId);
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner"></span> ${text}`;
    }
};