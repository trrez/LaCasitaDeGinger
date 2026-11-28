/*
  casita.js — Funcionalidades propias de La Casita de Ginger (Evaluación N°3)
  JavaScript sin librerías (vanilla). Cada bloque solo se activa si la página
  tiene los elementos que necesita, así el mismo archivo sirve para las tres páginas.

  1. Estado del local: muestra si el local está abierto o cerrado según el día y la hora.
  2. Filtro y buscador de la carta (productos.html): eventos click e input.
  3. Formulario de pedidos (contacto.html): eventos change, input, submit y reset.
  4. Botón "Pedir esta torta": lleva la torta elegida de productos.html al formulario.
*/

document.addEventListener("DOMContentLoaded", function () {
  iniciarEstadoLocal();
  iniciarFiltroCarta();
  iniciarFormularioPedido();
});

/* ------------------------------------------------------------------
   1. ESTADO DEL LOCAL (abierto / cerrado)
   Horario: lunes a sábado de 9:30 a 20:30. Domingo: solo pedidos por WhatsApp.
------------------------------------------------------------------- */
var HORARIO = { apertura: 9 * 60 + 30, cierre: 20 * 60 + 30 }; // minutos desde las 00:00
var NOMBRES_DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

// Función pura: recibe una fecha y devuelve el estado. Se puede probar con cualquier fecha.
function calcularEstado(fecha) {
  var dia = fecha.getDay(); // 0 = domingo
  var minutos = fecha.getHours() * 60 + fecha.getMinutes();

  if (dia !== 0 && minutos >= HORARIO.apertura && minutos < HORARIO.cierre) {
    var faltan = HORARIO.cierre - minutos;
    var texto = faltan <= 60
      ? "Abierto ahora · cerramos en " + faltan + " min"
      : "Abierto ahora · hasta las 20:30 hrs";
    return { abierto: true, texto: texto };
  }

  // Cerrado: buscamos cuándo vuelve a abrir
  var proximo;
  if (dia !== 0 && minutos < HORARIO.apertura) {
    proximo = "hoy a las 9:30";
  } else if (dia === 6 || dia === 0) {
    proximo = "el lunes a las 9:30";
  } else {
    proximo = "mañana a las 9:30";
  }
  return { abierto: false, texto: "Cerrado ahora · abrimos " + proximo };
}

function iniciarEstadoLocal() {
  var indicadores = document.querySelectorAll("#estadoLocal, [data-estado]");
  var listaHorarios = document.getElementById("listaHorarios");

  function actualizar() {
    var ahora = new Date();
    var estado = calcularEstado(ahora);

    indicadores.forEach(function (el) {
      el.classList.toggle("abierto", estado.abierto);
      el.classList.toggle("cerrado", !estado.abierto);
      el.querySelector(".estado-texto").textContent = estado.texto;
    });

    // Resalta en el footer la fila del día de hoy
    if (listaHorarios) {
      listaHorarios.querySelectorAll("li").forEach(function (fila) {
        var dias = fila.getAttribute("data-dias").split(",").map(Number);
        var esHoy = dias.indexOf(ahora.getDay()) !== -1;
        fila.classList.toggle("hoy", esHoy);
        if (esHoy) {
          fila.setAttribute("title", "Hoy es " + NOMBRES_DIAS[ahora.getDay()]);
        }
      });
    }
  }

  if (indicadores.length || listaHorarios) {
    actualizar();
    setInterval(actualizar, 60000); // se actualiza cada minuto
  }
}

/* ------------------------------------------------------------------
   2. FILTRO Y BUSCADOR DE LA CARTA (productos.html)
------------------------------------------------------------------- */

// Quita tildes y mayúsculas para que "cafe" encuentre "Café"
function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function iniciarFiltroCarta() {
  var botones = document.querySelectorAll("#filtrosCarta [data-filtro]");
  var buscador = document.getElementById("buscarCarta");
  var platos = document.querySelectorAll("#listaCarta .plato");
  var resultado = document.getElementById("resultadoCarta");
  var sinResultados = document.getElementById("sinResultados");
  if (!botones.length || !platos.length) return;

  var filtroActual = "todos";

  function aplicarFiltro() {
    var termino = normalizar(buscador.value.trim());
    var visibles = 0;

    platos.forEach(function (plato) {
      var categorias = plato.getAttribute("data-categoria").split(" ");
      var textoPlato = normalizar(plato.textContent);
      var cumpleCategoria = filtroActual === "todos" || categorias.indexOf(filtroActual) !== -1;
      var cumpleBusqueda = termino === "" || textoPlato.indexOf(termino) !== -1;
      var mostrar = cumpleCategoria && cumpleBusqueda;

      plato.hidden = !mostrar;
      if (mostrar) visibles++;
    });

    resultado.textContent = visibles === 1 ? "Mostrando 1 producto" : "Mostrando " + visibles + " productos";
    sinResultados.hidden = visibles !== 0;
  }

  // Evento click: cambia la categoría activa
  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      botones.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      boton.classList.add("active");
      boton.setAttribute("aria-pressed", "true");
      filtroActual = boton.getAttribute("data-filtro");
      aplicarFiltro();
    });
  });

  // Evento input: filtra mientras el usuario escribe
  buscador.addEventListener("input", aplicarFiltro);
}

/* ------------------------------------------------------------------
   3. FORMULARIO DE PEDIDOS (contacto.html)
------------------------------------------------------------------- */
var WHATSAPP = "56966292613";
var CORREO = "Fabiola.Avendano@gmail.com";

function fechaHoyISO() {
  var hoy = new Date();
  var mes = String(hoy.getMonth() + 1).padStart(2, "0");
  var dia = String(hoy.getDate()).padStart(2, "0");
  return hoy.getFullYear() + "-" + mes + "-" + dia;
}

// Valida un teléfono chileno: 9 dígitos que empiezan con 9 (con o sin +56)
function telefonoValido(valor) {
  var digitos = valor.replace(/\D/g, "");
  if (digitos.indexOf("56") === 0 && digitos.length === 11) digitos = digitos.slice(2);
  return /^9\d{8}$/.test(digitos);
}

function iniciarFormularioPedido() {
  var form = document.getElementById("formPedido");
  if (!form) return;

  var campos = {
    nombre: form.querySelector("#nombre"),
    correo: form.querySelector("#correo"),
    telefono: form.querySelector("#telefono"),
    torta: form.querySelector("#torta"),
    personas: form.querySelector("#personas"),
    fecha: form.querySelector("#fecha"),
    sector: form.querySelector("#sector"),
    mensaje: form.querySelector("#mensaje"),
    acepta: form.querySelector("#acepta")
  };
  var grupoTorta = document.getElementById("grupoTorta");
  var grupoSector = document.getElementById("grupoSector");
  var contador = document.getElementById("contadorMensaje");
  var resumen = document.getElementById("resumenPedido");
  var resumenLista = document.getElementById("resumenLista");
  var maxMensaje = Number(campos.mensaje.getAttribute("maxlength"));

  // La fecha mínima es hoy (no se pueden pedir tortas para el pasado)
  campos.fecha.min = fechaHoyISO();

  function valorRadio(nombre) {
    var marcado = form.querySelector('input[name="' + nombre + '"]:checked');
    return marcado ? marcado.value : "";
  }

  // --- Evento change: muestra u oculta campos según lo elegido ---
  function actualizarCamposCondicionales() {
    grupoTorta.hidden = valorRadio("producto") !== "Torta de la carta";
    var coordinar = valorRadio("entrega") === "Coordinar entrega por mensaje";
    grupoSector.hidden = !coordinar;
    if (!coordinar) campos.sector.value = "";
  }
  form.querySelectorAll('input[name="producto"], input[name="entrega"]').forEach(function (radio) {
    radio.addEventListener("change", actualizarCamposCondicionales);
  });

  // --- Evento input: contador de caracteres del mensaje ---
  function actualizarContador() {
    var largo = campos.mensaje.value.length;
    contador.textContent = largo + " / " + maxMensaje;
    contador.classList.toggle("casi-lleno", largo > maxMensaje * 0.9);
  }
  campos.mensaje.addEventListener("input", actualizarContador);

  // --- Validación de cada campo ---
  function validarCampo(campo) {
    var valido = true;
    var valor = campo.value.trim();

    if (campo === campos.telefono) {
      valido = valor === "" || telefonoValido(valor);
    } else if (campo === campos.fecha) {
      valido = valor === "" || valor >= campos.fecha.min;
    } else if (campo === campos.acepta) {
      valido = campo.checked;
    } else if (campo === campos.mensaje) {
      valido = valor.length >= 10;
    } else if (campo === campos.nombre) {
      valido = valor.length >= 3;
    } else {
      valido = campo.checkValidity();
    }

    campo.classList.toggle("is-invalid", !valido);
    campo.classList.toggle("is-valid", valido && (valor !== "" || campo === campos.acepta));
    campo.setAttribute("aria-invalid", String(!valido));
    return valido;
  }

  // Revalida al salir del campo y mientras se corrige un error
  Object.keys(campos).forEach(function (clave) {
    var campo = campos[clave];
    if (campo === campos.torta || campo === campos.sector) return;
    campo.addEventListener("blur", function () { validarCampo(campo); });
    campo.addEventListener(campo.type === "checkbox" ? "change" : "input", function () {
      if (campo.classList.contains("is-invalid")) validarCampo(campo);
    });
  });

  // --- Arma el texto del pedido ---
  function datosPedido() {
    var datos = [
      ["Nombre", campos.nombre.value.trim()],
      ["Correo", campos.correo.value.trim()],
      ["Teléfono", campos.telefono.value.trim()],
      ["Producto", valorRadio("producto")],
      ["Torta", grupoTorta.hidden ? "" : campos.torta.value],
      ["Personas", campos.personas.value],
      ["Fecha", campos.fecha.value ? campos.fecha.value.split("-").reverse().join("/") : ""],
      ["Entrega", valorRadio("entrega")],
      ["Sector", campos.sector.value.trim()],
      ["Detalle", campos.mensaje.value.trim()]
    ];
    return datos.filter(function (par) { return par[1] !== ""; });
  }

  // --- Evento submit: valida todo y muestra el resumen ---
  form.addEventListener("submit", function (evento) {
    evento.preventDefault(); // evita el envío por mailto de la versión anterior

    var aValidar = [campos.nombre, campos.correo, campos.telefono, campos.personas, campos.fecha, campos.mensaje, campos.acepta];
    var primerError = null;
    aValidar.forEach(function (campo) {
      if (!validarCampo(campo) && !primerError) primerError = campo;
    });

    if (primerError) {
      primerError.focus();
      return;
    }

    var datos = datosPedido();
    resumenLista.innerHTML = "";
    datos.forEach(function (par) {
      var li = document.createElement("li");
      var etiqueta = document.createElement("strong");
      etiqueta.textContent = par[0] + ": ";
      li.appendChild(etiqueta);
      li.appendChild(document.createTextNode(par[1]));
      resumenLista.appendChild(li);
    });

    var texto = "Hola, quiero hacer un pedido en La Casita de Ginger:\n" +
      datos.map(function (par) { return "• " + par[0] + ": " + par[1]; }).join("\n");

    document.getElementById("enviarWhatsapp").href =
      "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
    document.getElementById("enviarCorreo").href =
      "mailto:" + CORREO + "?subject=" + encodeURIComponent("Pedido web - " + campos.nombre.value.trim()) +
      "&body=" + encodeURIComponent(texto);

    form.hidden = true;
    resumen.hidden = false;
    resumen.focus();
  });

  // Botón "Editar pedido": vuelve al formulario sin perder los datos
  document.getElementById("editarPedido").addEventListener("click", function () {
    resumen.hidden = true;
    form.hidden = false;
    campos.nombre.focus();
  });

  // --- Evento reset: limpia también los estados visuales ---
  form.addEventListener("reset", function () {
    // el navegador limpia los valores después de este evento
    setTimeout(function () {
      form.querySelectorAll(".is-invalid, .is-valid").forEach(function (el) {
        el.classList.remove("is-invalid", "is-valid");
        el.removeAttribute("aria-invalid");
      });
      actualizarCamposCondicionales();
      actualizarContador();
    }, 0);
  });

  /* ----------------------------------------------------------------
     4. "Pedir esta torta": lee la torta enviada desde productos.html
     Ejemplo: contacto.html?torta=Torta%20Amor#pedido
  ----------------------------------------------------------------- */
  var tortaElegida = new URLSearchParams(window.location.search).get("torta");
  if (tortaElegida) {
    var opcion = Array.prototype.find.call(campos.torta.options, function (op) {
      return op.value === tortaElegida;
    });
    if (opcion) {
      form.querySelector('input[name="producto"][value="Torta de la carta"]').checked = true;
      campos.torta.value = tortaElegida;
      if (campos.mensaje.value === "") {
        campos.mensaje.value = "Hola, me interesa la " + tortaElegida + ". ";
      }
    }
  }

  actualizarCamposCondicionales();
  actualizarContador();
}
