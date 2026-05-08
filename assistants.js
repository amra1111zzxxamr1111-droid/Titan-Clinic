import { db } from './firebase.js';
import { ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-database.js";

const assistantList = document.getElementById('assistantList');

// إضافة مساعد جديد
window.addAssistant = async (name, email) => {
    if (!name || !email) return alert("برجاء ملء البيانات");
    await push(ref(db, 'users'), {
        name,
        email,
        role: 'assistant',
        createdAt: new Date().toISOString()
    });
    alert("تم إضافة المساعد بنجاح");
};

// عرض المساعدين
onValue(ref(db, 'users'), (snapshot) => {
    if (!assistantList) return;
    assistantList.innerHTML = '';
    snapshot.forEach(child => {
        const user = child.val();
        if (user.role === 'assistant') {
            assistantList.innerHTML += `
                <div class="stat-card">
                    <h4>${user.name}</h4>
                    <p>${user.email}</p>
                    <button class="btn-danger" onclick="deleteUser('${child.key}')">حذف</button>
                </div>
            `;
        }
    });
});