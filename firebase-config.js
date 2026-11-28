// 1) Pega aquí el objeto firebaseConfig que te da Firebase
//    (Configuración del proyecto → Tus apps → App web).
//    Estos datos son públicos por diseño; la seguridad la dan las reglas de Firestore.
export const firebaseConfig = {
  apiKey: "AIzaSyBiFqSA4b2QP5YOBbBT23ruNZwNDooxpbQ",
  authDomain: "arcanum-awards.firebaseapp.com",
  projectId: "arcanum-awards",
  storageBucket: "arcanum-awards.firebasestorage.app",
  messagingSenderId: "411659972854",
  appId: "1:411659972854:web:f1c9dc9af483c311d67cd7"
};

// 2) Correos que pueden ver la pestaña Resultados.
//    Deben ser los mismos que pongas en firestore.rules.
export const ADMINS = [
  "arcanumzeroesports@gmail.com"
];
