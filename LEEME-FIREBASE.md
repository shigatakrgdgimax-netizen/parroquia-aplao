# Conectar el sitio con Firebase (proyecto tiendaproductos-e0641)

1. **Firestore**: consola de Firebase > Build > Firestore Database > "Crear base de datos" (modo producción).
   Luego pestaña "Reglas", pega el contenido de `firestore.rules` y publica.
2. **Authentication**: Build > Authentication > "Comenzar" > método "Correo y contraseña" (activar).
   Pestaña "Users" > "Agregar usuario": ese correo y contraseña son los del panel (`admin.html`).
3. **Storage** (opcional, para subir imágenes): Build > Storage > "Comenzar".
   Pestaña "Reglas": pega `storage.rules`. Si tu proyecto no permite activar Storage (puede pedir plan Blaze),
   el sitio guarda las imágenes comprimidas dentro del contenido (límite total ~1 MB).
4. Sube la carpeta completa a Vercel / GitHub Pages. En Firebase > Authentication > Settings > "Dominios autorizados"
   agrega tu dominio de Vercel.
5. Entra a `admin.html`, inicia sesión y edita: cada cambio se guarda solo en la nube.

Notas:
- La configuración de Firebase (apiKey, etc.) en `js/firebase.js` es pública por diseño; la seguridad la dan las reglas.
- Mensajes del formulario de contacto y reservas se guardan en las colecciones `mensajes` y `reservas`.
- Con doble clic en los archivos también carga, pero conviene probar ya publicado.
