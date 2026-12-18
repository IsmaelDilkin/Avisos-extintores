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

## Extensión para mantener una sola pestaña de WhatsApp (Chrome, Edge, Brave)
Una página web no puede ver ni manejar otras pestañas del navegador, y los navegadores no permiten instalar extensiones desde una página; por eso se incluye la carpeta `extension` (y `extension.zip`).
- **Asistente en la app:** si no detecta la extensión, la app muestra una ventana con los pasos, el botón para descargar `extension.zip` y otro para copiar la dirección de la página de extensiones. Se abre sola la primera vez y después con el botón «Cómo instalar la extensión».
- **Pasos manuales:** abrí `chrome://extensions` (o `edge://extensions`), activá «Modo de desarrollador», «Cargar descomprimida» y elegí la carpeta `extension`. Si ya la tenías instalada, reemplazá la carpeta y tocá el botón de recargar (↻).
- **Instalación con un clic:** publicándola en la tienda del navegador como «No listada»; ver `publicar-extension.md`.
- En los detalles de la extensión, «Acceso al sitio» debe permitir `web.whatsapp.com` (por defecto lo permite). Si la app está en un archivo de tu PC, activá también «Permitir acceso a URLs de archivos».

Cómo funciona: cuando mandás un aviso, la extensión busca la pestaña de web.whatsapp.com que ya tengas abierta, la lleva al chat del cliente y la trae al frente; si no hay ninguna, abre una. Además, si por cualquier motivo se abre una pestaña nueva con un enlace de envío de WhatsApp Web y ya hay otra abierta, lleva la existente al chat y cierra la nueva (puede verse un parpadeo). No lee ni modifica WhatsApp: el envío lo hacés vos con «Enviar». Si tu dirección no es github.io ni onrender.com, agregala en `matches` de `extension/manifest.json`.

## Compatibilidad con navegadores
- **La app** funciona en navegadores modernos (Chrome, Edge, Brave, Opera, Vivaldi, Firefox y Safari de los últimos años). Para que los datos no queden separados por navegador, conviene usarla siempre desde la misma dirección (GitHub Pages o Render) y el mismo navegador. En la pestaña Historial hay «Exportar copia de seguridad» e «Importar copia» para pasar los datos de un navegador o PC a otro.
- **Una sola pestaña de WhatsApp:** requiere la extensión, que funciona en Chrome, Edge, Brave, Opera y Vivaldi (`extension.zip`). Para Firefox se incluye `extension-firefox.zip` (instalación temporal; no fue probada). Safari no admite la extensión: ahí elegí «WhatsApp Web en esta misma pestaña» o «App de WhatsApp de escritorio».

## Unidad de la capacidad
Si la capacidad viene sin unidad (por ejemplo «5»), la app agrega la del agente: kg para polvo ABC/BC/D, CO2, halón/halotrón y agentes limpios (HCFC, HFC); litros (L) para agua, espuma y acetato de potasio (clase K). Si la capacidad ya trae unidad, se respeta, salvo que actives «Usar siempre la unidad del agente». En el panel «Unidades de capacidad por agente» se ve cómo se reconoce cada agente de tu tabla y se puede fijar kg, L o sin unidad para cada uno.

## Sobre el envío automático
WhatsApp no permite enviar mensajes masivos automáticos gratis: la API oficial
(WhatsApp Business Platform) cobra por mensaje y exige plantillas aprobadas, y las
herramientas no oficiales que automatizan WhatsApp Web violan sus términos y pueden
bloquear tu número. Por eso esta app abre el chat de cada cliente con el texto cargado
y vos tocás "Enviar".
