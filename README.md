# Viaje por Colombia y por el Mundo — Landing page

Landing page de servicios, agendamiento de asesorías y reconocimiento de marca para la agencia de viajes **Viaje por Colombia y por el Mundo**.

Sitio estático (HTML, CSS y JavaScript puro), listo para publicar en **GitHub Pages**.

## Secciones

- **Hero**: mensaje principal y llamado a agendar.
- **Servicios**: tiquetes, hoteles, paquetes, viajes internacionales, grupos y tours.
- **Destinos**: pestañas Colombia / Internacional.
- **Cómo funciona**: proceso en 4 pasos.
- **Nosotros**: historia y valores de la marca.
- **Agendamiento**: formulario con fecha, hora y modalidad que envía la solicitud por WhatsApp.
- Botón flotante de WhatsApp.

## Estructura

```
index.html
css/styles.css
js/main.js        ← CONFIG con teléfono, correo, redes y horarios
assets/logo.svg   ← logo provisional
```

## Personalizar

1. **Datos de contacto y horarios**: edita el objeto `CONFIG` al inicio de `js/main.js`.
2. **Colores de marca**: edita las variables `:root` al inicio de `css/styles.css`.
3. **Logo**: reemplaza `assets/logo.svg` por el logo oficial.
4. **Fotos de destinos**: guarda las imágenes en `assets/img/` y agrégalas como `background-image` en cada `.destino`.
5. Busca los comentarios `TODO` en `index.html` (historia de la empresa, número RNT).

## Ver en local

Abre `index.html` en el navegador, o ejecuta:

```bash
python3 -m http.server 8000
```

## Publicar

En GitHub: **Settings → Pages → Branch: `main` / root**. Quedará en
`https://melo2424.github.io/viaje-por-colombia/`
