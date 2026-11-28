# LASHÉ STUDIO
Sitio web adaptable creado con HTML y CSS. El servidor local usa Node.js y Express.

## Estructura
- `server.js`: servidor local con Express (sirve la carpeta `public/`).
- `public/index.html`: contenido del sitio.
- `public/css/styles.css`: estilos y diseño responsive.
- `public/js/main.js`: menú móvil, animaciones suaves, encabezado y carrusel.
- `public/img/`: imágenes del encabezado y las tuyas.
- `public/videos/`: video anterior del encabezado (ya no se usa).
- `package.json`: comando para iniciar.
- `.gitignore`: archivos ignorados por Git.

## Ejecutar
1. Instala Node.js.
2. Abre la carpeta en Visual Studio Code.
3. Abre una terminal dentro de la carpeta.
4. Ejecuta `npm install` (solo la primera vez) y luego `npm start`.
5. Visita `http://localhost:3000`.

## Personalizar WhatsApp
En `index.html` (sección `#citas`), reemplaza `521XXXXXXXXXX` dentro del enlace `https://wa.me/521XXXXXXXXXX` por el número del negocio con código de país, sin espacios ni signos.

Las fotos se cargan desde Unsplash y necesitan internet. Puedes sustituirlas por fotos propias y guardarlas en `img/`.

## Git
```bash
git init
git add .
git commit -m "Primer sitio LASHÉ STUDIO"
```
Crea un repositorio en GitHub y conéctalo; después puedes importarlo desde Vercel para publicarlo.
