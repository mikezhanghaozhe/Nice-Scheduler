import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyA7ZBoQtIvYUUkIkPjrqFDC9ZZk2PBB_oU",
    authDomain: "nice-statdata.firebaseapp.com",
    databaseURL: "https://nice-statdata-default-rtdb.firebaseio.com",
    projectId: "nice-statdata",
    storageBucket: "nice-statdata.appspot.com",
    messagingSenderId: "533427897512",
    appId: "1:533427897512:web:766b8728a30375f9deae9d",
    measurementId: "G-6STD33EK27"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export {
    db,
};