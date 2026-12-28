# El Panguano — versión independiente

Mismo juego, pero alojado en tu propio link y con la conexión entre los dos celulares sobre Firebase (gratis).
Sin Firebase configurado, el juego abre igual pero solo en modo práctica.

## 1. Crear la base de datos en Firebase (5 minutos, gratis)

1. Entra a https://console.firebase.google.com con tu cuenta de Google y toca **Crear proyecto**. Ponle nombre (ej. `panguano`). Puedes desactivar Google Analytics.
2. En el menú izquierdo: **Compilación → Realtime Database → Crear base de datos**. Ubicación: la que salga por defecto. Modo: **modo de prueba**.
3. En la pestaña **Reglas** de la base de datos, reemplaza todo por esto y publica:

    {
      "rules": { ".read": true, ".write": true }
    }

   (El modo de prueba vence a los 30 días; con estas reglas no vence. La base solo guarda los movimientos del juego, nada privado.)
4. Vuelve a la página principal del proyecto (icono de engranaje → **Configuración del proyecto**). Abajo, en **Tus apps**, toca el icono **</>** (web), ponle un apodo, no marques Hosting y toca **Registrar app**.
5. Te muestra un bloque `const firebaseConfig = { apiKey: "...", ... }`. Copia esos valores dentro del archivo `config.js` de esta carpeta, reemplazando los de ejemplo. Si no aparece `databaseURL`, tómala de la pestaña **Datos** de Realtime Database (es un link que termina en `firebaseio.com`).

## 2. Subir el juego a GitHub Pages (gratis)

1. Crea una cuenta en https://github.com si no tienes.
2. **New repository** → nombre `panguano` → **Public** → Create.
3. En el repo: **Add file → Upload files**. Arrastra TODO el contenido de esta carpeta (`index.html`, `config.js`, la carpeta `js`). Commit.
4. **Settings → Pages → Branch: main → / (root) → Save**. En un par de minutos tu link queda en `https://TU_USUARIO.github.io/panguano/`.

## 3. Jugar

1. Los dos abren el link en Safari. En el iPhone: botón de compartir → **Agregar a pantalla de inicio**, y queda como app.
2. Al abrir, pide un **código de sala**: escriban los dos el mismo (ej. `charlotte`).
3. Uno elige Panguano y la otra Novia. Cuando el mapa diga **CONECTADOS**, caminen a la puerta de la Universidad y toquen **A**.
4. Para cambiar de sala, en la pantalla de inicio está el botón **CAMBIAR SALA**.

Jueguen en llamada: varias fases se resuelven hablando.
