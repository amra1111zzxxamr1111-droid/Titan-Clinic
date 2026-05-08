import { db } from './firebase.js';
import { ref, update, onValue } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-database.js";
import { notify } from './notifications.js';

export const Settings = {
    save: async (data) => {
        await update(ref(db, 'settings'), data);
        notify.show("تم حفظ الإعدادات بنجاح");
    },
    load: (callback) => {
        onValue(ref(db, 'settings'), (snap) => callback(snap.val()));
    }
};