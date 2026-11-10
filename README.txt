PROYECTO: Servicios Integrales Horizonte

INTEGRANTES Y APORTES
- Lucas Aguilera: presentacion del sitio y paginas Inicio y Nosotros.
- Jose Cuevas: pagina Servicios y cuadro de tarifas.
- Alessandro Carnevale: pagina Contacto y seguimiento de solicitudes.
- Benjamin Rojas: agenda de visitas, zonas de cobertura y estilos del sitio.

GUIA BREVE PARA PRESENTAR (APROX. 6 MINUTOS)
Lucas Aguilera (1 min 30 s): "Hola, somos el grupo de Servicios Integrales
Horizonte. Nuestro sitio presenta servicios para el hogar, como limpieza,
jardineria y pequenas reparaciones. En Inicio damos la bienvenida y mostramos
los servicios principales. En Nosotros contamos el proposito de la empresa y
los valores con los que queremos atender a nuestros clientes."

Jose Cuevas (1 min 30 s): "En la pagina Servicios explicamos que trabajos
ofrecemos y como pedirlos. En Tarifas mostramos precios de referencia, el
tiempo aproximado de cada trabajo y su disponibilidad. Los valores pueden
cambiar segun el tamano y las necesidades de cada domicilio."

Alessandro Carnevale (1 min 30 s): "En Contacto se encuentran los datos y
horarios de atencion, ademas del formulario para pedir un servicio. Al
completarlo, la solicitud aparece en la tabla. Tambien podemos buscarla,
filtrar por estado, ordenar los registros y cambiar el estado de una solicitud.
Los contadores se actualizan cuando agregamos o modificamos un registro."

Benjamin Rojas (1 min 30 s): "En Agenda y zonas podemos programar visitas y
consultar las localidades atendidas. El sistema avisa si el horario y la zona
ya estan ocupados. El sitio tambien se adapta a pantallas pequenas para que
sea mas comodo de recorrer desde un celular. Con esto terminamos el recorrido
por nuestra pagina. Gracias."

Para una exposicion de 5 a 8 minutos, cada integrante puede hablar entre 1 y
1 minuto y 45 segundos, mostrar su pagina y hacer una prueba breve. La guia
completa dura aproximadamente 6 minutos. La consigna escrita sugiere un video
de 8 a 10 minutos; si se debe respetar ese tiempo, amplien la demostracion y
agreguen los casos de prueba indicados abajo.

COMO ABRIR EL PROYECTO
1. Descomprima la carpeta completa, incluidos estilos.css, script.js e imagenes/.
2. Abra index.html en un navegador moderno o ejecute el proyecto con Live Server
   desde Visual Studio Code.
3. No se necesita servidor, cuenta ni instalacion de dependencias. Los registros
   agregados por los formularios son datos de demostracion y permanecen en la
   pagina abierta; no se envian a un servidor.

PAGINAS Y TABLAS
- index.html: presentacion y enlaces a los servicios.
- nosotros.html: tabla "Valores en la atencion" (5 registros).
- servicios.html: tabla "Catalogo de tareas" (5 registros).
- tarifas.html: tabla de tarifas (6 registros).
- contacto.html: tabla de solicitudes (5 registros ficticios iniciales; admite
  registros durante la demostracion).
- gestion.html: tabla de agenda (5 registros iniciales; admite visitas nuevas)
  y tabla de zonas de cobertura (5 registros).

FORMULARIOS
- contacto.html, "Solicitar un servicio": datos del cliente y del servicio;
  agrega una solicitud a la tabla de seguimiento.
- contacto.html, "Seguimiento de solicitudes": permite buscar, filtrar por
  estado y ordenar los registros; incluye limpieza de los criterios.
- gestion.html, "Agendar una visita tecnica": seis campos de datos; agrega la
  visita a la tabla de agenda.

COMO PROBAR LAS OPERACIONES
1. Agregar registro: en contacto.html complete y envie "Solicitar un servicio";
   la nueva fila aparece en "Seguimiento de solicitudes". En gestion.html
   complete y envie "Agendar una visita tecnica" para agregar una visita.
2. Buscar/filtrar: en contacto.html escriba parte de un nombre, servicio o
   direccion, o seleccione un estado. Use "Limpiar filtros" para ver todas las
   filas nuevamente.
3. Ordenar: en contacto.html seleccione un criterio de fecha o cliente y
   presione "Aplicar busqueda y orden".
4. Actualizar: en una fila de solicitudes presione "Cambiar estado". El estado
   avanza entre Pendiente, Confirmada y Realizada.
5. Calcular resumen: observe los contadores Total, Pendientes y Realizadas en
   contacto.html; cambian al agregar una solicitud o actualizar su estado.

REGLAS Y CASOS DE PRUEBA
- Las solicitudes no aceptan fechas anteriores al dia actual y se limitan a
  tres solicitudes pendientes en una misma fecha. Para probar el rechazo,
  registre tres solicitudes pendientes para una fecha y vuelva a intentarlo
  con esa fecha; el formulario muestra un mensaje en pantalla.
- La agenda no permite dos visitas en la misma zona, fecha y hora. Intente
  agendar dos veces el mismo horario y zona para comprobar el mensaje visible.
- Los datos iniciales son ficticios. Los cambios hechos en los formularios
  viven solo durante la demostracion y no se conservan al cerrar/recargar.

ESTILOS
estilos.css se vincula a todas las paginas e incluye paleta y tipografia,
selectores requeridos, estado hover y foco visible, tablas y formularios
estilizados, Flexbox/Grid y adaptacion a pantallas angostas.

VIDEO GRUPAL
PENDIENTE: agregar el enlace al video de 8 a 10 minutos y habilitar el acceso
para la docente. El video debe mostrar las seis tablas, los formularios, las
cinco operaciones, un caso rechazado y la adaptacion a pantalla angosta. La
distribucion anterior sirve como guion breve; amplien las demostraciones si
la docente solicita cumplir los 8 a 10 minutos sugeridos.
