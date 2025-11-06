let nivelActual = 0;
let nivelesDesbloqueados = 1;
let preguntaActual = 0;

// 🔹 Contenido con explicación de aciertos/errores
const preguntasPorNivel = {
  1: [
    {
      pregunta: "¿Qué es un impuesto?",
      opciones: ["Un pago voluntario", "Una contribución obligatoria al Estado", "Una donación a organizaciones"],
      correcta: 2,
      explicacionCorrecta: "✅ Está en lo correcto debido a que los impuestos son aportes obligatorios que los ciudadanos hacen al Estado para financiar servicios públicos.",
      explicacionIncorrecta: "❌ No es correcto, los impuestos no son voluntarios ni donaciones; son contribuciones obligatorias establecidas por ley."
    },
    {
      pregunta: "¿Por qué es importante pagar impuestos?",
      opciones: ["Para financiar al gobierno y los servicios públicos", "Para beneficiar solo a las empresas", "Para aumentar los precios"],
      correcta: 1,
      explicacionCorrecta: "✅ Correcto, los impuestos financian hospitales, escuelas, carreteras y otros servicios públicos.",
      explicacionIncorrecta: "❌ Incorrecto, los impuestos no se pagan para beneficiar a empresas o aumentar precios."
    },
    {
      pregunta: "¿Qué pasa si una persona no paga impuestos?",
      opciones: ["No ocurre nada", "Puede tener sanciones o multas", "Recibe un premio"],
      correcta: 2,
      explicacionCorrecta: "✅ Exacto, no pagar impuestos puede generar multas, recargos o sanciones legales.",
      explicacionIncorrecta: "❌ No es correcto, hay consecuencias legales y económicas por evadir impuestos."
    },
    {
      pregunta: "¿Qué tipo de impuesto se paga al comprar un producto?",
      opciones: ["IVA", "ISR", "Predial"],
      correcta: 1,
      explicacionCorrecta: "✅ Correcto, el IVA (Impuesto al Valor Agregado) se aplica a la mayoría de productos y servicios.",
      explicacionIncorrecta: "❌ Incorrecto, el ISR se aplica a los ingresos y el predial a los bienes inmuebles, no a las compras comunes."
    },
    {
      pregunta: "¿Qué institución administra los impuestos en México?",
      opciones: ["SAT", "IMSS", "INE"],
      correcta: 1,
      explicacionCorrecta: "✅ Muy bien, el SAT (Servicio de Administración Tributaria) es quien gestiona la recaudación de impuestos en México.",
      explicacionIncorrecta: "❌ No es correcto, el IMSS administra la seguridad social y el INE las elecciones, no los impuestos."
    }
  ]
};

// 🔹 Mezcla las respuestas al entrar
function mezclarArreglo(arreglo) {
  return arreglo.sort(() => Math.random() - 0.5);
}

// 🔹 Abrir nivel
function abrirNivel(n) {
  if (n > nivelesDesbloqueados) {
    alert("⚠️ Debes completar el nivel anterior primero.");
    return;
  }

  nivelActual = n;
  document.getElementById("menuPrincipal").style.display = "none";
  document.getElementById("pantallaLectura").classList.remove("oculto");
  document.getElementById("tituloLectura").textContent = "Nivel " + n + " - Lectura";
  document.getElementById("textoLectura").textContent =
    "Texto de prueba para el nivel " + n + ". Aquí irá la lectura educativa sobre educación fiscal.";
}

// 🔹 Pasar a las preguntas
function iniciarPreguntas() {
  document.getElementById("pantallaLectura").classList.add("oculto");
  document.getElementById("pantallaPreguntas").classList.remove("oculto");
  preguntaActual = 0;
  mostrarPregunta();
}

// 🔹 Mostrar pregunta actual
function mostrarPregunta() {
  const contenedor = document.getElementById("preguntaActual");
  const preguntas = preguntasPorNivel[nivelActual];

  contenedor.innerHTML = "";

if (preguntaActual >= preguntas.length) {
  const msgFinal = document.createElement("p");
  msgFinal.textContent = "🎉 ¡Completaste todas las preguntas del nivel " + nivelActual + "!";
  contenedor.appendChild(msgFinal);

  // 🔹 Desbloquear siguiente nivel
  desbloquearNivel(nivelActual + 1);
  // 🔹 Mostrar botón siguiente nivel (ya existe en el HTML)
  const btnSiguiente = document.getElementById("btnSiguienteNivel");
  btnSiguiente.classList.remove("oculto");
  // 🔹 Mostrar botón volver al menú (por si el usuario quiere salir)
  const btnMenu = document.getElementById("btnMenu");
  btnMenu.classList.remove("oculto");
  return;
}

  const p = preguntas[preguntaActual];
  const div = document.createElement("div");
  div.classList.add("pregunta");

  const titulo = document.createElement("p");
  titulo.textContent = p.pregunta;
  div.appendChild(titulo);

  // 🔹 Contenedor para la explicación debajo
  const contenedorExplicacion = document.createElement("div");
  contenedorExplicacion.classList.add("explicacion");

  // 🔹 Mezclamos opciones
  const indices = [0, 1, 2];
  const mezclados = mezclarArreglo(indices);

  // 🔹 Crear botones de respuesta
  const botones = [];

  mezclados.forEach(i => {
    const boton = document.createElement("button");
    boton.textContent = p.opciones[i];
    boton.onclick = () => responder(i + 1, contenedorExplicacion, botones);
    div.appendChild(boton);
    botones.push(boton);
  });

  div.appendChild(contenedorExplicacion);
  contenedor.appendChild(div);
}

// 🔹 Responder pregunta
function responder(opcion, contenedorExplicacion, botones) {
  const preguntas = preguntasPorNivel[nivelActual];
  const p = preguntas[preguntaActual];

  // 🔹 Desactivar todos los botones al responder
  botones.forEach(b => (b.disabled = true));

  contenedorExplicacion.innerHTML = ""; // limpiar mensaje previo
  const mensaje = document.createElement("p");
  mensaje.classList.add("mensajeRespuesta");

  if (opcion === p.correcta) {
    mensaje.textContent = p.explicacionCorrecta;
    contenedorExplicacion.appendChild(mensaje);

    const btnSiguiente = document.createElement("button");
    btnSiguiente.textContent = "Siguiente pregunta";
    btnSiguiente.onclick = () => {
      preguntaActual++;
      mostrarPregunta();
    };
    contenedorExplicacion.appendChild(btnSiguiente);
  } else 
    {
    mensaje.textContent = p.explicacionIncorrecta;
    contenedorExplicacion.appendChild(mensaje);

    const btnMenu = document.createElement("button");
    btnMenu.textContent = "Volver al menú principal";
    btnMenu.classList.add("btnMenu");
    btnMenu.onclick = () => 
      {
        volverMenu();
      };
    contenedorExplicacion.appendChild(btnMenu);

  }
}

// 🔹 Desbloquear siguiente nivel
function desbloquearNivel(n) {
  const nivel = document.getElementById("nivel" + n);
  if (nivel) {
    nivel.classList.remove("bloqueado");
    if (n > nivelesDesbloqueados) nivelesDesbloqueados = n;
  }
}

function togglePanel() {
  const panel = document.getElementById("panelLateral");
  panel.style.transform = panel.style.transform === "translateX(0%)" ? "translateX(-100%)" : "translateX(0%)";
}

function mostrarSeccion(seccion) {
  const contenedor = document.getElementById("contenedorSeccion");
  const contenido = document.getElementById("contenidoSeccion");

  let html = "";

  if (seccion === "quienes") {
    html = `
      <h2>¿Quiénes somos?</h2>
      <p>Somos un grupo de estudiantes que desarrolló este proyecto para enseñar educación fiscal de forma interactiva.</p>
    `;
  } else if (seccion === "temas") { // cambiar
    html = `
      <h2>Temas: Información</h2>
      <p>Aquí se mostrará la documentación e información general de las respuestas del proyecto.</p>
    `;
  } else if (seccion === "conoce") {
    html = `
      <h2>Conoce más</h2>
      <p>Visita estos sitios oficiales para aprender más:</p>
      <ul>
        <li><a href="https://www.sat.gob.mx" target="_blank">SAT México</a></li>
        <li><a href="https://www.gob.mx" target="_blank">Gobierno de México </a></li>
      </ul>
    `;
  }

  contenido.innerHTML = html;
  contenedor.style.display = "flex";
}

function cerrarSeccion() {
  document.getElementById("contenedorSeccion").style.display = "none";
}

function volverMenu() {
  // Mostrar menú principal
  document.getElementById("menuPrincipal").style.display = "block";

  // Ocultar pantallas de lectura y preguntas
  document.getElementById("pantallaLectura").classList.add("oculto");
  document.getElementById("pantallaPreguntas").classList.add("oculto");

  // Limpiar la pregunta actual
  const contenedor = document.getElementById("preguntaActual");
  if (contenedor) contenedor.innerHTML = "";

  // Ocultar botones sobrantes
  const btnSig = document.getElementById("btnSiguienteNivel");
  if (btnSig) btnSig.classList.add("oculto");

  // Ir arriba de la página (por estética)
  window.scrollTo({ top: 0, behavior: "smooth" });
}
