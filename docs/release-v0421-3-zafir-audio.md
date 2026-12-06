# PWA 0.4.21.3 — Zafir y grabaciones de stickers

Zafir tiene orientación propia hacia la izquierda en la hoja original: se refleja el sticker propio y la miniatura, conservando la hoja intacta, y se deja el rival sin reflejar. Los otros cinco stickers conservan su orientación.

El aplauso usa una palmada real extraída de Applause - One person solo, de Vrymaa (Freesound 734612), repetida al 31% de cada ciclo de 650 ms cuando se juntan las manos. La risita usa Very Cute Cartoon Laughter, de NicknameLarry (Freesound 513983), 0.864 s. Ambas fichas oficiales indican CC0 1.0; fuente, modificaciones y hashes están en assets/licenses/sticker-sounds.json. Total añadido: 46130 bytes. Los archivos se sirven localmente y entran en el paquete de multijugador.

Mantiene volumen, silencio, deduplicación, gesto de desbloqueo y efectos sintetizados de respaldo si una grabación no está disponible. No agrega servicios ni cambios de backend.

Verificación: 31 casos de navegador; 14 pruebas de caché y rangos; migración incremental real; ambas grabaciones reproducidas y rangos verificados sin conexión con el Service Worker. La prueba antigua de catálogo progresivo tiene 25 rutas históricas sustituidas previamente: se confirmó el mismo desajuste en HEAD anterior, sin nuevas omisiones; no se modifica ese test fuera del alcance de este parche. Sus otras tres comprobaciones pasaron.
