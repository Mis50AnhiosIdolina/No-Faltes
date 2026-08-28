/**
 * ==========================================================================
 * CONFIGURACIÓN DE FIREBASE (ConfiguracionFirebase.js)
 * Conexión e inicialización del SDK modular de Firebase Firestore.
 * ==========================================================================
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import { getFirestore, doc, getDoc, getDocs, collection } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";

// Configuración de Firebase del proyecto "Mis 50 Años Idolina"
const configuracionFirebase = {
    apiKey: "AIzaSyCFdR6H3PUvagcmZrxLH1pgdeZ4i-TENQg",
    authDomain: "mis-50-anhios-idolina.firebaseapp.com",
    projectId: "mis-50-anhios-idolina",
    storageBucket: "mis-50-anhios-idolina.firebasestorage.app",
    messagingSenderId: "773448012042",
    appId: "1:773448012042:web:132ac329d06948e7e2aaf3",
    measurementId: "G-VTX5BWPDJB"
};

// Inicialización de la aplicación y servicio Firestore
const aplicacionFirebase = initializeApp(configuracionFirebase);
const baseDatosFirestore = getFirestore(aplicacionFirebase);

export { aplicacionFirebase, baseDatosFirestore, doc, getDoc, getDocs, collection };
