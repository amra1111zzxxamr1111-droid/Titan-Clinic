import { auth } from './firebase.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";

// حماية الصفحات: لو مش مسجل يرجعه للوجن
export const checkAuth = () => {
    onAuthStateChanged(auth, (user) => {
        if (!user && !window.location.pathname.includes('login.html')) {
            window.location.href = 'login.html';
        }
    });
};

// فحص لو المستخدم أدمن (للدخول لصفحة الإعدادات)
export const isAdmin = (userRole) => {
    return userRole === 'admin';
};