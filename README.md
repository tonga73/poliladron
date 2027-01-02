# Poliladron, modo Dios

App para conducir la partida desde un solo teléfono. Node sin dependencias.

## Probar
`npm start` y abrir http://localhost:3000

## Subir a Railway
1. Subí esta carpeta a un repo de GitHub y en Railway elegí New Project, Deploy from GitHub repo. O, desde esta carpeta: `railway init` y `railway up`.
2. En Settings, Networking, generá el dominio.

No necesita variables de entorno: Railway define `PORT`.

## Dónde tocar
Todo está en `public/index.html`: `ROLES` (roles), `TONES` (guiones; `[singular|plural]` se resuelve solo) y el motor del juego.
Los datos se guardan en el navegador de cada dispositivo.

## Instalar y usar sin conexión
Es una PWA. En Android: botón Instalar. En iPhone: Safari, Compartir, Agregar a inicio. Se guarda entera en el teléfono (`public/sw.js`). Si agregás archivos a `public`, sumalos a `FILES`. Requiere HTTPS, que Railway ya da.

## Versiones
Agregá la versión nueva arriba de `CHANGES`, en `public/index.html`, y corré `npm run changelog`: actualiza `CHANGELOG.md` y `package.json`.
