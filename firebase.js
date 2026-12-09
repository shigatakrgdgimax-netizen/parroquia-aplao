/* Conexión con Firebase: Firestore (contenido, mensajes, reservas), Auth (admin) y Storage (imágenes) */
var FB=null;
const FBCFG={apiKey:"AIzaSyCEVasLbNpqGOBJ93eUXWOK7EqaAJGpGnY",authDomain:"tiendaproductos-e0641.firebaseapp.com",projectId:"tiendaproductos-e0641",storageBucket:"tiendaproductos-e0641.firebasestorage.app",messagingSenderId:"514106123298",appId:"1:514106123298:web:cbea281f0fe422edb9967b"};
try{if(window.firebase){firebase.initializeApp(FBCFG);FB={db:firebase.firestore(),auth:firebase.auth?firebase.auth():null,st:firebase.storage?firebase.storage():null,ts:()=>firebase.firestore.FieldValue.serverTimestamp()}}}catch(e){console.warn('Firebase no disponible',e)}
const DOC=()=>FB.db.doc('sitio/contenido');
async function cargarNube(){if(!FB)return false;try{const s=await Promise.race([DOC().get(),new Promise((_,j)=>setTimeout(()=>j('tiempo'),4000))]);if(s.exists){D=JSON.parse(s.data().json);fill(D,DEF);norm();SV('icm_site',D);return true}}catch(e){console.warn('No se pudo leer la nube',e)}return false}
let _t;
function subirNube(){if(!FB||!S.auth)return;clearTimeout(_t);_t=setTimeout(async()=>{try{if(JSON.stringify(D).length>950000)toast('Atención: el contenido casi llega al límite de 1 MB. Usa imágenes más pequeñas.');await DOC().set({json:JSON.stringify(D),actualizado:FB.ts()});toast('Guardado en la nube ✓')}catch(e){toast('No se pudo guardar en la nube: '+(e.code||e.message))}},900)}
