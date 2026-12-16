# Inges SRL · Avisos de vencimiento de extintores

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

## Cómo funciona
- Una fila por extintor, con: Cliente, Localidad, Teléfono, Agente (tipo de agente extintor), Capacidad, ID del equipo y Vencimiento.
- Los extintores importados quedan guardados en el navegador. Si importás de nuevo el mismo (mismo cliente, equipo y vencimiento), no se duplica y conserva su estado.
- Si un cliente tiene varios extintores que vencen el mismo mes, van juntos en un bloque y se envía un solo mensaje con todos.
- Semáforo: rojo = 2 meses o menos (incluye vencidos), amarillo = entre 2 y 4 meses, verde = más de 4 meses.
- Después de enviar, el bloque queda marcado con la fecha y se puede reenviar. Dos meses después del envío pasa a la pestaña Historial.
- Vencimiento: puede venir en una columna o en filas como «Vencimiento Detallado: Marzo 2027» (también por pestaña con nombre de mes). Si solo se conoce el mes, se toma ese mes completo.
- Dentro de cada cliente, los extintores se subagrupan por capacidad. En los de 2,5 o más se puede tildar «Avisado por otro medio»; esos no se incluyen en el mensaje de WhatsApp.
- Teléfonos: en la columna Teléfono pueden venir dos números separados por «/», con T (teléfono) o C (celular), por ejemplo «T: 4422334 / C: 3764 15-123456». El WhatsApp se envía al celular; si solo hay teléfono, el cliente queda marcado como sin celular.
- Orden dentro de cada mes: primero los clientes con más de un extintor (juntos, un bloque por cliente) y después los de un solo extintor, en bloques por capacidad (de menor a mayor) y, dentro de cada bloque, por orden alfabético.
- La lista se ordena por vencimiento y se agrupa por mes.
- Los datos están en el navegador de esa PC: si cambiás de equipo o de navegador, no se copian.

## Formato de la tabla
Primera fila con encabezados. Fechas como 31/12/2026. En el PDF, el texto debe ser seleccionable.

## Abrir WhatsApp y enviar a una selección
- «Cómo abrir WhatsApp»: WhatsApp Web en una sola pestaña (por defecto, usa enlaces web.whatsapp.com y reutiliza la pestaña si el navegador lo permite), WhatsApp Web en esta misma pestaña (después de enviar volvés con «Atrás» y la cola sigue donde estaba), app de WhatsApp de escritorio (el navegador pide permiso la primera vez; conviene marcar «permitir siempre») o pestaña nueva cada vez.
- Se pueden tildar clientes (o usar «Seleccionar este mes» / «Seleccionar todos los sin avisar») y tocar «Enviar selección, uno tras otro»: la app abre el chat de cada cliente con el mensaje escrito y vos tocás «Enviar» en WhatsApp. No existe un envío simultáneo sin intervención dentro de las normas de WhatsApp.

## Extensión para usar la pestaña de WhatsApp ya abierta (Chrome, Edge, Brave)
Una página web no puede ver ni manejar otras pestañas del navegador; por eso se incluye la carpeta `extension`.
1. Abrí `chrome://extensions` (o `edge://extensions`) y activá «Modo de desarrollador».
2. «Cargar descomprimida» y elegí la carpeta `extension`.
3. Si usás la app desde un archivo en tu PC (`index.html`), en los detalles de la extensión activá «Permitir acceso a URLs de archivos». En GitHub Pages, Render o localhost no hace falta.
4. Recargá la app: en «Cómo abrir WhatsApp» aparece «Extensión: usar la pestaña de WhatsApp ya abierta» y se elige sola.
La extensión solo busca una pestaña de web.whatsapp.com (o abre una) y la lleva al chat del cliente con el mensaje escrito; no lee ni modifica WhatsApp, y el envío lo hacés vos con «Enviar». Si tu dirección no es github.io ni onrender.com, agregala en `matches` de `extension/manifest.json`.

## Sobre el envío automático
WhatsApp no permite enviar mensajes masivos automáticos gratis: la API oficial
(WhatsApp Business Platform) cobra por mensaje y exige plantillas aprobadas, y las
herramientas no oficiales que automatizan WhatsApp Web violan sus términos y pueden
bloquear tu número. Por eso esta app abre el chat de cada cliente con el texto cargado
y vos tocás "Enviar".
