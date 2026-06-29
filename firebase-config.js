// ============================================================
// ExitFlow Parking — Configuração Firebase
// ============================================================
// 1. Acesse console.firebase.google.com
// 2. Crie um projeto > Adicionar app > Web
// 3. Cole as credenciais abaixo:

const firebaseConfig = {
  apiKey: "COLE_SUA_API_KEY_AQUI",
  authDomain: "SEU-PROJETO.firebaseapp.com",
  projectId: "SEU-PROJETO-ID",
  storageBucket: "SEU-PROJETO.firebasestorage.app",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:000000000000"
};

// URL base — atualizar após deploy (ex: "https://exitflow-parking.web.app")
const APP_URL = window.location.origin;
