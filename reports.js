import { db } from './firebase.js';
import { ref, onValue } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-database.js";

export const loadReports = (canvasId) => {
    onValue(ref(db, 'archive'), (snapshot) => {
        const data = snapshot.val() || {};
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: Object.keys(data),
                datasets: [{
                    label: 'الأرباح اليومية',
                    data: Object.values(data).map(d => d.netProfit),
                    borderColor: '#0284c7',
                    backgroundColor: 'rgba(2, 132, 199, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { responsive: true, plugins: { legend: { display: false } } }
        });
    });
};