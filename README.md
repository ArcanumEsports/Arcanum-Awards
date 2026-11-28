# Arcanum Awards 2026 — votación

Página estática para GitHub Pages. Los votos se guardan en Firebase (Firestore) y cada persona vota una vez con su cuenta de Google.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La página. Las categorías y nominados están en el arreglo `CATS` al inicio del script. |
| `firebase-config.js` | Tus datos de Firebase y los correos de administrador. |
| `firestore.rules` | Reglas de seguridad para pegar en Firebase. |
| `logo-blanco.png` | Logo de Arcanum. |

## 1. Crear el proyecto en Firebase (gratis)

1. Entra a https://console.firebase.google.com y pulsa **Agregar proyecto**. Ponle `arcanum-awards`. Google Analytics no hace falta.
2. **Authentication** → *Comenzar* → pestaña *Sign-in method* → **Google** → Habilitar → elige tu correo de soporte → Guardar.
3. **Firestore Database** → *Crear base de datos* → **modo de producción** → región `southamerica-east1` (São Paulo) o `nam5` → Crear.
4. En Firestore → pestaña **Reglas**: borra lo que haya, pega el contenido de `firestore.rules`, **cambia `tu_correo@gmail.com` por tu correo** (y el de otros admins, separados por comas) → *Publicar*.
5. ⚙️ **Configuración del proyecto** → *Tus apps* → icono **`</>`** (web) → registra la app (sin Hosting) → copia el objeto `firebaseConfig`.
6. Abre `firebase-config.js`, reemplaza el `firebaseConfig` de ejemplo por el tuyo y pon tus correos en `ADMINS`.

## 2. Publicar en GitHub Pages

1. En GitHub crea un repositorio **público**, por ejemplo `arcanum-awards`.
2. *Add file* → *Upload files* → sube `index.html`, `firebase-config.js`, `logo-blanco.png` (y si quieres `README.md` y `firestore.rules`) → *Commit changes*.
3. *Settings* → *Pages* → *Source: Deploy from a branch* → rama `main`, carpeta `/ (root)` → *Save*.
4. En 1–2 minutos queda en `https://TU_USUARIO.github.io/arcanum-awards/`.

## 3. Autorizar el dominio en Firebase

Firebase → **Authentication** → *Settings* → **Dominios autorizados** → *Agregar dominio* → `TU_USUARIO.github.io`.
Sin esto, el botón de Google da error.

## 4. Probar antes de compartir

1. Abre la página, inicia sesión con tu correo de admin, vota las 18 categorías y envía.
2. Debe aparecer **Resultados** en el menú con tu voto contado.
3. Recarga: tu papeleta debe verse bloqueada.
4. Prueba con otra cuenta de Google: no debe ver Resultados.

## Cómo protege el voto

- Un documento por cuenta en `votos/{uid}`. Solo se puede **crear una vez**; las reglas bloquean editar o borrar, incluso a los admins.
- Solo los correos de admin pueden leer todos los votos.
- Los votos se guardan **por posición** en `CATS`: no reordenes ni cambies nominados después de abrir la votación.

## Fotos de nominados

En `index.html`, llena `PHOTOS` así y sube las imágenes a una carpeta `fotos/` del repo:

```js
const PHOTOS = {
  "Dr. Fabiani": "fotos/Dr. Fabiani.png",
  "Cesarrom": "fotos/Cesarrom.png"
};
```

Si un nominado no tiene foto, se muestra su inicial.

## Plan gratis de Firebase

Alcanza de sobra para una gala: 50.000 lecturas y 20.000 escrituras al día.
