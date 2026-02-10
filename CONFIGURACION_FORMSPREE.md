# Configuración del formulario de contacto

El formulario usa **Formsubmit.co** para enviar correos a **jorivan104@hotmail.com**.

## Primera vez

La primera vez que alguien envíe el formulario, Formsubmit enviará un correo de **activación** a jorivan104@hotmail.com. Debes hacer clic en el enlace de activación para confirmar. Después de eso, todos los mensajes llegarán automáticamente.

## Sin configuración adicional

No necesitas crear cuenta ni configurar nada. El correo está definido en `src/config/formspree.js`:

```javascript
export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/jorivan104@hotmail.com'
```

Para usar otro correo, cambia la dirección en ese archivo.
