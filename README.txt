================================================================================
PROYECTO: Servicios Integrales Horizonte (SIH)
================================================================================

1. CÓMO ABRIR EL PROYECTO
--------------------------------------------------------------------------------
1. Descomprima la carpeta completa del proyecto asegurándose de conservar en el
   mismo directorio los archivos HTML, la hoja de estilos (estilos.css), el
   archivo de lógica (script.js) y la carpeta de recursos (imagenes/).
2. Abra el archivo "index.html" directamente en cualquier navegador web moderno
   (Chrome, Edge, Firefox, Safari) o ejecútelo mediante la extensión
   "Live Server" desde Visual Studio Code.
3. No se requiere servidor backend, base de datos ni instalación de
   dependencias adicionales.
4. Nota sobre los datos: los registros iniciales son ficticios con fines
   demostrativos. Los datos agregados o modificados mediante los formularios y
   botones se mantienen en memoria mientras la página permanezca abierta y se
   restablecen al recargar el navegador.


2. INTEGRANTES Y APORTES
--------------------------------------------------------------------------------
- Lucas Aguilera:
  Presentación general del sitio y desarrollo de las páginas Inicio (index.html)
  y Nosotros (nosotros.html).

- José Cuevas:
  Desarrollo de la página Servicios (servicios.html), cuadro de Tarifas
  (tarifas.html) y maquetación de estilos en CSS (estilos.css).

- Alessandro Carnevale:
  Desarrollo de la página Contacto (contacto.html), formulario de solicitud de
  servicios y sección de seguimiento de solicitudes.

- Benjamín Rojas:
  Desarrollo de la página Agenda y zonas (gestion.html), diseño responsivo en
  CSS (estilos.css) y programación de operaciones e interactividad en JavaScript
  (script.js).


3. UBICACIÓN DE TABLAS Y FORMULARIOS
--------------------------------------------------------------------------------
TABLAS DEL SITIO (6 tablas en total):
1. nosotros.html -> Sección "Valores en la atención"
   Tabla: "Compromisos que orientan cada servicio" (5 registros estáticos).
2. servicios.html -> Sección "Catálogo de tareas"
   Tabla: "Servicios, alcance y duración orientativa" (5 registros estáticos).
3. tarifas.html -> Sección "Tarifario general de servicios"
   Tabla: "Lista de servicios domiciliarios, tiempos estimados de trabajo,
   tarifas referenciales y estado de disponibilidad" (6 registros agrupados por
   categoría y pie de tabla con tarifa promedio).
4. contacto.html -> Sección "Seguimiento de solicitudes" (#tabla-solicitudes)
   Tabla: "Registro de solicitudes de servicio" (5 registros iniciales; tabla
   dinámica conectada a las operaciones de agregar, buscar/filtrar, ordenar,
   cambiar estado y cálculo de resumen).
5. gestion.html -> Sección "Agenda de visitas" (#tabla-agenda)
   Tabla: "Visitas técnicas programadas para la demostración" (5 registros
   iniciales; tabla dinámica que recibe nuevas visitas desde el formulario).
6. gestion.html -> Sección "Zonas de cobertura"
   Tabla: "Áreas atendidas y condiciones de coordinación" (5 registros
   estáticos).

FORMULARIOS DEL SITIO (3 formularios en total):
1. contacto.html -> Formulario "Solicitar un servicio" (#solicitud-form):
   Contiene 8 campos con validaciones HTML5 (Nombre y apellido, Correo
   electrónico, Teléfono, Dirección del servicio, Servicio solicitado, Cantidad
   de ambientes o áreas, Fecha preferida y Detalles opcionales) y botones
   "Enviar solicitud" y "Limpiar formulario".
2. contacto.html -> Formulario de control en "Seguimiento de solicitudes"
   (#filtro-form):
   Contiene el campo de búsqueda por texto (#buscar-solicitud), selector de
   filtro por estado (#filtrar-estado), selector de criterio de ordenamiento
   (#orden-solicitudes) y botones "Aplicar búsqueda y orden" y "Limpiar filtros".
3. gestion.html -> Formulario "Agendar una visita técnica" (#agenda-form):
   Contiene 6 campos obligatorios (Nombre del cliente, Teléfono, Fecha, Horario
   entre 08:00 y 18:00, Zona y Servicio a revisar) y botones "Agendar visita" y
   "Limpiar formulario".


4. CÓMO PROBAR CADA OPERACIÓN Y REGLAS DE VALIDACIÓN
--------------------------------------------------------------------------------
Operación 1: Agregar registros
- En "contacto.html" (sección "Solicitar un servicio"): complete todos los
  campos obligatorios y presione "Enviar solicitud". Se agregará una nueva fila
  al final de la tabla "Seguimiento de solicitudes" con código correlativo
  (SIH-006, SIH-007, etc.) y estado inicial "Pendiente".
- En "gestion.html" (sección "Agendar una visita técnica"): complete los 6
  campos y presione "Agendar visita". Se agregará una nueva fila en la tabla
  "Agenda de visitas" con código correlativo (VIS-006, VIS-007, etc.) y estado
  "Programada".

Operación 2: Buscar y filtrar registros
- En "contacto.html" (sección "Seguimiento de solicitudes"):
  * Búsqueda por texto: escriba en el campo "Buscar por texto" el nombre de un
    cliente (ej. "Ana"), un servicio (ej. "Jardinería") o una localidad (ej.
    "Villa Elisa"). La tabla ocultará las filas que no coincidan.
  * Filtro por estado: seleccione una opción en "Filtrar por estado"
    ("Pendiente", "Confirmada" o "Realizada"). Pueden combinarse búsqueda y
    estado simultáneamente.
  * Para volver a mostrar todos los registros, presione el botón
    "Limpiar filtros".

Operación 3: Ordenar registros
- En "contacto.html" (sección "Seguimiento de solicitudes"): seleccione un
  criterio en el desplegable "Ordenar por":
  * "Fecha: más próxima" (ascendente) o "Fecha: más lejana" (descendente).
  * "Cliente: A a Z" (alfabético ascendente) o "Cliente: Z a A" (descendente).
  El orden se aplica inmediatamente o al presionar "Aplicar búsqueda y orden".

Operación 4: Actualizar estado de un registro
- En "contacto.html", dentro de la columna "Acción" de cualquier fila de la
  tabla de solicitudes, presione el botón "Cambiar estado".
- Cada clic avanza el estado de la fila de forma cíclica:
  Pendiente -> Confirmada -> Realizada -> Pendiente.
- Si hay un filtro por estado activo, la vista y los contadores se actualizan
  automáticamente tras el cambio.

Operación 5: Calcular resumen dinámico
- En "contacto.html", justo encima de la tabla de solicitudes, observe los tres
  indicadores de resumen: "Total de solicitudes", "Pendientes" y "Realizadas".
- Compruebe cómo los números se recalculan automáticamente al agregar una nueva
  solicitud o al presionar "Cambiar estado" en cualquier fila existente.

Casos de prueba para reglas de negocio (rechazo con mensaje en pantalla):
- Regla 1 (Máximo 3 solicitudes pendientes por fecha en contacto.html):
  Intente registrar más de 3 solicitudes con estado "Pendiente" para una misma
  fecha. Al enviar la cuarta solicitud en esa fecha, el sistema rechazará el
  registro y mostrará un mensaje de alerta en color rojo indicando que ya hay
  tres solicitudes pendientes para ese día.
- Regla 2 (Sin superposición de turnos en gestion.html):
  En "Agendar una visita técnica", ingrese una combinación de Fecha, Hora y Zona
  que ya exista en la tabla (por ejemplo: Fecha "2026-11-12", Horario "09:00",
  Zona "Villa Elisa", o intente registrar dos veces seguidas el mismo turno).
  El sistema impedirá el registro y mostrará un mensaje de error en rojo
  indicando que ese horario ya está ocupado en la zona elegida.


5. ENLACE AL VIDEO DE PRESENTACIÓN GRUPAL
--------------------------------------------------------------------------------
Enlace al video (con acceso habilitado para la docente):
[ PEGAR AQUÍ EL ENLACE AL VIDEO ]
================================================================================
