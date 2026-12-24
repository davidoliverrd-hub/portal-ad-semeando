// ATENÇÃO: NÃO ALTERE ESTAS TRÊS LINHAS DE IMPORTAÇÃO. ELAS DEVEM COMEÇAR COM "https://"
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// COLOQUE AS SUAS CHAVES AQUI DENTRO, EXATAMENTE COMO COPIOU DO FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyDtjIKq3iMhNDh06WPS9aLiKrCtPm-otVo",
  authDomain: "ad-semeando-a-verdade.firebaseapp.com",
  projectId: "ad-semeando-a-verdade",
  storageBucket: "ad-semeando-a-verdade.firebasestorage.app",
  messagingSenderId: "26280549769",
  appId: "1:262805497693:web:c4a0c2a5da98d38fcdaab4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
