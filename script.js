// ===== Calculadora sencilla =====
// Operaciones: suma, resta, multiplicación y división.

const pantallaResultado = document.getElementById("resultado");
const pantallaOperacion = document.getElementById("operacion");

// Estado de la calculadora
let numeroActual = "0";   // lo que se está escribiendo
let numeroAnterior = null; // primer número de la operación
let operador = null;       // +, -, *, /
let reiniciarPantalla = false; // true después de presionar "="
let hayError = false;

const simbolos = { "+": "+", "-": "−", "*": "×", "/": "÷" };

// Hace la operación entre dos números. Devuelve null si divide por cero.
function operar(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? null : a / b;
    default: return b;
  }
}

// Evita resultados como 0.30000000000000004
function formatear(numero) {
  return String(Number(numero.toFixed(10)));
}

function actualizarPantalla() {
  pantallaResultado.textContent = numeroActual;
  if (operador !== null && numeroAnterior !== null) {
    pantallaOperacion.textContent = numeroAnterior + " " + simbolos[operador];
  } else {
    pantallaOperacion.textContent = "";
  }
}

function mostrarError() {
  numeroActual = "No se puede dividir por 0";
  numeroAnterior = null;
  operador = null;
  hayError = true;
  actualizarPantalla();
}

function borrarTodo() {
  numeroActual = "0";
  numeroAnterior = null;
  operador = null;
  reiniciarPantalla = false;
  hayError = false;
  actualizarPantalla();
}

function borrarUltimo() {
  if (hayError || reiniciarPantalla) return;
  numeroActual = numeroActual.length > 1 ? numeroActual.slice(0, -1) : "0";
  if (numeroActual === "-") numeroActual = "0";
  actualizarPantalla();
}

function agregarNumero(digito) {
  if (hayError) borrarTodo();
  if (numeroActual === "0" || reiniciarPantalla) {
    numeroActual = digito;
    reiniciarPantalla = false;
  } else {
    numeroActual += digito;
  }
  actualizarPantalla();
}

function agregarPunto() {
  if (hayError) borrarTodo();
  if (reiniciarPantalla) {
    numeroActual = "0";
    reiniciarPantalla = false;
  }
  if (!numeroActual.includes(".")) {
    numeroActual += ".";
  }
  actualizarPantalla();
}

function elegirOperador(op) {
  if (hayError) return;
  // Si ya había una operación pendiente, se resuelve primero (ej: 2 + 3 +)
  if (operador !== null && !reiniciarPantalla) {
    calcular();
    if (hayError) return;
  }
  numeroAnterior = numeroActual;
  operador = op;
  reiniciarPantalla = true;
  actualizarPantalla();
}

function calcular() {
  if (hayError || operador === null || numeroAnterior === null) return;

  const a = parseFloat(numeroAnterior);
  const b = parseFloat(numeroActual);
  const resultado = operar(a, b, operador);

  if (resultado === null) {
    mostrarError();
    return;
  }

  pantallaOperacion.textContent =
    numeroAnterior + " " + simbolos[operador] + " " + numeroActual + " =";
  numeroActual = formatear(resultado);
  numeroAnterior = null;
  operador = null;
  reiniciarPantalla = true;
  pantallaResultado.textContent = numeroActual;
}

// ===== Eventos de los botones =====
document.getElementById("teclas").addEventListener("click", function (e) {
  const boton = e.target.closest("button");
  if (!boton) return;

  if (boton.dataset.numero !== undefined) agregarNumero(boton.dataset.numero);
  else if (boton.dataset.operador) elegirOperador(boton.dataset.operador);
  else if (boton.dataset.accion === "punto") agregarPunto();
  else if (boton.dataset.accion === "igual") calcular();
  else if (boton.dataset.accion === "borrar-todo") borrarTodo();
  else if (boton.dataset.accion === "borrar-ultimo") borrarUltimo();
});

// ===== Soporte de teclado =====
document.addEventListener("keydown", function (e) {
  if (e.key >= "0" && e.key <= "9") agregarNumero(e.key);
  else if (e.key === "." || e.key === ",") agregarPunto();
  else if (["+", "-", "*", "/"].includes(e.key)) elegirOperador(e.key);
  else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); calcular(); }
  else if (e.key === "Backspace") borrarUltimo();
  else if (e.key === "Escape") borrarTodo();
});
