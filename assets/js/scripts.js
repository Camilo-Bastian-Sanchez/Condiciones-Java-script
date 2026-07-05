// =====================================================
// NAVEGACIÓN ENTRE PANTALLAS
// =====================================================
// Todas las pantallas (home, desafio1, desafio2, desafio3)
// están siempre en el HTML, pero solo se ve la que tiene
// la clase "activa". Esta función quita "activa" de todas
// y se la agrega solo a la que queremos mostrar.
function mostrarPantalla(idPantalla) {
  const pantallas = document.querySelectorAll(".pantalla");
  pantallas.forEach(function (pantalla) {
    pantalla.classList.remove("activa");
  });
  document.getElementById(idPantalla).classList.add("activa");
}

// =====================================================
// DESAFÍO 1: Borde en la imagen
// =====================================================
const imagen = document.getElementById("imagen");

imagen.addEventListener("click", function () {
  if (imagen.style.border === "2px solid red") {
    imagen.style.border = "none";
  } else {
    imagen.style.border = "2px solid red";
  }
});

// =====================================================
// DESAFÍO 2: Contador de stickers
// =====================================================
const sticker1 = document.getElementById("sticker1");
const sticker2 = document.getElementById("sticker2");
const sticker3 = document.getElementById("sticker3");
const btnVerificar = document.getElementById("btnVerificar");
const resultadoStickers = document.getElementById("resultadoStickers");

btnVerificar.addEventListener("click", function () {
  const cantidad1 = Number(sticker1.value);
  const cantidad2 = Number(sticker2.value);
  const cantidad3 = Number(sticker3.value);
  const total = cantidad1 + cantidad2 + cantidad3;

  if (total <= 10) {
    resultadoStickers.textContent = "Llevas " + total + " stickers";
  } else {
    resultadoStickers.textContent = "Llevas demasiados stickers";
  }
});

// =====================================================
// DESAFÍO 3: Password con selects
// =====================================================
function llenarSelect(select) {
  for (let numero = 1; numero <= 9; numero++) {
    const opcion = document.createElement("option");
    opcion.value = numero;
    opcion.textContent = numero;
    select.appendChild(opcion);
  }
}

const select1 = document.getElementById("select1");
const select2 = document.getElementById("select2");
const select3 = document.getElementById("select3");
const btnIngresar = document.getElementById("btnIngresar");
const resultadoPassword = document.getElementById("resultadoPassword");

llenarSelect(select1);
llenarSelect(select2);
llenarSelect(select3);

btnIngresar.addEventListener("click", function () {
  const password = select1.value + select2.value + select3.value;

  if (password === "911") {
    resultadoPassword.textContent = "password 1 correcto";
  } else if (password === "714") {
    resultadoPassword.textContent = "password 2 es correcto";
  } else {
    resultadoPassword.textContent = "password incorrecto";
  }
});