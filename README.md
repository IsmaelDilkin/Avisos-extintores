# Avisos de vencimiento de extintores

App web (sin servidor, sin instalar nada) que importa una tabla de clientes
(Excel, Calc, CSV o PDF) y abre WhatsApp con el mensaje ya escrito para cada cliente.
Los datos se procesan en tu navegador y no se suben a ningún lado.

## Usar en tu PC
1. Descargá la carpeta y abrí `index.html` con Chrome, Edge o Firefox. Funciona sin internet.

## Publicar en GitHub Pages
1. Creá un repositorio y subí todos los archivos (incluida la carpeta `vendor`).
2. Settings > Pages > Source: "Deploy from a branch" > rama `main`, carpeta `/ (root)`.
3. Tu app queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Publicar en Render
1. En render.com: New > Static Site > conectá el repositorio.
2. Build Command: vacío. Publish Directory: `.`
   (o usá New > Blueprint, que toma `render.yaml`).

## Formato de la tabla
Primera fila con encabezados: Nombre, Domicilio, Teléfono, Vencimiento.
Fechas como 31/12/2026. En el PDF, el texto debe ser seleccionable.

## Sobre el envío automático
WhatsApp no permite enviar mensajes masivos automáticos gratis: la API oficial
(WhatsApp Business Platform) cobra por mensaje y exige plantillas aprobadas, y las
herramientas no oficiales que automatizan WhatsApp Web violan sus términos y pueden
bloquear tu número. Por eso esta app abre el chat de cada cliente con el texto cargado
y vos tocás "Enviar".
