# Publicar la extensión en la tienda (instalación con un clic)

Los navegadores no permiten instalar una extensión desde una página web ni sin pasar por su sistema de extensiones. La forma más corta para vos y tus compañeros es publicarla en la tienda del navegador: después la instalación es un solo clic en «Añadir».

## Chrome Web Store (sirve también para Edge y Brave)
1. Entrá a https://chrome.google.com/webstore/devconsole y registrá una cuenta de desarrollador (pago único de USD 5; hace falta verificación en dos pasos de la cuenta de Google).
2. «Nuevo elemento» y subí `extension.zip` (tiene el `manifest.json` en la raíz).
3. Completá la ficha con los textos de abajo.
4. En «Distribución» elegí visibilidad **No listada**: solo la instala quien tenga el enlace.
5. Enviá a revisión (puede tardar unos días) y publicá cuando la aprueben.
6. Copiá el enlace de la tienda y pegalo en `index.html`, en `const EXT_STORE_URL = ''`. El asistente de la app mostrará el botón «Instalar desde la tienda (un clic)».

Edge también tiene su propio sitio de publicación (Microsoft Edge Add-ons); revisá sus condiciones actuales. Firefox no está soportado por esta extensión.

Consejo: antes de subirla, en `extension/manifest.json` reemplazá la lista `matches` por la dirección exacta de tu app (por ejemplo `https://TU-USUARIO.github.io/*`). Un permiso más acotado se aprueba más fácil.

## Textos para la ficha
**Nombre:** Inges SRL · Pestaña de WhatsApp

**Descripción corta:** Mantiene una sola pestaña de WhatsApp Web para la app de avisos de vencimiento de extintores de Inges SRL.

**Descripción larga:** Esta extensión trabaja junto con la app de avisos de Inges SRL. Cuando la app prepara un mensaje para un cliente, la extensión busca la pestaña de WhatsApp Web que ya está abierta, la lleva al chat con el mensaje escrito y la trae al frente. Si no hay ninguna abierta, abre una; si se abre una pestaña duplicada con un enlace de envío, la cierra y usa la existente. No lee ni modifica el contenido de WhatsApp y no envía mensajes: el envío lo hace siempre la persona.

**Propósito único:** Reutilizar la pestaña de WhatsApp Web ya abierta al preparar mensajes desde la app de avisos.

**Justificación de permisos:**
- Acceso a `https://web.whatsapp.com/*`: encontrar la pestaña de WhatsApp Web abierta y cambiar su dirección al enlace de chat; no se lee su contenido.
- Script de contenido en la dirección de la app: recibir el pedido de la app y pasárselo a la extensión.

**Uso de datos:** no recopila, almacena ni transmite datos personales.

**Política de privacidad (texto):** La extensión no recopila, almacena ni envía datos a terceros. Solo usa la dirección de las pestañas de web.whatsapp.com para reutilizar la pestaña abierta, y las direcciones de envío que le entrega la app, localmente en el navegador.

## Firefox (instalación permanente)
La instalación desde `about:debugging` es temporal. Para dejarla fija en Firefox:
1. Creá una cuenta gratuita en https://addons.mozilla.org/developers/.
2. «Enviar un complemento nuevo» y elegí distribución **«En su propio sitio»** (sin listar).
3. Subí `extension-firefox.zip`; tras la revisión automática te devuelven un archivo `.xpi` firmado.
4. Abrí ese `.xpi` con Firefox (o arrastralo a la ventana) y aceptá la instalación.
Esta versión no fue probada en Firefox: si algo falla, avisá qué mensaje aparece.

## Safari
Safari solo admite extensiones empaquetadas como app de Mac (requiere Xcode y una cuenta de desarrollador de Apple), por eso no se incluye. En Safari usá los modos «misma pestaña» o «app de escritorio».
