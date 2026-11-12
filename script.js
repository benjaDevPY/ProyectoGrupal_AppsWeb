// Función auxiliar para mostrar un mensaje en pantalla (éxito o error)
function mostrarMensaje(elementoMensaje, texto, esError) {
  if (!elementoMensaje) {
    return;
  }
  elementoMensaje.textContent = texto;

  // Si esError es true, activamos data-error="true" para que el CSS lo pinte en rojo
  if (esError) {
    elementoMensaje.setAttribute("data-error", "true");
  } else {
    elementoMensaje.setAttribute("data-error", "false");
  }
}

/* ============================================================================
PARTE 1: PAGINA DE CONTACTO (contacto.html)
Incluye las 5 operaciones: Agregar, Buscar/Filtrar, Ordenar, Actualizar y Resumen
============================================================================*/
function iniciarPaginaContacto() {
  const formularioSolicitud = document.getElementById("solicitud-form");
  const tablaSolicitudes = document.getElementById("tabla-solicitudes");
  // Si no estamos en contacto.html, salimos de la función sin hacer nada
  if (!formularioSolicitud || !tablaSolicitudes) {
    return;
  }
  // Referencias a los elementos del HTML que vamos a utilizar
  const cuerpoTabla = tablaSolicitudes.querySelector("tbody");
  const parrafoMensaje = document.getElementById("solicitud-mensaje");
  const formularioFiltro = document.getElementById("filtro-form");
  const inputBuscar = document.getElementById("buscar-solicitud");
  const selectEstado = document.getElementById("filtrar-estado");
  const selectOrden = document.getElementById("orden-solicitudes");
  // Contador para el codigo de la siguiente solicitud (empieza en 6 porque ya hay 5 filas)
  let proximoNumero = cuerpoTabla.querySelectorAll("tr").length + 1;

  /*--------------------------------------------------------------------------
  OPERACION 5: Calcular el resumen (Total, Pendientes y Realizadas)
  --------------------------------------------------------------------------*/
  function actualizarResumen() {
    const filas = cuerpoTabla.querySelectorAll("tr");
    let total = filas.length;
    let pendientes = 0;
    let realizadas = 0;
    // Recorremos cada fila de la tabla con un ciclo for
    for (let i = 0; i < filas.length; i++) {
      const celdaEstado = filas[i].querySelector(".estado");
      const textoEstado = celdaEstado.textContent;

      if (textoEstado === "Pendiente") {
        pendientes = pendientes + 1;
      } else if (textoEstado === "Realizada") {
        realizadas = realizadas + 1;
      }
    }
    // Mostramos los resultados en los contadores del HTML
    document.getElementById("total-solicitudes").textContent = total;
    document.getElementById("pendientes-solicitudes").textContent = pendientes;
    document.getElementById("realizadas-solicitudes").textContent = realizadas;
  }

  /*--------------------------------------------------------------------------
  OPERACIONES 2 y 3: Buscar / Filtrar y Ordenar registros
  --------------------------------------------------------------------------*/
  function filtrarYOrdenarTabla() {
    const textoBuscado = inputBuscar.value.trim().toLowerCase();
    const estadoElegido = selectEstado.value;
    const criterioOrden = selectOrden.value;
    // Convertimos las filas de la tabla en un arreglo para poder recorrerlas y ordenarlas
    const filas = Array.from(cuerpoTabla.querySelectorAll("tr"));

    // FILTRADO: mostramos u ocultamos cada fila según si coincide con la búsqueda de texto o estado
    for (let i = 0; i < filas.length; i++) {
      const fila = filas[i];
      const contenidoFila = fila.textContent.toLowerCase();
      const estadoFila = fila.querySelector(".estado").textContent;

      const coincideTexto = contenidoFila.includes(textoBuscado);
      const coincideEstado =
        estadoElegido === "" || estadoFila === estadoElegido;

      if (coincideTexto && coincideEstado) {
        //si ambos se devolvieron como TRUE
        fila.hidden = false; // Se muestra la fila
      } else {
        fila.hidden = true; // Se oculta la fila
      }
    }

    // ORDENAMIENTO: ordenamos el arreglo de filas según la opción elegida
    filas.sort(function (filaA, filaB) {
      const fechaA = filaA.getAttribute("data-date");
      const fechaB = filaB.getAttribute("data-date");
      const clienteA = filaA.getAttribute("data-client");
      const clienteB = filaB.getAttribute("data-client");

      if (criterioOrden === "fecha-asc") {
        return fechaA.localeCompare(fechaB);
      } else if (criterioOrden === "fecha-desc") {
        return fechaB.localeCompare(fechaA);
      } else if (criterioOrden === "cliente-asc") {
        return clienteA.localeCompare(clienteB);
      } else if (criterioOrden === "cliente-desc") {
        return clienteB.localeCompare(clienteA);
      }
      return 0;
    });
    // Volvemos a insertar las filas en el tbody en el nuevo orden
    for (let i = 0; i < filas.length; i++) {
      cuerpoTabla.appendChild(filas[i]);
    }
  }

  /*--------------------------------------------------------------------------
  OPERACION 4: Actualizar un registro (Cambiar el estado de una fila)
  --------------------------------------------------------------------------*/
  function prepararBotonEstado(boton, fila) {
    boton.addEventListener("click", function () {
      const celdaEstado = fila.querySelector(".estado");
      const estadoActual = celdaEstado.textContent;
      // Pasamos al siguiente estado usando un if / else if sencillo
      if (estadoActual === "Pendiente") {
        celdaEstado.textContent = "Confirmada";
      } else if (estadoActual === "Confirmada") {
        celdaEstado.textContent = "Realizada";
      } else {
        celdaEstado.textContent = "Pendiente";
      }
      // Recalculamos el resumen y actualizamos la vista por si hay un filtro activo
      actualizarResumen();
      filtrarYOrdenarTabla();
      mostrarMensaje(
        parrafoMensaje,
        "Estado actualizado y resumen recalculado.",
        false,
      );
    });
  }

  // Activamos los botones "Cambiar estado" de las 5 filas iniciales del HTML
  const filasIniciales = cuerpoTabla.querySelectorAll("tr");
  for (let i = 0; i < filasIniciales.length; i++) {
    const boton = filasIniciales[i].querySelector("button");
    if (boton) {
      prepararBotonEstado(boton, filasIniciales[i]);
    }
  }

  /*--------------------------------------------------------------------------
  REGLA PROPIA: Agregar un nuevo registro desde el formulario
  --------------------------------------------------------------------------*/
  formularioSolicitud.addEventListener("submit", function (evento) {
    // Se evita que la pagina se recargue al enviar el formulario
    evento.preventDefault();
    // Leemos los valores ingresados por el usuario en cada campo
    const nombre = document.getElementById("nombre").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const fecha = document.getElementById("fecha").value;
    const selectServicio = document.getElementById("servicio");
    const nombreServicio =
      selectServicio.options[selectServicio.selectedIndex].text;

    // REGLA PROPIA DEL PROYECTO:
    // Contamos cuantas solicitudes "Pendiente" existen ya para esa misma fecha
    const filasActuales = cuerpoTabla.querySelectorAll("tr");
    let pendientesEnEsaFecha = 0;

    for (let i = 0; i < filasActuales.length; i++) {
      const fechaFila = filasActuales[i].getAttribute("data-date");
      const estadoFila = filasActuales[i].querySelector(".estado").textContent;

      if (fechaFila === fecha && estadoFila === "Pendiente") {
        pendientesEnEsaFecha = pendientesEnEsaFecha + 1;
      }
    }

    // Si ya hay 3 solicitudes pendientes en esa fecha, mostramos error y no guardamos
    if (pendientesEnEsaFecha >= 3) {
      mostrarMensaje(
        parrafoMensaje,
        "No se puede registrar: ya hay tres solicitudes pendientes para esa fecha. Elija otro día.",
        true,
      );
      return;
    }

    // Generamos el código correlativo (por ejemplo: SIH-006)
    const codigo = "SIH-00" + proximoNumero;
    proximoNumero = proximoNumero + 1;

    // Creamos la nueva fila <tr> y sus atributos para poder ordenarla después
    const nuevaFila = document.createElement("tr");
    nuevaFila.setAttribute("data-date", fecha);
    nuevaFila.setAttribute("data-client", nombre);

    // Creamos las celdas <td> una por una de forma clara
    const tdCodigo = document.createElement("td");
    tdCodigo.textContent = codigo;

    const tdFecha = document.createElement("td");
    tdFecha.textContent = fecha;

    const tdCliente = document.createElement("td");
    tdCliente.textContent = nombre;

    const tdServicio = document.createElement("td");
    tdServicio.textContent = nombreServicio;

    const tdDireccion = document.createElement("td");
    tdDireccion.textContent = direccion;

    const tdEstado = document.createElement("td");
    tdEstado.textContent = "Pendiente";
    tdEstado.className = "estado";

    const tdAccion = document.createElement("td");
    const nuevoBoton = document.createElement("button");
    nuevoBoton.type = "button";
    nuevoBoton.textContent = "Cambiar estado";
    prepararBotonEstado(nuevoBoton, nuevaFila);
    tdAccion.appendChild(nuevoBoton);

    // Agregamos todas las celdas a la fila y la fila al cuerpo de la tabla
    nuevaFila.appendChild(tdCodigo);
    nuevaFila.appendChild(tdFecha);
    nuevaFila.appendChild(tdCliente);
    nuevaFila.appendChild(tdServicio);
    nuevaFila.appendChild(tdDireccion);
    nuevaFila.appendChild(tdEstado);
    nuevaFila.appendChild(tdAccion);
    cuerpoTabla.appendChild(nuevaFila);

    // Limpiamos el formulario y actualizamos el resumen y la tabla
    formularioSolicitud.reset();
    actualizarResumen();
    filtrarYOrdenarTabla();
    mostrarMensaje(
      parrafoMensaje,
      "Solicitud agregada al registro de esta demostración.",
      false,
    );
  });

  /*--------------------------------------------------------------------------
  EVENTOS DEL FORMULARIO DE BÚSQUEDA Y FILTRO
  --------------------------------------------------------------------------*/
  formularioFiltro.addEventListener("submit", function (evento) {
    evento.preventDefault();
    filtrarYOrdenarTabla();
  });

  formularioFiltro.addEventListener("reset", function () {
    // Se limpian manualmente los 3 controles y restauramos la tabla completa
    inputBuscar.value = "";
    selectEstado.value = "";
    selectOrden.value = "fecha-asc";
    filtrarYOrdenarTabla();
  });

  inputBuscar.addEventListener("input", filtrarYOrdenarTabla);
  selectEstado.addEventListener("change", filtrarYOrdenarTabla);
  selectOrden.addEventListener("change", filtrarYOrdenarTabla);

  // Calculamos el resumen inicial al cargar la página
  actualizarResumen();
  filtrarYOrdenarTabla();
}

/*============================================================================
PARTE 2: PÁGINA DE AGENDA Y ZONAS (gestion.html)
Permite agendar una visita técnica verificando que el turno no esté ocupado
============================================================================*/
function iniciarPaginaAgenda() {
  const formularioAgenda = document.getElementById("agenda-form");
  const tablaAgenda = document.getElementById("tabla-agenda");
  // Si no estamos en gestion.html, salimos de la función
  if (!formularioAgenda || !tablaAgenda) {
    return;
  }

  const cuerpoAgenda = tablaAgenda.querySelector("tbody");
  const parrafoMensaje = document.getElementById("agenda-mensaje");
  let proximoNumero = cuerpoAgenda.querySelectorAll("tr").length + 1;

  formularioAgenda.addEventListener("submit", function (evento) {
    evento.preventDefault();
    // Leemos los datos ingresados en el formulario de agenda
    const cliente = document.getElementById("agenda-cliente").value.trim();
    const fecha = document.getElementById("agenda-fecha").value;
    const hora = document.getElementById("agenda-hora").value;
    const zona = document.getElementById("agenda-zona").value;
    const servicio = document.getElementById("agenda-servicio").value;
    // REGLA PROPIA DEL PROYECTO:
    // Verificamos con un ciclo for si ya existe una visita en la misma fecha, hora y zona
    const filasAgenda = cuerpoAgenda.querySelectorAll("tr");
    let horarioOcupado = false;

    for (let i = 0; i < filasAgenda.length; i++) {
      const fechaFila = filasAgenda[i].getAttribute("data-date");
      const horaFila = filasAgenda[i].getAttribute("data-time");
      const zonaFila = filasAgenda[i].getAttribute("data-zone");

      if (fechaFila === fecha && horaFila === hora && zonaFila === zona) {
        horarioOcupado = true;
      }
    }

    // Si el turno ya está ocupado, mostramos el mensaje de error y cortamos con return
    if (horarioOcupado) {
      mostrarMensaje(
        parrafoMensaje,
        "Ese horario ya está ocupado en la zona elegida. Seleccione otra fecha u hora.",
        true,
      );
      return;
    }

    // Si está libre, creamos la nueva fila con el código VIS-00X
    const codigo = "VIS-00" + proximoNumero;
    proximoNumero = proximoNumero + 1;

    const nuevaFila = document.createElement("tr");
    nuevaFila.setAttribute("data-date", fecha);
    nuevaFila.setAttribute("data-time", hora);
    nuevaFila.setAttribute("data-zone", zona);

    // Arreglo con los 7 datos que van en las columnas de la tabla
    const datosColumnas = [
      codigo,
      fecha,
      hora,
      cliente,
      zona,
      servicio,
      "Programada",
    ];

    for (let i = 0; i < datosColumnas.length; i++) {
      const celda = document.createElement("td");
      celda.textContent = datosColumnas[i];
      nuevaFila.appendChild(celda);
    }

    cuerpoAgenda.appendChild(nuevaFila);
    formularioAgenda.reset();
    mostrarMensaje(parrafoMensaje, "Visita agregada a la agenda.", false);
  });
}

// Se ejecutan las funciones principales al cargar el script
iniciarPaginaContacto();
iniciarPaginaAgenda();
