# Gas Natural Villavicencio – Página web corporativa

Proyecto React + Vite. WhatsApp: 3203228699 · Correo: Picapiedra1369@gmail.com

## 1. Instalar Node.js
1. Entra a https://nodejs.org y descarga la versión **LTS**.
2. Instálala con las opciones por defecto.
3. Abre una terminal y verifica: `node -v` y `npm -v`.

## 2. Abrir en Visual Studio Code
1. Descomprime la carpeta `gas-natural-villavicencio`.
2. En VS Code: **Archivo → Abrir carpeta** y selecciona la carpeta.
3. Abre la terminal integrada: **Terminal → Nueva terminal**.

## 3. Instalar dependencias y ejecutar
```bash
npm install
npm run dev
```
Abre la dirección que aparece (normalmente http://localhost:5173).

## 4. Imágenes
El logotipo está en `public/images/logo-gas-natural.png`. Puedes añadir fotos reales de trabajos en `public/images/` y usarlas en los componentes.

## 5. Errores comunes
- **`npm` no se reconoce:** reinicia la terminal o reinstala Node.js.
- **Pantalla en blanco:** abre la consola del navegador (F12) y revisa el error; ejecuta `npm install` de nuevo.
- **Puerto ocupado:** Vite usará otro puerto; sigue la dirección que muestre la terminal.
- **Fallo al instalar:** borra `node_modules` y `package-lock.json`, y ejecuta `npm install`.

## 6. Versión de producción
```bash
npm run build
npm run preview   # prueba local de la versión final
```
Se genera la carpeta `dist/`.

## 7. Publicar en Internet
**Netlify (más fácil):** entra a https://app.netlify.com/drop y arrastra la carpeta `dist`.
**Vercel / Netlify con GitHub:** sube el proyecto a GitHub, impórtalo, comando de build `npm run build`, carpeta de salida `dist`.
Opcional: conecta tu dominio propio desde el panel del servicio.

## Notas
- Pago exclusivamente de contado; no hay créditos ni financiación.
- El formulario no usa backend: valida y abre WhatsApp con el mensaje preparado.
- Las certificaciones las realiza GSS Natural Villavicencio.
