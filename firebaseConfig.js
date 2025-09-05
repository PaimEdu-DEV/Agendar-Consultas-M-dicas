// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-database.js";

// Configuração do Firebase
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBrkt8bd3PUttafhooSQENtjjj1h5u6HNc",
  authDomain: "aulasenai-firebase.firebaseapp.com",
  projectId: "aulasenai-firebase",
  storageBucket: "aulasenai-firebase.firebasestorage.app",
  messagingSenderId: "513127670787",
  appId: "1:513127670787:web:838ec235e2b24d825b5a36",
  measurementId: "G-KCRCGZMXL7"
};
// Inicialização do Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Exporta apenas o banco de dados
export { database };
