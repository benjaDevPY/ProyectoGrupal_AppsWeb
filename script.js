"use strict";

function mostrarMensaje(elemento, texto, esError = false) {
  if (!elemento) {
    return;
  }
  elemento.textContent = texto;
  elemento.dataset.error = String(esError);
}

function fechaLocalISO() {
  const fecha = new Date();
  fecha.setMinutes(fecha.getMinutes() - fecha.getTimezoneOffset());
  return fecha.toISOString().slice(0, 10);
}

function inicializarSolicitudes() {
  const formulario = document.querySelector("#solicitud-form");
  const tabla = document.querySelector("#tabla-solicitudes");
  if (!formulario || !tabla) {
    return;
  }

  const cuerpo = tabla.tBodies[0];
  const mensaje = document.querySelector("#solicitud-mensaje");
  const filtro = document.querySelector("#filtro-form");
  const campoBusqueda = document.querySelector("#buscar-solicitud");
  const campoEstado = document.querySelector("#filtrar-estado");
  const campoOrden = document.querySelector("#orden-solicitudes");
  const fecha = formulario.elements.namedItem("fecha");
  let secuencia = cuerpo.rows.length + 1;
  fecha.min = fechaLocalISO();

  function actualizarResumen() {
    const filas = Array.from(cuerpo.rows);
    document.querySelector("#total-solicitudes").textContent = String(filas.length);
    document.querySelector("#pendientes-solicitudes").textContent = String(
      filas.filter((fila) => fila.querySelector(".estado").textContent === "Pendiente").length,
    );
    document.querySelector("#realizadas-solicitudes").textContent = String(
      filas.filter((fila) => fila.querySelector(".estado").textContent === "Realizada").length,
    );
  }

  function aplicarVista() {
    const texto = campoBusqueda.value.trim().toLocaleLowerCase("es");
    const estado = campoEstado.value;
    const filas = Array.from(cuerpo.rows);
    for (const fila of filas) {
      const coincideTexto = fila.textContent.toLocaleLowerCase("es").includes(texto);
      const coincideEstado = !estado || fila.querySelector(".estado").textContent === estado;
      fila.hidden = !(coincideTexto && coincideEstado);
    }

    const comparadores = {
      "fecha-asc": (a, b) => a.dataset.date.localeCompare(b.dataset.date),
      "fecha-desc": (a, b) => b.dataset.date.localeCompare(a.dataset.date),
      "cliente-asc": (a, b) => a.dataset.client.localeCompare(b.dataset.client, "es"),
      "cliente-desc": (a, b) => b.dataset.client.localeCompare(a.dataset.client, "es"),
    };
    filas.sort(comparadores[campoOrden.value] || comparadores["fecha-asc"]);
    for (const fila of filas) {
      cuerpo.append(fila);
    }
  }

  function crearCelda(fila, texto, clase) {
    const celda = document.createElement("td");
    celda.textContent = texto;
    if (clase) {
      celda.className = clase;
    }
    fila.append(celda);
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!formulario.reportValidity()) {
      return;
    }

    const datos = new FormData(formulario);
    const fechaSolicitada = String(datos.get("fecha"));
    const pendientesEnFecha = Array.from(cuerpo.rows).filter(
      (fila) =>
        fila.dataset.date === fechaSolicitada &&
        fila.querySelector(".estado").textContent === "Pendiente",
    ).length;
    if (pendientesEnFecha >= 3) {
      mostrarMensaje(
        mensaje,
        "No se puede registrar: ya hay tres solicitudes pendientes para esa fecha. Elija otro día.",
        true,
      );
      return;
    }

    const nombre = String(datos.get("nombre")).trim();
    const servicio = formulario.elements.namedItem("servicio");
    const fila = document.createElement("tr");
    fila.dataset.date = fechaSolicitada;
    fila.dataset.client = nombre;
    crearCelda(fila, `SIH-${String(secuencia++).padStart(3, "0")}`);
    crearCelda(fila, fechaSolicitada);
    crearCelda(fila, nombre);
    crearCelda(fila, servicio.selectedOptions[0].textContent);
    crearCelda(fila, String(datos.get("direccion")).trim());
    crearCelda(fila, "Pendiente", "estado");
    const celdaAccion = document.createElement("td");
    const boton = document.createElement("button");
    boton.type = "button";
    boton.dataset.action = "cambiar-estado";
    boton.textContent = "Cambiar estado";
    celdaAccion.append(boton);
    fila.append(celdaAccion);
    cuerpo.append(fila);

    formulario.reset();
    fecha.min = fechaLocalISO();
    mostrarMensaje(mensaje, "Solicitud agregada al registro de esta demostración.");
    actualizarResumen();
    aplicarVista();
  });

  cuerpo.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button[data-action='cambiar-estado']");
    if (!boton) {
      return;
    }
    const estado = boton.closest("tr").querySelector(".estado");
    const siguienteEstado = {
      Pendiente: "Confirmada",
      Confirmada: "Realizada",
      Realizada: "Pendiente",
    };
    estado.textContent = siguienteEstado[estado.textContent];
    actualizarResumen();
    aplicarVista();
    mostrarMensaje(mensaje, "Estado actualizado y resumen recalculado.");
  });

  filtro.addEventListener("submit", (evento) => {
    evento.preventDefault();
    aplicarVista();
  });
  filtro.addEventListener("reset", () => {
    window.setTimeout(aplicarVista, 0);
  });
  campoBusqueda.addEventListener("input", aplicarVista);
  campoEstado.addEventListener("change", aplicarVista);
  actualizarResumen();
  aplicarVista();
}

function inicializarAgenda() {
  const formulario = document.querySelector("#agenda-form");
  const tabla = document.querySelector("#tabla-agenda");
  if (!formulario || !tabla) {
    return;
  }

  const cuerpo = tabla.tBodies[0];
  const mensaje = document.querySelector("#agenda-mensaje");
  const fecha = formulario.elements.namedItem("fecha");
  let secuencia = cuerpo.rows.length + 1;
  fecha.min = fechaLocalISO();

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!formulario.reportValidity()) {
      return;
    }

    const datos = new FormData(formulario);
    const fechaVisita = String(datos.get("fecha"));
    const horaVisita = String(datos.get("hora"));
    const zonaVisita = String(datos.get("zona"));
    const horarioOcupado = Array.from(cuerpo.rows).some(
      (fila) =>
        fila.dataset.date === fechaVisita &&
        fila.dataset.time === horaVisita &&
        fila.dataset.zone === zonaVisita,
    );
    if (horarioOcupado) {
      mostrarMensaje(
        mensaje,
        "Ese horario ya está ocupado en la zona elegida. Seleccione otra fecha u hora.",
        true,
      );
      return;
    }

    const fila = document.createElement("tr");
    fila.dataset.date = fechaVisita;
    fila.dataset.time = horaVisita;
    fila.dataset.zone = zonaVisita;
    const valores = [
      `VIS-${String(secuencia++).padStart(3, "0")}`,
      fechaVisita,
      horaVisita,
      String(datos.get("cliente")).trim(),
      zonaVisita,
      String(datos.get("servicio")),
      "Programada",
    ];
    for (const valor of valores) {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.append(celda);
    }
    cuerpo.append(fila);
    formulario.reset();
    fecha.min = fechaLocalISO();
    mostrarMensaje(mensaje, "Visita agregada a la agenda.");
  });
}

inicializarSolicitudes();
inicializarAgenda();
