import { db } from './firebase.js';
import { ref, push, onValue, update, remove } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-database.js";
import { notify } from './notifications.js';

const pRef = ref(db, 'patients');

export const PatientApp = {
    add: async (pData) => {
        await push(pRef, { ...pData, status: 'waiting', time: new Date().toLocaleTimeString('ar-EG') });
        notify.show("تم تسجيل المريض بنجاح");
    },
    updateStatus: async (id, status) => {
        await update(ref(db, `patients/${id}`), { status });
        notify.show("تم تحديث الحالة");
    },
    delete: async (id) => {
        if(confirm("هل تريد حذف المريض؟")) {
            await remove(ref(db, `patients/${id}`));
            notify.show("تم الحذف", "error");
        }
    }
};