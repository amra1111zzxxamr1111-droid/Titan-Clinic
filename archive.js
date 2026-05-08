import { db } from './firebase.js';
import { ref, onValue } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-database.js";

const archiveContainer = document.getElementById('archiveList');

export const loadArchive = () => {
    onValue(ref(db, 'archive'), (snapshot) => {
        if (!archiveContainer) return;
        archiveContainer.innerHTML = '';
        const data = snapshot.val();

        if (!data) {
            archiveContainer.innerHTML = '<p class="text-muted">لا يوجد سجلات مؤرشفة.</p>';
            return;
        }

        Object.keys(data).reverse().forEach(date => {
            const dayData = data[date];
            const card = `
                <div class="stat-card hover-scale" onclick="viewDayDetails('${date}')">
                    <h3 style="color: var(--primary)">📅 ${date}</h3>
                    <p>صافي الربح: <b>${dayData.netProfit} ج.م</b></p>
                    <small>عدد الحالات: ${Object.keys(dayData.patientsSnapshot || {}).length}</small>
                </div>
            `;
            archiveContainer.innerHTML += card;
        });
    });
};